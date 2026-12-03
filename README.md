# Pooja Kamble · Portfolio

My personal site. It's plain HTML, CSS and JavaScript, with no build step and nothing to install. Any static host can serve it.

```
pooja-portfolio/
├── index.html        all the page content
├── styles.css        colours, fonts, layout
├── script.js         theme toggle, keycaps, phone menu, contact form
├── .nojekyll         tells GitHub Pages to serve files as they are
└── assets/
    ├── motion/       hover, press and hero-entrance animations
    ├── fonts/        Mona Sans + Geist Mono, served from the site itself
    ├── icons/        real tool and social logos (SVG)
    ├── photos/       Pooja's portrait (WebP + JPG, two sizes)
    ├── favicon.svg
    ├── og.png        preview image shown when the link is shared
    └── Pooja-Kamble-Resume.pdf
```

---

## 1. Preview it on your computer

Double-click `index.html` and it opens in your browser. That's all you need.

If you'd like it to behave exactly as it will online, run a small local server from inside this folder:

```bash
# with Python
python -m http.server 8000
# or with Node
npx serve .
```

Then open http://localhost:8000

---

## 2. Put it live on GitHub Pages (free)

### Option A: from the GitHub website, no Git needed

1. Sign in to GitHub as **kp181094**.
2. Click **New repository**.
   - To get the address `https://kp181094.github.io`, name it **`kp181094.github.io`**.
   - Any other name (for example `portfolio`) gives `https://kp181094.github.io/portfolio`.
3. Leave it **Public**, don't add a README, and click **Create repository**.
4. On the empty repo page, click **uploading an existing file**.
5. Open the `pooja-portfolio` folder, select **everything inside it** (including the `assets` folder and `.nojekyll`) and drag it into the browser. Upload the folder's contents, not the folder itself, so `index.html` sits at the top of the repo.
   - `.nojekyll` is hidden on some computers. On Windows, turn on *View → Show → Hidden items*. On Mac, press `Cmd + Shift + .` in Finder.
6. Click **Commit changes**.
7. Go to **Settings → Pages**. Under *Build and deployment*, set **Source: Deploy from a branch**, **Branch: `main`**, folder **`/ (root)`**, then **Save**.
8. Wait a minute or two and refresh. GitHub shows the live link at the top of the Pages screen.

### Option B: with Git from the terminal

```bash
cd pooja-portfolio
git init
git add .
git commit -m "First version of my portfolio"
git branch -M main
git remote add origin https://github.com/kp181094/kp181094.github.io.git
git push -u origin main
```

Then do step 7 above.

### Updating the site later

Change a file, then either upload it again on GitHub (*Add file → Upload files*) or run:

```bash
git add .
git commit -m "Update projects"
git push
```

GitHub Pages republishes on its own within about a minute.

---

## 3. Connect the contact form (5 minutes, free)

The form sends through [Formspree](https://formspree.io), so you don't need a server.

1. Create a free Formspree account with the email you want messages sent to.
2. Click **New form** and copy its ID. It looks like `xayzbcde`.
3. In `index.html`, search for `YOUR_FORM_ID` and replace it with your ID:
   ```html
   <form ... action="https://formspree.io/f/xayzbcde" ...>
   ```
4. Save and push. Send yourself a test message. Formspree asks you to confirm the first submission by email.

Until you do this, the form checks what people type and then asks them to email you directly. It won't pretend a message was sent.

---

## 4. Optional: your own domain (e.g. poojakamble.dev)

1. Buy the domain from any registrar (GoDaddy, Namecheap, Hostinger…).
2. On GitHub, go to **Settings → Pages → Custom domain**, enter the domain and save. GitHub adds a `CNAME` file for you.
3. At your registrar, add these DNS records:
   - Four **A** records on `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`
   - A **CNAME** record on `www` pointing to `kp181094.github.io`
4. After DNS updates (up to a few hours), tick **Enforce HTTPS**.

---

## 5. Other hosts, if you prefer

- **Netlify:** go to app.netlify.com/drop and drag the folder in. It's live straight away.
- **Vercel:** *Add New → Project*, import the GitHub repo, set framework to **Other**, leave the build command empty, and click **Deploy**.

---

## 6. Editing the content

Everything you'd want to change is in `index.html`. The sections, top to bottom, are: hero (`#top`), PeerReview (`#work`), banking projects (`#clients`), work history and training (`#experience`), toolkit (`#toolbox`) and contact (`#contact`). Each section is sized to fill one screen on a laptop, so if you add a lot of text to one, check it still fits.

| To change | Where |
|---|---|
| Headline and intro | the hero (`#top`) in `index.html` |
| "Right now" facts | the `<dl class="facts">` list at the bottom of the hero (hidden on phones) |
| Projects | PeerReview is in `#work`. NatWest, Sarvagram and GrupR are the `<article class="proj">` cards in `#clients`. Each card's small sketch is the `<div class="mini">` at its top |
| PeerReview links | the "Read the code on GitHub" button. Point it at your repo once you upload PeerReview, and add a second button for the live demo when it's deployed |
| Jobs, certificates, education | `#experience` |
| Skill keycaps | the `<button class="key">` list in `index.html`. The note shown when one is pressed is in `script.js` under `notes` |
| Social links | the header (`class="social"`), the contact list and the footer. Search `index.html` for `linkedin` to find all three. To add Instagram or X, copy one line and change the link |
| CV | replace `assets/Pooja-Kamble-Resume.pdf` and keep the same file name |
| Colours | the variables at the top of `styles.css` (`--rose`, `--teal`, `--sun`…) |
| Share preview image | replace `assets/og.png` (1200 × 630) |

After you go live, update the `og:image` and `twitter:image` tags in `index.html` to the full address, e.g. `https://kp181094.github.io/assets/og.png`. Some apps (LinkedIn, WhatsApp) only show previews from full URLs.

### Adding a photo of yourself (recommended)

Recruiters like seeing a face. To add one, save a square photo as `assets/pooja.jpg` and put this just above `<p class="hello">` in `index.html`:

```html
<img src="assets/pooja.jpg" alt="Pooja Kamble" width="88" height="88"
     style="border-radius:50%;border:3px solid var(--rose);margin-bottom:16px">
```

---

## Fonts and libraries

- **Mona Sans** (GitHub's typeface) for all text and **Geist Mono** for code labels. Both are under the SIL Open Font License and are served from `assets/fonts`, so the site doesn't call Google Fonts or any other font host.
- Tool and social logos in `assets/icons` come from the CC0 *SVG Logos* set. Where each one came from is listed in `assets/icons/icons-credits.json`.
- No frameworks or trackers. The 3D effects are plain CSS transforms and a few lines of JavaScript.
- It follows the visitor's light or dark system setting, and turns animation off for people who've asked their device to reduce motion.
