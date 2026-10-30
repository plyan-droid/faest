# Make FæST look more premium (sleek tech style)

Keep all content, the light wave, brand colours, photos and the WhatsApp button. Make the page feel sharper and more expensive, closer to Apple/Linear polish.

## Whole-page polish
- More breathing room: larger gaps between sections, a narrower and more consistent content width.
- Refined type: tighter, larger headlines with lighter weight; smaller, calmer body text; small spaced-out labels above each section.
- Calmer colour: the gradient is used only on key words and the main button. Everything else is near-white, grey and a single blue accent.
- Cards: thinner borders, a subtle top highlight line, softer glass, gentle lift and glow on hover instead of heavy shadows.
- Buttons: a pill-shaped gradient primary button with a soft inner shine, and a quiet outline secondary button.
- Nav: slim, floating, blurred bar that tightens once you scroll.
- Smoother, staggered fade-ups as sections appear.

## Section redesigns
- Hero: centred big headline with a short subline and buttons. The studio panel sits below as a wide showcase with a soft glow beneath it.
- Awards and partners: smaller, evenly spaced, greyed logos with a hairline divider.
- Conversations / 3 points: a clean three-column row with numbered labels instead of boxed cards.
- 10 solutions: a bento-style grid with two featured larger cards and the rest smaller. The pictures sit edge to edge with a soft fade into the text.
- Escalator story: a vertical timeline with a glowing line and time stamps.
- Industries: minimal chips/tiles.
- Results: large stat numbers with fine dividers. The featured Charlton quote becomes a wide card with his photo; the other three quotes go in a clean row.
- Contact/final call: one large glass panel with a soft gradient glow behind it.
- Footer: slim, minimal, with a hairline top border.

## Technical details
- Edit `src/styles.css` tokens and utilities (spacing scale, card highlight, button shine, hover lift) and restructure section markup in `src/routes/index.tsx`, `TrustStrips.tsx` and `SolutionThumbnail.tsx` sizing only.
- LightStream, StudioPanel logic and WhatsAppFloat stay unchanged. Testimonials stay upright sans. No Singapore, no Yadah, FæST branding kept.
- Check desktop and mobile with screenshots.
