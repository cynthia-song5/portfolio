# cynthia song — portfolio

Live at https://cynth1a.vercel.app/. Vite + React + Tailwind. Vercel deploys `main`.

## edit content

- `src/data/site.ts` — name, tagline, "currently" line, links, about paragraphs, last-updated date
- `src/data/experience.ts` — roles, newest first
- `src/data/projects.ts` — projects shown as cards; each opens a detail modal
- `public/projects/<id>.png` — optional thumbnails; set `image: "/projects/<id>.png"` on a project
- any string that starts with `TODO:` in those files is a placeholder and renders on the live site until you replace it

## run

    npm install
    npm run dev      # http://localhost:5173
    npm test
    npm run build
