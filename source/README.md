# Portfolio

A one-page portfolio built with React and Vite.

## Change the text

Edit `src/content.js`. Your name also appears in the `<title>` line of `index.html`.

You need [Node.js](https://nodejs.org) installed, version 22.12 or newer.

    npm install      # first time only
    npm run dev      # see changes as you type
    npm run build    # update the finished site in /docs

## How this repository is laid out

GitHub Pages serves the finished site from the top folder. The code it is built from is in `source`.

After a change, run `npm run build` in `source`, then replace the top folder's `index.html`, `assets` and `THIRD-PARTY-LICENSES.txt` with the new ones from `source/docs`.

## Licences

The open source notices are in `public/THIRD-PARTY-LICENSES.txt`. The build copies that file into the finished site. Keep it there.
