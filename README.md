# Ιβάνα Δημητρίου — Ψυχολόγος

A single-page website in Greek for Ιβάνα Δημητρίου’s psychology practice in Thessaloniki and online. It uses HTML, Tailwind CSS v4 and vanilla JavaScript. The site is published at [ivanadimitriou.gr](https://ivanadimitriou.gr/).

## Preview locally

Open [index.html](index.html) directly in a browser. The compiled CSS is included, so you can preview the site without installing dependencies.

For a local HTTP preview, run this from the repository root and open [http://127.0.0.1:8000](http://127.0.0.1:8000/).

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

## Edit the site

| File | What to edit |
| --- | --- |
| [index.html](index.html) | Greek copy, navigation, contact links, metadata and structured data |
| [src/input.css](src/input.css) | Colours, typography, logo positioning, components and animations |
| [assets/js/main.js](assets/js/main.js) | Mobile menu, fixed header, scroll effects, active navigation link and footer year |
| [assets/css/style.css](assets/css/style.css) | Generated stylesheet. Rebuild it from the source and commit it with style changes. |

### Content and contact details

The contact details, portrait and social preview metadata are already populated. When changing them, keep these locations in sync in `index.html`.

- **Name and title** — Check the navbar, hero, footer, page title, Open Graph tags and the `Person` JSON-LD block. The short label under the name in the hero is «Ψυχολόγος».
- **Phone and email** — Update the visible text and the `tel:` or `mailto:` links in Επικοινωνία and the footer, plus `telephone` and `email` in JSON-LD. The visible email includes a `<wbr />` for line wrapping.
- **Instagram and LinkedIn** — Update the contact cards, footer links and JSON-LD `sameAs` list.
- **Office address** — Πληροφορίες → Συνεδρίες explains that the address is shared when booking. The public metadata lists only the city and country.
- **Portrait** — The hero loads the 4∶5 WebP files in [assets/img/portrait/](assets/img/portrait/) at 480, 800 or 1200 pixels wide, depending on the screen. Social link previews use `ivana-social.jpg`. When replacing the portrait, regenerate all four files from the new original, and update `og:image:width` and `og:image:height` if the social image size changes. The hero shows «ΙΔ» if the image fails to load.

### Logo and favicon

| Asset | Where it is used |
| --- | --- |
| [logo-144.webp](assets/img/logo/logo-144.webp) | Navbar and footer. |
| [logo-512.webp](assets/img/logo/logo-512.webp) | Watermark in Προσέγγιση. |
| [favicon-48.png](assets/img/favicon/favicon-48.png) and [favicon-96.png](assets/img/favicon/favicon-96.png) | Browser tab and search result icons, with rounded corners. |
| [apple-touch-icon.png](assets/img/favicon/apple-touch-icon.png) | iPhone and iPad home screen icon, 180 × 180 pixels. |
| [initials/](assets/img/initials/) | Full-size originals of the portrait, logos and previous SVG favicon. The page does not load these. |

The navbar and footer display the logo in colour at 48 × 48 CSS pixels. Only the watermark uses grayscale and inversion, at 15% opacity. The `.brand-logo` rule in `src/input.css` compensates for the transparent margins. Recheck the alignment if you replace the image with a different crop.

The logo files are resized from `initials/logo1-transparent.png`, and the icons from the artwork in `initials/favicon.svg`. When replacing an original, regenerate the matching files. Check the favicon at 16 and 32 pixels on light and dark backgrounds.

## Build the CSS

Use Node.js and npm for style changes. Install the dependencies from `package-lock.json` with `npm ci`. Then choose the command that fits your workflow.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Watch for changes and rebuild CSS. Run the preview server separately if needed. |
| `npm run build` | Produce the minified `assets/css/style.css` for publishing. |

Tailwind scans `index.html` and `assets/js/`. Run the minified build after editing `src/input.css` or changing Tailwind classes. Text edits and image replacements at the same paths need no rebuild.

## Publish on GitHub Pages

The publishing repository is [ivanadimitriou/me](https://github.com/ivanadimitriou/me). For [branch-based publishing](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site), select **Settings → Pages → Deploy from a branch**, then choose **main** and **/ (root)**. Keep `.nojekyll` and the compiled CSS in the repository.

1. Preview the changes at mobile and desktop widths. Check the menu, contact links, portrait, logo and favicon.
2. Run `git status` and `git remote -v`. Confirm that your publishing remote points to `ivanadimitriou/me`. Remote names vary by clone.
3. Commit the intended changes, including any new assets and rebuilt CSS. If the publishing remote is named `iva`, push with `git push iva main`.
4. Check the Pages deployment in the repository’s **Actions** tab, then verify the published site.

The site uses the custom domain `ivanadimitriou.gr`, set in the root `CNAME` file and in the repository’s **Settings → Pages → Custom domain**. Keep the `CNAME` file in the repository. The DNS records are managed at Papaki: four `A` and four `AAAA` records for the apex point to GitHub Pages, and `www` is a `CNAME` to `ivanadimitriou.github.io`. See [GitHub’s domain and DNS instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

If the domain changes, update the `CNAME` file and the absolute `canonical`, `og:url` and `og:image` URLs in `index.html`, and the URLs in `robots.txt` and `sitemap.xml`. The page uses relative paths for local assets.

## Privacy and fonts

The site code sets no cookies and includes no analytics. It loads Literata and Commissioner from Google Fonts. To self-host them, add font files with Greek support under `assets/fonts/`, define `@font-face` rules in `src/input.css`, remove the Google Fonts stylesheet and preconnect links from `index.html`, then rebuild the CSS.
