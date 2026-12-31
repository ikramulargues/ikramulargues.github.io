# Ikramul's two cents

A perpetual dark-mode, PaperMod-inspired [Hugo](https://gohugo.io/) blog built for bilingual essays in **English** (`Merriweather Bold`) and **বাংলা** (`Shorif Sandwip`), styled strictly with black, white, grey, cyan, and purple.

## Features

- Perpetual dark mode (`color-scheme: dark`, `#050608` canvas, cyan `#22d3ee` & purple `#c084fc` accents, WCAG AA/AAA contrast)
- Self-hosted WOFF2 typography with automatic script switching via `unicode-range`:
  - English / Latin: **Merriweather Bold** (700) & Bold Italic
  - Bangla (`U+0964–0965`, `U+0980–09FF`): **Shorif Sandwip** (no faux-bold synthesis)
- PaperMod-inspired reading experience: collapsible Table of Contents, breadcrumbs, reading time, word count, prev/next post links, year/month archives, tag pages, custom dark syntax highlighting with copy buttons, and bilingual client-side search (`/search/`)
- Clean SEO defaults: canonical URLs, Open Graph, Twitter Cards, `WebSite` / `BlogPosting` JSON-LD, RSS feed, `sitemap.xml`, and `robots.txt`

## Local development

Requires **Hugo Extended** (`v0.158+`; CI uses `v0.174.0`).

```bash
# Preview locally with drafts
hugo server -D

# Production build into ./public
hugo --gc --minify
```

## Writing posts

Create a new post:

```bash
hugo new content/posts/my-post.md
```

Use frontmatter to set language metadata and an optional 3:2 thumbnail:

```yaml
---
title: "Post title"
date: 2026-12-31
summary: "One-line summary shown in post lists and meta tags."
lang: "en" # use "bn" for Bangla posts
tags: ["essays"]
thumbnail: "/images/my-cover.webp" # optional; displayed above title inside a 3:2 frame (shrunk with blank borders if non-3:2)
thumbnailAlt: "Descriptive alt text for the thumbnail image."
draft: false
---
```

The home page displays up to **5 latest posts**; once more than 5 posts exist, older posts shift to `/older/` (page 2, page 3, etc.) with up to **10 posts per page**. Posts without `thumbnail` omit the image container entirely.

Mixed English and Bangla prose works automatically inside plain Markdown — no raw HTML spans needed.

## Deployment (GitHub Pages)

Push to `main` after enabling **Settings → Pages → Build and deployment → Source: GitHub Actions**. The workflow at `.github/workflows/hugo.yml` builds and publishes `./public` automatically.
