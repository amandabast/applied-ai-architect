## Site ownership and deployment

Lovable created the original website design. Maintain the site directly in this
GitHub repository. Lovable has no role in ongoing development or hosting.

GitHub Pages hosts the site. Pushes to `main` trigger deployment through
[GitHub Actions](.github/workflows/pages.yml). Squarespace manages the custom
domain and its DNS records.

- Preserve published Git history.
- Do not edit files marked as automatically generated.
- Keep secrets out of the repository.

## Project rules
- Each blog post lives in `src/lib/blog/<slug>/post.ts`. Keep its PDFs, images, and other post-specific files alongside `post.ts` and import them with relative paths. Register and order posts in `src/lib/blog/index.ts`. Other site copy and data (projects, resume, links) live in `src/lib/content.ts`; pages only render it, so content edits never touch layout.
- Illustrations are stored as black-and-white engravings and tinted at render time by `src/components/site/Engraving.tsx`, so the palette can change without regenerating images.
