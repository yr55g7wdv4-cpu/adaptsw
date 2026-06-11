# AdaptSW Codex Guide

## Project Shape
- AdaptSW is a Next.js app using Supabase and OpenAI.
- Treat AdaptSW as a social work operating system. New features should help users move through: identify need, choose next action, document, review evidence, and continue the workflow.
- Keep existing routes working. Add new pages/components without deleting current modules unless the user explicitly asks.
- Prefer reusable components and typed data in `lib/` before duplicating UI logic in route pages.
- Reuse `EvidenceCard`, workflow memory, export helpers, and My Library integration for recommendation or drafting tools.
- Keep school and clinical recommendations distinguishable, while supporting coordinated cross-setting plans through explicit connector workflows.
- Use public asset URLs like `/toolkit/posters/example.png`; never use `/public/...` or local machine paths in browser-facing code.

## Privacy And Product Rules
- AdaptSW is a de-identified educational drafting, resource, and professional development platform.
- Do not collect or store student names, client names, parent names, DOBs, IDs, addresses, phone numbers, email addresses, or other direct identifiers for students, clients, or families.
- Keep public resource directory information, including agency names, addresses, phone numbers, email addresses, websites, referral instructions, eligibility information, school district contacts, and crisis hotline information.
- Preserve the product language: `No Client Records. No EHR. No PHI Storage. No PII Collection.`
- Do not add EHR/client-record behavior. Saved drafts must remain de-identified.

## School And Clinical Boundaries
- Keep School Toolkit and Clinical Toolkit separate.
- School tools should emphasize educational impact, CST/IEP workflows, FBA/BIP, accommodations, school consultation, parent/caregiver collaboration, and state/district procedure reminders.
- Clinical tools should support IIC, outpatient, and community-based drafting, safety/risk thinking, treatment planning, session planning, handouts, and assessment guidance without replacing clinical judgment.

## Evidence And Disclaimers
- Use evidence-informed language without promising outcomes.
- Recommendation screens should show evidence strength, age/developmental fit, setting, implementation demands, practical tips, documentation language, and source families when feasible.
- Add disclaimers where decisions touch clinical, legal, special education, crisis, or assessment topics.
- For copyrighted or licensed assessments, link to official publishers instead of reproducing forms.
- Assessment scoring and interpretation should support professional judgment, supervision, and local policy rather than diagnosis.

## Development Workflow
- Inspect the existing code first.
- Create a short plan for multi-file work.
- Implement in small safe steps.
- Use `rg`/`rg --files` for search.
- Use `apply_patch` for manual edits.
- Do not add Supabase tables, payment integrations, admin-only workflows, or experimental surfaces unless the user specifically requests them for the current task.
- Future team architecture may be represented with dormant TypeScript contracts, but do not activate team libraries, district accounts, supervisor review, or shared data without an explicit implementation request and security review.
- Validate before finishing: typecheck, lint if available, tests if available, and production build.
- If validation cannot run, state exactly why.
