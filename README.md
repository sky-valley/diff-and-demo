# Diff & Demo

Pages for the Diff & Demo meetup.

- `index.html`: Ideas (the landing page), prompts for people who are stuck on what to build, a "Draw a card" deck (the printed creative coding prompt cards, in the `DECK` list), plus "Formats to steal" (participation formats with visuals). Images live in `images/`
- `inspiration.html`: Things we wish we'd made, a collage of embedded posts. `/ideas.html` redirects to `/` (see `vercel.json`)
- `memes.html`: Memes, viral posts and formats to remix
- `filters.html`: Filters, the 72 Filter Deck styles with palettes, recipes and copyable shortcuts. Built from `skills/filter-deck/SKILL.md` (also offered as a download); if the skill changes, regenerate the `FILTERS` list from it. Each painting is drawn live in the browser by the Filter Deck code in `filters-deck/` (`FC.render`)

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. Tweet embeds may not load when the file is opened directly from disk.

To add a post, paste its URL into the `TWEETS` list in `inspiration.html` or the `MEMES` list in `memes.html`. X posts are embedded, image URLs show as images, and other links show as link cards.
