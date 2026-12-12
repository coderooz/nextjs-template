# Diagrams — nextjs-template

```mermaid
flowchart TD
  A[User runs CLI: nextjs-template] --> B[cli/index.js]
  B --> C{Select action}
  C -->|list/info| D[Read templates/* metadata]
  C -->|use/copy| E[scripts/use-template.ps1]
  
  G[npm test] --> H[scripts/validate-all.js]
  H --> I[Validate templates]
  
  K[npm run lint] --> L[scripts/lint-templates.js]
  M[npm run build] --> N[scripts/build.js]
```
