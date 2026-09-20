# RHTCC Website

Static website for the Redmond Hindu Temple and Culture Center.

Published as a GitHub Pages project site at:

https://badalyadav.github.io/RHTCC/

## Structure

```text
assets/
  css/                  Shared and page-specific styles
  flyers/               Selected flyers, gallery originals and generated WebP copies
  images/               Published images and isolated draft media
  js/                   Shared and page-specific scripts
docs/                    Content drafts and internal documentation
events/                  Standalone event pages
pages/                   Primary site pages
tools/                   Local maintenance scripts and design utilities
index.html               Home page
```

Shared styles and scripts belong directly under `assets/css` and `assets/js`.
Public pages other than the home page belong under `pages/`. Page-specific
styles and scripts belong in the corresponding `assets` subfolder. Published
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

### Page structure

Primary pages use one shared semantic structure: the top navigation, a
`.page-hero` picture header, any number of content sections, and the footer.
Direct child sections inside `main` automatically cycle through the shared
sandal cream, turmeric, soft saffron, warm clay, marigold wash and rose beige
palette, so extending a page requires only another section:

```html
<main>
  <header class="page-hero">
    <div class="container">
      <span class="kicker">Page label</span>
      <h1>Page title</h1>
      <p>Short introduction.</p>
    </div>
  </header>

  <section id="first-section">
    <div class="container">...</div>
  </section>

  <section id="another-section">
    <div class="container">...</div>
  </section>
</main>
```

Sections can keep their content-specific layout classes. If a section needs an
intentional surface override, set its `--section-background` and
`--section-accent` custom properties in the page stylesheet instead of adding
another global selector.

In VS Code, open **Run and Debug**, select **Run website**, and press **F5**.
This starts the same Python static server and opens the site in Chrome with
browser debugging enabled.

To preview the site on a phone connected to the same Wi-Fi network, keep the
VS Code debug session running and browse to `http://<computer-ip>:8000/`.
Find the computer's Wi-Fi address with:

```powershell
(Get-NetIPAddress -AddressFamily IPv4 -InterfaceAlias "Wi-Fi").IPAddress
```

Windows may prompt for firewall access the first time the server runs. Allow
Python on private networks so other devices on the local network can connect.

### Update calendar events

Daily Ārtī and recurring weekly programs are maintained separately in
`content/program-schedule.js`. Dated festivals and temple events are maintained
in yearly files named `content/calendar-events-YYYY.csv`. Each CSV includes
display metadata for tithi, source, icons, images, date ranges, times, detail
pages, flyers, news, registration, contact links and external websites. Use
`published=false` to keep a draft row out of the site.

Use `source=temple` for a confirmed RHTCC activity and `source=panchang` for a
general Hindu observance. Only temple events appear in the promotional
timeline. Panchang observances are an optional layer in the detailed calendar.

- `date` is the required start date.
- `end_date` is optional and inclusive for multi-day programs.
- `start_time` and `end_time` use 24-hour `HH:mm` values.
- `time_label` can clarify schedules such as “Every day” or “At moonrise.”
- `image` should use the matching lightweight WebP when one is available;
  `flyer_url` may link to the selected full-resolution flyer. Essential event
  facts must also be present as structured text.
- `contact_url` is for questions or appointment-based programs.

Recurring flyers belong on the corresponding entry in
`content/program-schedule.js`; do not create a dated calendar row for every
weekly occurrence.

After editing a yearly CSV, validate all files and regenerate the browser data:

```powershell
.\tools\sync-calendar-events.ps1
```

Commit the yearly `content/calendar-events-YYYY.csv` files and
`content/calendar-events.generated.js`. The generated JavaScript combines all
years and keeps the calendar available on GitHub Pages and when the site is
opened directly from the file system. The observances were transcribed from
the Drik Panchang Hindu calendar for Redmond, Washington and should be reviewed
before each annual update.

### Update the flyer gallery

Review and select flyer artwork in the
[RHTCC Flyer Gallery](https://badalyadav.github.io/RHTCC/admins/flyer-gallery/).

The flyer directories have separate purposes:

- `assets/flyers/` contains the flyers currently selected for use on the site.
- `assets/flyers/gallary-originals/` contains full-resolution gallery sources
  managed by Git LFS.
- `assets/flyers/gallary-webp/` contains generated, lightweight gallery images
  that GitHub Pages can serve directly.

Only selected files directly under `assets/flyers/` should be used as
full-resolution flyer destinations. A matching generated file in
`gallary-webp/` may be used as the card preview. Other gallery variants are
design sources, not a list of published events.

After adding or replacing a PNG or JPEG in `gallary-originals`, generate the
corresponding WebP files:

```powershell
python .\tools\sync-flyer-gallery.py
```

The script requires Pillow (`python -m pip install Pillow`). It preserves each
source image's dimensions, skips current outputs, creates changed or missing
WebP files, and removes stale WebP files that no longer have a source. Use
`--force` to regenerate every output. Add new generated filenames, group
category and schedule, and display labels to `assets/js/pages/flyer-gallery.js`.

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
