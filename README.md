# Madhumitha Rameshbabu — Portfolio

Personal portfolio website for **Madhumitha Rameshbabu**, Senior Finance Data Analyst based in Cologne, Germany.

Static HTML / CSS / JS — no build step. Renders identically in any modern browser. Bilingual (EN / DE).

## Run locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000/
```

Or serve with any static host (Vercel, Netlify, GitHub Pages, Cloudflare Pages, S3 + CloudFront, etc.).

## Structure

```
.
├── index.html              English homepage
├── styles.css              Design tokens + all styling
├── script.js               Nav, reveals, stat counters, contact form
├── cv.pdf                  Downloadable CV
├── sitemap.xml
├── robots.txt
├── assets/                 SVG illustrations, mockups, favicon
├── case-study/             EN case-study deep dives
└── de/
    ├── index.html          German homepage
    └── case-study/         DE case-study deep dives
```

## Deploy to GitHub Pages

1. Push to a public repo on GitHub.
2. Repo **Settings → Pages → Source**: `Deploy from a branch`, select `main` and `/ (root)`.
3. The site will be live at `https://<username>.github.io/<repo>/` within a minute.

## Contact

- Email: madhumitha.rameshbabu93@gmail.com
- LinkedIn: [linkedin.com/in/madhumitharameshbabu](https://linkedin.com/in/madhumitharameshbabu)
