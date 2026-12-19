# SauceDemo & ReqRes QA Assessment

![Playwright Tests](https://github.com/altamash7ai/sauce-demo-task/actions/workflows/tests.yml/badge.svg)

QA Tester Intern task for ZACFF, done by Altamash Shaikh. It covers manual testing, bug reporting, UI automation and API testing.

Target sites: https://www.saucedemo.com/ and https://reqres.in

## Contents

| Part | What | Where |
|------|------|-------|
| 1 | Test plan and 60 manual test cases | [`docs/`](docs/) |
| 2 | Bug reports as GitHub Issues, tracked on a Kanban board | [Issues](https://github.com/altamash7ai/sauce-demo-task/issues) · [Project board](PASTE_BOARD_LINK) |
| 3 | Playwright UI automation (14 tests) | [`tests/`](tests/) |
| 4 | API tests with Playwright and a Postman collection | [`tests/api.spec.js`](tests/api.spec.js) · [`postman/`](postman/) |
| Bonus | GitHub Actions CI | [`.github/workflows/tests.yml`](.github/workflows/tests.yml) · [Actions](https://github.com/altamash7ai/sauce-demo-task/actions) |

## How to run the tests

Requires Node.js 18 or newer.

```bash
npm install
cp .env.example .env      # Windows: copy .env.example .env
npm test
```

`npm install` also downloads the Chromium browser, so no other setup is needed.

**API key:** reqres.in needs a free API key. Create one at https://app.reqres.in/?next=/api-keys and paste it into `.env`:
```
REQRES_API_KEY=your_key_here
```
Without a key, the API tests are skipped and the UI tests still run.

Useful commands:

| Command | What it does |
|---------|-------------|
| `npm test` | Runs all UI and API tests |
| `npm run test:headed` | Runs with the browser visible |
| `npm run report` | Opens the HTML report |
| `npx playwright test tests/login.spec.js` | Runs one file |

## Part 1: Manual testing

- [Test plan](docs/test-plan.md): scope, approach, test data, environment, exit criteria, risks
- [Test cases (Excel)](docs/test-cases.xlsx): 60 cases, `SD-001` to `SD-060`, with ID, title, preconditions, steps, expected result and priority
- Coverage: login, inventory, product details, sorting, cart, checkout, and order confirmation, including negative and edge cases such as empty cart checkout, Back button during checkout, and special characters in form fields

## Part 2: Bugs found

Each bug is a GitHub Issue with severity, priority, steps to reproduce, expected vs actual result and a screenshot. The issues are on the [Project board](PASTE_BOARD_LINK) in the columns To Do, In Progress and Done.

| # | Bug | User | Severity | Priority |
|---|-----|------|----------|----------|
| 1 | All products show the same dog image | problem_user | Medium | Medium |
| 2 | Sort dropdown does not apply the selected option | problem_user | High | High |
| 3 | Product details page shows a different price than the inventory page | problem_user | High | High |
| 4 | Login takes several seconds with no loading indicator | performance_glitch_user | Medium | Low |

Screenshots are also stored in [`screenshots/`](screenshots/).

## Part 3: UI automation (Playwright)

14 tests in [`tests/`](tests/). Test names start with the ID of the manual test case they cover.

| File | Covers |
|------|--------|
| `login.spec.js` | Valid login, locked-out user, wrong password, empty username, logout, inventory blocked without login |
| `inventory.spec.js` | Six products listed, sort by price low to high, sort by name Z to A |
| `cart.spec.js` | Add item (badge and cart content), remove item |
| `checkout.spec.js` | Full purchase, missing first name, missing postal code |

## Part 4: API testing (reqres.in)

- **Playwright:** [`tests/api.spec.js`](tests/api.spec.js) tests GET, POST, PUT and DELETE, login and register with missing data (400), and a 404 for a user that does not exist. Every test asserts the status code and the shape and types of the response body.
- **Postman:** [`postman/ReqResApiTest.postman_collection.json`](postman/ReqResApiTest.postman_collection.json) with test scripts for status, headers, response time, field types and values. See [`postman/README.md`](postman/README.md) for setup.

## CI (bonus)

The workflow in `.github/workflows/tests.yml` runs the whole suite on every push and pull request. The API key is stored as the repository secret `REQRES_API_KEY`.

## Repo structure

```
.github/workflows/tests.yml   CI pipeline
docs/                         test plan and test cases
tests/                        Playwright UI and API tests
postman/                      Postman collection and README
screenshots/                  bug screenshots
playwright.config.js          Playwright settings
```
