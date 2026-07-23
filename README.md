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

See [docs/WEBSITE_MAP.md](docs/WEBSITE_MAP.md) for the current and proposed page
flow, planned form destinations, and link consistency rules.

No build step is required. The site can be opened directly from `index.html` or
previewed through a local static server. For example, with Python installed:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000/`.

### Update upcoming events

Edit `content/upcoming-events.md`, then update the fallback used when the site
is opened directly from a `file://` URL:

```powershell
.\tools\sync-upcoming-events.ps1
```

Commit both `content/upcoming-events.md` and
`content/upcoming-events.generated.js`. Hosted pages load the Markdown directly;
the generated file exists because browsers do not permit a local HTML file to
fetch another local file.

## Deployment

The site is deployed automatically to GitHub Pages by the workflow in
`.github/workflows/deploy-pages.yml`. No local build step is required.

### Publish an update

Commit the website changes and push them to `main`:

```powershell
git add .
git commit -m "Describe the website update"
git push
```

Each push to `main` starts the **Deploy static site to GitHub Pages** workflow.
GitHub packages the repository, publishes it to the `github-pages` environment,
and updates https://badalyadav.github.io/RHTCC/.

### Check or run a deployment

Open the repository's **Actions** tab and select **Deploy static site to GitHub
Pages**. A green check means the deployment completed; a yellow indicator means
it is queued or running; a red X means a step failed and its logs should be
reviewed.

The workflow can also be started manually from that page with **Run workflow**.
This republishes the current `main` branch without requiring another commit.

### GitHub Pages settings

Under **Settings > Pages**, keep **Source** set to **GitHub Actions**. The
repository may remain private with GitHub Pro, but the published Pages website
is public. Do not commit passwords, API keys, private documents, or unpublished
media that must not be publicly accessible.

All internal links and assets use relative paths so the site works beneath the
`/RHTCC/` project path of the main `badalyadav.github.io` site.
