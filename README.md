# cem-okulmus.github.io

The site source lives in `docs/`. Each section of the page is a Markdown file
(`about.md`, `publications.md`, ...) that `build.mjs` renders into the
matching `<!-- build:NAME -->` placeholder in `docs/index.html`, writing the
finished site to `_site/`.

On every push to `main`, the workflow in `.github/workflows/pages.yml` runs
the build and deploys `_site/` to GitHub Pages (Settings → Pages → Source must
be set to "GitHub Actions").

To preview locally (needs Node and Python 3):

    npm ci
    npm start

then open <http://localhost:8000>. `npm start` builds the site, serves `_site/`
there, and rebuilds whenever a file in `docs/` changes (reload the browser tab
to see it); Ctrl+C stops it. To only build without serving, use
`npm run build` (once) or `npm run watch` (on every change).

## Publication previews

Each publication card shows the first page of the paper, rendered by
`previews.mjs` into `docs/assets/previews/` (see the comment at its top). The
build only renders previews that are missing, which needs `pdftoppm`
(poppler-utils) and ImageMagick's `magick`; commit the new images together
with the `publications.md` entry, so the deploy workflow never has to.

A paper with `arxiv:` but no `pdf:` links its PDF button and preview to the
arXiv PDF (marked as the arXiv version); add `pdf:` once the published version
is out and both switch to it.

If a paper's `pdf:` link can't be downloaded (ACM serves scripts a bot check),
the arXiv version from `arxiv:` is used instead. Otherwise, download the PDF
yourself and point `preview:` at it (a path relative to `docs/`, or a URL).

Clicking a preview shows the PDF in the page, which hosts like Springer and ACM
forbid; for those the arXiv version is shown, if there is one. An open-access
paper (e.g. CC BY) can instead be copied to `docs/assets/papers/` and named in
`preview:`, so the published version is shown from this site.

## CV map

On wide screens, a map next to the CV shows the city of each entry (see
`cv-map.mjs`). When adding an entry in a new city, add the city's coordinates to
`CITIES` there; the build prints a warning for entries it has no dot for. The
country outlines in `europe-map.json` come from
[Natural Earth](https://www.naturalearthdata.com) (public domain), via
`europe-map.mjs`.
