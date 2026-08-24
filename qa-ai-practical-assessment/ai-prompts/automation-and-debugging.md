# AI Prompts – Automation and Debugging

(Prompts used for automation structure, assertions, and analyzing failures/logs.)

Entry 1
- Prompt: "Scaffold Playwright page objects for login, product, cart, and checkout flows in JavaScript (CommonJS)."
- AI Response Summary: Provided skeletons for page objects with common methods (register, login, addToCart, proceedToCheckout).
- Debugging Outcome: Implemented these skeletons and iterated when selectors differed on the live site.

Entry 2
- Prompt: "When Playwright tests fail intermittently on adding items to cart, what robust strategies can I use?"
- AI Response Summary: Suggested using locator.waitFor(), to wait for API responses, prefer stable data-test selectors, and add one retry at the test level.
- Debugging Outcome: Added bounded waits and explicit expects for presence of items in cart.

Entry 3
- Prompt: "Given an API 500 error on invoice creation, how do I capture and present helpful debugging info in logs?"
- AI Response Summary: Recommended logging request/response body, status, and saving response to a failure artifact file. Use Playwright traces and attach screenshots for UI failures.
- Debugging Outcome: Added request/response debug helper and guidelines in the repo.
