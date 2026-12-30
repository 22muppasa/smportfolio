# Sashank Muppaneni · Software engineering & design

[Open the portfolio](https://22muppasa.github.io/smportfolio/) · [GitHub profile](https://github.com/22muppasa) · [LinkedIn](https://www.linkedin.com/in/sashank-muppaneni-5926b422b/)

A static portfolio with project filters, an interactive SVG study, and engineering walkthroughs alongside a gallery of web designs.

![Portfolio preview](images/cover.png)

[Public résumé](https://22muppasa.github.io/smportfolio/Sashank-Muppaneni-Resume.pdf) · [Workflow recording](https://github.com/22muppasa/queueforge/blob/main/evidence/workflow-history.json)

## Explore the work

- [QueueForge](https://22muppasa.github.io/smportfolio/#queueforge) compares admission, completion and queue delay using [recorded trials](https://github.com/22muppasa/queueforge/blob/main/evidence/benchmark-results.md).
- [XPerience Coding](https://22muppasa.github.io/smportfolio/#xperience) shows an actual capture of the public XPerience Coding homepage and summarizes the platform and coding camps.
- [RelayGate](https://22muppasa.github.io/smportfolio/#relaygate) shows completed and rejected requests together. The [overload test](https://github.com/22muppasa/RelayGate/blob/main/benchmarks/README.md) uses two local mock backends.
- [CampusIndex](https://22muppasa.github.io/smportfolio/#CampusIndex) separates the [50,000-document benchmark](https://github.com/22muppasa/CampusIndex/blob/main/benchmarks/latest.md) from the 18-page offline interface.
- [GlucoGuard](https://22muppasa.github.io/smportfolio/#glucoguard) shows the actual public GlucoGuard homepage with its measured precision and recall in the project’s technical details, based on [validation counts](https://github.com/22muppasa/GlucoGuard-ML/blob/main/validation.json). The portfolio itself does not collect health information.
- [LifeOS Boards](https://github.com/22muppasa/LifeOS-Boards) models user-defined trackers in SQLite.
- [Website gallery](https://22muppasa.github.io/smportfolio/#stellaraero) includes aerospace, event, restaurant and storefront design.

## Local preview

Run `python -m http.server 8080 --bind 127.0.0.1` in the repository and open http://127.0.0.1:8080/. No build, API keys or external JavaScript dependencies are required. Project content is in `index.html`, layout in `style.css` and interactions in `site.js`.

## Browser checks

With Python and Google Chrome installed, run the following from the repository root.

```sh
python -m pip install playwright
python check_portfolio.py
python check_portfolio.py https://22muppasa.github.io/smportfolio/
```

The same checks run against the local file and the GitHub Pages deployment at eight viewport widths from 320 to 1440 pixels. They cover filter URLs across refresh, Back and Forward, the XPerience hero image and project link, crash recovery playback, load controls, the GlucoGuard hero image, direct links and horizontal overflow. They do not open external demos or submit any forms.

[Featured](https://22muppasa.github.io/smportfolio/#projects) · [Engineering](https://22muppasa.github.io/smportfolio/#engineering) · [Design](https://22muppasa.github.io/smportfolio/#design) · [All](https://22muppasa.github.io/smportfolio/#all-projects)

## Updating a project

Each project is an article in `index.html`. Keep its ID stable so résumé and profile links still open the case study. Set `data-kind` to `engineering`, `design` or both. Place articles marked `data-featured` first so the expansion button can focus the first additional project. Update the expected counts in the browser checks when the collection changes.

Use public screenshots or explicitly labeled illustrations. Link measurements to the reports that define the workload and units. When changing styles or scripts, update the corresponding version query in the HTML, then check both the local preview and deployed page.
