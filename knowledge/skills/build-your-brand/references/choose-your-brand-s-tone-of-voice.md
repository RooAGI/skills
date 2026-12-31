# Choose your brand's tone of voice

Define how a brand sounds in writing. Document it in a way that anyone (writer, designer, founder, AI assistant) can apply it consistently.

This skill produces a standalone voice document that can either live in the brand style guide or feed into it.

---

## When to use

- Defining brand voice for the first time
- Auditing existing copy for voice consistency
- Training a team, freelancer, or AI assistant on the brand voice
- Refining a voice that exists but is inconsistent across applications
- Adapting voice when a brand evolves (new audience, new positioning)

## Required inputs

- The brand and its positioning
- The audience and what they need to hear
- 5 to 10 examples of existing brand writing (if any)
- 3 to 5 reference brands whose voice resonates with where this brand should go
- Any voice attributes already specified in the brief

---

## The framework: 4 layers

Voice has four layers, stacked. Each layer constrains the one below it.

### Layer 1: Voice attributes

The constants. The personality traits that define how the brand sounds across every context.

Pick 3 to 5 attributes. Pair each with what it is NOT (the failure mode if overdone).

Common attribute pairings (NOT a menu - generate your own):

- Confident, not arrogant
- Direct, not blunt
- Warm, not saccharine
- Witty, not sarcastic
- Smart, not academic
- Honest, not harsh
- Playful, not silly
- Practical, not boring
- Bold, not loud
- Curious, not unfocused

The "not" half is what saves writers from overshooting. "Confident" alone produces swagger. "Confident, not arrogant" tells writers where the line is.

### Layer 2: Tone shifts

Voice is constant. Tone adapts to context.

Map the major contexts the brand writes in. For each, document how voice expresses differently.

Common contexts:

| Context | Tone shift |
|---|---|
| Onboarding | Warmer, more enthusiastic, slightly slower pace |
| Hero / marketing | Confident, signature voice fully on |
| Product copy / UX | Direct, helpful, brief |
| Error messages | Calm, matter-of-fact, no apology theater |
| Success states | Brief celebration, redirect to next action |
| Empty states | Helpful, slightly playful, suggest action |
| 404 / not found | Self-aware, light, points the way home |
| Account deletion / cancellation | Quiet, respectful, no jokes |
| Pricing | Direct, transparent, confidence-inspiring |
| Legal / TOS | Plain language version sits next to the legal version |
| Support / help center | Patient, thorough, no condescension |
| Crisis communication | Calm, factual, accountable |
| Product announcements | Excited but not breathless |
| Email subject lines | Specific, never click-bait |

Voice stays consistent across all of these. Tone is what shifts.

### Layer 3: Vocabulary and grammar

The granular dial settings.

**Vocabulary preferences:**

- Words and phrases the brand uses
- Words and phrases the brand avoids
- Words the brand has redefined (if any) - e.g., a SaaS product calling its features "huddles" instead of "meetings"
- Industry jargon: keep it (signals expertise) or strip it (signals approachability)
- Sentence-opening preferences (some brands lean on imperatives, some on questions, some on statements)

**Grammar and style:**

- Contractions (use them = casual, avoid them = formal)
- Sentence length default (short = punchy, medium = considered, long = literary)
- Punctuation marks favored or avoided (em dash is famously polarizing)
- Pronouns ("we" / "you" / "I")
- Capitalization style (title case, sentence case, all-lowercase deliberate)
- Number formatting (spell out under ten, or always digits)
- Oxford comma (use or skip)
- Active vs passive voice (most brands prefer active)

### Layer 4: Examples and patterns

Voice is taught through examples, not rules. Build a library.

For each major content type, show:

- Bad example (off-voice)
- Good example (on-voice)
- Brief note on what changed

The template owns that list, so there is one list to maintain rather than two that drift apart.

The floor is 15 paired examples. One pair per type in the template clears it. Past 25 the library gets harder to scan than to use, so treat 25 as the practical ceiling, not a hard cap. This is the most-used part of the voice doc in practice.

---

## Workflow

1. **Pick the entry point.** The part "Three ways to define a voice" below has a "Choosing a framework" section that decides this. A brand starting from zero begins with archetypes there, then dimensions, then attributes, and rejoins this workflow at step 2. Everything below assumes copy exists to audit.
2. **Audit existing copy** if it exists. Identify what is on-brand, what is off, what patterns recur.
3. **Layer 1: Voice attributes.** Generate 5 to 8 candidates with "we are X, not Y" framing. Pick 3 to 5.
4. **Layer 2: Tone shifts.** List 8 to 15 contexts the brand writes in. Note the tone shift for each.
5. **Layer 3: Vocabulary and grammar.** Define preferences. Skip default rules unless they actually distinguish the brand.
6. **Layer 4: Examples.** Build the paired-example library against the template's content-type list, to the floor stated in the Layer 4 section above.
7. **Stress-test.** Pick a fresh writing brief and apply the voice doc. Score the result with the stress test in The part "Three ways to define a voice" below: 1 to 5 against each attribute, and anything scoring below 3 on any attribute is off-voice. Below 3 means the doc is incomplete, not that the copy needs another pass.

9. **Distribute.** Voice docs only work if they get used. Make the doc easy to reference inline (link to it from CMS templates, brief templates, AI assistant prompts).

---

## Failure patterns

- **Generic attributes ("friendly, professional, approachable").** Every brand says this. Means nothing. Pick attributes that genuinely distinguish.
- **No "we are NOT" pairings.** Without the rejection, attributes drift toward extremes.
- **Voice doc with no examples.** Rules without examples cannot be applied.
- **Examples that are obviously bad and obviously good.** Real voice work shows nuanced shifts, not cartoonish before/after.
- **Skipping tone shifts.** Treating voice as one-size-fits-all leads to a brand that sounds wrong in error states or legal contexts.
- **Documenting aspirational voice.** If the brand does not actually sound this way today and has no plan to shift, the doc is fiction.
- **Voice without distribution.** A perfect doc that no one references is worth nothing.

---

## Output format

Default output is a markdown document at `voice.md` in the brand folder. Sections:

1. Voice attributes (with we-are-not pairings)
2. Tone shifts by context
3. Vocabulary preferences
4. Grammar and style rules
5. Paired examples library (the most-used section)
6. Anti-patterns (specific phrases or constructions to avoid)
7. References (the brands and writers we are inspired by)

---



## Three ways to define a voice

Three established frameworks for thinking about brand voice. Each emphasizes a different layer. Mix and match. None is "right." Each is a tool.

---

## Framework 1: The "We are X, not Y" approach

The most pragmatic framework. Start here if you have not done voice work before.

### How it works

Pick 3 to 5 voice attributes. For each, name what the attribute is NOT. The pairing is the framework.

```
We are confident, not arrogant.
We are direct, not blunt.
We are warm, not saccharine.
We are smart, not academic.
```

### Why the "not Y" matters

Single-word attributes are aspirational. They float. Without a counterweight, writers (and AI assistants) overshoot.

- "Confident" alone = swagger, bravado, dismissiveness
- "Direct" alone = curtness, coldness, rudeness
- "Warm" alone = mushy, performative, over-friendly
- "Smart" alone = jargon-heavy, exclusionary

Each "not Y" tells the writer where the line is. It is the guardrail.

### Picking attributes

Avoid generic words every brand claims. "Friendly," "professional," "approachable," "trustworthy," "innovative" are filler. They do not distinguish.

Better attributes are specific enough to make some other brand a bad fit. If you can imagine your competitor saying the same word, the word is too generic.

A good list:
- Distinctive (no other brand in your category would put it the same way)
- Honest (you actually sound this way, or are committed to)
- Useful (writers can apply it to a real piece of copy)
- Limited (3 to 5 attributes; 8+ becomes unworkable)

### Stress test

Take a recent piece of copy. Score it 1 to 5 against each attribute. If it scores below 3 on any, the copy is off-voice. If it scores 5 across the board, the attributes might be too generous.

Apply the test to a competitor's copy. If their copy scores high on your attributes, the attributes are not distinctive enough.

---

## Framework 2: The Nielsen Norman 4 dimensions

Nielsen Norman Group introduced a model that treats voice as four sliders rather than a list of adjectives.

### The 4 sliders

**1. Funny vs serious**
Where on the spectrum from playful to earnest does the brand sit?

- Far funny: jokes are signature, even in support content
- Mid: occasional wit, mostly straightforward
- Far serious: humor is rare and only when context invites it

**2. Formal vs casual**
How structured and decorous is the writing?

- Far formal: full sentences, correct grammar, no contractions, professional register
- Mid: standard professional, occasional contractions
- Far casual: contractions, fragments, conversational rhythms, slang where appropriate

**3. Respectful vs irreverent**
Does the brand treat its audience and category with deference, or does it poke fun?

- Far respectful: customers are addressed with care, category is treated with seriousness
- Mid: respectful default, willing to be playful at edges
- Far irreverent: category cliches get punctured, the brand is willing to mock conventions (its own and competitors')

**4. Matter-of-fact vs enthusiastic**
What is the energy level?

- Far matter-of-fact: calm, even, measured
- Mid: warm but not effusive
- Far enthusiastic: animated, expressive, energetic

### How to use

Plot the brand on each of the four. The position is the brand's voice signature.

Example:
- Funny vs serious: 30 (mostly serious, occasional dryness)
- Formal vs casual: 70 (mostly casual, contractions standard)
- Respectful vs irreverent: 40 (respectful default, willing to be playful)
- Matter-of-fact vs enthusiastic: 50 (warm but measured)

This produces a recognizable signature distinct from competitors plotted on the same axes.

### Why this framework

It forces choices. Adjective lists let you claim "warm AND professional AND witty AND smart." The dimensions force you to commit to a position, which is what voice actually is.

### When to use it

Best as a complement to the "We are X, not Y" approach. Use the dimensions to plot the brand. Use the attributes to give writers actionable language.

---

## Framework 3: Brand archetypes (the Jung-derived model)

A model from depth psychology, applied to brands by Margaret Mark and Carol Pearson. Twelve archetypes, each with a recognizable voice pattern.

### The 12 archetypes

| Archetype | Voice signature | Example brands (illustrative, not endorsements) |
|---|---|---|
| Innocent | Pure, optimistic, simple | Wholesome consumer brands, family-oriented |
| Sage | Wise, considered, knowledgeable | Educational publishers, research institutions |
| Explorer | Adventurous, free, restless | Outdoor brands, travel platforms |
| Outlaw | Rebellious, defiant, anti-establishment | Disruptors, challenger brands |
| Magician | Visionary, transformative, mystical | Tech that "changes everything" |
| Hero | Brave, decisive, achievement-oriented | Athletic brands, ambitious tools |
| Lover | Sensual, intimate, devoted | Premium consumer goods, luxury |
| Jester | Playful, irreverent, lighthearted | Entertainment, fast food, fun-first |
| Everyman | Down-to-earth, relatable, fair | Mass market, "for everyone" |
| Caregiver | Compassionate, generous, protective | Healthcare, family services |
| Ruler | Authoritative, sophisticated, in-control | Premium brands, enterprise |
| Creator | Imaginative, expressive, original | Creative tools, artistic brands |

### How to use

Pick a primary archetype. Optionally a secondary. The combination is the voice signature.

A brand might be primary Sage with secondary Caregiver. That voice is wise + protective. It would write differently than a Sage + Outlaw (wise + defiant).

### Strengths

- Forces a clear voice character rather than a list of adjectives
- The archetypes are recognizable, which helps writers visualize the voice
- Distinguishes brands that might otherwise sound similar

### Weaknesses

- Some archetypes are dated or culturally specific
- "Pick one" is harder than it sounds; brands often span 2 or 3
- Easy to pick aspirational archetypes the brand does not actually live

### When to use it

When the brand has a distinctive personality you want to crystallize. Less useful for utilitarian or category-defining brands.

---

## Combining frameworks

The three frameworks are not mutually exclusive. They emphasize different layers.

A useful combination:

1. **Archetype** for the high-level character
2. **NN/g dimensions** for the calibration
3. **"We are X, not Y" attributes** for the daily writing guardrails

Example for a fictional brand:

- **Archetype:** Sage (primary) + Everyman (secondary)
- **Dimensions:** 30 funny / 60 casual / 50 respectful / 40 enthusiastic
- **Attributes:**
  - Knowledgeable, not academic
  - Plain-spoken, not basic
  - Honest, not harsh
  - Patient, not condescending

Each layer adds resolution. The archetype gives character. The dimensions give calibration. The attributes give writers the daily tool.

---

## Choosing a framework

If you have done voice work before and know what you want, the "We are X, not Y" approach alone is enough.

If the brand voice is undefined and you need to start from zero, begin with archetypes (high-level character), move to dimensions (calibration), then derive attributes (daily guardrails).

If voice work has been done but is too vague, the dimensions framework is the best clarifier.

If voice has been documented but writers do not know how to apply it, the attributes framework is the missing piece.

The frameworks are tools. The output of voice work is consistent writing across the brand. If the writing is consistent, the framework worked. If it is not, no framework is the right one yet.

---

By rampstackco, MIT license. Original: https://github.com/rampstackco/claude-skills/tree/9d281db6e7a5c4a0084ba89c91633a07f5f7e42b/skills/brand-voice Changes: New title and "Use this when" line. Removed or changed parts that need other files, tools or skills.
