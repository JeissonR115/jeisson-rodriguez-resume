# Tasks

## 1. JSON-derived identifiers and types

- [x] 1.1 Reshape `skills.json` into an object keyed by each skill ID while preserving all records and relationships; update the catalog parser and verify the parsed catalog matches the current data.
- [x] 1.2 Derive skill IDs from `keyof typeof skillData` and related record IDs and translation keys from `AppResources`; replace unrestricted strings in skill selection, origins, examples, provenance, and `SkillText`; verify invalid IDs and locale keys fail TypeScript checking.

## 2. Skill module exports

- [x] 2.1 Restructure the affected skill components, catalog, and provenance modules to use at most one export declaration per TypeScript file, splitting APIs or types where needed; verify all consumers compile and no affected file has multiple export declarations.

## 3. Integration verification

- [x] 3.1 Run `pnpm build`; resolve type errors without adding unrestricted `string` types or `as never` casts to the skill API, and verify visitor-visible behavior and skill values and relationships are unchanged.
