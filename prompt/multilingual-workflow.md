# Multilingual Workflow

This document plans future multilingual expansion. Do not add language routing until the business approves the URL and translation strategy.

## Planned Routes

- `/en` English
- `/zh` Chinese
- `/ar` Arabic
- `/es` Spanish
- `/ru` Russian
- `/fr` French
- `/de` German

## Source Process

1. Treat approved English pages as the source content.
2. Freeze product names, specifications, factory facts, and contact details before translation.
3. Build a shared terminology list for seamless knitting, underwear, sportswear, OEM/ODM, quality control, and packaging.
4. Translate for professional B2B buyers rather than word for word.
5. Have a native or market-qualified reviewer approve each language.

## Implementation Plan

1. Confirm whether English remains at `/` or moves to `/en`.
2. Select a Next.js App Router locale architecture.
3. Store shared structured content separately from translated strings.
4. Add localized metadata, canonical URLs, and `hreflang` only after routes exist.
5. Support right-to-left layout for Arabic.
6. Add a language selector after all target routes are usable.

## Quality Rules

- Do not machine-publish unreviewed translations.
- Keep company names, machine counts, inspection percentages, and AQL references consistent.
- Localize inquiry language without changing technical meaning.
- Verify layout expansion, forms, navigation, and mobile behavior in every language.
