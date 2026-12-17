# Molten website: maintenance guide

## A. Project overview
A one-page site: hero, digital menu, "Find us", footer. All data lives in JSON files. React reads it and draws the page. There is no server, database, cart or login. Customers reach it from QR codes, mostly on phones.

## B. Technologies
- **HTML** (`index.html`): the page shell, title, meta tags and font links.
- **CSS** (`src/styles/`): colors, fonts, layout, breakpoints.
- **JavaScript**: the logic that switches language and filters the menu.
- **React**: builds the page from small reusable pieces called components.
- **Vite**: dev server and build tool. It turns the source into plain static files.
- **JSON**: plain data files for products, translations and business details.

## C. Folder structure
```text
public/images/       artwork (logo-wordmark, hero-art, cookie-stack, cookie-gooey, cup)
public/icons/        favicon.png, icon-192.png
src/data/products.json   categories and products (id, price, availability, image)
src/data/business.json   address, maps link, hours, phone, email, social links
src/data/menuApi.js      the single place that loads menu data
src/locales/en.json, ar.json   all visible text, both languages
src/i18n.jsx             language state (English/Arabic, direction)
src/components/          Navbar, Hero, Menu, CategoryFilter, ProductCard, FindUs, Footer, LanguageSwitcher
src/styles/variables.css colors, fonts, sizes
src/styles/global.css    main styles
src/styles/responsive.css breakpoints
src/App.jsx, src/main.jsx  page assembly and startup
```

## D. Running the project
Install Node.js (version 18 or newer), then in the project folder:
```bash
npm install
npm run dev       # opens at http://localhost:5173
npm run build     # creates the dist/ folder
npm run preview   # serves the built site locally
```

## E. HTML guide
`index.html` holds the page title, meta description, Open Graph tags (`og:*`), favicon and the Google Fonts link. Edit the text there to change what appears in browser tabs and link previews. The body only has `<div id="root">`; React fills it. Components use semantic elements: `header`, `nav`, `main`, `section`, `footer`, `h1` (hero) and `h2`/`h3` for sections.

## F. CSS guide
- **Colors and fonts**: `src/styles/variables.css`. Change `--pink`, `--berry`, `--cream`, `--cocoa` once and the whole site updates. Use them as `color: var(--berry);`. Fonts are `--font-script`, `--font-body`, `--font-label`; the font files load from the Google Fonts link in `index.html` (update that link when changing fonts).
- **Layout and spacing**: `src/styles/global.css`, grouped by section with comments. `--max-width` limits content width.
- **Breakpoints**: `src/styles/responsive.css`. Base styles are for phones; `min-width: 40rem` is tablets, `64rem` is desktop.
- **Arabic**: rules starting with `[dir="rtl"]` apply only in Arabic. The CSS uses logical properties (`margin-inline`, `padding-block`) so layouts mirror automatically.

## G. JavaScript and React guide
- A component is a function that returns markup, for example `Hero()`.
- Data passes down as props: `Menu` passes each product to `ProductCard`, and `categories`, the active category and a change handler to `CategoryFilter`.
- **State**: `Menu` keeps the selected category with `useState("all")`. Clicking a chip changes it and the list redraws.
- **Language switcher**: `src/i18n.jsx` stores `lang` ("en" or "ar"), picks `en.json` or `ar.json` as `t`, and sets `<html lang>` and `<html dir>`. The choice is remembered in the browser. Components read text with `const { t } = useI18n();` and write `t.hero.cta`. Switching happens in place, with no page reload.
- **Menu rendering**: `Menu.jsx` loops over categories; for each it renders products with `category` equal to that id. Items with `"addon": true` render as the pill below the products (the ice cream add-on).
- Product names and descriptions come from `src/locales/*.json`, looked up by product id. Prices come from `products.json`. Descriptions are empty on purpose and are hidden until filled in.

## H. Menu editing guide
1. **Change a price**: `src/data/products.json`, edit `"price"`.
2. **Change a product name**: `src/locales/en.json` (and `ar.json`) under `products.<id>.name`.
3. **Update Arabic text**: `src/locales/ar.json`.
4. **Update English text**: `src/locales/en.json`.
5. **Add a product**: in `products.json` add `{ "id": "brownie", "category": "cookies", "price": 90, "available": true, "image": null }`. Then add `"brownie": { "name": "...", "description": "" }` under `products` in both locale files. Use the same id everywhere.
6. **Remove a product**: delete its object in `products.json`. Optionally delete its entry in both locale files.
7. **Add a category**: add `{ "id": "shakes" }` to `categories` in `products.json`, add `"shakes": "Shakes"` under `categories` in `en.json` and the Arabic name in `ar.json`, then give products `"category": "shakes"`.
8. **Change availability**: set `"available": false` in `products.json`. The card dims and shows "Sold out".
9. **Replace a product image**: put the file in `public/images/` and set `"image": "/images/your-file.webp"` in `products.json`. Use `null` for no image.

## I. Image management
Images live in `public/images/` and are referenced from `/images/...`. Current artwork is cut from the supplied menu image and is a temporary, illustrative stand-in. Replace it with proper vector or high-resolution brand files when you have them. For real photos, use WebP or AVIF, around 800px wide, under 100 KB each. Always give `<img>` a meaningful `alt` where the image carries information; the product images here are decorative, so their alt is empty.

## J. Language management
All visible text lives in `src/locales/en.json` and `ar.json`, which must have the same keys. To add or fix text, edit those files only. The Arabic wording was written by the developer and should be reviewed by a native speaker. Prices stay in `<span dir="ltr">` so numbers display correctly inside Arabic text.

## K. Deployment and updates
Cloudflare Pages or Vercel (both have free tiers):
1. Put the project in a GitHub repository.
2. Create a new project on the host and connect the repository.
3. Build command: `npm run build`. Output directory: `dist`.
4. Deploy. The host gives a free address like `molten.pages.dev`; a custom domain is optional and can be added later.
5. To update: edit the JSON files, commit and push. The host rebuilds automatically.

Remember to point the QR codes to the final address.

## L. Troubleshooting
- **Site won't start**: run `npm install` first; check `node -v` is 18+.
- **Missing images**: the path in `products.json` must start with `/images/` and match the file name exactly (case-sensitive).
- **Wrong direction in Arabic**: check `ar.json` has `"dir": "rtl"`; inspect `<html dir>` in the browser.
- **Broken layout**: look for hard-coded widths; use the variables and logical properties.
- **Missing text or text showing as a raw id**: the key is missing in a locale file.
- **Build errors**: usually a JSON typo (missing comma or quote). The error names the file.

## M. Future CMS integration
Only `src/data/menuApi.js` knows where the menu comes from. A CMS or API can replace `getMenu()` as long as it returns `{ categories, products }` in the same shape. Components, styles and translations stay unchanged. Because `getMenu()` is synchronous today, an API version would need a small loading state in `Menu.jsx`.
