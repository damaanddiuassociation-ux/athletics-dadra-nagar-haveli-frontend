# Athletics Association of Dadra and Nagar Haveli and Daman and Diu — Frontend

Static public website, deployed on **Cloudflare Pages (free)**.

## Planned live link (SHORT)

**https://dadraathletics.pages.dev**

Cloudflare Pages project name: **`dadraathletics`**
(GitHub repo name stays long — `athletics-dadra-nagar-haveli-frontend` — only
the Cloudflare project name / live link is short, as requested.)

## Files

| File | What it does |
|---|---|
| `index.html` | Page shell: cream header with both logos, nav, footer |
| `styles.css` | Jharkhand-style cream/blue/orange theme, photo-box cards, mobile layout |
| `app.js` | All pages + navigation + Hindi/English + hero slider + contact form. Built-in content mirrors the demo seed data; when a backend is configured it loads live content from it |
| `config.js` | `window.AA_API_BASE` — backend Worker URL (empty until the backend is deployed) |
| `assets/logo.jpg` | Association circular logo (binary — see note below) |
| `assets/indian-athletics.jpg` | Indian Athletics logo (binary — see note below) |

## Pages / menu options

Home, About (About Us, About the Association), Association (Association,
Affiliated District Association, Committee, President's Message), Committee,
Elections, Documents, Circulars, Activities, Events (Upcoming / State /
National tabs), Results, Athletes, Gallery (Event / Media tabs), News,
Contact. Committee photo-box cards appear on the Committee page and in the
About and About Us pages. Clicking any logo (header or footer) always goes
to the top of the Home page, even when scrolled down.

## Connect the backend

1. Deploy the backend first (`../backend/README.md`) and copy its Worker URL,
   e.g. `https://dadraathleticsbackend.<subdomain>.workers.dev`.
2. Put it in `config.js`: `window.AA_API_BASE = 'https://dadraathleticsbackend.<subdomain>.workers.dev';`
3. Commit + push, then deploy Pages (below). The Admin link in the header
   then points to the backend `/admin` panel.

Without a backend URL the site still works from its built-in content, and
the contact form tells the visitor to use the phone/email shown on the page.

## Deploy to Cloudflare Pages

```bash
cd frontend
npm install
npm run deploy        # deploys to project "dadraathletics"
```

Or connect the GitHub repo in the Cloudflare dashboard:
Pages → Create → Connect to Git → repo `athletics-dadra-nagar-haveli-frontend`
→ project name `dadraathletics` → framework "None", build output `.` →
Deploy. Every push to `main` redeploys automatically.

## Local preview

```bash
cd frontend
npx wrangler pages dev . --port 8788
# open http://localhost:8788
# (or simply: python3 -m http.server 8788)
```

## Binary files — push note

`assets/logo.jpg` and `assets/indian-athletics.jpg` are binary images.
They **cannot** be pushed through the GitHub connector's snapshot push
(text files only). Push them with `git` from a computer, or upload them
through the GitHub web UI (Add file → Upload files) into `assets/` after
the text files are in the repo.
