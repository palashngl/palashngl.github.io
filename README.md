# Dr. Palash Yuvraj Ingle — Academic Homepage

Personal research site for **Dr. Palash Yuvraj Ingle**, Research Professor at Sejong University in Seoul. It covers his work in AI, robotics, SLAM, video surveillance, and LiDAR–camera fusion, along with prototypes, publications, awards, contact details, and two free online products: [HabitNook](https://www.myhabitnook.com/) and [CutKarlo](https://www.cutkarlo.com/).

This is a Next.js rebuild of [palashngl.github.io](https://palashngl.github.io/), with working paper links, a publication search, dark mode, Korean patent and software certificates (shown in English), and a mobile layout.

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
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — ESLint

## Content

Profile copy, publications, and photos live in `src/lib/site-data.ts` and `public/`. Update `Palashcv.pdf` in `public/` when the CV changes.

## Deploy

The app is a standard Next.js App Router project. It can be deployed on Vercel, or exported/hosted wherever Node is available. GitHub Pages can still serve the original static site at `palashngl.github.io`.
