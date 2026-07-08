---
title: "How to Add a Log"
description: "Steps for adding a new incident report to the lessons learned log."
---

# How to Add a Log

Create one Markdown file for each incident report in `log/`.

## 1. Name the File

Use the incident date followed by a short slug:

```text
log/YYYY-MM-DD-short-incident-title.md
```

For example:

```text
log/2026-07-08-search-index-delay.md
```

## 2. Add Front Matter

Every log needs `date`, `title`, and `description` front matter:

```md
---
date: YYYY-MM-DD
title: "Incident title"
description: "Short one-sentence description."
---
```

The homepage table and sidebar use this front matter. Logs are listed in reverse
date order, with the newest report first.

## 3. Write the Report

Use headings that make the incident easy to scan:

```md
# Incident title

## Summary

What happened, in a few sentences.

## Impact

- Who or what was affected.
- How long the impact lasted.

## What Happened

The relevant timeline and contributing factors.

## Lessons Learned

- What should change next time.

## Links

- Related ticket:
- Pull request:
- Dashboard:
```

## 4. Preview the Site

Run the local docs server:

```sh
pnpm dev
```

Then check the homepage table, generated sidebar, report page, and local search.
