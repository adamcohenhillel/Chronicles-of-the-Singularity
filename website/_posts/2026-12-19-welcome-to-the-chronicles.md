---
layout: post
title: "Welcome to the Chronicles of the Singularity"
date: 2026-12-19 12:00:00 +0000
summary: "Setting up a simple home for field notes, essays, and ongoing research."
tags: [meta, log]
research_path: research
---

This blog is a simple, durable place to document my exploration throughout the singularity — what changes, what holds up, and what experiments reveal along the way.

## How this repository works

Everything lives in one GitHub repository:

- **`website/_posts/`** holds published blog entries like this one.
- **`website/_drafts/`** holds posts in progress (previewed locally from `website/` with `bundle exec jekyll serve --drafts`).
- **`research/`** holds raw, ongoing research — notes, scripts, notebooks, and data — kept completely separate from the static site build so unfinished artifacts never break deployment.

When a post draws from an active line of research, setting `research_path` in the front matter links directly to the corresponding folder in the repository.

```yaml
---
title: "Your Post Title"
date: 2026-12-19 12:00:00 +0000
summary: "One-sentence summary shown on the home page."
tags: [agents, evals]
research_path: research/example-topic
math: false
---
```

Replace or delete this starter post whenever you are ready to publish your first real chronicle.
