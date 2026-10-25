# Morpheus by Faest — one-page site

Build the Morpheus page from your brief and the Faest HTML draft. The layout and effects follow the Relay template. All lime colouring is swapped for the Faest brand palette.

## Look (Faest brand)
- Background is deep navy-black. Text is off-white with muted blue-grey for secondary copy.
- The brand gradient runs electric blue to teal to olive green to orange, like the æ ribbon. It is used on the light stream, glows, the italic heading phrases and the main button.
- Electric blue is the main solid accent. Orange is used sparingly for the live dot and small highlights.
- Fonts stay as in the brief: Bricolage Grotesque headings, Fraunces italic phrase, Geist body, JetBrains Mono labels. The wordmark is "FæST" with a gradient æ.
- Frosted glass panels, thin borders, rounded corners. No emoji.

## Sections (copy from your draft)
1. Nav: the FæST logo, links (Morpheus Studio, How it works, Pricing), a "1,284 runs today" pill, and a "Try Morpheus" button.
2. Hero: copy on the left. On the right, a tilting 3D studio panel with 4 draggable step cards, connector lines and a "Latest runs" list.
3. How it works: 3 step cards with code snippets.
4. Stats row: 200+, under 1 s, Every run.
5. Final call to action and footer, with the note "Concept draft. Stats and integrations are placeholders."

## Signature effects
- A full-screen light stream like Relay's. About 70 glowing strands narrow into a bright "throat" in the middle and spread out at the top and bottom. The colours move through the Faest gradient, mostly blue and teal, with olive and orange accents.
- As you scroll, the throat swings smoothly from side to side. It also leans toward the mouse.
- When motion is reduced, the stream draws once and stays still.
- The studio panel tilts toward the cursor and has a spotlight that follows it. The tilt is off on touch screens.
- Sections fade up as they come into view.

## Technical details
- Rewrite `src/routes/index.tsx` with its own title and description tags.
- Components: `LightStream` (canvas with additive blending, smoothed scroll), `StudioPanel` (tilt plus pointer-drag nodes with an SVG connector), and the section components.
- Faest colour tokens go in `src/styles.css` as oklch values, with gradient tokens. Fonts load through a link in `__root.tsx`.
- The site is dark only. No backend.
