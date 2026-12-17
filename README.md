# Playwright E2E QA Automation Framework

A maintainable end-to-end test automation framework built using **Playwright, TypeScript, and Page Object Model (POM)** to validate critical user workflows in a web application.

The project focuses on reliable UI automation, reusable test components, structured test data, and automated execution.

## Project Overview

This framework currently automates the login functionality of [SauceDemo](https://www.saucedemo.com/), covering both positive and negative authentication scenarios.

The objective is to build a scalable QA automation framework that can be extended to cover application workflows, API validation, regression testing, and continuous integration.

## Tech Stack

| Technology | Purpose |
|---|---|
| Playwright | End-to-end browser automation |
| TypeScript | Type-safe test development |
| Node.js | Runtime environment |
| Page Object Model | Reusable page-level interactions |
| Git & GitHub | Version control and project hosting |

## Project Structure

```text
playwright-e2e-qa-framework/
│
├── pages/
│   └── LoginPage.ts
│
├── tests/
│   └── login.spec.ts
│
├── test-data/
│   └── users.ts
│
├── .github/
│   └── workflows/
│
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
├── tsconfig.json
└── README.md
```

## Test Coverage

### Login Module

| Test ID | Scenario | Expected Result |
|---|---|---|
| TC01 | Login with valid credentials | User successfully navigates to the inventory page |
| TC02 | Login with invalid credentials | Appropriate authentication error is displayed |
| TC03 | Login with locked user credentials | Access is denied with an error message |
| TC04 | Login with empty credentials | Username validation message is displayed |

**Current execution result:** 4/4 tests passed in headed Chromium execution.

## Framework Design

### 1. Page Object Model (POM)
Page-specific locators and interactions are maintained separately from test specifications to improve maintainability and reusability.

### 2. Data-Driven Testing
Test credentials are maintained in a dedicated test-data file rather than being duplicated across test cases.

### 3. Automated Assertions
Playwright assertions validate page navigation, visibility of elements, and application error messages.

### 4. Failure Diagnostics
The framework is configured to capture screenshots and execution traces on test failures, with HTML reporting enabled.

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/Mythrayee12/playwright-e2e-qa-framework.git
cd playwright-e2e-qa-framework
```

Install dependencies:

```bash
npm install
```

Install Playwright Chromium:

```bash
npx playwright install chromium
```

### Execute Tests

Run all tests:

```bash
npm test
```

Run tests in headed mode:

```bash
npm run test:headed
```

Run tests using a single worker:

```bash
npx playwright test --workers=1
```

Run TypeScript type checking:

```bash
npm run typecheck
```

### View HTML Report

```bash
npm run report
```

## Future Enhancements

- [ ] Inventory module UI automation
- [ ] Add-to-cart and remove-from-cart validation
- [ ] Cart and checkout workflow testing
- [ ] Product sorting and filtering validation
- [ ] API testing using Playwright APIRequestContext
- [ ] Reusable fixtures and test setup
- [ ] Cross-browser execution
- [ ] GitHub Actions CI/CD integration
- [ ] Expanded regression test suite

## Testing Philosophy

The framework is being developed with an emphasis on:

- Validating actual application behavior rather than relying on mocked success responses.
- Using maintainable locators and reusable page objects.
- Covering positive, negative, and boundary scenarios.
- Keeping test data separate from automation logic.
- Producing clear execution reports and failure evidence.

## Author

**Mythrayee**

Computer Science and Engineering | QA Automation & Software Testing

GitHub: [Mythrayee12](https://github.com/Mythrayee12)

---

*This is an evolving QA automation project. Test coverage and framework capabilities will be expanded incrementally.*
