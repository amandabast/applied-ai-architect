# Applied AI Architect

Amanda Bast’s portfolio showcases her work and experience as an applied AI architect.

[Lovable](https://lovable.dev) created the original website design. The site is now maintained directly in this GitHub repository. **GitHub Pages hosts the site**, and DNS records in **Squarespace** point the custom domain to GitHub Pages.

## Development

Use Node.js 22.12+ and Bun 1.3.14 to match the deployment workflow.

```sh
git clone https://github.com/amandabast/applied-ai-architect.git
cd applied-ai-architect
bun install --frozen-lockfile
bun run dev
```

## Deployment

Each push to `main` triggers the [GitHub Pages workflow](.github/workflows/pages.yml). You can also run **Deploy portfolio to GitHub Pages** manually from the Actions tab. The workflow publishes only `dist/client`.

### Custom domain

[GitHub Pages settings](https://github.com/amandabast/applied-ai-architect/settings/pages) specify the custom domain and use **GitHub Actions** as the publishing source. The following Squarespace DNS records point the domain to GitHub Pages. Preserve unrelated records, including email settings, when updating DNS.

| Host | Type | Value |
| --- | --- | --- |
| @ | A | 185.199.108.153 |
| @ | A | 185.199.109.153 |
| @ | A | 185.199.110.153 |
| @ | A | 185.199.111.153 |
| www | CNAME | amandabast.github.io |

Run the workflow again after adding or removing the custom domain. GitHub supplies the current base path to the build. Enable **Enforce HTTPS** once the certificate is ready. See [GitHub’s custom domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

### Test the static build

Use Node 22.12+ and Bun 1.3.14. Run `bun install --frozen-lockfile`, then `bun run build:pages` for a custom domain or `PAGES_BASE_PATH=/applied-ai-architect bun run build:pages` for the project URL. Both builds check internal links and assets.

For GitHub Pages, place public JPG and PDF files beside their matching `.asset.json` files in `src/assets`, using the original filenames.
