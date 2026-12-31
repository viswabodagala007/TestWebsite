# Liquid — Personal Website Demo

A responsive, interactive static personal website with a water-inspired animated background.

## Run locally
No build tools or package installation required.

- Open `index.html` in a browser, or
- Run a local server from this folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000

## Deploy to Cloudflare Pages (free)
1. Create a GitHub repository and push these files to its root.
2. In Cloudflare, open **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Authorize GitHub and select this repository.
4. Framework preset: **None**.
5. Build command: leave blank.
6. Build output directory: `/` (the repository root).
7. Deploy. Cloudflare will provide a `*.pages.dev` URL.
8. Future pushes to the connected branch trigger automatic deployments.

## Customize
Edit `index.html` for page content and links, `styles.css` for visual design, and `script.js` for interactions.

All content is sample content. Replace it before publishing. No backend or API keys are required.
