# AI Prompts – Test Design

(Prompts used to generate or refine test scenarios and test cases for UI + API.)

Entry 1
- Prompt: "From AC1 produce 3 manual test cases (positive, negative, edge)."
- AI Response Summary: Provided test cases for successful registration, login with wrong password, registration with existing email.
- Validation Notes: Converted responses to CSV rows in FunctionalTestCase.csv and added preconditions.

Entry 2
- Prompt: "Generate Playwright test steps for: create user, login, add first product to cart, checkout COD with double confirm, verify invoice present." 
- AI Response Summary: Returned a step sequence and sample selectors. Adjusted selectors to use data-test attributes where available.
- Validation Notes: Implemented test scaffolding and validated manually against the live UI to find correct selectors.

Entry 3
- Prompt: "Produce API test steps for: register user, login to get bearer token, retrieve products, add product to cart, create invoice." 
- AI Response Summary: Provided request order and example payloads. Noted common failure reasons: missing headers, invalid cart id, missing payment_method.
- Validation Notes: Implemented API helpers and validated response shapes against the OpenAPI documentation.
