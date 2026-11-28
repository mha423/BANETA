# Baneta — Official Download Website

Premium, bilingual (English / فارسی with full RTL support) static website for **Baneta**, a modern offline-first browser.
Pure HTML5, CSS3 and vanilla JavaScript. No frameworks, no build step, no backend, no external requests.

```
baneta-website/
├── index.html            Main page
├── 404.html              Custom 404 page
├── css/style.css         Design system (CSS variables) + all styles
├── js/main.js            CONFIG, translations (EN/FA) and all behavior
├── assets/
│   ├── logo/             baneta-mark.svg
│   ├── icons/            favicon.svg, apple-touch-icon.png, icon-512.png
│   └── images/           og-image.svg / og-image.png (1200×630), put screenshots here
└── README.md
```

## 1. Configure (everything is in one place)

Open `js/main.js` and edit the `CONFIG` object at the top:

| Key | Purpose |
|---|---|
| `downloadUrl` | APK link (relative path such as `downloads/Baneta-1.0.0.apk`, or a full `https://` URL). While it is `YOUR_DOWNLOAD_URL` or empty, the site shows a "Coming soon" state instead of a broken button. |
| `version`, `fileSize`, `minAndroidVersion`, `releaseDate` | Shown in the version information card. Placeholders display "Coming soon". `releaseDate` uses ISO format, e.g. `2026-12-15`. |
| `contactEmail` | Updates every mail link on the page. |
| `defaultLanguage` | `"auto"` (browser language, saved choice), `"en"` or `"fa"`. |
| `trackDownloadProgress` | `true` shows real byte progress when the server allows it. Otherwise the browser's native download is used. No fake progress is ever shown. |
| `screenshots` | Paths to real screenshots (`home`, `library`, `chat`, `saver`). Empty entries stay clearly labeled placeholders. |
| `releases` | Release notes for the modal, with `notes.en` and `notes.fa` arrays. |
| `extraPlatforms` | Add more platforms later; platform tabs appear automatically when more than one exists. |

Release notes example:

```js
releases: [
  { version: "1.0.0", date: "2026-12-15", tag: "Initial release",
    notes: { en: ["First public release."], fa: ["اولین انتشار عمومی."] } }
]
```

Hosting the APK: put the file in a `downloads/` folder next to `index.html`, or link to GitHub Releases / any file host.
For live progress with a cross-origin host, the server must send `Access-Control-Allow-Origin` and a `Content-Length` header; otherwise the browser downloads the file natively.

## 2. Edit text (English and Persian)

All page text lives in the `I18N` object in `js/main.js` (`en` and `fa`). FAQ answers are `faq.a1` … `faq.a6`.
Review `faq.a6` ("Is Baneta free?"): it currently says pricing will be published with the release. Replace it with your final answer.

## 3. Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8080
# http://localhost:8080
```

## 4. Deploy

Upload the folder to any static host (GitHub Pages, Netlify, Cloudflare Pages, Vercel, or plain Nginx/Apache).

- **404 page:** Netlify, Cloudflare Pages and GitHub Pages use `404.html` automatically. On Nginx add `error_page 404 /404.html;`. Deploy at the domain root so the relative asset paths resolve.
- **Open Graph:** `og:image` uses a relative path. After you know the final domain, change it (and the Twitter image) to an absolute URL, e.g. `https://example.com/assets/images/og-image.png`.
- **Favicon / icons:** replace the files in `assets/icons` and `assets/logo` to change the branding.

## 5. Accessibility and performance

Semantic landmarks, skip link, keyboard-accessible menu/FAQ/modal (focus trap, Esc to close), visible focus rings, ARIA states, and `prefers-reduced-motion` support. The background canvas pauses when the tab is hidden and uses fewer nodes on low-end devices. Scroll animations use `IntersectionObserver`.

## 6. Notes

- The phone in the hero is an **illustrative concept**, labeled as such. It is not a real screenshot.
- The site makes no privacy, encryption or security claims.
- Fonts use the system stack (`Inter` if installed, then system fonts; `Vazirmatn` / Tahoma for Persian). To bundle a font, add a local `@font-face` in `css/style.css`.

Developed by Seyed Mohammad Hossein Ahmadi — baneta.ahmadi@gmail.com
