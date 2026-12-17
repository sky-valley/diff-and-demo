# Differ Studio

Pages for Differ Studio (started as the Diff & Demo meetup site).

- `index.html`: Ideas (the landing page), prompts for people who are stuck on what to build, a "Draw a card" deck (the printed creative coding prompt cards, in the `DECK` list), plus "Formats to steal" (participation formats with visuals). Images live in `images/`
- `abitaday.html` (served at /abitaday; /bitnuary and /january redirect there): A bit a day, the January 2027 creativity challenge. A word per day (London time); the words are the `DAYS` list. Add `?peek` to the URL to press every day. Pace and "made" ticks are kept in the visitor's browser only
- `inspiration.html`: Things we wish we'd made, a collage of embedded posts. `/ideas.html` redirects to `/` (see `vercel.json`)
- `memes.html`: Memes, viral posts and formats to remix
- `filters.html`: Filters, the 71 Filter Deck styles with palettes, recipes and copyable shortcuts. Built from `skills/filter-deck/SKILL.md` (also offered as a download); if the skill changes, regenerate the `FILTERS` list from it. Each painting is drawn live in the browser by the Filter Deck code in `filters-deck/` (`FC.render`)

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. Tweet embeds may not load when the file is opened directly from disk.

To add a post, paste its URL into the `TWEETS` list in `inspiration.html` or the `MEMES` list in `memes.html`. X posts are embedded, image URLs show as images, and other links show as link cards.

## Skills

- `skills/filter-deck/`: the Filter Deck skill behind `filters.html`
- `skills/good-design/`: our team's definition of "good design", built on the FigJam board "Creative Coding visual library". It looks at the whole board live through Figma every time, then applies per-reference rules and six worked before/after examples

To use the good-design skill in Claude Code, copy the folder into your personal skills:

```bash
cp -R skills/good-design ~/.claude/skills/
```

It then loads in every project; ask Claude to "use the good-design skill" or just ask for a design. For the live visuals you need the Figma connector turned on in Claude. The board is open to anyone with its link, so no access request is needed: https://www.figma.com/board/77OH07t5NasiHRMQbCKwtr/Creative-Coding-visual-library. Without the connector, the skill falls back to its written rules.
