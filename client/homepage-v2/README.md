# New homepage

This module serves the Chooli 3D homepage at `/homepage-new`. Its Next.js app,
styles, artwork, and 3D models live in this folder.

From `client/`, install the homepage dependencies once with
`npm ci --prefix homepage-new`. Use Node.js 20.9 or later for the homepage.

Run `npm run dev` and `npm run dev:homepage-new` in separate terminals, then open
`http://localhost:5173/homepage-new`.

`npm run build:ssr:live` installs the homepage dependencies from its lockfile,
builds the static export, and publishes it to `/homepage-new` with the rest of
the frontend.
