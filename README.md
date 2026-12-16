# SWD Construction website

Static website for SWD Construction.

## Pages

- `index.html` — light home page with services, featured projects, about and bid request.
- `projects.html` — separate Projects page with project galleries and details. The Pavers & Stone and Concrete & Sidewalk tabs open `pavers-stone.html` and `concrete-sidewalk.html` in a new tab with more photos of those elements.
- `styles.css` — shared brand styles.
- `script.js` — mobile menu, bid-request email handoff and project filters.
- `assets/branding/` — supplied SWD Construction SVG brand assets.
- `assets/projects/` — selected project photography, optimized for the web.

## Featured projects

- **Lawrenceville Gateway Trailhead** — featured first as one of SWD Construction's largest projects. Paver plaza, stone walls and trailhead work in Lawrenceville, Georgia.
- **Peachtree Corners Town Center viewpoint** — curved concrete viewpoint and sidewalk work in progress in Peachtree Corners, Georgia.

## Brand

- Charcoal: `#232323`
- Concrete Grey: `#8A8A8A`
- Light Grey: `#B8B8B8`
- Safety Yellow: `#FFC400`
- White: `#FFFFFF`
- Headlines: Anton
- Body: Montserrat

The home page intentionally uses mostly white and light grey, with charcoal mainly for text and Safety Yellow as the accent.

## Deployment

GitHub Actions workflow: **Deploy SWD site** (`.github/workflows/deploy-site.yml`), with jobs **Build site** and **Publish site**. In the repository settings, GitHub Pages source must be set to **GitHub Actions** for this workflow to publish the site.
