# Dr. Palash Yuvraj Ingle — Academic Homepage

Personal research site for **Dr. Palash Yuvraj Ingle**, Research Professor at Sejong University in Seoul. It covers his work in AI, robotics, SLAM, video surveillance, and LiDAR–camera fusion, along with prototypes, publications, awards, contact details, and two free online products: [HabitNook](https://www.myhabitnook.com/) and [CutKarlo](https://www.cutkarlo.com/).

This is a Next.js rebuild of [palashngl.github.io](https://palashngl.github.io/), with English and Marathi (`?lang=mr`), working paper links, a publication search, dark mode, Korean patent and software certificates, and a mobile layout.

## Run locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

To match the preview port used in development:

```bash
npx next dev --hostname 127.0.0.1 --port 43123
```

## Scripts

- `npm run dev` — development server
- `npm run build` — static export to `out/` (GitHub Pages ready)
- `npm run start` — not used for GitHub Pages (static `out/` is served instead)
- `npm run lint` — ESLint

## Content

Profile copy, publications, and photos live in `src/lib/site-data.ts` and `public/`. Marathi translations live in `src/lib/i18n/`. Update `Palashcv.pdf` in `public/` when the CV changes.

The live site is bilingual. Switch with **EN / मराठी** in the header, or open [https://palashngl.github.io/?lang=mr](https://palashngl.github.io/?lang=mr).

## Replace palashngl.github.io

This project exports a static site. Push it to **[palashngl/palashngl.github.io](https://github.com/palashngl/palashngl.github.io)** and GitHub Actions will publish it at [https://palashngl.github.io/](https://palashngl.github.io/).

1. On GitHub, open `palashngl/palashngl.github.io` (or create that repo if needed).
2. Add this project as the remote and push `main`:

   ```bash
   git remote add github https://github.com/palashngl/palashngl.github.io.git
   git push -u github main --force
   ```

   `--force` is only needed if that repo still holds the old single-file homepage. It replaces that old `index.html` with this Next.js source.

3. In the GitHub repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Wait for the **Deploy GitHub Pages** workflow. The live site is [https://palashngl.github.io/](https://palashngl.github.io/).

To preview the same files GitHub Pages will serve:

```bash
npm run build
npx serve out
```

The export is configured for the **user site** at the domain root (`palashngl.github.io`), with no `basePath`. If you publish from a different repository name, set `basePath` in `next.config.ts` first.
