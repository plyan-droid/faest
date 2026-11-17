<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep the decorative light stream in its own component (src/components/LightStream.tsx), drawn on canvas as a ribbon of fine light strands that runs down the whole page with pulses of light travelling down each strand (the Relay reference); the owner rejected the earlier still-image wave moved by transforms because it only slid and rotated instead of flowing, so do not go back to it.
- Colour the strands from the brand tokens (--primary, --teal, --olive, --accent) read at runtime and blended along the length of the stream; this keeps the palette on brand without hue rotation.
- Keep the stream clear of the copy: it bends to the emptier side of each h1/h2 copy block and fades its strands where it would still sit on text (including body copy on the bare background); the owner found the stream behind headings blocked the copy.
- Keep the soft glow on its own small canvas blurred with CSS, separate from the crisp strands; this gives the light-source glow and the out-of-focus stretches without blurring the lines.
- Keep the ordered solution-thumbnail assets and descriptive alt text in a dedicated presentation component; this keeps product imagery separate from the existing solution copy.
