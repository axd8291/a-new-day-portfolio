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

## Portfolio architecture
- Keep the portfolio as a single index route with in-page anchors and route-specific metadata; this preserves the one-page recruiter flow.
- Define the portfolio palette and animation timing in global semantic CSS tokens; this keeps all sections and controls consistent.
- Use the shared Button component for commands and CTA anchors, and a reusable IntersectionObserver reveal wrapper for scroll animations; this keeps interaction and reduced-motion behavior uniform.
- Project assets open in a full-screen overlay on the index route (no extra pages); PDFs render every page with pdfjs-dist canvases in a scrolling box because iframes show only one page on phones.
