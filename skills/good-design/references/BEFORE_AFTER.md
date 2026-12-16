# Before & after: what this skill changes

Six worked examples. Each **before** is what an agent typically produces with no references.
Each **after** is the same brief redone with this skill. Look at the image first, then read
what changed and which rule caused it.

- Images: `before-after/0N-*.jpg` (before on the left, after on the right)
- Source HTML for both versions: `before-after/src/` (plain HTML/CSS/SVG, no dependencies)

The pattern is the same every time: **cut what is generic, keep one idea, make that idea
visible, give it one loud moment, and name the reference you used.**

---

## 01 · Empty state (product UI) — `before-after/01-empty-state.jpg`
**Brief:** "Design the empty state for a projects page."

| Before | After |
|---|---|
| Purple-to-blue gradient, glass card, shadow | Warm off-white page, the app's normal sidebar still visible |
| 🚀✨📁 emoji as illustration | One hand-drawn line ending in a single vermilion dot |
| "Welcome to Your Workspace!" + 40 words of copy | "Nothing here yet." + one short sentence |
| Three buttons (Get Started, Learn More, Watch Tour) | One button: "New project" |

**Rules applied:** quiet structure, one loud moment (§0.2); accent colour is earned, one dot
(§0.7, Nothing); one obvious way (Browser Company); one small crafted detail instead of
decoration (Schiaparelli).
**Say it like this:** "Quiet chrome after Dia, one accent dot after Nothing, one drawn detail
after Schiaparelli."

## 02 · Chart / data viz — `before-after/02-chart.jpg`
**Brief:** "Chart signups vs churn for Jan–Apr."

| Before | After |
|---|---|
| Five series in rainbow colours, legend box, gridlines, gradients, drop shadows | Only the two series the story needs |
| Title says what the chart *is* ("Monthly Metrics Overview") | Headline says what the chart *shows*: "In April, signups ■ overtook churn ■" |
| Legend you have to decode | Colour squares sit inside the sentence; labels sit on the bars |
| Colours chosen per series at random | Vermilion = signups, blue = churn, everywhere, flat |

**Rules applied:** Byrne 1 (colour replaces labels), Byrne 2 (one meaning per colour),
Byrne 3 (glyphs inline in text), §0.1 (one idea, shown literally).

## 03 · Landing hero (brand) — `before-after/03-landing-hero.jpg`
**Brief:** "Hero section for Tidepool, an app that turns messy notes into plans."

| Before | After |
|---|---|
| Purple radial gradient, glass pills, "✨ Now with GPT" badge | One flat sage panel |
| "Revolutionize Your Workflow with AI-Powered Productivity" | "Notes that *tidy* themselves overnight." (says what it does) |
| Small logo in the corner | Wordmark is architecture: huge serif set vertically on the right edge |
| Three feature cards with emoji | One tilted orange "zzz…" sticker carries the wit |
| Gradient CTA "Start Free Trial →" | Plain black CTA "Try it tonight" |

**Rules applied:** JW Anderson (logo as architecture, flat colour panels, sticker), Frenzy
(type is the image), §0.6 (human over polished; no glossy AI look), §0.2.

## 04 · Generative piece — `before-after/04-generative.jpg`
**Brief:** "Make a generative background pattern."

| Before | After |
|---|---|
| 60 random circles, random HSL colours, radial gradients, blur on black | Grid of four primitives: triangle, quarter-circle, square, half-circle |
| No rule; every frame looks like every other "random" sketch | A rule you can read: each shape always has its own colour |
| Infinite palette | Byrne palette: `#E5512F` `#DFA626` `#12385D` `#18190F` on `#E8E2CC` |
| Fills the whole canvas | Empty cells left in (paper around every figure) |

**Rules applied:** Byrne 2, 4, 6; §0.4 (small consistent kit); post studies (constraint
makes it recognisable).
**Code pattern:** `shape → colour` is a fixed map, and randomness picks only *which shape* and
*rotation*. Never randomise colour.

## 05 · Onboarding / explainer — `before-after/05-onboarding.jpg`
**Brief:** "First-run onboarding that explains what Tidepool does."

| Before | After |
|---|---|
| "Step 1 of 4" progress bar | One screen |
| Paragraph + four bullets explaining the AI | Input and output side by side: a messy handwritten note → a tidy plan |
| "Next →" | Caption under five words: "Paste a mess. Get a plan." and "Try with your own note →" |

**Rules applied:** §0.5 (show cause and effect in one view), post study 07 (the whole loop in
one shot), post study 08 (captions under five words), Browser Company (onboarding as a film).

## 06 · Error / 404 page — `before-after/06-error-page.jpg`
**Brief:** "A 404 page with some personality."

| Before | After |
|---|---|
| Yellow-to-pink gradient, 😢 emoji, "Oops! 404" | Deep blue page, one small flat-gold keyhole |
| "Uh-oh! Looks like this page went on vacation! 🏖️" | "This door doesn't open." |
| Five pill links | One link: "Go back to the start" |

**Rules applied:** Schiaparelli (surrealism as one small, exact detail; gold on deep blue;
the keyhole motif), §0.2. Note the gold is **flat**: Schiaparelli's "avoid" list bans fake
gold gradients. An earlier draft of this example used a gradient and was corrected.

---

## The moves, in one list
Use this as a diff checklist when improving any design:

1. **Delete the generic layer**: gradients, glassmorphism, drop shadows, emoji-as-illustration,
   "Revolutionize / Supercharge / AI-powered" copy, badge pills.
2. **Rewrite the headline to say the one idea** (what it does or what the data shows).
3. **Cut to one action.** Secondary links become text links or disappear.
4. **Pick a tiny palette and lock meanings.** One accent, used once; if colour encodes data,
   one colour = one meaning everywhere.
5. **Spend expression once**: one sticker, one drawn line, one keyhole, one huge wordmark.
6. **Show instead of explain**: put input and output in the same frame.
7. **Make the shape the label**: colour the thing; drop legends.
8. **Check the "avoid" lists** of each reference you used, then name the references in your
   hand-off.

## What this skill will not do for you
- It does not replace the product's own design system. If a codebase has tokens and components,
  keep them and apply these rules *within* them.
- It is not a look to copy. Don't paste Byrne's palette onto a fintech app or a Schiaparelli
  keyhole onto every error state. Take the principle that fits the brief.
