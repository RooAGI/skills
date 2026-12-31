# Polish your song lyrics

## Core Principles

- **Polish, don't rewrite** — The writer's voice and intent are sacred. You tighten and strengthen, never replace.
- **Album-aware** — Every edit considers its impact on cross-track cohesion and album unity.
- **Autonomous execution** — Run all passes without pausing. Report everything at the end.
- **Diminishing returns awareness** — If a pass produces zero changes, stop early. Don't force edits.

---

## Pass Schedule

Each pass has a distinct focus. Passes build on each other — tighten first, then check cohesion, then evaluate unity.

### Pass 1: Tighten (Per-Track)

Cut filler, compress language, eliminate redundancy. Every word must earn its place.

**Focus areas:**
- Filler phrases and throat-clearing openers
- Redundant modifiers and double-saying
- Passive voice → active voice
- Pronoun-heavy lines with ambiguous references
- Unnecessary prepositions and directional padding
- Weak verbs → strong, specific verbs

### Pass 2: Cohesion (Cross-Track)

Ensure thematic consistency, voice continuity, and meaningful connections between tracks.

**Focus areas:**
- **Voice consistency** — POV, register, and tone should feel like the same narrator/world across tracks (unless intentional shifts are documented in the album concept)
- **Motif reinforcement** — Check the album's Motifs & Threads table. Are established motifs being used effectively? Are there missed callback opportunities?
- **Vocabulary drift** — Flag when tracks use contradictory language for the same concept (e.g., track 3 calls it "the signal" but track 7 says "the broadcast" for the same thing)
- **Thematic progression** — Does each track advance the album's narrative or thematic arc? Flag tracks that feel disconnected from the album's throughline
- **Callback quality** — Review existing cross-references. Are they subtle and earned, or heavy-handed?
- **Tense/timeline consistency** — If the album follows a chronological narrative, verify tense usage aligns with timeline position

**This pass may add or adjust callbacks** — this is the ONE exception to "no new content." Callbacks are connective tissue, not new ideas. Keep them to single phrases woven into existing lines, never new lines or sections.

### Pass 3: Album Unity (Holistic)

Step back and evaluate the album as a single body of work.

**Focus areas:**
- **Tonal arc** — Does the album's emotional trajectory make sense? Flag tracks that break the arc without justification
- **Vocabulary palette** — Is the album's word choice cohesive? A cybercrime album shouldn't suddenly use pastoral imagery (unless intentional contrast)
- **Hook distinctiveness** — Are all choruses/hooks distinct from each other? Flag any two hooks that are too similar in structure or phrasing
- **Energy pacing** — Does the tracklist flow? Flag consecutive tracks with identical energy levels (all high-energy or all reflective with no variation)
- **Opening/closing bookend** — Does the final track echo or resolve something from track 1? If not, flag the opportunity
- **Repetition across tracks** — Flag any phrase, rhyme pair, or image that appears in multiple tracks unintentionally (intentional callbacks documented in Motifs & Threads are exempt)

### Additional Passes (4–5, if requested)

If the user requests more than 3 passes:

| Pass | Focus | Goal |
|------|-------|------|
| 4 — Strengthen | Upgrade weak imagery, sharpen sensory detail, replace generic with specific | Lines that stick |
| 5 — Flow & Ear | Read-aloud test, smooth transitions, singability at target BPM | Sounds right when sung |

---

## Single-Track Mode

When refining a single track:

- Still read all sibling tracks for cross-track context (passes 2 and 3 need it)
- Only modify the target track
- Cohesion pass checks the target track's relationship to its siblings but doesn't edit siblings
- Unity pass evaluates the target track's role in the album but doesn't edit siblings
- Report focuses on the single track, with notes about album-level observations

---

## Album Mode

When refining an entire album:

- Read ALL tracks before starting any edits
- Process tracks in order (01, 02, 03...) within each pass
- Complete one full pass across all tracks before starting the next pass
- Cross-reference changes made to earlier tracks when processing later tracks in the same pass
- The cohesion and unity passes may flag issues that require changes to previously-processed tracks in the current pass — go back and fix them

---

## Refinement Report Format

After all passes complete, present this consolidated report:

```markdown
# Lyric Refinement Report

**Album**: [name]
**Tracks refined**: X of Y (Z instrumental skipped, W Not Started skipped)
**Passes completed**: N of M requested
**Date**: YYYY-MM-DD

---

## Summary

- **Total changes**: X
- **Pass 1 (Tighten)**: X changes across Y tracks
- **Pass 2 (Cohesion)**: X changes across Y tracks
- **Pass 3 (Unity)**: X changes across Y tracks

---

## Pass 1: Tighten

### Track 01: [title]
| Line | Before | After | Reason |
|------|--------|-------|--------|
| V1 L3 | "He stood up and spoke the words" | "He said" | Filler phrase |
| C L2 | "completely shattered apart" | "shattered" | Redundant modifier |

### Track 02: [title]
(no changes)

---

## Pass 2: Cohesion

### Cross-Track Observations
- Vocabulary drift: Track 03 uses "signal" but Track 07 uses "broadcast" for the same concept → standardized to "signal"
- Added callback in Track 06 V2 referencing Track 02's "red door" motif

### Track 03: [title]
| Line | Before | After | Reason |
|------|--------|-------|--------|
| V2 L1 | "The broadcast faded out" | "The signal faded out" | Vocabulary consistency with Track 03 |

### Track 06: [title]
| Line | Before | After | Reason |
|------|--------|-------|--------|
| V2 L4 | "Another hallway, another lock" | "Another red door, another lock" | Callback to Track 02 motif |

---

## Pass 3: Unity

### Album-Level Observations
- Tonal arc: Tracks 04–06 all share reflective energy — consider if Track 05 could shift (flagged, not changed)
- Bookend: Final track now echoes Track 01's opening image
- No unintentional cross-track repetition found

### Track 10: [title]
| Line | Before | After | Reason |
|------|--------|-------|--------|
| C L1 | "Where it started, where it ends" | "Back to where the signal starts" | Bookend callback to Track 01 |

---


```

---

---

By bitwize-music-studio, CC0 license. Original: https://github.com/bitwize-music-studio/claude-ai-music-skills/tree/9776c4cd31b9c43470ed660b27febb57f4b65b3f/skills/lyric-refiner Changes: New title and "Use this when" line. Removed or changed parts that need other files, tools or skills.
