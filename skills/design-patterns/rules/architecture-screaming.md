---
title: Screaming Architecture
category: Architecture
tags: architecture, screaming-architecture, folder-structure
source: not from refactoring.guru
---

## Screaming Architecture

- The top-level folder structure should scream the business domain, not the framework: `billing/`, `shipping/`, `catalog/`, not `controllers/`, `services/`, `models/`.
- A newcomer reading the folder tree should learn what the system does before learning what framework it uses.
- Framework-first structure is a violation signal even if the code inside is otherwise clean.
- Pairs naturally with Clean/Hexagonal Architecture: domain folders at the top, framework wiring pushed to the edges inside each domain folder.
- Avoid when: the app has a single domain or only a handful of files, or the framework mandates the folder layout (e.g., file-based routing); in that case keep the mandated folders thin and put domain code beside them.
- Simpler alternative: a flat structure with domain-named files (`invoice.ts`, `shipment.ts`) until a second domain appears.
