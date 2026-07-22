# RHTCC Website

Static website for the Redmond Hindu Temple and Culture Center.

Published as a GitHub Pages project site at:

https://badalyadav.github.io/RHTCC/

## Structure

```text
assets/
  css/                  Shared and page-specific styles
  images/               Published images and isolated draft media
  js/                   Shared and page-specific scripts
docs/                    Content drafts and internal documentation
events/                  Standalone event pages
index.html               Home page
*.html                   Primary site pages
```

Shared styles and scripts belong directly under `assets/css` and `assets/js`.
Page-specific files belong in the corresponding `pages` subfolder. Published
images should be grouped by purpose; unfinished source media stays in
`assets/images/drafts` until it is ready for use.

Major events should use `events/<event-name>/index.html`, with their media under
`assets/images/events/<event-name>/`.

Open `index.html` directly in a browser to view the site; no build step is
required.

## Deployment

Pushing to the `main` branch deploys the site through the GitHub Actions
workflow in `.github/workflows/deploy-pages.yml`. In the repository's GitHub
Pages settings, set **Source** to **GitHub Actions**.

All internal links and assets use relative paths so the site works beneath the
`/RHTCC/` project path of the main `badalyadav.github.io` site.