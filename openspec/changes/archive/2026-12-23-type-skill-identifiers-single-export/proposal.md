# Proposal

## Why

Skill identifiers and their origins are still typed as unrestricted `string` in several skill components, so misspelled IDs can pass TypeScript checks. The same modules also expose multiple exports, against the requested one-export-per-file organization.

## What Changes

- Derive the skill identifier type from keys in `skills.json` without maintaining a second handwritten list of IDs or a code generator.
- Replace unrestricted strings with the corresponding data-derived types across skill selection, mentions, groups, examples, and provenance APIs; type related record identifiers where they are used as skill origins.
- Constrain `SkillText` namespaces, translation keys, and supported skill tags to the existing i18next resource and skill types.
- Restructure skill modules so each source file has at most one exported declaration, splitting shared types or APIs into focused files as needed.
- Keep the catalog JSON as the source of truth and preserve current runtime behavior and skill relationships.
- Add no dependencies and do not alter localized content or skill relationships.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. This is a TypeScript and module-organization refactor with no change to visitor-visible behavior; `skip_specs: true` records that no spec delta is needed.

## Impact

- Skill modules in `src/components/skills/`, `src/data/skillCatalog.ts`, and `src/helpers/skillProvenance.ts`.
- The shape of `src/data/skills.json` and imports of the affected skill APIs; no runtime behavior or dependencies should change.
- TypeScript build and imports of the affected skill APIs; no runtime behavior or dependencies should change.
