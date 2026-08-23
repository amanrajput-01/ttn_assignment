# QA AI Practical Assessment

Compact Playwright JavaScript coverage for the Practice Software Testing
Toolshop UI and API. The repository contains exactly six manual, six UI, and six
API cases.

## Prerequisites and Setup

- Node.js 20 or newer
- npm
- Network access to the UI and API environments

```powershell
npm install
npx playwright install chromium
```

No credentials or environment file are required. The tests create synthetic
users at runtime.

## Run Tests

```powershell
npm run test:smoke
npm run test:regression
npm run test:ui
npm run test:api
npm test
```

Optional environment overrides:

```powershell
$env:UI_BASE_URL = "https://practicesoftwaretesting.com"
$env:API_BASE_URL = "https://api.practicesoftwaretesting.com"
npm test
```

## Project Layout

- `FunctionalTestCase.csv`: six manual cases and their status
- `project-info.md`: scope, risks, traceability, test data, and AI workflow
- `PrismStructure/pages`: reusable UI interactions
- `PrismStructure/utils`: API setup and unique test data
- `PrismStructure/tests/ui`: six UI cases
- `PrismStructure/tests/api`: six API cases
- `ai-prompts`: prompt and validation history
- `.cursor`: project rule and focused QA workflow skill

## Reports and Evidence

Each run writes:

- HTML: `PrismStructure/reports/html/index.html`
- JUnit: `PrismStructure/reports/results.xml`
- Failure artifacts: `PrismStructure/test-results/`

Open the most recent HTML report with:

```powershell
npm run report
```

Playwright records screenshots, video, and traces only for final failures. A test
is reported as passed only after execution; the manual CSV remains `Not Run`
until those cases are manually executed.

## Coverage Notes

`@Smoke` selects essential catalog, registration, cart, and checkout/API paths.
`@regression` selects invalid login, search reset, cart state, and detailed
lifecycle behavior. Tests run with one worker against the shared live environment
to reduce data conflicts.
