# Design

## Context

See `proposal.md` for motivation and `specs/` for externally visible behavior. Career relationships are already normalized across `skills.json`, `experiences.json`, `education.json`, and `projects.json`. The skill panel derives provenance from those records; the Skills page currently reads a single static evidence label from each skill. Existing ten credentials in `profile.json` are Google Drive documents with local preview images. Course entries are plain study cards, and the current Platzi Node/Express study has no completion date or credential URL.

## Goals / Non-Goals

**Goals:**

- Keep career and skill information in canonical JSON records with strict runtime validation and localized presentation.
- Let a study record represent a completed external Platzi course without forcing it into the Drive-document preview model.
- Derive all skill evidence labels from record provenance so a skill can show professional, academic, training, and personal-project evidence together.
- Preserve `[PENDIENTE]` for missing examples and avoid adding the numeric fleet figure until it is confirmed publishable.

**Non-Goals:**

- Do not update LinkedIn, deploy the site, or alter public hosted content.
- Do not add an unconfirmed technologist degree to the portfolio education records; include only the supplied wording in the local LinkedIn draft until institution and dates are available.
- Do not change the current English B2 value or add claims about spoken fluency without a specific confirmed correction.
- Do not add a social-sharing image or metadata URL.

## Decisions

- **Keep the ten Drive certificates in `profile.json` and model the six Platzi diplomas as course study records in `education.json`.** Add validated `completedAt` (`YYYY-MM`) and `credentialUrl` fields to course records. This preserves the existing preview behavior for Drive certificates and avoids fake thumbnail/preview assets for Platzi. An alternative was to mix both credential kinds into `profile.certifications`, which would require making every Drive-only field a union and branching every certificate component.
- **Use six specific study IDs and link skills from each course's confirmed subject.** Replace the unspecific `platzi-node-express` record with `platzi-nodejs-fundamentals` and `platzi-nodejs-rest-express`; add records for the router workshop, vanilla SPA, JavaScript fundamentals, and ECMAScript course. Keep examples only where the intake supplies one; other course skill examples remain null. Validate every skill ID and require supplied course links to use HTTPS on `platzi.com`. An alternative was to keep one generic Node/Express course record, which would lose the individual diploma titles, dates, and URLs.
- **Extend `CareerRecord` with `evidenceType` and derive skill evidence by context.** Mark Mectronics records professional, Ambidata and the engineering degree academic, courses/certificates training, and showcase projects personal. The Skills page derives a list of these source labels from its provenance helper; `skills.json` remains the name/type catalog and no longer owns a single potentially misleading evidence value. This supports one skill appearing in work and coursework without duplicating it.
- **Add Entity Framework Core as a canonical technical skill.** Link it to the junior-developer experience and use the supplied .NET implementation example. This makes the technology in the user's example and LinkedIn skills list discoverable through the same skill panel.
- **Keep a prominent functional role and a separate contract note.** Continue to show the second Mectronics period as “Desarrollador Junior” and display a localized note directly below: the contractual title was “Analista de Soporte de Aplicaciones,” while the work included software development and application support. Keep the first Practicante period as its own record. This communicates the role the user performed and the employment record without replacing one with the other.
- **Keep supplied examples in canonical records, with exact pending behavior.** Add bilingual examples to career records from the response. For support-period C#, React, and REST APIs, “Confirmado” confirms the skill but supplies no example, so their examples stay null. Keep Context API/custom hooks and the Java course example pending. Do not infer frontend React work for Ambidata; retain the confirmed backend/database and Chart.js contributions.
- **Prepare LinkedIn content as a local Spanish Markdown draft.** Reuse the submitted headline, summary, and skills list, correct grammar and reflect only supplied facts. Do not send or publish it to LinkedIn. Keep the expected diploma timing and full name consistent with the portfolio.
- **Verify project claims against the public repositories before using them.** Use the user's contribution notes as the search target, then retain only statements supported by the public code or repository documentation. Keep OpenGarageFlow's early-development status and do not imply unfinished modules are complete. If an individual claim cannot be verified, omit it or retain it as pending.

## Risks / Trade-offs

- [A supplied course URL or diploma page may stop working] → Validate the URL shape and render a direct link with `noopener noreferrer`; do not show a fabricated preview or download.
- [The contract note could visually diminish the performed developer role] → Keep “Desarrollador Junior” as the prominent role and place the contract fact as a concise secondary clarification.
- [The metric of more than 100 buses may be confidential or unverified] → Omit the number by default; include it only after the owner confirms it is accurate and public.
- [Generic “Confirmado” values could appear as empty details] → Keep the linked skill, but show `[PENDIENTE]` until a concrete example is provided.
- [Repository details may differ from the draft] → Verify before writing project claims and remove unsupported details rather than filling gaps by inference.
- [The final approval to publish remains pending] → Keep deployment and external profile edits outside this change; provide the local result for review before any publication.

## Migration Plan

Update the canonical skill, experience, and education JSON records and their Spanish/English resources, then update the evidence/provenance helper and affected UI sections. Existing Drive certificate IDs, preview paths, and behavior remain intact. Add the local LinkedIn draft. Rollback consists of reverting these data, UI, and document changes; no external migration is needed.
