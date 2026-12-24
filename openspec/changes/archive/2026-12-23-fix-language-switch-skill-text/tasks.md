# Tasks

## 1. Reproduce and confirm the stale translation path

- [x] 1.1 Inspect the reported education content and another `SkillText` use for a stable key and missing language subscription; record the source evidence for the suspected stale-render path.
- [x] 1.2 Review the education page's other localized values that do not use `SkillText`; verify they are read through the page's `useTranslation` hook or note any separate stale-render cause before changing them.

## 2. Make skill-aware translated text reactive

- [x] 2.1 Update the shared skill-aware translation component to subscribe to its namespace's language changes while preserving embedded skill mentions; verify the component compiles with the existing translation API.
- [x] 2.2 Record the user's manual regression check for the constant-key language-switch case; the user confirmed that the text changes after switching languages. No UI test runner is configured in this repository.

## 3. Verify the affected views

- [x] 3.1 Run the production build and use the user's manual confirmation that translated text updates after a language switch; verify the build passes and existing skill-mention rendering remains in place.
