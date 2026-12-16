---
name: good-design
description: Our team's visual reference library and definition of "good design", drawn from the FigJam board "Creative Coding visual library" (Nothing, The Browser Company/Arc/Dia, Frenzy, Schiaparelli, JW Anderson and Jonathan Anderson's design ethos, Dior, Margiela, Oliver Byrne's 1847 colour Euclid, and studies of creative-coding posts), with worked before/after examples. Use it before designing, restyling or reviewing any UI, landing page, empty state, error page, chart, brand moment, animation, onboarding, creative-coding piece or generative visual, when choosing palettes, type or motion, or whenever the user mentions the visual library, the board, our references, or one of these brands.
---

# Good design: how to use our visual references

**In one sentence:** before you design anything visual, pick one or two references from this
library, apply their rules, cut everything generic, and say which references you used.

**The visuals are live.** The board lives in Figma: FigJam file `77OH07t5NasiHRMQbCKwtr`
(https://www.figma.com/board/77OH07t5NasiHRMQbCKwtr/Creative-Coding-visual-library). Always look
at the whole board through the Figma connector before you design (step 0 below). It is the source of truth and
has references newer than this file.

Read this file (SKILL.md) top to bottom once. It takes two minutes and tells you exactly what
to open; you never need to read every reference file in full.

## What's in this skill

| File | What it is | When to open it |
|---|---|---|
| `references/BEFORE_AFTER.md` + `references/before-after/*.jpg` | 6 worked examples: default agent output vs. the same brief with this skill | **Always, first.** It shows the standard faster than any rule. |
| `references/DESIGN_REFERENCES.md` | The rules, per reference, each with "in our work" and "avoid" | After picking your references (step 2) |
| Live FigJam board (Figma connector) | **The source of truth** for every visual; may have newer references | **Always**, in step 0 |
| `references/images/*.jpg` | Offline snapshots of each board section (not in every copy; file names are listed in the tables below) | Only when the Figma connector or access is missing |
| `references/before-after/src/*.html` | Plain HTML/CSS/SVG source of every before and after | When you want a code pattern to start from |

## The workflow (do these in order)

### 0. Look at the whole live board, every time
The board is the point of this skill: see all of it, not a sample.
1. Load the Figma tools (`create_session`, `get_figjam`, `get_screenshot`; with ToolSearch if they
   are deferred). Call `create_session` with fileKey `77OH07t5NasiHRMQbCKwtr` first and pass its
   `sessionId` on every later Figma call. Read only: never edit the board.
2. Call `get_figjam` on nodeId `0:1` with `includeImagesOfNodes: false`. The output (~175k
   characters) is too big to return, so it gets saved to a file. Top-level nodes are the lines
   indented two spaces: `grep '^  <' <file>` lists every section, plus loose images and stickies.
3. Call `get_screenshot` on **every** section id from that list, and on any loose top-level image.
   It returns a short-lived URL, not an image: download each PNG (`curl -o`), then view it. New
   sections not in the tables below are new references, and they count. Loose images with no
   section are raw saves: note what they are and use them only if they fit your brief.
4. To keep this affordable, view the sections you didn't pick as contact sheets (four per image,
   for example with Python PIL), and view your one or two chosen sections full size in step 3.
   Big sections shrink a lot at the default size: raise `maxDimension` (e.g. 2048) or screenshot
   a child frame's nodeId to read small text.

If the connector isn't connected or the file won't open, say so in one line, then work from the
written rules in `references/DESIGN_REFERENCES.md` and the before/after examples. Offline
snapshots in `references/images/` exist only in some copies of this skill; use them if they're there.

### 1. Look at the before/after examples
Open `references/BEFORE_AFTER.md`, then view the one or two images in `references/before-after/`
closest to your task (all six if you're unsure; they're quick). This is the quality bar: if your first idea looks like a
"before", start again.

### 2. Pick one or two references for the job
Use this table. Lead with one or two; a third may add one small detail (as in example 01), but mixing four references produces mush. If your task
isn't listed, pick the nearest row and say which one you chose and why.

| Your task | Primary reference | Secondary | Board sections to view (snapshot names; nodeIds in the table at the end) |
|---|---|---|---|
| Product UI, settings, dashboards, empty states | The Browser Company | Nothing | `brand-browser-company-study.jpg`, `brand-nothing-study.jpg` |
| Pricing, checkout, sign-up, forms where people commit | The Browser Company | The product's own brand (see step 4) | `brand-browser-company-study.jpg` |
| Charts, diagrams, data viz, explainers, icon sets | Oliver Byrne's Euclid | Nothing; Inspo research 01 for progress or "journey" diagrams | `coding-byrne-euclid.jpg`, `fashion-inspo-research.jpg` |
| Landing pages, brand, campaigns, marketing | Frenzy | JW Anderson | `brand-frenzy-overview.jpg`, `fashion-jw-anderson-study.jpg` |
| Onboarding, launches, first-run moments | The Browser Company | Post studies 07–08; Inspo research 04 (pick with photos, labels in users' words) | `brand-browser-company-references.jpg`, `coding-post-studies.jpg`, `fashion-inspo-research.jpg` |
| Delight: icons, cursors, 404s, micro-interactions | Schiaparelli | JW Anderson | `fashion-schiaparelli-study.jpg` |
| Generative art, creative coding, backgrounds | Oliver Byrne's Euclid | Creative coding guide + post studies | `coding-byrne-euclid.jpg`, `coding-guide.jpg` |
| Motion, transitions, video explainers | Post studies 03 and 08 | Frenzy 02 | `coding-post-studies.jpg`, `brand-frenzy-02-narration-glitch.jpg` |
| Art direction, concept, "make it feel crafted" | Jonathan Anderson ethos | Schiaparelli | `fashion-jonathan-anderson-ethos.jpg`, `fashion-jonathan-anderson-visual-evidence.jpg` |

### 3. Read the rules and look at the pictures
- In `references/DESIGN_REFERENCES.md`, read only section 0 (applies to everything) and the
  sections for your one or two references, **including their "Avoid" lists**. Skip the rest.
- View the sections listed in the table on the live board (`get_screenshot`, nodeIds at the
  end of this file); only if that fails, open the matching snapshot in `references/images/`. Study composition, colour,
  type and texture, not just the text written on them. If a large image is too small to read,
  crop it first (for example with Python PIL) and view the crop.

### 4. Design: one idea, one loud moment
Write down, before you build:
- **The one idea** in a sentence ("notes that tidy themselves overnight").
- **The one loud moment** (a huge wordmark, a sticker, a keyhole, a coloured word in a headline).
- **The palette**, with what each colour means.

Then build. Apply the moves in this order:
1. Delete the generic layer (gradients, glass, shadows, emoji-as-art, "AI-powered" copy, badge pills).
2. Rewrite the headline so it states the idea, not the category.
3. Cut to one primary action.
4. Lock a tiny palette; one accent used once; if colour carries data, one colour = one meaning.
5. Spend expression once.
6. Show cause and effect instead of explaining it.

**Situations the moves don't settle on their own:**
- **An existing brand always wins.** If the codebase has tokens and components, or the product
  already has a look (from earlier work, or an example here, e.g. Tidepool in example 03), keep
  it and apply these rules within it. References give principles, not a new palette.
- **Comparisons (pricing plans, options):** one primary action per decision. The recommended
  option gets the button; the others get text links. Don't build a feature-comparison grid
  unless the brief asks for one.
- **Money and commitment paths (pricing, checkout, sign-up):** expression goes into type and
  colour only. No stickers, doodles or surprises in the steps where people pay or commit.
- **Missing content:** if the brief gives no copy or data, write short, plausible placeholders
  that fit the idea, and list them as placeholders in your design note.

### 5. Check, then hand off
- **Look at what you made.** Render it and view the image: a browser screenshot, or on macOS
  `qlmanage -t -s 1024 -o <out-dir> page.html` (renders a square PNG of the top of the page).
  Fix overlaps, clipped type and anything that reads as a "before".
- Run the checklist at the end of `DESIGN_REFERENCES.md`.
- Check each chosen reference's "Avoid" list against what you made.
- In your reply, include a short **design note**:

```
References: The Browser Company (primary), Nothing (accent)
Idea: "Nothing here yet" — one calm next step
Loud moment: hand-drawn line ending in one vermilion dot
Cut: gradient, glass card, emoji, two of three buttons, 30 words of copy
Placeholders: none
```

## Common agent mistakes (these are all "befores")
- Purple/blue gradients, glassmorphism, drop shadows by default.
- Emoji used as illustration or as decoration in headings.
- Generic headlines: "Revolutionize", "Supercharge", "All-in-one", "AI-powered".
- Three equal buttons where one would do.
- Rainbow chart colours with a legend; random colours in generative work.
- Several clever things competing in one view.
- Copying a reference's look (Byrne's palette, a JW Anderson wordmark, a keyhole) onto a brief
  it doesn't fit. Take the principle, not the costume. Never copy a brand's logo or wordmark.

## The live board (Figma connector)
- File key `77OH07t5NasiHRMQbCKwtr` (FigJam "Creative Coding visual library")
- https://www.figma.com/board/77OH07t5NasiHRMQbCKwtr/Creative-Coding-visual-library
- `get_screenshot` with a nodeId below for one section; `get_figjam` on `0:1` for the whole board.
- If a node is missing, the board was reorganised: use `get_figjam` on `0:1`, else the local images.
- Sections with no row below (for example `Logos`, `120:39`) are raw saves: glance at them only
  if your task is about logos or wordmarks.

| Section | Offline snapshot (`references/images/`) | Board nodeId |
|---|---|---|
| How agents use this guide (workflow + before/after) | `guide-agent-before-after.jpg` | `254:20` |
| Schiaparelli study + references | `fashion-schiaparelli-study.jpg` | `192:20` |
| Schiaparelli V&A photos | `fashion-schiaparelli-photos.jpg` | `120:55` |
| JW Anderson study + references | `fashion-jw-anderson-study.jpg` | `192:79` |
| JW Anderson website screenshots | `fashion-jw-anderson-site.jpg` | `120:24` |
| Jonathan Anderson · philosophy & ethos | `fashion-jonathan-anderson-ethos.jpg` | `216:20` |
| Jonathan Anderson · visual evidence | `fashion-jonathan-anderson-visual-evidence.jpg` | `219:20` |
| Dior FW 2026 by Jonathan Anderson | `fashion-dior-fw26.jpg` | `120:47` |
| Replica by Maison Margiela | `fashion-replica-margiela.jpg` | `120:20` |
| Loose inspo (unsorted) | `fashion-loose-inspo.jpg` | `186:23` |
| Inspo · research (what each save is, grouped) | `fashion-inspo-research.jpg` | `279:20` |
| Nothing study (palette, type, motifs, rules) | `brand-nothing-study.jpg` | `181:29` |
| Nothing reference images | `brand-nothing-references.jpg` | `183:23` |
| The Browser Company study | `brand-browser-company-study.jpg` | `189:20` |
| The Browser Company references | `brand-browser-company-references.jpg` | `189:103` |
| Dia / Arc screenshots | `brand-browser-company-screenshots.jpg` | `120:28` |
| Frenzy overview | `brand-frenzy-overview.jpg` | `180:28` |
| Frenzy 01 · Type as image | `brand-frenzy-01-type-as-image.jpg` | `176:137` |
| Frenzy 02 · Narration & glitch | `brand-frenzy-02-narration-glitch.jpg` | `176:138` |
| Frenzy 03 · Collage & hand-made | `brand-frenzy-03-collage-handmade.jpg` | `176:139` |
| Frenzy 04 · Daily pack drop | `brand-frenzy-04-daily-pack.jpg` | `180:11` |
| Creative coding guide | `coding-guide.jpg` | `182:23` |
| Post studies (8 posts, key frames) | `coding-post-studies.jpg` | `190:20` |
| Oliver Byrne · Elements of Euclid 1847 | `coding-byrne-euclid.jpg` | `237:20` |

## Keeping this up to date
When the board gets new references: add the rules to `DESIGN_REFERENCES.md`, export the section
into `references/images/` (Figma `get_screenshot`, download, save as JPEG with the same naming
scheme), add a row to the tables above, and add a before/after example if the new reference
changes how a common task should look.
