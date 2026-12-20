# Ιβάνα Δημητρίου: personal website

A one-page static site in Greek (HTML + Tailwind CSS v4 + vanilla JS). There is no framework or server, so it can be hosted free on GitHub Pages.

```
index.html            ← all content (Greek copy)
assets/css/style.css  ← compiled Tailwind CSS (generated, but committed so Pages can serve it)
assets/js/main.js     ← mobile menu, sticky header, scroll animations, active nav link
assets/img/           ← put her photo here as ivana.jpg
assets/favicon.svg
src/input.css         ← Tailwind source: colours, fonts, components
.nojekyll             ← tells GitHub Pages to serve the files as-is
```

## Before going live: things to fill in

Search `index.html` for `EDIT` and `69X` to find every spot.

| What | Where |
|---|---|
| **Phone number** | `tel:+3069XXXXXXXX` (contact card + footer icon), the visible text `+30 69X XXX XXXX`, and `"telephone"` in the JSON-LD block in `<head>` |
| **Photo** | Save a portrait as `assets/img/ivana.jpg` (about 1000×1250 px, under 300 KB). Until it exists, an "ΙΔ" monogram is shown. |
| **Site URL** | Once deployed, uncomment the `og:url` / `og:image` / `canonical` lines in `<head>` so link previews on Viber, Facebook and LinkedIn show her photo. |
| Office address | "Η διεύθυνση γνωστοποιείται κατά τον προγραμματισμό του ραντεβού" in *Πληροφορίες → Συνεδρίες*. Replace it with the address if she wants it public. |

The text follows her revised copy (`Site.pdf`, December 2026). The email (`dimitriouiva@gmail.com`) and Instagram handle (`@ivanadimitriou.psy`) come from that document.

## Preview locally

Open `index.html` in a browser, or run:

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Changing styles

`assets/css/style.css` is compiled. If you add or change Tailwind classes in `index.html`, rebuild it:

```bash
npm install        # first time only
npm run dev        # rebuilds automatically while you edit
npm run build      # one-off minified build: run this before committing
```

Changing only text does not need a rebuild.

## Deploy free on GitHub Pages

1. **Create a repository** on GitHub. Either:
   - name it `<your-username>.github.io` → the site lives at `https://<your-username>.github.io/`, or
   - give it any name, e.g. `ivana-dimitriou` → the site lives at `https://<your-username>.github.io/ivana-dimitriou/`.

   All paths in the site are relative, so both work. On a free account the repo must be **public**. That is fine, because everything in it is public on the site anyway.

2. **Push the code** from this folder:
   ```bash
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```

3. **Turn on Pages**: in the repo, go to **Settings → Pages → Build and deployment**, set **Source: Deploy from a branch**, then **Branch: `main`**, folder **`/ (root)`**, and **Save**. After 1–2 minutes the URL appears at the top of that page.

4. **Updating**: edit, then `git add . && git commit -m "..." && git push`. The site redeploys automatically within a minute or two.

### Optional: her own domain (recommended for a professional site)

A `.gr` or `.com` domain (e.g. `ivanadimitriou.gr`) costs roughly €10–20/year from any registrar. Hosting stays free.

1. In **Settings → Pages → Custom domain**, enter the domain and save. GitHub adds a `CNAME` file to the repo.
2. At the registrar's DNS settings, add:
   - four **A** records for `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - one **CNAME** record for `www` → `<your-username>.github.io`
3. When the DNS check passes (minutes to a few hours), tick **Enforce HTTPS**.

### Is GitHub Pages OK for this?

Yes. It is free and fast, includes HTTPS, and a personal or professional profile site is within its terms. GitHub only disallows using Pages mainly to run an online business, e-commerce or SaaS. Free alternatives that work the same way with this folder: Cloudflare Pages and Netlify.

### Privacy note

The site sets no cookies and has no analytics. The only third-party request is Google Fonts (Literata + Commissioner). If you want zero third-party requests, download the fonts (e.g. via google-webfonts-helper), put them in `assets/fonts/`, and replace the Google Fonts `<link>` with `@font-face` rules in `src/input.css`.
