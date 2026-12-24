# Design

## Context

`SkillText` currently renders `Trans` with a namespace and a stable translation key, but does not call `useTranslation` itself. Its parents often call `useTranslation`, so they rerender on language changes; however the translated leaf does not explicitly subscribe to the i18n language event. The project also enables the React Compiler, which can memoize values across parent rerenders. See `proposal.md` and the `career-profile` delta for the intended behavior.

## Goals / Non-Goals

**Goals:**

- Make skill-aware translated text respond directly to active language changes.
- Preserve the current inline `SkillMention` components and translation-key typing.
- Reproduce and cover the stale-text case, including constant keys.

**Non-Goals:**

- Change translation content or the language-switch control.
- Force page reloads or disable the React Compiler for the application.
- Change how non-translated data values are localized unless reproduction identifies them as part of the same defect.

## Decisions

- **Give `SkillText` an explicit i18n subscription.** Call `useTranslation(ns)` inside `SkillText`, then provide its i18n instance or `t` function to `Trans` as appropriate for the installed react-i18next API. This ties the translated leaf to language changes even when its props are stable. Relying only on a parent's rerender is the current fragile behavior; forcing a changing key would be an implementation workaround that couples rendering to language state.
- **Keep `Trans` for embedded skill mentions.** The component needs translated rich text with named skill tags replaced by interactive `SkillMention` elements. Replacing it with plain `t()` could lose those inline components; retain the existing translation rendering model and fix its subscription boundary.
- **Diagnose any remaining stale fields separately during implementation.** Reproduce the user-reported fields and check whether each uses `SkillText`, `t()` from `useTranslation`, or raw data. If a field outside `SkillText` is stale, identify and address its actual shared cause rather than broadening the fix by assumption.

## Risks / Trade-offs

- [Passing an incorrect namespace or translation function to `Trans` could alter key resolution] → Preserve the existing `ns` prop and verify representative keys in both locales.
- [A test that only changes parent props could miss this regression] → Include a case where `i18nKey` is constant while the language changes.

## Migration Plan

No migration is needed. Update the translation component's subscription behavior, run the existing checks, and verify language switching on the affected education content and other skill-aware descriptions. Rollback is limited to reverting the component and regression coverage.
