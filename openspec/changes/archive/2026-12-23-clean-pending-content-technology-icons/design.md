# Design

## Context

The catalog in `src/data/skills.json` is the source of stable skill IDs. `education.json`, `experiences.json`, and `projects.json` relate records to those IDs; localized examples can be `null`. `SkillExplorer` currently renders a separate example section and substitutes `[PENDIENTE]`, while its provenance view already links experience, education, project, and configured credential destinations. The education and skill-group views share `SkillGroups`. See `proposal.md` and the delta specs for the intended user-visible behavior.

## Goals / Non-Goals

**Goals:**

- Keep the existing relational data model and use available localized record text as concise context summaries.
- Make missing values disappear consistently while preserving available titles, context links, and credential links.
- Provide a typed, explicit mapping from skill IDs to brand icon components and a stable text-only fallback.
- Keep icon rendering limited to Skills, Education, project technology labels, and skill provenance details.

**Non-Goals:**

- Inventing examples, dates, roles, issuers, or project contributions to fill missing data.
- Adding icons to Home, navigation, or unrelated controls.
- Replacing the current skill catalog or introducing another relation/index source.

## Decisions

### Use the existing catalog IDs as the icon-map keys

Add a focused `ICON_MAP` module whose keys are `SkillTypes['SkillId']` and whose values are compatible React SVG icon components. Use a partial record so unsupported concepts and soft skills need no icon entry. Resolve icons by ID and render the localized skill name regardless; an absent mapping produces the text-only fallback. Keep icon presentation decorative because the adjacent name already supplies the accessible label.

**Alternative considered:** matching icons against localized skill names. Rejected because names vary by language and can change without changing the underlying technology identity.

### Use `@icons-pack/react-simple-icons` for brand logos

Add the package and import only the icons used by the explicit map. Keep the package choice behind the map module so components do not depend on package-specific exports.

**Alternative considered:** extend `lucide-react`. Rejected because it provides general interface symbols rather than the technology brand logos requested.

### Render context records and summaries conditionally

Replace the separately headed example block in the skill panel with a single provenance list. For each linked context, show its localized title once, the organization when supplied, an internal route link when the current router has a matching destination, a configured credential link when available, and a concise localized summary only when non-empty. Preserve distinct records such as the two Mectronics roles as separate entries; do not merge different roles into one record. Reuse skill IDs and existing record IDs to prevent accidental duplicate rendering of the same context.

For education and experience cards, do not render optional fields when their values are absent. Remove the example-label translations from both locales once no component uses them. Do not translate or replace missing values with another placeholder.

**Alternative considered:** delete all summaries along with the “Ejemplo de uso” label. Rejected because the requested context list should retain a short description when one exists; only the separate example section/label is removed.

### Keep missing evidence absent and avoid deriving unsupported claims

Leave missing JSON values absent/null as appropriate to current validators, but skip them in rendering. Use only existing localized examples and verified context data. For a context with no text, retain its title and available links without a summary. For a credential, expose only its configured URL or existing credential record; do not infer a certificate from a matching technology name.

## Risks / Trade-offs

- [Some skill IDs represent broad concepts without a brand logo] → Keep them text-only; do not map a visually similar brand icon.
- [A package icon may have package-specific accessibility defaults] → Mark icons decorative where the adjacent localized name is present and verify the rendered accessibility tree during implementation.
- [Removing empty detail sections may create spacing differences] → Update the existing panel styles alongside conditional rendering and check both locales and viewport sizes.
- [Duplicate titles could be hidden by overly broad deduplication] → Deduplicate only identical record IDs; preserve separate roles, studies, projects, and credentials.

## Migration Plan

1. Add the dependency and update the pnpm lockfile.
2. Add the typed icon map and render it only in the specified skill/education surfaces.
3. Refactor skill detail rendering and optional fields, then remove obsolete locale labels.
4. Update or omit unconfirmed project contribution text and validate the interface in Spanish and English.
5. Rollback by reverting the change; no persistent data migration is required.
