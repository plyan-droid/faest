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

- Keep the decorative light wave in its own component (src/components/LightStream.tsx) using the brand still image animated by transforms; this keeps it independent of page content and matches the Faest sample exactly.
- Feather the still image with a luminosity-derived glow mask aligned to its cover/center sizing; this preserves the bright ribbon while suppressing distant background haze.
- Recolour the intact light-wave image with a seamless, scroll-translated CSS colour-blend layer using brand tokens, masked to the image’s luminous ribbon with matching cover/center sizing; this keeps travelling colours on the wave without background spill, strip seams or hue-rotation palette drift.
- Keep the ordered solution-thumbnail assets and descriptive alt text in a dedicated presentation component; this keeps product imagery separate from the existing solution copy.
