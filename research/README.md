# Research

This directory holds direct, ongoing research: notes, experiments, scripts, notebooks, and data.

The Jekyll site lives separately in `website/`, and the GitHub Pages workflow only triggers on changes under `website/`. Raw artifacts and code will not break the site build or be published to `singularitychronicles.com` until you write a post in `website/_posts/`.

## Suggested structure

Create one folder per topic or experiment (copy `_template/` to start quickly):

```text
research/
├── _template/
│   └── README.md
└── <topic-slug>/
    ├── README.md        # Question, setup, observations, and conclusions
    ├── notes.md         # Chronological working log (optional)
    └── ...              # Scripts, notebooks, datasets, or outputs
```

## Linking research to a blog post

To display a link back to a research folder at the top of a blog post, add `research_path` to the post's front matter:

```yaml
---
title: "Post title"
research_path: research/<topic-slug>
---
```

## Active threads

- *(Add links to topic folders here as you start them.)*
