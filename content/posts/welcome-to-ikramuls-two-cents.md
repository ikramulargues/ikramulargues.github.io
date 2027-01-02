---
title: "Welcome to Ikramul's two cents"
date: 2026-12-31T10:00:00+06:00
summary: "Why plain static sites, self-hosted fonts, and slow, deliberate writing still beat noisy publishing platforms."
description: "Why Ikramul's two cents runs on Hugo, self-hosted English and Bangla fonts, and plain static HTML instead of noisy publishing platforms."
lang: "en"
tags: ["essays", "web", "meta"]
thumbnail: "/images/welcome-thumbnail.webp"
thumbnailAlt: "Minimalist dark editorial illustration of a fountain pen nib casting cyan and purple light across dark layered paper planes"
draft: false
---

Starting a blog in late 2022 feels slightly stubborn. Most writing now passes through recommendation engines, short-form threads, or bloated frameworks that ship megabytes of JavaScript just to display three paragraphs of text.

This site takes the opposite bet: **simplicity compounds**. Plain Markdown compiled by [Hugo](https://gohugo.io/) into static HTML leaves almost nothing to break, nothing to track, and nothing standing between a sentence and the person reading it.

## What makes a static site worth keeping

A personal site succeeds when it feels effortless to return to five years later. That mostly comes down to restraint:

- **Own the source files.** Markdown posts live in Git right alongside the templates and styles.
- **Self-host critical assets.** Both `Merriweather Bold` and `Shorif Sandwip` ship directly as local WOFF2 files from this repository, with zero third-party font requests.
- **Respect the reader's eyes.** Perpetual dark surfaces (`#050608` canvas, `#0d0f14` cards) paired with disciplined cyan and purple accents keep focus on the prose.

> Good software gets out of the way. Good writing earns the space that remains.

### Checking a build locally

Every change can be verified locally before publishing to GitHub Pages:

```bash
# Build production output with garbage collection and minification
hugo --gc --minify

# Start a quick local HTTP server for inspection
python3 -m http.server 1313 --directory public
```

If an idea holds up under a quiet dark page and generous margins, it belongs here. If it doesn't, the editor stays closed.
