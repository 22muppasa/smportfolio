# Sashank Muppaneni · Software engineering & design

[Open the portfolio](https://22muppasa.github.io/smportfolio/) · [GitHub profile](https://github.com/22muppasa) · [LinkedIn](https://www.linkedin.com/in/sashank-muppaneni-5926b422b/)

A static portfolio with project filters, an interactive SVG study, and engineering walkthroughs alongside a gallery of web designs.

![Portfolio preview](images/cover.png)

[Public résumé](https://22muppasa.github.io/smportfolio/Sashank-Muppaneni-Resume.pdf) · [Workflow recording](https://github.com/22muppasa/queueforge/blob/main/evidence/workflow-history.json)

## Explore the work

- [QueueForge](https://22muppasa.github.io/smportfolio/#queueforge) compares admission, completion and queue delay using [recorded trials](https://github.com/22muppasa/queueforge/blob/main/evidence/benchmark-results.md).
- [CampusIndex](https://22muppasa.github.io/smportfolio/#CampusIndex) separates the [50,000-document benchmark](https://github.com/22muppasa/CampusIndex/blob/main/benchmarks/latest.md) from the 18-page offline interface.
- [GlucoGuard](https://22muppasa.github.io/smportfolio/#glucoguard) displays measured precision and recall from [validation counts](https://github.com/22muppasa/GlucoGuard-ML/blob/main/validation.json). No health information is collected.
- [LifeOS Boards](https://github.com/22muppasa/LifeOS-Boards) models user-defined trackers in SQLite. [GlucoGuard ML](https://github.com/22muppasa/GlucoGuard-ML) serves the exported neural network trained from the original 100,000-row file.
- [Website gallery](https://22muppasa.github.io/smportfolio/#stellaraero) includes aerospace, event, restaurant and storefront design.

## Local preview

Run `python -m http.server 8080 --bind 127.0.0.1` in the repository and open http://127.0.0.1:8080/. No build, API keys or external JavaScript dependencies are required. Project content is in `index.html`, layout in `style.css` and interactions in `site.js`.
