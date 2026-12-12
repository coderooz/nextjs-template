# Component Interactions — nextjs-template

## Overview
This document describes interactions between major components.

## Interactions

### CLI <-> Templates
- `cli/index.js` reads/inspects `templates/` to list available templates and show info
- Users invoke copy via `scripts/use-template.ps1` or documented workflows

### Scripts <-> Templates
- `scripts/build.js` processes templates for build/distribution
- `scripts/lint-templates.js` lints template contents
- `scripts/validate-all.js` validates each template (structure, deps, lint/typecheck with exemptions)

### Package <-> CLI/Scripts
- `package.json` defines bin (`cli/index.js`) and scripts pointing to `scripts/*`

## Notes
- Validation behavior has been refined to exempt API-only templates from UI checks and install deps before lint/typecheck.
