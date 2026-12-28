# Campus ERP Marketing Website (Ayush Technologies)

Static marketing website for **Campus ERP** by **Ayush Technologies**, built with plain HTML, CSS, JavaScript, Vite, and self-hosted `@fontsource` fonts (`Plus Jakarta Sans` and `Inter`).

## Setup & Local Development

```bash
npm install
npm run dev      # Generates HTML pages from src/data/* and starts Vite dev server
npm run build    # Generates HTML pages, sitemap.xml, robots.txt and builds to dist/
npm run preview  # Previews the production build locally
```

## Editing Content & Product Name

1. **Company, Product Name, Contacts & Form Endpoint (`src/data/site.js`)**
   - Update `productName` in `src/data/site.js` to rename the product across every page.
   - Set `email`, `phone`, `whatsapp`, `address`, `erpLoginUrl`, and `formEndpoint` when ready. Empty values are automatically hidden in the UI.
2. **Modules & Statuses (`src/data/modules.js`)**
   - Update `status` (`"live" | "rolling-out" | "planned"`), descriptions, workflow steps, and outputs in `src/data/modules.js`.
   - Run `npm run build` to regenerate all static HTML pages (including `/modules/[slug]/`), `public/sitemap.xml`, and `public/robots.txt`.

## Replacing Sample Screens with Real Screenshots

1. Place anonymized, production-safe screenshots (never real student data) in `public/screens/`.
2. Update `scripts/screens.mjs` to render `<img>` tags pointing to `/screens/<filename>.png` with explicit `width` and `height` attributes.

## Verification & Lighthouse Scores

Tested on the production build (`vite preview` at `http://localhost:4173/`) using headless Google Chrome:
- **Responsive viewports (`360px`, `390px`, `768px`, `1024px`, `1440px`, `1920px`):** `0` horizontal overflow, `0` broken images, `0` broken internal links, `0` console errors.
- **Lighthouse (Mobile):**
  - Performance: **100**
  - Accessibility: **100**
  - Best Practices: **100**
  - SEO: **100**

See `TODO.md` for pending owner inputs (contact details, `formEndpoint`, legal review) and `ERP-AUDIT.md` for module status verification notes.
