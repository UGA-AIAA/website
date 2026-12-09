# AIAA at the University of Georgia — website

Source and static output for the UGA AIAA website redesign. Includes the homepage, program directory, IREC subteam pages, vehicle archive, events, sponsorship, authentic team photographs, and on-demand CAD models.

## Build and preview

Requires Node.js 22+ and Python 3. No npm dependencies are required.

```sh
node build.mjs
python3 verify-site.py
python3 -m http.server 4173 --directory dist --bind 127.0.0.1
```

Open http://127.0.0.1:4173/. Serve `dist/` at the domain root; its links begin with `/`. The Pages workflow uses `scripts/prepare-pages.py` to stage a separate `_site/` output with the configured base path. Source files remain compatible with root hosting.

## Editing

- `dist/content.js`: mission specifications, research and leadership records.
- `dist/app.js`: page generators, routes and navigation behavior.
- `page-template.html`: shared page shell and asset loading.
- `dist/photo-content.js`, `dist/photos.js`: captions, image choices, galleries and photo viewer.
- `dist/enrich.js`, `dist/irec.js`, `dist/church.js`: detailed project pages.
- `dist/flight-experience.js` and `.css`: scroll-driven rocket anatomy, sponsor ribbon and slideshow.
- `dist/presentation.css`: dark presentation style.
- `dist/assets/`: photographs, original branding, engineering figures, compressed CAD geometry and vendor viewer.

Run `node build.mjs` after changing generators, data, or the template; generated HTML is committed for straightforward static hosting. Photos keep full originals for the lightbox and responsive variants where available. CAD files are loaded only on request; WebGL 2 is required for interactive rendering. The scroll illustration does not require WebGL. Animations honor reduced-motion settings.

## Checks

`verify-site.py` checks generated local links, asset references, duplicate IDs and fragment destinations. GitHub Actions builds the site, checks JavaScript syntax and verifies references on pushes and pull requests. Its artifact contains the deployable `dist/` directory.

## Assets and provenance

The initial asset manifest records paths, sizes and SHA-256 digests from the existing website. `scripts/import-assets.py` imports and verifies those exact assets. The one-time **Import existing website assets** workflow runs when its manifest is first added; it commits the verified assets and generated pages to this repository. Once imported, normal builds use only local files and do not depend on the old host.

Engineering report figures and media preserve their existing credits and usage context. Vendor licensing is included under `dist/assets/vendor/`. Do not assume a general license to redistribute university marks, sponsor marks or team photos outside their intended website use.

Public social embeds depend on the provider and browser settings; original-post links remain available. Some research links may require Google Drive access. Current internal design work is labeled separately from flight results.

## Hosting

The **Deploy website** workflow builds, validates and publishes every push to `main` through GitHub Pages. It can also be run manually from Actions. A failed build leaves the last successful deployment in place. GitHub Pages must use **GitHub Actions** as its publishing source.

Google Sites embeds the deployed Pages URL on the hidden **Website redesign preview** page. Once that embed is set, future successful deployments appear there on reload without editing or republishing Google Sites. The preview is separate from the public UGA homepage; its domain and DNS stay unchanged.

For another static host, publish `dist/` at the domain root. Site-specific hosting credentials and private configuration are excluded.
