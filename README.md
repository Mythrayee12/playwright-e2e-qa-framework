# Playwright E2E & API Testing Framework

A practical QA automation framework built using Playwright and TypeScript. This project covers end-to-end UI testing and REST API testing, with an emphasis on test case design, positive and negative scenarios, reusable Page Object Models, and response validation.

## Tech Stack

- **Language:** TypeScript
- **Automation Framework:** Playwright
- **Test Runner:** Playwright Test
- **UI Application:** [SauceDemo](https://www.saucedemo.com/)
- **API Application:** [Restful Booker](https://restful-booker.herokuapp.com/)
- **Version Control:** Git and GitHub

## Project Structure

```text
playwright-e2e-qa-framework/
│
├── api-tests/
│   └── booking-api.spec.ts
│
├── pages/
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
│
├── tests/
│   ├── login.spec.ts
│   ├── inventory.spec.ts
│   ├── cart.spec.ts
│   └── checkout.spec.ts
│
├── test-data/
│   └── users.ts
│
├── playwright.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

## UI Automation Test Cases

Application: SauceDemo

### 1. Login Module

| Test ID | Test Scenario |
|---|---|
| TC01 | Verify successful login with valid credentials |
| TC02 | Verify login behaviour with invalid credentials |
| TC03 | Verify login behaviour for a locked-out user |
| TC04 | Verify login validation and error message handling |

### 2. Inventory Module

| Test ID | Test Scenario |
|---|---|
| TC05 | Verify inventory page title and product visibility |
| TC06 | Verify the total number of products displayed |
| TC07 | Verify adding a product to the cart |
| TC08 | Verify removing a product from the cart |
| TC09 | Verify sorting products by price from low to high |
| TC10 | Verify sorting products by price from high to low |

### 3. Cart Module

| Test ID | Test Scenario |
|---|---|
| TC11 | Verify navigation to the shopping cart |
| TC12 | Verify selected product details in the cart |
| TC13 | Verify continue shopping navigation |
| TC14 | Verify removing a product from the cart page |
| TC15 | Verify navigation from cart to checkout |

### 4. Checkout Module

| Test ID | Test Scenario |
|---|---|
| TC16 | Verify checkout with valid customer information |
| TC17 | Verify validation when first name is empty |
| TC18 | Verify validation when last name is empty |
| TC19 | Verify validation when postal code is empty |
| TC20 | Verify order summary details |
| TC21 | Verify successful order completion |

**Total UI test cases: 21**

## API Automation Test Cases

API: Restful Booker

| Test ID | Test Scenario | HTTP Method |
|---|---|---|
| API01 | Retrieve all bookings and validate response | GET |
| API02 | Retrieve a booking by ID and validate response fields | GET |
| API03 | Create a new booking and validate returned booking details | POST |
| API04 | Retrieve a booking using an invalid ID and verify 404 response | GET |

**Total API test cases: 4**

## Total Test Coverage

| Testing Type | Test Cases |
|---|---:|
| UI Automation | 21 |
| API Automation | 4 |
| **Total** | **25** |

## Framework Design

- **Page Object Model:** Separates page locators and interactions from test specifications.
- **Reusable Test Data:** Keeps test credentials in a separate data file.
- **API Testing:** Uses Playwright's built-in API request fixture.
- **Assertions:** Validates UI behaviour, response status codes, response structure, and returned data.
- **HTML Reporting:** Generates reports for test execution.
- **Failure Evidence:** Configured to capture screenshots and traces when tests fail.

## Installation

Clone the repository:

```bash
git clone https://github.com/Mythrayee12/playwright-e2e-qa-framework.git
cd playwright-e2e-qa-framework
```

Install dependencies:

```bash
npm install
```

Install Chromium:

```bash
npx playwright install chromium
```

## Running Tests

Run all tests:

```bash
npx playwright test
```

Run UI tests:

```bash
npx playwright test tests/
```

Run API tests:

```bash
npx playwright test api-tests/ --workers=1
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run tests with one worker:

```bash
npx playwright test --workers=1
```

Run TypeScript type checking:

```bash
npm run typecheck
```

View the HTML report:

```bash
npx playwright show-report
```

## Skills Practised

- Manual test case design and automation
- End-to-end UI testing
- REST API testing
- Positive and negative test scenarios
- Page Object Model architecture
- TypeScript
- Assertions and response validation
- Test execution and debugging
- Git and GitHub version control

## Future Improvements

- API PATCH and DELETE testing
- API authentication and reusable fixtures
- Environment-based configuration
- GitHub Actions CI/CD integration
- Cross-browser testing
- Additional boundary and negative test scenarios

## Author

**Mythrayee**

GitHub: [Mythrayee12](https://github.com/Mythrayee12)