# AI Prompts – Requirements and Planning

(Record prompts and responses used for understanding the Toolshop flow, identifying risks, and drafting the test plan.)

Entry 1
- Prompt: "Read the assessment doc and extract Acceptance Criteria AC1 and AC2. For each AC, list positive, negative, and edge scenarios suitable for manual + automation testing."
- AI Response (short summary): Extracted AC1 (Registration & Login) and AC2 (Purchase & Invoice). Proposed positive/negative/edge scenarios such as valid registration, duplicate email, invalid passwords, cart quantity bounds, double-confirm invoice path.
- Validation Notes: Reviewed suggested scenarios and converted into 6 manual cases and traceable automation IDs. Removed flaky suggestions and added timestamped emails to mitigate collisions.

Entry 2
- Prompt: "Given AC2 (checkout + invoice requires double confirm), produce step-level UI and API checks and list required fields for invoice generation API."
- AI Response (short summary): Produced UI steps to add product, proceed to checkout, perform two confirm clicks, and verify invoice list. Produced API payload example including billing_street, billing_city, billing_state, billing_country, billing_postal_code, payment_method, cart_id, payment_details.
- Validation Notes: Cross-checked API fields against the public API documentation and adjusted payload to match required keys.

Entry 3
- Prompt: "Propose a minimal smoke test set (3 UI + 3 API) that exercises highest-risk functions for this Toolshop application."
- AI Response (short summary): Recommended smoke UI tests: register/login, add to cart + checkout (COD), invoice generation; and smoke APIs: register/login/token, add product to cart, create invoice. Marked them @Smoke.
- Validation Notes: Accepted and used these to tag tests and prioritize automation.