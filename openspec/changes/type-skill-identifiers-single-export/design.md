# Design

## Context

See `proposal.md` for motivation and scope. `skills.json` is currently imported through `resolveJsonModule`, whose inferred string fields do not provide a literal union for `id`. Skill APIs and JSON backed skill relationships therefore use `string`; `SkillText` also accepts unrestricted translation namespace and key strings despite the typed `AppResources` and i18next configuration. Several skill files export multiple declarations.

## Goals / Non-Goals

**Goals:**

- Derive literal unions directly from JSON object keys, with no manually duplicated ID list or generated files.
- Carry those unions through skill APIs and `SkillText` translation arguments.
- Keep each affected TypeScript module to at most one export declaration.
- Keep runtime parsing and current visitor-visible behavior intact.

**Non-Goals:**

- Change the contents or relationships in skill, experience, education, project, or locale JSON.
- Change the skill panel UX or introduce a new dependency.
- Replace runtime validation of imported JSON with compile-time checks alone.

## Decisions

- **Key the skill JSON object by skill ID.** Reshape `skills.json` into an object whose property names are the IDs and whose values retain the existing skill fields. Define the ID type as `keyof typeof skillData`; the JSON property names remain literal types under `resolveJsonModule`, like the keys used by `AppResources`. Avoid generated declarations and a separate handwritten ID union.
- **Use resource keys for related localized record IDs.** Derive experience, education, and project origin identifiers from the corresponding keys in `AppResources`. Type selected skill IDs, `SkillMention`, grouped skill IDs, provenance lookups, examples, and origin IDs with these unions. Keep arbitrary strings only for genuinely free-form values such as display text and external URLs.
- **Use existing locale resource types for `SkillText`.** Derive namespaces and translation keys from `AppResources`, and constrain supported skill tags to the skill ID union. This removes unrestricted `string` arguments and `as never` casts while leaving locale JSON as the text source.
- **Limit exports to one declaration in each affected module.** Keep a default export for a module's main component, hook, provider, or catalog API. Move reusable types into focused type modules and split files that expose separate public entry points. Do not use a barrel that re-exports several declarations, since it would defeat the constraint.
- **Keep runtime validation.** Parsers continue checking unknown JSON values, duplicate IDs, and unknown cross references. The generated unions catch invalid references during TypeScript compilation; runtime validation still protects data at application startup.

## Risks / Trade-offs

- [Changing skills.json from a list to an object can affect parsing code] → Keep the exported catalog API stable and validate records and duplicate keys at startup.
- [Typed i18next paths may reject dynamically constructed keys] → Prefer literal translation keys or small typed helpers at call sites; do not restore broad string casts to make errors disappear.
- [Splitting modules can churn imports] → Update affected imports in the same task and verify the whole app with the strict TypeScript build.
- [One export per module can make some imports less convenient] → Use a single default export for each module's primary API and keep types in dedicated modules.

## Migration Plan

Reshape the skills JSON while preserving its records, migrate the parser and skill APIs to data-derived types, split exports while updating consumers, then run `pnpm build`. Rollback can revert the JSON shape, parser, and import/type changes together; skill values and relationships remain unchanged.
