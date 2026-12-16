# Sift website

Static marketing site for Sift, served by GitHub Pages from `main` (root).

- `index.html` — the whole site (hero, how it works, FAQ with FAQPage schema, contact form)
- `apps-script/Code.gs` — Google Apps Script that writes contact-form messages into the "Sift - Contact requests" Google Sheet. Deploy it as a web app and paste its URL into `CONTACT_ENDPOINT` in `index.html`.
- `privacy.html`, `terms.html` — policy pages generated from `privacy.md` and `terms.md` by `python3 build_pages.py`
- `llms.txt`, `robots.txt`, `sitemap.xml` — search and AI-answer-engine discovery
