---
date: 2026-07-01
title: "Example: Deploy rollback"
description: "A sample rollback incident report used to demonstrate reverse date ordering."
---

# Example: Deploy rollback

## Summary

A deployment was rolled back after a configuration mismatch caused broken links
in the generated site. This sample entry exists so the homepage table has more
than one report to sort.

## Impact

- The affected build was live briefly before rollback.
- Previously published pages remained available after the rollback completed.

## What Happened

The build used a base path that did not match the hosting target.

## Lessons Learned

- Keep hosting configuration close to the site configuration.
- Run a production build before publishing changes.

## Links

- [How to Add a Log](../add-log.md)
- [Project README](../README.md)
