# Applied AI Architect

i'm looking to create a website for my personal brand portfolio. Its where i want to showcase my resume in a meaningful way, link to things i've built, and overall build a brand for myself in the AI space as an applied ai architect. I have attached some inspiration photos I generated from ChatGPT

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/2ab9852a-bd17-4382-9b65-d224445e9e7c).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Publish with GitHub Pages

1. In [Settings → Pages](https://github.com/amandabast/applied-ai-architect/settings/pages), select **GitHub Actions** as the source.
2. Push to `main` or run **Deploy portfolio to GitHub Pages** from the Actions tab. The workflow publishes only `dist/client`, including its generated `index.html` and an HTML file for each linked page.
3. To use your Squarespace domain, save it under **Custom domain** in GitHub Pages before changing DNS. In Squarespace DNS, replace conflicting website records with the records below. Keep unrelated records such as email settings.

| Host | Type | Value |
| --- | --- | --- |
| @ | A | 185.199.108.153 |
| @ | A | 185.199.109.153 |
| @ | A | 185.199.110.153 |
| @ | A | 185.199.111.153 |
| www | CNAME | amandabast.github.io |

Run the workflow again after adding or removing the custom domain. GitHub supplies the current base path to the build. Enable **Enforce HTTPS** once the certificate is ready. See [GitHub’s custom domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

### Test the static build

Use Node 22.12+ and Bun 1.3.14. Run `bun install --frozen-lockfile`, then `bun run build:pages` for a custom domain or `PAGES_BASE_PATH=/applied-ai-architect bun run build:pages` for the project URL. Both builds check internal links and assets. The regular Lovable build still uses `bun run build`.

For GitHub Pages, place public JPG and PDF files beside their matching `.asset.json` files in `src/assets`, using the original filenames. Lovable serves its own copies during normal Lovable builds.
