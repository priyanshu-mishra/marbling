# Marbling

Drop ink on water, pull a comb through it, and lift off a print.

**[Open it in your browser](https://priyanshu-mishra.github.io/marbling/)**

![Marbling](docs/screenshot.jpg)

## How to use it

- Drop inks, then comb, swirl or drag them.
- Watch a traditional pattern being made step by step.
- Lift a print, dry it, save it, or tile it as wallpaper.

## How it works

Each drop pushes the ink around it aside without changing its area, and each comb slides it along. Those moves have exact inverse formulas, so a picture is only a list of moves. To colour a pixel, the shader walks the list backwards until it finds the drop that covers it, which is why a print stays sharp at any size. Needs WebGL 2.

## Run it

```bash
npm install
npm run dev
```

`npm run build` makes a static site in `dist`, and `npm test` runs the checks in `src/room/check.mts`.

## Where things are

Everything specific to it is in `src/room`. The page around it (`src/main.tsx`, `src/base.css`) is a thin frame. [AGENTS.md](AGENTS.md) maps the files and gives the rules for changing them, and [LOG.md](LOG.md) records what changed and when.

Every push to `main` runs the checks, builds the site and publishes it to GitHub Pages.

## Credits

- The maths is from Aubrey Jaffer’s work on marbling, and Lu and others, “Mathematical Marbling”.
- Set in Hanken Grotesk and Young Serif, loaded from Google Fonts.
- I built this with AI coding tools as a side quest for my portfolio, [priyanshu-mishra](https://github.com/priyanshu-mishra).
