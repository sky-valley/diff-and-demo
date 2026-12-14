---
name: filter-deck
description: Restyle a coding project's visuals with one of 71 named filters from the Differ Filter Deck (riso, cut paper, 8-bit, blueprint and more). Use when someone types a filter shortcut like /riso or "filter: 8-bit", names a card number, or asks to stylize, restyle or re-skin a bit, page, canvas or component.
---

# Filter Deck

The Filter Deck is a set of 71 visual styles. Each one is a recipe: a starting palette, a handful of marks, a way of building the picture, and things to avoid. A filter changes how a project looks. It never changes what the project does.

## Shortcuts

People pick a filter in any of these ways:

- the slug, as printed on the back of the card: `/riso`, `/cut-paper`, `/8-bit`
- the card number: `filter 56`
- the name, loosely: "make it look like a blueprint"
- `/filter` on its own: show the list below as names only, grouped as they appear, and ask which one
- `/filter surprise`: pick one that suits the project and say which you picked and why, in one line
- two slugs joined with `+` (`/riso+typewriter`): take palette and texture from the first, line and type from the second

If the name is close to more than one filter, pick the closest and say which.

## Clean up first

A filter laid over a messy base stays messy. Before applying one, strip the default look that generated code tends to carry, so the filter starts from a plain, honest version of the project. This pass removes decoration only. It never touches what the project does, its layout, or the creator's words.

- Take out decoration with no job: gradient backgrounds and gradient text, glows, glass blur, drop shadows stacked on everything, sparkles, floating blobs, borders and frames round things that need none.
- Flatten the wrappers. A card inside a card inside a card becomes one surface. Remove pills, badges and dividers that label nothing.
- Replace emoji used as icons or bullets with a plain shape or a word. Leave emoji the creator wrote as content.
- Bring type down to one or two families and a few sizes. Drop all-caps eyebrow labels, letter-spaced filler and centred body text that only exists to look designed.
- Quiet the motion. Keep movement that answers a touch or shows a change. Remove hover lifts, pulsing, bouncing and entrance animations on everything.
- Even out the spacing and corner radii to a small set, so the filter has one rhythm to restyle.
- Delete the dead weight: unused styles, duplicated rules, commented-out blocks, leftover placeholder images and lorem text.
- Leave the copy alone. If there is filler text (a tagline that says nothing, a footer claim), name it in the final line and let the creator decide.

Keep anything the creator clearly chose on purpose, and anything the picked filter wants anyway (a glow under `/neon`, a frame under `/polaroid`). If the project is already plain, skip the pass. If the person says to keep the base as it is, skip it too.


## How to apply a filter

1. Look at the project first and do the clean-up pass above. Find where its look is decided: CSS variables, a theme object, canvas or SVG drawing code, shaders, fonts, image assets.
2. Keep the content, layout, interactions and accessibility as they are. Change colour, texture, line, shape language, type and motion feel.
3. Start from the filter's palette. Map roles onto it first (background, ink, accent, muted) and let it set the mood. It is a starting point, not a limit: keep colours the project needs (a brand colour, status colours, data series, the creator's own pick) and add others when the piece asks for them, tuned to sit with the palette in saturation and temperature. Where a recipe counts its inks (one ink, two inks, four greens), the count is the style, so swap the hues freely and keep the count. Check that text still has enough contrast.
4. Build the texture in code, the way the recipe describes: grain from noise, off-register by offsetting layers, dither with a Bayer matrix, hand wobble by jittering points. Do not fetch images or add dependencies for it.
5. Follow "Avoid" as strictly as the recipe. Most of a style's character is in what it leaves out.
6. For a drawing or generative piece, re-draw the subject the way that style would see it. Do not lay a texture over the old picture.
7. For an interface, style the surfaces, borders, buttons and type. Keep controls recognisable and hit areas the same size.
8. Put the style in one place (a theme block, a `filter` object, a single stylesheet section) so the next filter can replace it cleanly. If a filter is already applied, remove it before applying the new one.
9. Finish with one line: which filter, the two or three changes that carry it, and what the clean-up removed.

## Rules that keep a filtered project good

These came from testing filters on real bits. They matter more than any single recipe.

- Keep what colours meant. If two things were different colours for a reason (a sun and a flower, a winner and the rest, an error), they must still read as different. When the style has few inks, tell them apart with tone, pattern, outline or size.
- Keep text on calm ground. Never run grain, stripes, dither or hatching behind words or numbers. Give a label a plain patch of the paper colour, or move the texture beside it.
- Show state in the style's own marks. Selected, pressed, focused, disabled and winning must stay obvious. If the recipe forbids fills or extra colours, use what it has: a heavier or double line, hatching, a full tone against a half tone, an inverted block.
- Leave the valley's props behind. Cottages, sheep, a plane, a hero, hearts and a score belong to the card's painting. Bring over only what the project already has a use for.
- Read sizes as proportions. "72 pixels square", "thirty lines" and "36 tiles" describe the card. Keep the coarseness, scaled to the project's own canvas.
- Use type the device already has: a monospace, serif or system stack that suits the style, set in the filter's manner (case, spacing, weight). Fields stay at 16px or larger.
- Make texture once. Build grain, dither or paper into an offscreen canvas or a CSS background and reuse it. Never recompute per-pixel noise on every animation frame.
- Look at the result at phone size before finishing. Check every screen and state the project has, and fix anything that became harder to read or tap than before.

If the person asks for a light touch ("a hint of riso"), change palette and type only and leave shapes and layout marks alone. By default apply the filter fully.

Each filter below was first written as a painting of one scene, a sun in the notch of a valley. Read "Recipe" as the method and carry the method over to the project's own subject. Ignore the valley unless the project has one.

## The filters

### 01 · Riso · `/riso`
- Palette: #ff48b0 #0078bf #f4efe4
- Marks: two inks, overprint, off-register, riso grain, paper white
- Recipe: Print it in two riso inks, fluoro pink and blue. Let them overprint where they meet, nudge each layer a pixel or two off-register, build tone from coarse grain, and leave the paper as the only white.
- Avoid: smooth gradients, pure white, drop shadows

### 02 · Screen Print · `/screen-print`
- Palette: #c97a55 #4f6f82 #ecd2ad #d98b3a #f2e9da
- Marks: colour blocks, muted, off-register, flat ink, no neon
- Recipe: Pull it as a two-screen print: big flat blocks of muted terracotta and slate, a little off-register so the paper peeks through, and one warm accent for the light.
- Avoid: neon, gradients, all-over texture

### 03 · Overprint · `/overprint`
- Palette: #1f2a5a #f0745a #b9a3d6 #f4eee3
- Marks: three inks, navy, coral, lilac, overlap
- Recipe: Print it in three riso inks, navy, coral and lilac, and plan where they overlap so the mixes make new colours. Shift one layer slightly off-register.
- Avoid: a fourth ink, black, neon

### 04 · Woodcut · `/woodcut`
- Palette: #1a1613 #efe7d4
- Marks: one ink, carve, gouge, line weight, warm paper
- Recipe: Carve it: one dark ink on warm paper, with tone made only from the thickness of parallel cut lines that follow the form. Leave the gouge marks rough.
- Avoid: grey, computer hatching, a second ink

### 05 · Linocut · `/linocut`
- Palette: #e9a24a #c4532f #2f3b3a #f2e8d5
- Marks: reduction, three colours, gouge marks, flat ink, carved
- Recipe: Cut it as a reduction linocut: print the lightest colour first, carve, print the next, carve again. Three flat colours, and leave the gouge marks showing in every layer.
- Avoid: gradients, outlines, more than three inks

### 06 · Cut Paper · `/cut-paper`
- Palette: #f29a38 #77a565 #2d6b5f #f4ecdc
- Marks: paper, scissors, flat, layers, uneven edge
- Recipe: Make it from cut paper: flat coloured pieces with slightly uneven scissor edges, layered but lying flat. Let the paper grain show, and keep every shape simple enough to cut.
- Avoid: cast shadows, gradients, fine detail

### 07 · Collage · `/collage`
- After: paper collage, 1910s–
- Palette: #9cc0d8 #f0c9a0 #e8572e #8faa6a #2f4f3f
- Marks: torn paper, white edges, found patterns, layered, tape
- Recipe: Tear the sky, sun and hills from different printed papers and glue them down slightly crooked, so a white torn edge shows round each piece.
- Avoid: clean cuts, one paper for everything, perfect alignment

### 08 · Blind Emboss · `/blind-emboss`
- Palette: #f5efe4 #d9cdb8 #ffffff
- Marks: no ink, relief, pressed, shadow, paper only
- Recipe: Use no ink at all. Press the shapes into the paper so only the raised edges and their soft shadows draw the picture.
- Avoid: any colour, outlines drawn on, deep shadows

### 09 · Machine Sketch · `/machine-sketch`
- Palette: #2a2824 #d97757 #f2d6ca #f4f1e8
- Marks: wobble, clay wash, hatching, cross-hatch, dotted paper
- Recipe: Redraw it as a quick hand sketch: a dark ink line that wobbles a little, a pale clay wash, clay-orange diagonal hatching, and cross-hatching only for the darkest parts. Dotted paper behind.
- Avoid: perfect geometry, gradients, a second hatch colour

### 10 · Pencil Bloom · `/pencil-bloom`
- Palette: #3a281e #f0806a #f2b84b #8fbf7a
- Marks: dark ground, pencil, short strokes, bloom, marigold
- Recipe: Start on a dark brown ground and draw the light in with coloured pencil: short strokes of coral, marigold and sage, packed tightest where it is brightest. Let the dark show between strokes.
- Avoid: black, smooth fills, outlines

### 11 · Pencil Doodle · `/pencil-doodle`
- Palette: #e2683c #f2a03d #3f6e4e #4d79a8 #f6f0e4
- Marks: doodle, coloured pencil, loose outline, scribble fill, light paper
- Recipe: Doodle it in coloured pencil on light paper: loose outlines drawn twice, a quick scribble fill in only one or two shapes, and plenty of paper left bare.
- Avoid: shading everything, black outlines, rulers

### 12 · Charcoal · `/charcoal`
- Palette: #221e1b #6d655c #c8beb0 #ece4d4
- Marks: toothy paper, smudge, sun left as paper, dark cloud, hard ridge line
- Recipe: Draw it in charcoal on toothy paper: block the hills in with the side of the stick, smudge dark cloud into the sky, and leave the sun as a clean disc of bare paper inside the cloud. One hard line along each ridge.
- Avoid: rays, clean edges, colour

### 13 · Soft Pastel · `/soft-pastel`
- Palette: #e9a88f #fbe6a8 #a8735f #6f8a63 #d8c3a5
- Marks: pastel, toned paper, chalky, side strokes, tooth
- Recipe: Draw it in soft pastel on toned paper. Use the side of the stick in short strokes, let the paper tooth break up every colour, and keep the brightest light for last.
- Avoid: blending to smooth, white paper, outlines

### 14 · Gouache · `/gouache`
- Palette: #cf8467 #f4d27a #8c8f5d #47604a #5f7f8c
- Marks: opaque, matte, dry brush, flat shapes, dusk
- Recipe: Paint it in gouache: opaque, matte, flat shapes, each laid in one coat with a dry-brush edge and visible strokes. Paint light on top of dark.
- Avoid: transparent washes, gloss, outlines

### 15 · Painted Wash · `/painted-wash`
- Palette: #6a80b8 #e9a28a #8f80a8 #4f7a5a #f7f2e6
- Marks: wet in wet, reserved white, bloom, granulation, dried edge
- Recipe: Paint it in real watercolour: drop a wet sky in around the sun and leave the sun as bare paper. Let one patch dry back into a bloom, let the hill pigment granulate, and keep the hard edge where each wash dried.
- Avoid: white paint, outlines, flat fills

### 16 · Ink Wash · `/ink-wash`
- Palette: #1f1d1c #8b8680 #f4efe3 #b8402e
- Marks: brush ink, dilution, one ink, empty space, seal
- Recipe: Paint it in one ink at three strengths: pale for far away, dark for near. Leave most of the paper empty and add one small red seal.
- Avoid: outlines, colour washes, filling the frame

### 17 · Silhouette · `/silhouette`
- Palette: #1c1a1a #f3ead8
- Marks: paper cut, one black, silhouette, cream, scissors
- Recipe: Cut it from one sheet of black paper and lay it on cream. Only edges carry the picture: no tone, no colour, just shapes and the gaps between them.
- Avoid: grey, a second colour, inner detail

### 18 · Pigment Wall · `/pigment-wall`
- Palette: #26468f #2f8a63 #c93a24 #c9a33a #f3efe6
- Marks: plaster, ochre, vermilion, terre verte, ultramarine
- Recipe: Use only pigments with a history: ultramarine, terre verte, vermilion and ochre on chalky plaster. Flat, matte fields with hand-brushed edges and a little speckle in the wall.
- Avoid: neon, gloss, perfect digital fills

### 19 · Warm Film · `/warm-film`
- Palette: #3b2418 #c8794a #e9c48d #f5ead6
- Marks: grain, halation, amber, vignette, lifted blacks
- Recipe: Develop it like warm film: lifted blacks, a soft amber cast, red halation around the brightest light, a gentle vignette and fine grain. It should feel like an afternoon, not an effect.
- Avoid: teal and orange, heavy blur, fake scratches

### 20 · Light Leak · `/light-leak`
- Palette: #f08a3c #f7c67a #6f8f5a #efe6d4
- Marks: leak, edge glow, amber, soft green, film
- Recipe: Shoot it on a camera that leaks. A soft amber glow comes in from one edge and washes out that corner, lifting the colours where it lands. Keep the rest of the frame calm.
- Avoid: lens flare, rainbows, a glow in the centre

### 21 · Darkroom · `/darkroom`
- Palette: #1d1916 #5b5148 #b9ae9f #f2ece0
- Marks: black and white, warm grey, grain, paper border, photobooth
- Recipe: Print it like a photobooth strip from a real darkroom: warm black and white, deep but soft blacks, fine even grain, and a cream paper border with rounded corners.
- Avoid: cold grey, heavy vignette, fake scratches

### 22 · Cyanotype · `/cyanotype`
- Palette: #10294f #1f4b85 #7f9fc4 #f3ede0
- Marks: sun print, prussian blue, brushed edge, one colour, paper
- Recipe: Print it with sunlight in Prussian blue. One colour from deep blue to paper white, a hand-brushed edge where the coating stops, and a few stray brush marks.
- Avoid: a second colour, clean edges, gradients added on top

### 23 · Albumen · `/albumen`
- After: landscape photography, 1860s
- Palette: #24140a #5e3a20 #a8784a #e4cfa8 #f6ecd6
- Marks: sepia, blown-out sky, aerial haze, foxing, long exposure
- Recipe: Make it an 1860s albumen print: the sky blown out to blank cream, each ridge paler with distance, deep warm browns in front, a little foxing, a tiny figure for scale.
- Avoid: a mount or border, clouds, cool tones

### 24 · Polaroid · `/polaroid`
- After: instant film, 1970s
- Palette: #fbf9f4 #a8c4d6 #96a070 #4e6240 #d9cdb6
- Marks: white frame, faded colour, tilted, instant photo, on a table
- Recipe: Make it an instant photo: a soft, slightly faded picture inside a white frame with a thick bottom edge, tilted a little on a table.
- Avoid: sharp detail, saturated colour, straight placement

### 25 · Stitched · `/stitched`
- Palette: #e0a83c #b5b27a #6f8a52 #3f5f42 #ece3cf
- Marks: satin stitch, french knots, cottage, sheep, needle left in
- Recipe: Embroider it onto linen, edge to edge, and hide small things in it: a satin sun with back-stitched rays, a cottage with smoke, sheep in french knots, a fence, a running-stitch path, fly-stitch birds, lazy-daisy flowers, the needle left in.
- Avoid: a hoop or frame, smooth fills, printed texture

### 26 · Cross-stitch · `/cross-stitch`
- Palette: #e8b9a0 #e9a136 #b05a3a #557a4c #4a6f95
- Marks: cross-stitch, aida, one X per square, thread, sampler
- Recipe: Stitch it on aida cloth: one X per square, a single thread colour per square, and the bare cloth left showing where it is lightest.
- Avoid: half stitches, shading, more than six threads

### 27 · Patchwork · `/patchwork`
- Palette: #e7b8a6 #e8a33c #c66a4a #5f7f55 #5a7ea0
- Marks: quilt, triangles, patches, prints, quilting stitch
- Recipe: Piece it as a quilt: half-square triangles, each cut from a fabric close to the colour underneath, a few with small prints, and a running quilting stitch over the seams.
- Avoid: curves, gradients, busy prints

### 28 · Mosaic · `/mosaic`
- Palette: #e7c89a #e08a2e #b5643c #4f6e55 #3f6a86
- Marks: tesserae, grout, hand-cut, tile, offset rows
- Recipe: Set it in hand-cut tiles: small, slightly uneven squares in offset rows, a warm grout line between each, and two or three close shades per colour so the surface shimmers.
- Avoid: perfect pixels, a black grout, gloss

### 29 · Stained Glass · `/stained-glass`
- After: copper-foil glass panels
- Palette: #1f5fd0 #f39a1a #e3261c #2f8a2c #86d02a #7a4a22
- Marks: hammered clear glass, copper foil, feather cuts, leaf cuts, glass nuggets
- Recipe: Make it a copper-foil panel hanging in a window: hammered clear glass with the garden blurred behind, the far hills in long feather-cut blues, leaf-cut greens in front, an amber sun ringed with red glass nuggets, and a bevelled clear border.
- Avoid: black leading, pictures painted on the glass, flat colour

### 30 · Blue and White Tile · `/blue-and-white-tile`
- After: Talavera and azulejo tiles, Puebla and Lisbon
- Palette: #1f3aa0 #16267a #f6f1e2 #d9d2bf
- Marks: 6 x 6 tiles, one cobalt, six motifs, ridge tiles cut corner to corner, sun on four tiles
- Recipe: Lay it as a wall of 36 hand-painted tiles in one cobalt on cream. Sky tiles are blue on cream, hill tiles are cream on blue, and the tiles along the ridge are split corner to corner so the seams draw the V. Paint the sun as one rosette shared by four tiles in the notch. Build every motif from the same petal shape.
- Avoid: a second colour, perspective, a drawn landscape, grout thicker than a hair

### 31 · Ukiyo-e · `/ukiyo-e`
- After: Hokusai and Hiroshige, 1830s to 1850s
- Palette: #2f4f7a #d9452f #6f8f7a #33504a #f1e6cf
- Marks: woodblock, bokashi, key line, flat colour, Prussian blue
- Recipe: Print it as a Japanese woodblock: a key line in dark ink, flat colours from separate blocks, and a bokashi sky that fades from deep blue at the top edge. Add a small red cartouche.
- Avoid: shading, gradients except the bokashi, black fills

### 32 · Turner Haze · `/turner-haze`
- After: Turner, Norham Castle, Sunrise, c. 1845
- Palette: #f8d696 #e9b86a #a87a4a #7a5a3a
- Marks: thin washes, lemon light, blue stain, no edges, one small animal
- Recipe: Paint almost nothing: thin washes of lemon, pale blue and ochre on a cream ground, the hills only a blue stain, the sun a paler patch with light falling down the notch. No edges anywhere, and one small dark animal for scale.
- Avoid: outlines, detail, saturated colour

### 33 · Impression · `/impression`
- After: Monet, Valley of the Creuse, Sunset, 1889
- Palette: #44589c #a878a2 #f5ae66 #fbe094 #3e2a52 #8a9a54
- Marks: violet to gold sky, dark flecked hills, comma strokes, broken colour, no black
- Recipe: Paint the light after Monet's Creuse valley at sunset: a sky running violet to rose to gold, a small pale sun low in the notch, dark hills flecked with blue, crimson, green and orange. Use short comma strokes of broken colour and no black.
- Avoid: outlines, smooth blending, black

### 34 · City Pop · `/city-pop`
- After: Hiroshi Nagai record sleeves, 1980s
- Palette: #1a1466 #a03cc2 #ee62ae #ffd81e #2b52cf #0e1040
- Marks: airbrushed dusk sky, film grain, flat sea, city as dots of light, window-grid towers, palm silhouettes
- Recipe: Paint it as a 1980s city pop record sleeve at dusk: one airbrushed sky from indigo overhead to pink on the horizon, a flat yellow sun half set, one flat band of sea, and the city as thousands of small dots of light with a few dark towers gridded in lit windows. Stand two tall palms against the sky as crisp silhouettes. Finish with a fine grain over everything, coarsest in the sky, like a printed sleeve.
- Avoid: outlines, soft glows, reflections in the water, a clean digital finish

### 35 · Impasto · `/impasto`
- After: Van Gogh, The Starry Night, 1889
- Palette: #1f4f9a #e9f0e0 #f6dc5a #5a5fc0 #e8b83a #12301f
- Marks: ropes of paint, whirling sky, blue hills, wheat, cypress
- Recipe: Lay it on thick after Van Gogh: a sky that turns in whirlpools, dashes laid end to end along its currents, the sun ringed in yellow, blue hills with a village in the notch, wheat in front, one dark cypress. Every dash keeps a shadow and a lit edge.
- Avoid: blending, thin paint, straight horizons

### 36 · Fauve · `/fauve`
- After: Derain, Mountains at Collioure, 1905
- Palette: #e8402a #f6d24a #2aa6a0 #2a3fc0 #1f9a5a #f1e9d6
- Marks: wide flat strokes, pure colour, bare canvas, dark blue contour, red trunks
- Recipe: Paint it in wide flat strokes of pure colour with bare canvas between them: a turquoise and yellow sky, a red sun ringed in green, red and pink mountains, a green slope and a blue one, dark blue contours, trees with crimson trunks.
- Avoid: blending, grey, natural colour

### 37 · Futurist Poetry · `/futurist-poetry`
- After: Marinetti, parole in libertà, 1915 to 1919
- Palette: #e9b99c #1c1a18
- Marks: one black ink, words as the picture, every size and angle, letters that stretch, brushed hooks
- Recipe: Set the valley as Futurist words in freedom: one black ink on pink paper and no sentences. Let one word fall down the left slope shrinking as it goes and its echo climb the right slope growing. Make the sun a fat black brushed hook with rays made of repeated letters, and scatter small words, wedges and dashes around it.
- Avoid: straight lines of text, a second colour, anything drawn that could be a word

### 38 · Constructivist · `/constructivist`
- After: Lissitzky, 1919; Rodchenko, 1924
- Palette: #ebe1cb #d2322a #191817
- Marks: three inks, ruler and compass, two diagonals, wedge into circle, bars, no type
- Recipe: Use three inks and only a ruler and compass. Make the land a black plane with a V cut in it, hang a red circle over the notch, and drive a wedge into it from the corner. Put every bar on one of two diagonals. No lettering.
- Avoid: curves except the circle, gradients, more than three colours

### 39 · Art Deco · `/art-deco`
- After: travel posters, 1925 to 1939
- Palette: #0b1626 #e2bd62 #fbf0c8 #4f988a #16384a
- Marks: mirrored, fan of rays, stepped sun, faceted peaks, gold lines
- Recipe: Make it strictly symmetrical, like a 1930s travel poster: a fan of rays, a sun of stepped rings, faceted peaks with one lit face and one dark, stacked bars for clouds, gold lines running to one point in the notch.
- Avoid: texture, pastel, hand-drawn line

### 40 · Mid-century · `/mid-century`
- After: print design, 1950s
- Palette: #efe2c8 #e46d3a #e9a25a #5f7f5a #2f4a3a
- Marks: overlapping triangles, starburst sun, stylised trees, ink grain, mixing overlaps
- Recipe: Print it like a 1950s poster: mountains as flat overlapping triangles that mix where they cross, a sun in rings with a starburst round it, pines made of stacked triangles, three simple birds, and dry patches in the ink.
- Avoid: gradients, outlines, realism

### 41 · Pop Repeat · `/pop-repeat`
- After: Warhol screen prints, 1960s
- Palette: #f7d23e #e8442e #2f6db5 #f29ab8 #1f8a5c
- Marks: four-up, flat colour blocks, black photo layer, off-register, ink gaps
- Recipe: Print the same view four times, two by two, in loud flat colours that change from panel to panel. Lay the colour blocks down slightly off, then print a black photo layer over the top, with gaps where the ink didn't take.
- Avoid: shading, the same palette twice, subtle colour

### 42 · Psychedelic Poster · `/psychedelic-poster`
- After: Fillmore posters, San Francisco, 1966–
- Palette: #e8442e #f7a23e #f7d23e #f29ab8 #7b3fa0 #2f6db5
- Marks: wavy bands, hot colours, radiating, vibrating edges, warped
- Recipe: Melt it into bands of hot colour that ripple out from the sun, with the hills as tighter bands bending the other way. Neighbouring colours should vibrate.
- Avoid: calm areas, black outlines, straight lines

### 43 · Pulsar Lines · `/pulsar-lines`
- After: after Unknown Pleasures, 1979
- Palette: #0f0f10 #f2efe8
- Marks: stacked lines, white on black, hidden lines, valley profile, striped sun
- Recipe: Draw the valley as thirty thin white lines stacked down a black square, each a little plot that is high at the sides and dips in the middle. Let neighbouring lines share their bumps so they never tangle. Bulge the back lines into a sun. Fill under every line with black.
- Avoid: colour, fills, any shape that is not a line

### 44 · Prism · `/prism`
- After: after Dark Side of the Moon, 1973
- Palette: #111113 #e9e6de #e24b3b #f5d547 #3f7fd0
- Marks: glowing ridge, ring sun, spectrum, black, nothing else
- Recipe: On black, draw the ridge as a glowing white line and the sun as a thin ring above it. From the notch, a six-colour spectrum spreads out toward you.
- Avoid: scenery, gradients in the background, a visible beam

### 45 · Duotone Record · `/duotone-record`
- After: Blue Note sleeves, 1950s–60s
- Palette: #141414 #1f86c9 #f6f2e8 #f08c22
- Marks: black and blue, grainy photo, blown-out sun, colour block, thin rules
- Recipe: Make it a jazz sleeve: a grainy photograph of the valley printed in black and one blue, the sun blown out to white. Under it, a flat orange block with two thin rules and a small square.
- Avoid: more than three inks, soft edges on the block, centred balance

### 46 · Made of Words · `/made-of-words`
- After: concrete poetry, 1950s–
- Palette: #f6f1e6 #9fb3d1 #e0662a #8a9a5f #3f5a40
- Marks: only words, text on a path, sun in circles, sky in rows, typography
- Recipe: Draw it with nothing but words. Fill the sky with rows of "sky", wind "sun" round in circles, and run "valley" along the contours of the hills, bolder as they come closer.
- Avoid: shapes, lines, any letter that is not part of a word

### 47 · Typewriter · `/typewriter-art`
- After: typewriter art, 1890s–1970s
- Palette: #f4efe4 #1e1c28
- Marks: characters as tone, monospace, grid, dark is dense, one ribbon
- Recipe: Type the valley on a grid of monospace characters: full stops and commas for the bright sky, dense @ and # for the dark slopes, a blank space for the sun.
- Avoid: drawn lines, colour, any character off the grid

### 48 · Blackout · `/blackout`
- After: Wordsworth, 1807
- Palette: #141210 #f1eadb #2a2622
- Marks: found poem, black marker, what is left, pencil sun, words as sky
- Recipe: Set a real public-domain poem as a printed page. Black out the land with a rough marker, leave the sky as printed words, circle the sun in pencil, and let a few words survive in the dark.
- Avoid: invented text, clean rectangles, grey marker

### 49 · Binary · `/binary`
- After: ASCII, 1963
- Palette: #f4efe4 #5d7fb5 #e8572e #6f8a4a #22402c
- Marks: ones and zeros, spells sky valley, colour by land, monospace, weight as depth
- Recipe: Write the valley in ones and zeros: the stream spells "sky valley" in ASCII over and over, and each digit takes the colour of the land it falls on, bolder in the hills and the sun.
- Avoid: random digits, drawn shapes, a single colour

### 50 · Barcode · `/barcode`
- After: the UPC, 1974
- Palette: #f6f3ec #141414 #e8542e
- Marks: EAN-13, bars cut to the land, guard bars, digits, orange sun
- Recipe: Draw a real barcode on white. Cut each bar to the height of the land at that point so the bars dip into a V, make the guard bars a little longer, print the digits underneath, and set an orange sun in the gap.
- Avoid: curves in the bars, colour on the bars, a label or box

### 51 · QR Mosaic · `/qr-mosaic`
- After: QR code, 1994
- Palette: #f6f2ea #1d1d1f #1f3b6b #e8572e #4f7a3a
- Marks: modules, finder squares, density as tone, grid, colour by region
- Recipe: Lay it out as a QR code: three finder squares in the corners, then square modules whose density and colour follow the scene, sparse in the sky and packed in the hills.
- Avoid: shapes off the grid, round modules, gradients

### 52 · Dither Painting · `/dither-painting`
- Palette: #7a2f1c #e8742a #f6b04a #fbe3b0
- Marks: dither, four tones, rust, golden hour, pixel
- Recipe: Paint the light, not the objects. Map tone to four warm colours from rust to cream, with an ordered dither between them. Keep the pixels crisp and visible, like a painting made of grain.
- Avoid: random noise, cold colours, smoothing

### 53 · Colorway · `/colorway`
- Palette: #d64f3c #2f6db0 #f2c230 #4c9a6a #f0e6d6
- Marks: 36 squares, flat colour, sky to land, two orange squares, nothing else
- Recipe: Reduce it to a six-by-six grid of plain colour squares, each the colour of the view behind it: blues for the sky, two oranges for the sun, greens deepening toward the front.
- Avoid: texture, labels, outlines

### 54 · Red Planet · `/red-planet`
- Palette: #d9a07a #b4563a #7d3524 #c87850 #e9eef0
- Marks: mars, dust, rust, pale sun, rocks
- Recipe: Move it to Mars: a dusty butterscotch sky, rust and oxide hills, a small pale sun with a blue halo, and scattered rocks on the plain.
- Avoid: green, blue sky, sci-fi glow

### 55 · Glitch · `/glitch`
- After: datamosh, 2000s–
- Palette: #4f86c6 #f6c79a #fff0c8 #6aa654 #2f6b3f
- Marks: pixel sort, channel split, torn rows, compression blocks, scanlines
- Recipe: Paint the valley cleanly, then break it: tear rows sideways, split the red and blue channels, pixel-sort the sun down into the valley, smear a few compression blocks.
- Avoid: random noise all over, unreadable scene, neon

### 56 · 8-Bit · `/8-bit`
- After: home consoles, 1983 to 1990
- Palette: #6b8cff #58d854 #00a800 #f8b800 #c84c0c #f83800 #000000
- Marks: 72 x 72 pixels, a dozen flat colours, black outlines, stepped hills, brick floor, score and hearts
- Recipe: Draw it as an 8-bit console screen, 72 pixels square. Use about a dozen flat colours and a one-pixel black outline round every shape. Step the hills like stairs, dot them with a lighter green, lay a brick floor along the bottom and stand a small hero on it. Put three hearts and a score across the top.
- Avoid: gradients, anti-aliasing, more than a dozen colours, any character from a real game

### 57 · 16-Bit · `/16-bit`
- After: home consoles, 1989 to 1995
- Palette: #1b1642 #96397f #f58d5c #feeaa6 #7c4088 #21173c
- Marks: 180 x 180 pixels, dithered sunset, four parallax layers, rim light, pine silhouettes
- Recipe: Draw it as a 16-bit console backdrop, 180 pixels square. Band the sunset in eleven colours and dither the joins. Stack four mountain layers that darken toward the front, each shaded in two tones, and give the crests nearest the sun a one-pixel rim of light. Put black pines along the bottom.
- Avoid: smooth gradients, blur, outlines, anything that moves at the same speed

### 58 · Handheld · `/handheld`
- After: pocket consoles, 1989
- Palette: #0f380f #306230 #8bac0f #9bbc0f
- Marks: 60 x 60 dots, four greens, dot grid showing, checker shading, dialogue box
- Recipe: Draw it on a pocket console screen: 60 dots square, four greens and nothing else, with the gap between dots showing. Outline everything in the darkest green and make the in-between tones by checkering two greens. Finish with a dialogue box that names the place.
- Avoid: a fifth shade, smooth curves, colour

### 59 · Vector Arcade · `/vector-arcade`
- After: vector arcade cabinets, 1979 to 1983
- Palette: #030605 #4dff8a #ffb84a
- Marks: black tube, one glowing beam, lines only, wire mesh hills, polygon sun
- Recipe: Draw it on a vector monitor: a black tube and one glowing beam that can only draw straight lines. Make the valley a wire mesh that hides what is behind it, the sun two amber polygons joined by spokes, the stars single points. Add a score in seven-segment strokes and three spare ships.
- Avoid: fills, pixels, more than two beam colours

### 60 · Low Poly · `/low-poly`
- After: 32-bit consoles, 1994 to 1998
- Palette: #3b4fa0 #8f9fd8 #fff3c4 #6cac5c #92848a #5696d6
- Marks: about 500 triangles, flat shading, no textures, octagon sun, 15-bit colour, dithered
- Recipe: Build it as early 3D: a height field of about 500 triangles, each one flat colour chosen by its height and how it faces the light. Make the sun an octagon and the clouds six-sided. Render it small, crush it to 15-bit colour with an ordered dither and scale it up without smoothing.
- Avoid: textures, smooth shading, round things

### 61 · Isometric · `/isometric`
- After: isometric strategy and city games, 1989 to 1999
- Palette: #bfe4f2 #ffd45e #7abe60 #549654 #969298 #8e684a #4aa0dc
- Marks: 2:1 diamond grid, 14 x 14 blocks, three faces each, strata on the cut sides, snow line
- Recipe: Build it from blocks on a 2:1 isometric grid, 14 by 14. Make each column taller the further it is from the river that runs down the diagonal, so the far corner becomes the notch and the sun sits behind it. Light the tops, shade the left faces a little and the right faces more. Colour by height: water, grass, forest, rock, snow.
- Avoid: perspective, soft shadows, curves

### 62 · Roguelike · `/roguelike`
- After: terminal dungeon games, 1980
- Palette: #0b0c10 #ffd75f #a8a8a8 #5faf5f #5f87d7 #ff5f5f
- Marks: 30 x 25 characters, sixteen colours, ^ is a mountain, ~ is water, @ is you
- Recipe: Draw it in a terminal, 30 characters by 25, sixteen colours on black. Every square is one character: ^ for mountain, & for tree, " for grass, ~ for the river, o for the sun. Put an @ on the valley floor, a D somewhere worrying, and a status line along the bottom.
- Avoid: any drawn shape, lowercase mountains, a mouse

### 63 · Bento · `/bento`
- After: bento-grid interfaces, 2020s
- Palette: #3b4a9e #e58a8a #fbd774 #2f6f5a #c9b8f0 #17181d
- Marks: rounded tiles, one grid, one thing per tile, no words, soft shadows
- Recipe: Lay it out like a bento box: rounded tiles on one grid with even gaps. Give the view the biggest tile and let each small tile hold one thing about it, drawn rather than written: a temperature, the arc of the day, the palette, the ridge as bars, a progress ring. No words anywhere.
- Avoid: labels, borders, more than one idea per tile

### 64 · Desktop Window · `/desktop-window`
- After: 90s paint programs
- Palette: #2f8a87 #c3c3c3 #0a1f7a #5a96dc #2e7040
- Marks: bevelled grey, title bar, pixel art, tool palette, cursor
- Recipe: Put it in a 1990s paint program: a bevelled grey window with a blue title bar, a tool palette, sixteen colours along the bottom, and the valley as chunky pixels half painted.
- Avoid: smooth edges, modern flat UI, anti-aliasing

### 65 · Neon · `/neon`
- After: neon light, 1910s–
- Palette: #0f0d15 #ff3d8b #ffd23f #28d6ff #b45cff
- Marks: even tubes, tight glow, two rings, fan of rays, three chevrons
- Recipe: Draw it the way a sign-maker would: the sun as one ring inside another, an even fan of straight rays, three chevrons for the valley. Every tube the same width, a tight glow, small clips, a plain dark wall.
- Avoid: a brick wall, wobbly lines, heavy bloom

### 66 · Holo Sticker · `/holo-sticker`
- After: holographic stickers, 1980s–
- Palette: #ffd1e8 #c9f0ff #d9ffd1 #fff4c2 #e3d1ff
- Marks: rounded die-cut, white edge, smooth foil, rainbow at three angles, lifted corner
- Recipe: Make it a holographic sticker with rounded corners and a white edge. Use one smooth rainbow sweep at three different angles for the sky and the two hills, rings of the same rainbow for the sun, a few sparkles, one corner lifted.
- Avoid: blotchy colour, dark tones, a hard shadow

### 67 · Thermal Paper · `/thermal-paper`
- After: thermal printers, 1970s–
- Palette: #f8f7f2 #1e1e24 #3a3f46
- Marks: thermal grain, print-head banding, big picture, faded edge, torn strip
- Recipe: Print the valley big on a strip of thermal paper: grainy greys, a pale band every few lines from the print head, a strip of barcode, a torn edge, the paper yellowing at the sides.
- Avoid: colour, solid flat blacks, smooth tone

### 68 · Toy Bricks · `/toy-bricks`
- After: brick mosaics, 1960s–
- Palette: #5b9bd5 #9cc7e6 #f5b82e #58a14a #2f6b35
- Marks: studs, grid, plates, plastic shine, pixel colour
- Recipe: Build it as a top-down mosaic of toy bricks: one colour per stud on a grid, studs catching the light, plates of different lengths joined into rows.
- Avoid: smooth curves, more than seven colours, gaps

### 69 · Transit Map · `/transit-map`
- After: after Harry Beck, London, 1933
- Palette: #dc241f #007d32 #ffd329 #0098d8 #b26300
- Marks: 45° lines, Underground colours, white interchanges, ticks for stations, the river as a ribbon
- Recipe: Redraw the valley as the London Underground diagram: the ridges become a red and a green line that only run at 0, 45 and 90 degrees with rounded corners, the sun a yellow loop, a blue line straight down the middle, the river a pale blue ribbon. White rings where lines meet, small ticks for stations.
- Avoid: free curves, scale, any scenery, station names

### 70 · Blueprint · `/blueprint`
- After: cyanotype drawings, 1840s on
- Palette: #1d3a66 #9fc0ee #f6f1e4
- Marks: white line on blue, nothing filled, dot grid, centre lines, every dimension written
- Recipe: Draw only the geometry, as a blueprint: a deep blue ground with a faint dot grid, the sun as one circle with its centre marked, each ridge as one white line, dashed centre lines through the sun, and small labels giving the radius, the coordinates and the name of each ridge.
- Avoid: fills, colour, texture, anything not measured

### 71 · Shipping Box · `/shipping-box`
- After: corrugated boxes, 1890s–
- Palette: #c79a62 #2b3f6b #b8342a #a06e32
- Marks: rubber stamp, one ink, corrugated card, handling marks, packing tape
- Recipe: Stamp the valley onto corrugated cardboard in one blue ink with a patchy rubber-stamp texture, add red handling marks and a strip of brown packing tape.
- Avoid: clean print, gloss, more than two inks
