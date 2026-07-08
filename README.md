# Lessons Learned

A VitePress site for incident reports and lessons learned.

## Development

Install dependencies:

```sh
pnpm install
```

Start the local docs server:

```sh
pnpm dev
```

Build the site:

```sh
pnpm build
```

## Incident Reports

Add incident reports as Markdown files in `log/`. Each report should use this
front matter:

```md
---
date: YYYY-MM-DD
title: "Incident title"
description: "Short one-sentence description."
---
```

The homepage table is generated from the front matter in `log/*.md`, sorted in
reverse date order. VitePress local search indexes report titles, descriptions,
and Markdown content.

The sidebar is also generated from `log/*.md`, using each report's `date` and
`title` front matter in reverse date order.

See `add-log.md` for the full log-writing workflow.
