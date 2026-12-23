# Proposal

## Why

Some translated text appears to remain in the previous language after the language button is used. `SkillText` renders `Trans` with a stable `i18nKey` but does not subscribe to language changes itself, making it a plausible cause; this change will verify that path and ensure skill-aware translated text updates with the active language.

## What Changes

- Ensure `SkillText` content refreshes when the active i18n language changes, including callers whose `i18nKey` remains constant.
- Check other affected localized fields if reproducing the issue shows they do not pass through `SkillText`, and fix the shared cause when appropriate.
- Verify language switching on education titles and other `SkillText` usages in Spanish and English.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `career-profile`: Localized education and credential text must reflect the active language immediately after a language switch.

## Impact

- `src/components/skills/SkillText.tsx` and potentially shared i18n rendering behavior.
- Education and other components that render translated values through `SkillText`.
- Language-switch regression coverage and the career-profile specification.
