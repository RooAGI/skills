# Make hits and jumps feel good

Make a working action feel as good as it plays. A footfall sound, a moment of stillness
or a small puff of dust can tell the player exactly when they landed. Keep visual changes
off collision bodies. Hit-stop changes simulation time, so test input and timers too.

## When to use

- A hit, jump, landing, dash, pickup, death or button press works but feels weak.
- Adding or tuning shake, hit-stop, easing, squash and stretch, flash, knockback, number pops.
- Deciding how much juice is enough, and adding reduce-shake and reduce-flash options.

## Workflow

1. **Find the event.** Try the interaction with effects off. Does the input register
   on time? Can the player tell whether it worked? Hook a real state change such as `hit`,
   `landed` or `picked_up`. If the mechanic emits none, add a signal or C# event first
   instead of polling. If prediction or rollback replays it, suppress duplicate cues.
2. **Give each event a tier** (table below) and fire that tier's bundle from one
   `feedback(tier, pos)` call, so the whole game stays proportional. Start with 2-3
   channels and add one at a time until the event reads. A tiny change in pose can do more
   for a jump than a camera shake. Save hit-stop and strong shake for the medium and large tiers.
3. **Ease everything that moves.** Overshoot (`back`) for pops, ease-out for settling,
   ease-in only for anticipation. Keep direct control responsive. During a freeze, shake
   decay and UI tweens run on real time. The frozen pose does not.
4. **Ship accessibility toggles**: shake strength 0-100 %, reduce flashing and reduce camera
   motion (see the recipes below). With all three reduced, and with
   sound muted, the outcome must still read.
5. **Verify headless, then by eye.** Fire the event twice 30 ms apart. Assert that time
   scale is back to its pre-hit value (1.0 in normal play) once the longer stop ends,
   trauma reaches 0 within `1 / decay` real seconds even at time scale 0, and every scale
   tween ends at its rest value. Change scenes mid-effect and check the same values. Then
   ask the user to play and report whether the hit reads, whether anything feels nauseating
   and whether a late input during the freeze registers when play resumes.

## Tiers

| Tier | Trauma | Hit-stop | Particles | Extra | Example events |
|------|:------:|:--------:|:---------:|-------|----------------|
| small | 0.10-0.20 | none | 0-4 | tick SFX | footstep, coin, UI hover |
| medium | 0.30-0.50 | 0.04-0.06 s | 6-12 | flash | normal hit, landing, pickup |
| large | 0.70-1.00 | 0.10-0.15 s | 20-40 | flash, zoom, number | crit, boss hit, death, explosion |

## Patterns

### 1. Screen shake from decaying trauma

Here the camera owns its local rotation and offset. Put follow and look-ahead on
a parent. Disable `ignore_rotation` on the camera to see roll, or leave it on if
the horizon should stay level.

```gdscript
# Godot 4.7–4.8. Measure elapsed time independently of slow motion.
extends Camera2D
@export_range(0.01, 10.0) var decay := 1.2
@export var max_offset := Vector2(12, 8)
@export var max_roll := 0.06
@export_range(0.0, 1.0) var strength := 0.7
var trauma := 0.0
var _t := 0.0
var _last := 0
var _rest: Vector2
var _angle: float

func _enter_tree() -> void:
    _rest = offset
    _angle = rotation

func add_trauma(amount: float) -> void:
    if trauma <= 0.0:
        _last = Time.get_ticks_usec()
    trauma = minf(trauma + maxf(0.0, amount), 1.0)

func _process(_delta: float) -> void:
    if trauma <= 0.0:
        return
    var now := Time.get_ticks_usec()
    var dt := (now - _last) / 1_000_000.0
    _last = now
    trauma = maxf(trauma - decay * dt, 0.0)
    var shake := trauma * trauma * strength
    _t += dt * 30.0
    offset = _rest + max_offset * Vector2(sin(_t * 1.7), sin(_t * 2.3)) * shake
    rotation = _angle + max_roll * shake * sin(_t * 1.1)

func _exit_tree() -> void:
    trauma = 0.0
    offset = _rest
    rotation = _angle
```

Unity: drive `CinemachineBasicMultiChannelPerlin` `AmplitudeGain`/`FrequencyGain` from
`trauma * trauma`, decaying with `Time.unscaledDeltaTime`; for one-off hits use a
`CinemachineImpulseSource` on the hitter and a `CinemachineImpulseListener` on the camera.

### 2. Hit-stop that survives overlapping hits

Use **one owner** for game speed. If a pause menu or slow-motion system already manages
it, add the effect there. These standalone examples keep the slowest speed until the last
deadline and restore the previous speed on exit. A hit during slow motion should never
speed up the game. For multiplayer, consider local visual feedback instead of slowing
the whole simulation.

```gdscript
# Godot 4.7–4.8. Attach once, not to every actor.
extends Node
var _until := 0
var _previous := 1.0

func hit_stop(duration := 0.08, slow := 0.05) -> void:
    if duration <= 0.0 or not is_inside_tree():
        return
    if _until == 0:
        _previous = Engine.time_scale
    _until = maxi(_until, Time.get_ticks_usec() + ceili(duration * 1_000_000))
    Engine.time_scale = minf(Engine.time_scale, maxf(slow, 0.0))

func _process(_delta: float) -> void:
    if _until > 0 and Time.get_ticks_usec() >= _until:
        _restore()

func _restore() -> void:
    if _until > 0:
        Engine.time_scale = _previous
        _until = 0

func _exit_tree() -> void:
    _restore()
```

```csharp
// Unity 6.3. Members of one active MonoBehaviour.
double until;
float previous;

public void HitStop(float duration = 0.08f, float slow = 0.05f) {
    if (!isActiveAndEnabled || duration <= 0f) return;
    if (until == 0) previous = Time.timeScale;
    until = System.Math.Max(until, Time.realtimeSinceStartupAsDouble + duration);
    Time.timeScale = Mathf.Min(Time.timeScale, Mathf.Max(0f, slow));
}

void Update() {
    if (until > 0 && Time.realtimeSinceStartupAsDouble >= until) Restore();
}

void Restore() {
    if (until == 0) return;
    Time.timeScale = previous;
    until = 0;
}

void OnDisable() => Restore();
```

### 3. Squash, stretch and overshoot

```gdscript
# Godot 4.7–4.8. Use on a visual child so collision stays unchanged.
extends Node2D
var _pop: Tween
var _base: Vector2

func pop() -> void:
    if _pop and _pop.is_valid():
        _pop.kill()
    else:
        _base = scale
    scale = _base * Vector2(1.25, 0.8)
    _pop = create_tween()
    _pop.tween_property(self, "scale", _base, 0.18).set_trans(Tween.TRANS_BACK).set_ease(Tween.EASE_OUT)

func _exit_tree() -> void:
    if _pop and _pop.is_valid():
        _pop.kill()
        scale = _base
```

## Gotchas

- **Shaking the body instead of the camera** desyncs collision and aim. Shake the camera offset
  or a visual-only pivot.
- **Random offset every frame** buzzes like static. Use noise or summed sines under a decaying
  trauma value.
- **Hit-stop never ends**: Unity `WaitForSeconds` or a Godot timer without `ignore_time_scale`
  does not advance at time scale 0, and barely at 0.05. Wait in real time.
- **Overlapping hit-stops** (two hits 30 ms apart) let the first timer restore time during the
  second freeze. Share one deadline and restore the speed that was active before the first hit.
- **Shake freezes off-centre during hit-stop** when it decays with scaled delta. Decay with real
  time (Godot `Time.get_ticks_usec()`, Unity `Time.unscaledDeltaTime`).
- **UI and menu tweens crawl during hit-stop.** Godot `Tween.set_ignore_time_scale(true)`; Unity
  coroutines with `Time.unscaledDeltaTime`.
- **Time scale does not slow audio** in Godot or Unity, so a long freeze plays the impact sound
  over a frozen picture. Keep stops short or lower `AudioServer.playback_speed_scale` too.
- **Hit-stop on every frame of a held or multi-hit attack** locks the game. One per impact, and
  skip it on hits that land during an active stop.
- **Juice that never returns to rest** (scale drift, shake that does not decay) stops reading as
  feedback. Snap to the rest value at the end of every effect.
- **Over-juicing routine actions** causes nausea and hides real impacts. Footsteps get the small
  tier or nothing.
- **Feedback that blocks input.** Long freezes and uncancellable animations feel like lag; keep
  freezes under about 0.15 s and buffer input through them.
- **Flashing past the photosensitivity limit.** Large bright flashes must stay at or under three
  per second (WCAG 2.3.1), and a reduce-flashing option should replace them with a tint.

## Recipes for flash, shake and pop

Contents:
1. The trauma model and tuning ranges
2. Easing cheat sheet, plus an eased pop for Unity without a tween package
3. The rest of the feedback menu (flash, knockback, number pop, particles, freeze)
4. Accessibility toggles
5. Per-engine binding summary

Snippets target Godot 4.7–4.8 and Unity 6.3 LTS.

## 1. The trauma model (why shake feels good)

Track a single `trauma` value in `[0, 1]`. Events **add** trauma; it **decays** linearly each
frame. The actual shake amount is `trauma^2` (or `trauma^3`) so:

- small/frequent events barely nudge the screen (low trauma, squared → tiny),
- big events punch hard (high trauma, squared → near full),
- shake **always ends** on its own because trauma decays to 0.

Offset and rotation are `max_* * shake * noise(t)`. Sample a noise function or summed sines
across time — never a fresh `rand()` per frame, which produces a harsh buzz instead of a shake.

```gdscript
# 1D value-noise-ish sampler without an addon: layered sines at incommensurate rates.
func _shake_axis(seed: float, t: float) -> float:
    return 0.6 * sin(t * 11.0 + seed) + 0.4 * sin(t * 23.0 + seed * 2.0)
```

Tunable starting points: `max_offset = (8..16, 6..10) px`, `max_roll = 0.05..0.12 rad`,
`decay = 1.0..1.5` trauma/sec, per-hit trauma `0.15` (light) → `0.8` (heavy).

## 2. Easing cheat sheet — which curve for which job

| Goal | Ease | Godot `Tween` | Notes |
|------|------|---------------|-------|
| UI/element "pop" in | overshoot | `TRANS_BACK`, `EASE_OUT` | shoots past target, settles back |
| Bouncy, lively land | bounce/elastic | `TRANS_ELASTIC`/`TRANS_BOUNCE`, `EASE_OUT` | use sparingly; reads as cartoonish |
| Settle / decelerate | ease-out | `TRANS_CUBIC`/`TRANS_QUAD`, `EASE_OUT` | the default for "comes to rest" |
| Anticipation / wind-up | ease-in | `TRANS_CUBIC`, `EASE_IN` | slow start before a fast action |
| Smooth A→B both ends | ease-in-out | `TRANS_SINE`, `EASE_IN_OUT` | camera moves, menu slides |

Unity 6.3 LTS has no built-in tween library; options in order of preference: `Vector3.SmoothDamp`
for spring-like follow, `Mathf.SmoothStep`/hand-rolled ease in a coroutine, Animator curves,
or a third-party tween package if the project already uses one. Keep the *curve choice* the
same regardless of tool.

```csharp
// Unity 6.3 LTS. Use on a visual child, one component per pop target.
Vector3 rest;
float elapsed;
bool active;
const float Duration = 0.18f;

public void Pop() {
    if (!isActiveAndEnabled) return;
    if (!active) rest = transform.localScale;
    active = true;
    elapsed = 0f;
    transform.localScale = Vector3.Scale(rest, new Vector3(1.25f, 0.8f, 1f));
}

void Update() {
    if (!active) return;
    elapsed += Time.deltaTime;
    if (elapsed >= Duration) { ResetScale(); return; }
    float m = elapsed / Duration - 1f;
    float ease = 1f + 2.70158f * m * m * m + 1.70158f * m * m;
    var squash = Vector3.Scale(rest, new Vector3(1.25f, 0.8f, 1f));
    transform.localScale = Vector3.LerpUnclamped(squash, rest, ease);
}

void ResetScale() {
    if (active) transform.localScale = rest;
    active = false;
}

void OnDisable() => ResetScale();
```

## 3. The rest of the feedback menu

- **Flash:** blend the sprite to white for 1–3 frames on hit, then tween back. Cheap, hugely
  legible. A tint can't do it: Godot `modulate` and Unity `SpriteRenderer.color` multiply, and
  white is already their default. Mix toward white in the shader (Godot 4.7–4.8):

  ```glsl
  shader_type canvas_item;
  // Per node, so enemies sharing this material don't all flash:
  // sprite.set_instance_shader_parameter("flash", 1.0)
  instance uniform float flash : hint_range(0.0, 1.0) = 0.0;

  void fragment() {
      COLOR.rgb = mix(COLOR.rgb, vec3(1.0), flash);
  }
  ```

- **Knockback:** apply an impulse away from the hit normal, clamped and short; keep
  the physics stable. Pair with brief control lockout, not a long one.
- **Number/text pop:** spawn a damage number that rises, fades, and eases out; randomize the
  horizontal drift so stacked hits fan out.
- **Particles:** a short burst at the contact point (sparks, dust, debris). Consider pooling if
  profiling shows frame spikes during bursts.
- **Freeze frame:** the hit-stop in the body; scale duration to importance (0.04 s light →
  0.15 s heavy). Optionally freeze only the attacker+target, not the whole world.
- **Anticipation & follow-through:** a tiny wind-up before a big action and a settle after read
  as weight; this is animation, not code (engine animation skill).
- **Chromatic/vignette/zoom punch:** post-process nudges for big moments; keep brief.

## 4. Accessibility (ship these toggles)

- **Reduce screen shake** (scale trauma output by a 0–100% setting, default ~60–80%).
- **Reduce/disable flashing** (photosensitivity) — replace white flashes with a static tint.
  Even with flashing on, keep any large-area flash at or under three flashes in any one-second
  window ([WCAG 2.3.1](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html)
  general flash threshold; [Xbox Accessibility Guideline 118](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/118),
  Photosensitivity).
- **Reduce camera motion** — cut shake roll and zoom punches.

## 5. Per-engine binding summary

- **Godot 4.7–4.8:** `create_tween()` + `tween_property().set_trans().set_ease()`; `GPUParticles2D/3D`
  one-shot; `Engine.time_scale` with a deadline from `Time.get_ticks_usec()`; shake on `Camera2D.offset`.
- **Unity 6.3 LTS:** coroutines + `SmoothDamp`/curves (or a tween package); `ParticleSystem.Play()`;
  `Time.timeScale` with `Time.realtimeSinceStartupAsDouble`; shake via `CinemachineBasicMultiChannelPerlin`
  amplitude/frequency driven by `trauma^2`, or `CinemachineImpulseSource.GenerateImpulse()` for
  one-off hits.
- **Web (Phaser/Pixi/three):** tween via the engine/library tween; `this.cameras.main.shake()`
  in Phaser; `requestAnimationFrame`-driven eases elsewhere.

---

By gamedev-skills, Apache 2.0 license. Original: https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/87a50afff22be42be0deb8f60c85fac1189794e4/skills/disciplines/game-feel Changes: New title and "Use this when" line. Removed or changed parts that need other files, tools or skills.
