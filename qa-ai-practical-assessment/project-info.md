# Project Information

## Project Summary

This project tests the highest-risk customer journey in Practice Software Testing
Toolshop v5: account access, product discovery, cart handling, cash-on-delivery
checkout, and invoice generation. Coverage is deliberately limited to six manual,
six UI, and six API cases so that the assessment remains maintainable.

- Application: https://practicesoftwaretesting.com/
- API: https://api.practicesoftwaretesting.com/
- Primary AI tool: Cursor Auto
- Automation: Playwright JavaScript
- Assessment start: 7 August 2026

## Scope and Acceptance Criteria

- **AC1 — Registration and login:** a customer can register with valid unique data,
  sign in, and receives clear feedback for invalid credentials.
- **AC2 — Purchase and invoice:** a customer can find products, manage a cart,
  check out with cash on delivery, confirm as required, and access an invoice.
- **API lifecycle:** a caller can register/login, retrieve products, create and
  inspect a cart, and create an authenticated invoice.

Traceability:

- AC1: MAN-001–002, UI-001–002, API-001–002
- AC2: MAN-003–006, UI-003–006, API-003–006
- `@Smoke`: critical build confidence paths
- `@regression`: focused negative, state, and detailed lifecycle checks

## Risk Analysis

- **High:** registration data collisions. Mitigation: timestamp/random-suffix emails.
- **High:** checkout state and the documented double-confirm behavior. Mitigation:
  explicit assertions at every checkout step.
- **High:** live SUT content changes. Mitigation: semantic roles and stable
  `data-test` locators instead of positional selectors.
- **Medium:** product inventory changes. Mitigation: choose the first product
  returned by the live API/UI instead of hard-coding a product ID.
- **Medium:** shared environment latency. Mitigation: bounded waits, one retry,
  and traces/screenshots retained only on failure.

## Test Strategy

Manual tests describe six business-level checks. UI tests exercise user-visible
behavior in Chromium. API tests validate status codes and response contracts for
the same lifecycle. The suite runs serially with one worker to reduce shared test
environment conflicts.

Out of scope: admin functions, every payment provider, visual comparison,
accessibility certification, cross-browser/device matrix, performance/load,
security penetration testing, and exhaustive field validation.

## Test Data Strategy

Automation creates unique users at runtime using native JavaScript only. Passwords
are synthetic test values and no real personal data or credentials are stored.
Product and cart IDs are obtained from current API responses. Billing values use
obviously fictitious addresses. Environment URLs may be overridden through
`UI_BASE_URL` and `API_BASE_URL`.

## AI-Assisted Workflow

Cursor was given the assessment guide, target URLs, exact case limits, and the
requirement to use Playwright JavaScript. AI helped extract acceptance criteria,
rank risks, propose compact coverage, scaffold reusable helpers, and interpret
test failures. Every generated endpoint and required field was checked against
the live OpenAPI description; generated tests are executed before their status is
reported.

AI output is treated as a draft. Selectors, API schemas, assertions, and scope are
reviewed for observable outcomes and unnecessary duplication. Debugging uses
Playwright reports, traces, screenshots, HTTP statuses, and response bodies.

Information deliberately not shared with AI includes production credentials,
tokens, customer data, private source code outside this exercise, and internal
URLs. In a real project this workflow can be reused phase by phase: requirements,
risk review, test design, small automation increments, execution, and human
review at each boundary.
