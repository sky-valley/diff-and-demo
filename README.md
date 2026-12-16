# Differ Studio

Pages for Differ Studio (started as the Diff & Demo meetup site).

- `index.html`: Ideas (the landing page), prompts for people who are stuck on what to build, a "Draw a card" deck (the printed creative coding prompt cards, in the `DECK` list), plus "Formats to steal" (participation formats with visuals). Images live in `images/`
- `january.html`: A bit a day, the January 2027 creativity challenge. A door per day opens on its date (London time); the words are the `DAYS` list. Add `?peek` to the URL to open every door early. Pace and "made" ticks are kept in the visitor's browser only
- `january-paper.html`: the same challenge as a 1-bit paper wall calendar (days peel open, today is circled, made days are crossed out). `?today=2027-01-12` pretends it is that date
- `inspiration.html`: Things we wish we'd made, a collage of embedded posts. `/ideas.html` redirects to `/` (see `vercel.json`)
- `memes.html`: Memes, viral posts and formats to remix
- `filters.html`: Filters, the 71 Filter Deck styles with palettes, recipes and copyable shortcuts. Built from `skills/filter-deck/SKILL.md` (also offered as a download); if the skill changes, regenerate the `FILTERS` list from it. Each painting is drawn live in the browser by the Filter Deck code in `filters-deck/` (`FC.render`)

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. Tweet embeds may not load when the file is opened directly from disk.

To add a post, paste its URL into the `TWEETS` list in `inspiration.html` or the `MEMES` list in `memes.html`. X posts are embedded, image URLs show as images, and other links show as link cards.
