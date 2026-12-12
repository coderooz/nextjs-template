# Logic Flow Index — nextjs-template

\\\yaml
lfi:
  name: LOGIC_FLOW_INDEX
  version: 1.0
  status: active
  created: 2026-10-26
  last_updated: 2026-10-26
  last_verified: 2026-10-26
  verification_scope: full
\\\

---

## 1. Overview

This Logic Flow Index (LFI) documents runtime/operational flows for the nextjs-template repository (CLI + template collection). It focuses on: template listing/scaffolding, build/lint/validation, and template copy.

Related: \.workspace/PRI/PROJECT_REFERENCE_INDEX.md\, \AGENTS.md\, \opencode.jsonc\.

---

## 2. Core Flows

### Flow 1: CLI — list/info/use (template scaffolding)
- Entry: \cli/index.js\ (bin: \
extjs-template\)
- Behavior (as implemented): basic CLI that displays available templates and usage. Uses Node.js ESM.
- Key nodes: \cli/index.js\ → (reads templates/) → displays info
- Notes: MVP implementation; commands referenced in docs (create/use/validate) may be partial.

### Flow 2: Build templates
- Entry: \scripts/build.js\
- Purpose: Prepare templates for distribution (npm files include cli/, templates/, scripts/)
- Trigger: \
pm run build\, \
pm run prepare\

### Flow 3: Lint templates
- Entry: \scripts/lint-templates.js\
- Purpose: Lint template contents
- Trigger: \
pm run lint\, \
pm run prepublishOnly\

### Flow 4: Validate all templates
- Entry: \scripts/validate-all.js\
- Purpose: Comprehensive validation of all templates (dependencies, structure, lint/typecheck as applicable)
- Trigger: \
pm test\
- Notes: Recent changes (commits) show exemptions and dependency installation per template.

### Flow 5: Use template (copy)
- Entry: \scripts/use-template.ps1\ (PowerShell)
- Purpose: Copy a selected template to target directory
- Usage: Documented in README/AGENTS

---

## 3. Component Interactions (summary)

- \package.json\ (bin) → \cli/index.js\
- \cli/index.js\ ↔ \	emplates/*\ (metadata/display)
- \scripts/*\ ↔ \	emplates/*\ (build/lint/validate)
- \.github/workflows/*\ support CI/publish/release (separate from local flows)

---

## 4. Error Paths

- Missing template directory → CLI/scripts should fail gracefully with message
- Invalid template name → validation fails
- Missing deps in template → validate-all installs deps per template (with exemptions)
- Lint/typecheck failures → validation fails

---

## 5. Verification

- Last verified: 2026-10-26
- Scope: full (based on repository inspection)
- Source of truth: filesystem (\cli/\, \scripts/\, \	emplates/\)
