---
date: 2026-07-08
title: "Example: Search index delay"
description: "A sample incident report showing the expected front matter and report structure."
---

# Example: Search index delay

## Summary

Search results lagged behind published content for a subset of pages. This sample
entry demonstrates the incident report format used by the site.

## Impact

- Some newly published pages were not immediately discoverable through search.
- Direct links and navigation continued to work.

## What Happened

The indexing job completed successfully, but the site used stale generated data
from a previous build.

## Lessons Learned

- Treat generated search data as part of the deploy artifact.
- Verify search behavior during preview before publishing.

## Links

- [How to Add a Log](../add-log.md)
- [Project README](../README.md)
