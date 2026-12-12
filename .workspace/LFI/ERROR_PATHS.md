# Error Paths — nextjs-template

## CLI
- Unknown command → show usage/help
- Missing template → error with available templates
- Copy failure → report filesystem errors

## Validation
- Template missing required files → validation fails
- Dependency install fails → validation fails (or reported)
- Lint/typecheck fails → validation fails
- API-only template UI checks → exempted (by design)

## Build/Lint
- Script errors → non-zero exit, logged

## Notes
Follow existing behavior in `scripts/validate-all.js` and `scripts/lint-templates.js`.
