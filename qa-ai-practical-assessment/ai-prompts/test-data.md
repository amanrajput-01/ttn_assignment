# AI Prompts – Test Data

(Prompts used to generate test data for UI + API.)

Entry 1
- Prompt: "Generate several realistic but fictitious billing addresses for automated tests (no PII)."
- AI Response Summary: Provided 6 pseudonymous billing addresses with different countries and postal formats.
- Validation Notes: Used these as templates; replaced names/addresses with obviously fictitious values in test payloads.

Entry 2
- Prompt: "How to generate unique test emails at runtime in JS?" 
- AI Response Summary: Suggested pattern: `testuser+${Date.now()}@example.com` or append random suffix. Recommended avoiding long emails for SUT limits.
- Validation Notes: Implemented timestamp-suffix approach in both UI and API tests.
