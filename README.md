# Chronicles of the Singularity

Source repository for [singularitychronicles.com](https://singularitychronicles.com) and ongoing research notes.

## Repository layout

- `research/` — Direct ongoing research (notes, scripts, notebooks, data). Never triggers website deploys.
- `website/` — Jekyll static site deployed to [singularitychronicles.com](https://singularitychronicles.com):
  - `website/_posts/` — Published blog posts (`YYYY-MM-DD-slug.md`)
  - `website/notebook/` — Public notes on open questions, listed separately from articles
  - `website/_drafts/` — Work-in-progress posts
  - `website/_layouts/`, `website/_includes/`, `website/assets/` — Minimal custom light-mode theme (RSS, SEO, syntax highlighting, optional KaTeX math)
  - `website/CNAME` — Custom domain (`singularitychronicles.com`)
- `.github/workflows/pages.yml` — GitHub Actions workflow that builds `website/` and deploys to GitHub Pages

## Local development

Install dependencies locally (stored in `website/vendor/bundle`):

```bash
cd website
bundle config set --local path vendor/bundle
bundle install
```

Run the local server with live reload:

```bash
cd website
bundle exec jekyll serve --livereload
```

Include drafts while writing:

```bash
cd website
bundle exec jekyll serve --livereload --drafts
```

The site is served at `http://127.0.0.1:4000`.

## Writing a new post

Create a file in `website/_posts/` named `YYYY-MM-DD-short-slug.md`:

```markdown
---
title: "Your Post Title"
date: 2026-12-19 12:00:00 +0000
description: "A short subtitle that explains why the investigation matters."
topics: [History, Mathematics]
tags: [topic-one, topic-two]
research_path: research/optional-folder
math: false
---

Post content in Markdown.
```

Set `math: true` to load KaTeX math rendering (`$...$` and `$$...$$`) for that post.

## Subjects and research notes

The article and notebook indexes build their filters from each entry’s `topics`. Use a list, even for one subject such as `topics: [Hardware]`. History and Hardware stay visible when empty. A new subject appears automatically on the index that uses it. The optional `image` field supplies an article thumbnail.

To publish an open question, add a Markdown file under `website/notebook/` alongside the existing notes. Give it `layout: note`, a title, description, date, topics and a unique permalink such as `/notebook/test-bench/`. Include the evidence, what remains uncertain and the next test. Notes have their own pages and stay out of the article list and RSS feed.

Both indexes search titles, descriptions, tags, topics and full text. Search runs in the browser. The first search downloads `search.json`, which Jekyll generates from the public articles and notebook pages. Use `_drafts/` or a private location for unpublished material.

## Publishing to GitHub Pages (`singularitychronicles.com`)

1. Push changes under `website/` to `main` on GitHub.
2. Open **Settings → Pages** in the GitHub repository:
   - Under **Build and deployment → Source**, select **GitHub Actions**.
   - Under **Custom domain**, enter `singularitychronicles.com` and save.
3. Add these DNS records at your domain registrar:

   | Type | Host / Name | Value |
   | --- | --- | --- |
   | `A` | `@` | `185.199.108.153` |
   | `A` | `@` | `185.199.109.153` |
   | `A` | `@` | `185.199.110.153` |
   | `A` | `@` | `185.199.111.153` |
   | `CNAME` | `www` | `adamcohenhillel.github.io` |

   Optional IPv6 (`AAAA` records for `@`): `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.

4. After DNS propagates, return to **Settings → Pages** and enable **Enforce HTTPS**.
