---
title: "Thinking across two languages on one baseline"
date: 2026-12-22T21:15:00+06:00
summary: "Pairing Merriweather Bold for English with Shorif Sandwip for Bangla using CSS unicode-range and zero raw HTML."
lang: "en"
bilingual: true
tags: ["bilingual", "typography", "web"]
draft: false
---

Writing comfortably in both English and বাংলা creates a subtle design problem. Most blog themes pick a crisp Latin typeface and quietly leave Bengali to whatever system font happens to be installed on the visitor's phone or laptop.

The result is jarring: mismatched stroke weights, uneven vertical rhythm, and sudden drops in legibility right in the middle of a sentence like "I spent the evening reading about সন্দ্বীপ and coastal history."

## Automatic script switching with `unicode-range`

Instead of wrapping every Bengali phrase in extra HTML markup, the stylesheet lets the browser assign each character to its proper typeface automatically:

```css
@font-face {
  font-family: "Shorif Sandwip";
  src: url("../fonts/shorif-sandwip.woff2") format("woff2");
  font-weight: 100 900;
  font-display: swap;
  size-adjust: 122%;
  unicode-range: U+0964-0965, U+0980-09FF, U+200C-200D, U+25CC;
}
```

With that range declared, English prose stays strictly in **Merriweather Bold**, while every Bengali word — including conjuncts like প্রযুক্তি, সৃজনশীলতা, and দাঁড়ি (`।`) — switches seamlessly to **Shorif Sandwip**.

### Why disable synthetic bold

Because `Shorif Sandwip` ships as a single well-proportioned weight, setting `font-synthesis-weight: none` keeps the browser from artificially thickening its strokes inside `font-weight: 700` headings and paragraphs. Merriweather renders its real bold glyphs, and বাংলা stays razor-sharp without smeared counters.

## Creating a new bilingual post

Add a post in seconds with Hugo:

```bash
hugo new content/posts/my-bilingual-note.md
```

Write plain Markdown, mix English and বাংলা freely, and let CSS handle the typography.
