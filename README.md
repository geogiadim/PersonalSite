# Ιβάνα Δημητρίου — Ψυχολόγος

The website of Ιβάνα Δημητρίου (Ivana Dimitriou), a psychologist offering individual, couples and family sessions in Thessaloniki and online. The site is a single page in Greek.

**Live site: [ivanadimitriou.gr](https://ivanadimitriou.gr/)**

## Built with

- HTML and vanilla JavaScript, with no framework
- [Tailwind CSS v4](https://tailwindcss.com/), compiled to a static stylesheet
- [GitHub Pages](https://pages.github.com/) for hosting

The site code sets no cookies and includes no analytics. Fonts load from Google Fonts.

## Run locally

The compiled CSS is in the repository, so you can preview the site without installing anything:

```bash
git clone https://github.com/ivanadimitriou/me.git
cd me
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open [http://127.0.0.1:8000](http://127.0.0.1:8000/).

To change styles, install [Node.js](https://nodejs.org/) and run:

```bash
npm ci
npm run dev     # rebuild the CSS on every change
npm run build   # create the minified CSS for publishing
```

Run the build after editing `src/input.css` or changing Tailwind classes. Do not edit `assets/css/style.css` directly, because the build overwrites it.

## Project structure

```text
├── index.html          Page content, metadata and structured data
├── src/input.css       Tailwind source: colours, typography, components
├── assets/
│   ├── css/style.css   Compiled stylesheet
│   ├── js/main.js      Mobile menu, scroll effects, active navigation link
│   └── img/
│       ├── portrait/   Responsive portrait and social preview image
│       ├── logo/       Navbar, footer and watermark logos
│       ├── favicon/    Browser and home screen icons
│       └── initials/   Full-size originals, not loaded by the page
├── CNAME               Custom domain for GitHub Pages
├── robots.txt
└── sitemap.xml
```

## Maintenance

- **Contact details:** update the visible text, the links in the contact section and footer, and the JSON-LD block in `index.html`.
- **Images:** keep the original in `assets/img/initials/` and regenerate every resized version. If the social preview changes size, update `og:image:width` and `og:image:height`.
- **Domain:** update `CNAME`, `robots.txt`, `sitemap.xml`, and the `canonical`, `og:url` and `og:image` URLs in `index.html`.

## Deployment

GitHub Pages publishes the root of the `main` branch. Commit the compiled CSS with any style changes, then push to `main` to update the live site. Keep `CNAME` and `.nojekyll` in the repository.

## Rights

This repository does not include an open-source licence. Please ask before reusing the text, portrait, logo or code.
