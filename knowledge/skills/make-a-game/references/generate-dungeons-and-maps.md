# Generate dungeons and maps

Generate levels, terrain and drops from rules and a seed. The property that matters most is
**determinism**: one seed reproduces one world, so bugs replay and players can share seeds.
This skill owns the algorithms and their validation.

## When to use

- Map, dungeon, cave, terrain or item-drop generators, in any engine.
- Results that must reproduce from a seed (debugging, daily challenges, shareable worlds).
- Validating generated content: reachable rooms, a safe spawn, a path to the exit, no key behind
  its own lock.

## Core workflow

1. **Own the randomness.** Create one seeded RNG and pass it to every function that makes a
   choice. Global random calls make results depend on call order and on other systems.
2. **Pick the technique for the content.** Continuous terrain: noise. Rooms and corridors: BSP
   or placement plus a spanning tree. Caves: random walk or cellular automata. Tile adjacency
   rules: WFC. Rarities: weighted tables.
3. **Generate into plain data** (a grid of ints, a list of rooms), separate from rendering, so it
   can be tested without the engine.
4. **Validate every result**: flood-fill connectivity from the spawn, spawn safety, a path to the
   exit, key order. Reject and regenerate with a derived seed, or repair.
5. **Tune with the seed fixed** so each parameter change is visible, then sweep many seeds to
   check the distribution and the failure rate.
6. **Run the seed sweep** (Pattern 4) and report its numbers.

## Patterns

### 1. Seeded RNG

```python
import random
rng = random.Random(seed)        # a dedicated instance, never the module-level random.*
room_count = rng.randint(5, 12)
sub = random.Random(rng.getrandbits(64))   # derive a child stream per system or per chunk
```

Engine equivalents: Godot 4.7 `var rng := RandomNumberGenerator.new(); rng.seed = s` (to resume
mid-sequence save `rng.state`, as text in JSON, and on load set `seed` first, then `state`);
Unity `new Unity.Mathematics.Random(seed)` (a non-zero `uint`) or `new System.Random(seed)`.
Avoid `UnityEngine.Random.InitState` for generation: it seeds the one global generator every
other script also draws from. Derive child seeds per system (layout, loot, decoration) so adding
a decoration roll does not reshuffle the layout.

### 2. A PRNG whose sequence you own

```python
class SplitMix64:
    """Tiny PRNG whose sequence you own: same seed, same numbers, on every version."""
    MASK = (1 << 64) - 1

    def __init__(self, seed: int):
        self.state = seed & self.MASK

    def next_u64(self) -> int:
        self.state = (self.state + 0x9E3779B97F4A7C15) & self.MASK
        z = self.state
        z = ((z ^ (z >> 30)) * 0xBF58476D1CE4E5B9) & self.MASK
        z = ((z ^ (z >> 27)) * 0x94D049BB133111EB) & self.MASK
        return z ^ (z >> 31)

    def below(self, n: int) -> int:            # 0 <= result < n, without modulo bias
        limit = self.MASK - (self.MASK + 1) % n
        while (x := self.next_u64()) > limit:
            pass
        return x % n

# Pin the first outputs in a test so a refactor cannot change every shared seed.
rng = SplitMix64(0)
assert [rng.next_u64() for _ in range(3)] == [
    0xE220A8397B1DCDAF, 0x6E789E6AA1B965F4, 0x06C45D188009454F]
```

Use it when seeds must survive engine, runtime or library updates (daily challenges, seed-only
saves, cross-platform shared seeds). Port the same arithmetic to C# with `ulong` or to GDScript
with care: GDScript `int` is a signed 64-bit value, so mask shifts and compare as unsigned. Hex
literals above 2^63 - 1 are clamped with an error, so subtract 2^64 from these constants
(`0x9E3779B97F4A7C15` becomes `-0x61C8864680B583EB`).

### 3. Weighted drop table

```python
def weighted_pick(rng, table):           # table: list of (item, weight); weights are relative
    total = sum(w for _, w in table)
    roll = rng.uniform(0, total)
    upto = 0.0
    for item, w in table:
        upto += w
        if roll < upto:
            return item
    return next(i for i, w in reversed(table) if w > 0)  # roll == total (float edge)
```

Built-ins do the same: Python `rng.choices(items, weights)`, Godot
`rng.rand_weighted(PackedFloat32Array(weights))` (returns an index). Pure rolls produce streaks;
for a guaranteed rate use a bag or pity timer (see below).

### 4. Seed sweep (determinism, connectivity, distribution)

```python
import hashlib, json, random, statistics

def sweep(generate, seeds=range(200), spawn=None):
    """generate(rng) -> grid (0 wall, 1 floor, solid border). Prints and returns a report."""
    bad, ratios, digests = [], [], set()
    for seed in seeds:
        grid = generate(random.Random(seed))
        if grid != generate(random.Random(seed)):
            bad.append((seed, "not deterministic"))
            continue
        floor = [(x, y) for y, row in enumerate(grid) for x, v in enumerate(row) if v]
        if not floor:
            bad.append((seed, "no floor"))
            continue
        start = spawn(grid) if spawn else floor[0]
        if len(reachable_floor(grid, start)) != len(floor):   # from dungeon-generation.md
            bad.append((seed, "unreachable floor"))
        ratios.append(len(floor) / (len(grid) * len(grid[0])))
        digests.add(hashlib.sha1(json.dumps(grid).encode()).hexdigest())
    report = {"seeds": len(seeds), "failure_count": len(bad), "failures": bad[:10],
              "distinct_maps": len(digests),
              "floor_ratio": (min(ratios), statistics.median(ratios), max(ratios)) if ratios else None}
    print(report)
    return report

# report = sweep(lambda rng: drunkard(40, 30, rng)); raise SystemExit(report["failure_count"] > 0)
```

Run it twice in separate processes and compare the digests too: that catches hash-randomized
set order and other per-process state that a same-process rerun cannot see. Add the checks your
game needs (spawn not in a hazard, exit reachable, key before its door) as more `bad.append`
lines.

## Check it

1. Run the seed sweep over at least 200 seeds: zero failures, and `distinct_maps` close to the
   seed count (a low number means the seed is not reaching the generator).
2. Run it again in a new process (`PYTHONHASHSEED` differs per run by default) and confirm the
   same digests for the same seeds.
3. If seeds are shared or saved, pin the first outputs of the PRNG in a test (Pattern 2).
4. For engine-side generators, port the sweep to a headless test and print the same report.
5. Play a few named seeds, including one unseen during tuning. Compare routes, choices
   and difficulty. Save any broken or repetitive map’s seed so it can be replayed.

## Gotchas

- **Global RNG inside generation** makes worlds unreproducible the moment call order changes.
- **Iterating a set or dict of strings** (Python `rng.choice(list(some_set))`) changes order per
  process because of hash randomization. Sort first.
- **Seeds that stop matching after an update.** Python guarantees only `random()` across
  versions (not `randint` or `choice`), .NET says `System.Random` may change between major
  versions, and Godot calls its PCG32 an implementation detail. Ship your own PRNG (Pattern 2)
  or save the generated result instead of the seed.
- **One stream for everything**: adding one decoration roll reshuffles every later room. Derive
  per-system child seeds.
- **Correlated noise fields**: elevation and moisture from the same seed and offset make biomes
  line up in bands. Reseed or offset each field.
- **Octave sums out of range**: divide by the summed amplitude, and know the library's range
  (FastNoiseLite and `noise.snoise` are about -1..1, `Mathf.PerlinNoise` about 0..1).
- **Flat noise at integer coordinates**: Perlin noise is 0 at every lattice point, so raw
  `noise(x, y)` at whole tile coordinates is constant. Scale by a non-integer frequency;
  FastNoiseLite applies its `frequency` (default 0.01) for you.
- **No connectivity check**: isolated rooms and caves. Flood-fill from the spawn and reject or
  reconnect, and re-check after smoothing passes, which can split regions.
- **Unbounded placement loops** ("keep trying until N rooms fit") can spin forever on a small
  grid. Cap attempts and accept fewer rooms.
- **WFC contradictions on every run** usually mean asymmetric adjacency rules: if B may sit east
  of A, A must be allowed west of B.


## Dungeon and level code

Contents: A. rooms and corridors; B. BSP; C. random-walk and cellular caves;
D. wave function collapse; connectivity validation; distribution control for
loot and spawns.

Four families cover most 2D level generation. All write into a plain grid
(`0 = wall`, `1 = floor`, or tile ids for WFC) that a tile pass renders later.
All take a seeded RNG.

## A. Rooms and corridors

Simple, readable, gives recognizable rooms. Place rectangles, then connect.

```python
def generate(W, H, rng, attempts=200, rmin=4, rmax=9):
    grid = [[0]*W for _ in range(H)]          # 0 = wall
    rooms = []
    for _ in range(attempts):
        w = rng.randint(rmin, rmax); h = rng.randint(rmin, rmax)
        x = rng.randint(1, W - w - 1); y = rng.randint(1, H - h - 1)
        new = (x, y, w, h)
        if any(_overlap(new, o, pad=1) for o in rooms):
            continue                          # keep at least one tile between rooms
        _carve_room(grid, new)
        if rooms:                             # connect to the previously placed room
            (cx, cy), (px, py) = _center(new), _center(rooms[-1])
            _carve_h(grid, px, cx, py)        # horizontal leg
            _carve_v(grid, py, cy, cx)        # vertical leg -> L-shaped corridor
        rooms.append(new)
    return grid, rooms
```

For more interesting connectivity than "chain the rooms", connect rooms via a
minimum spanning tree of their centers, then add a few extra edges for loops.

## B. BSP (binary space partitioning)

Splits space recursively, guaranteeing rooms never overlap and tile the map. Good
for structured, building-like dungeons.

```python
def bsp(node, rng, depth, min_size=8):
    if depth == 0 or (node.w < min_size*2 and node.h < min_size*2):
        node.room = _random_room_inside(node, rng)   # leaf: place one room
        return
    if node.w > node.h:                               # split the longer axis
        cut = rng.randint(min_size, node.w - min_size)
        left, right = node.split_vertical(cut)
    else:
        cut = rng.randint(min_size, node.h - min_size)
        left, right = node.split_horizontal(cut)
    bsp(left, rng, depth-1, min_size); bsp(right, rng, depth-1, min_size)
    node.children = (left, right)
    _connect(left.room_or_subroom(), right.room_or_subroom(), rng)  # join siblings
```

Connect siblings as the recursion unwinds, so every region links to its sibling
and the whole tree stays connected.

## C. Random-walk / cellular caves

Organic caverns. Either carve with a drunkard's walk, or seed noise then smooth
with cellular automata.

```python
# Drunkard's walk: a digger wanders, carving floor, until enough is open.
def drunkard(W, H, rng, target_ratio=0.45, max_steps=None):
    if W < 3 or H < 3 or not 0 <= target_ratio <= 1:
        raise ValueError("need W,H >= 3 and target_ratio in [0,1]")
    goal = int(W*H*target_ratio)             # fraction of the whole map, including its border
    capacity = (W-2)*(H-2)
    if goal > capacity:
        raise ValueError("target exceeds the carveable interior")
    if max_steps is None:
        max_steps = capacity * 100
    if max_steps < 0:
        raise ValueError("max_steps must be non-negative")
    grid = [[0]*W for _ in range(H)]
    x, y = W//2, H//2; carved = 0
    for _ in range(max_steps):
        if carved == goal: return grid
        if grid[y][x] == 0: grid[y][x] = 1; carved += 1
        dx, dy = rng.choice([(1,0), (-1,0), (0,1), (0,-1)])
        x = min(max(x + dx, 1), W-2)        # cardinal steps keep carved floor 4-connected
        y = min(max(y + dy, 1), H-2)
    if carved < goal:
        raise RuntimeError("target not reached within max_steps")
    return grid

# Cellular automata smoothing: a cell becomes wall if most neighbors are walls.
def smooth(grid, W, H, steps=4):
    for _ in range(steps):
        new = [row[:] for row in grid]
        for y in range(1, H-1):
            for x in range(1, W-1):
                walls = sum(1 for dy in (-1,0,1) for dx in (-1,0,1)
                            if grid[y+dy][x+dx] == 0)
                new[y][x] = 0 if walls >= 5 else 1   # 5/9 majority rule
        grid = new
    return grid
```

`target_ratio` counts the whole map; the solid border cannot be carved. Impossible
targets fail immediately. A feasible target can still exhaust the random walk's
step budget: report that failure or retry with an explicit new seed/budget rather
than treating a partial cave as a finished map. Smoothing can split regions, so
validate connectivity again after applying it.

## D. Wave function collapse (tile adjacency rules)

WFC fills a grid so every pair of neighbours obeys adjacency rules you give it
(simple-tiled model). Each cell starts with every tile possible; repeat:
**observe** the undecided cell with the fewest options, **collapse** it to one
tile by weight, then **propagate** — shrink neighbours to tiles still compatible,
spreading until nothing changes. An empty cell is a contradiction: restart (or
backtrack).

```python
DIRS = [(1, 0), (-1, 0), (0, 1), (0, -1)]          # +x, -x, +y, -y

def wfc(W, H, weights, allowed, rng, max_restarts=20):
    """weights: {tile: weight}; allowed[(tile, d)]: tiles that may sit in DIRS[d] of tile."""
    for _ in range(max_restarts):
        cells = [[set(weights) for _ in range(W)] for _ in range(H)]
        failed = False
        # Validate the initial domains too: singleton grids still have adjacency constraints.
        stack = [(x, y) for y in range(H) for x in range(W)]
        while not failed:
            # Propagate: shrink neighbours to tiles some remaining option still allows.
            while stack and not failed:
                cx, cy = stack.pop()
                for d, (dx, dy) in enumerate(DIRS):
                    nx, ny = cx + dx, cy + dy
                    if not (0 <= nx < W and 0 <= ny < H):
                        continue
                    support = set().union(*(allowed[(t, d)] for t in cells[cy][cx]))
                    narrowed = cells[ny][nx] & support
                    if narrowed != cells[ny][nx]:
                        if not narrowed:
                            failed = True                # contradiction: restart
                            break
                        cells[ny][nx] = narrowed
                        stack.append((nx, ny))
            if failed: break
            # Observe only after propagation, including on the first iteration.
            open_cells = [(len(cells[y][x]), x, y) for y in range(H) for x in range(W)
                          if len(cells[y][x]) > 1]
            if not open_cells:
                return [[next(iter(c)) for c in row] for row in cells]
            fewest = min(n for n, _, _ in open_cells)
            _, x, y = rng.choice([c for c in open_cells if c[0] == fewest])
            opts = sorted(cells[y][x])                   # sorted: set order is not stable
            cells[y][x] = {rng.choices(opts, [weights[t] for t in opts])[0]}
            stack = [(x, y)]
    raise RuntimeError("no solution within max_restarts")
```

- Author symmetric rules: if B may sit east of A, A must be allowed west of B.
  Both directed constraints are propagated; conflicting rules can make the grid unsatisfiable.
- Option count is the simplest "entropy"; the weighted Shannon entropy of the
  remaining options is the usual refinement. Either way the grid grows outward
  from the first collapse, so tile **weights** decide the overall mix.
- Pre-collapse fixed cells (border = wall, an entrance tile) and propagate from
  them before the loop to steer layouts.
- WFC guarantees local rules only. Run the connectivity check below on the
  result like any other generator.

## Connectivity validation (do this every time)

Generation can isolate regions. Flood-fill from the spawn; if floor tiles remain
unreached, either discard the map, dig a tunnel to the nearest reached tile, or
keep only the largest region.

```python
def reachable_floor(grid, start):    # assumes a solid wall border (no bounds checks)
    seen, stack = set(), [start]
    while stack:
        x, y = stack.pop()
        if (x, y) in seen or grid[y][x] == 0: continue
        seen.add((x, y))
        stack += [(x+1,y),(x-1,y),(x,y+1),(x,y-1)]
    return seen        # compare len(seen) to total floor count; reconnect the rest
```

Also validate: a path from spawn to exit exists (use A* path finding), the spawn
tile is safe, and key items aren't behind locks they themselves gate.

## Distribution control for loot/spawns

Pure weighted rolls produce streaks (ten commons in a row). Two fixes:

- **Bag / deck**: fill a bag with items in proportion to weights, shuffle, draw
  without replacement, refill when empty. Guarantees the rate over a window.
- **Pity timer**: track rolls since the last rare; once a threshold is passed,
  force or boost the rare's chance. Common in gacha/loot systems.

Keep these in the seeded RNG too, so drop sequences stay reproducible.

---

By gamedev-skills, Apache 2.0 license. Original: https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/87a50afff22be42be0deb8f60c85fac1189794e4/skills/disciplines/procedural-gen Changes: New title and "Use this when" line. Removed or changed parts that need other files, tools or skills.
