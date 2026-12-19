# SauceDemo & reqres.in QA Project

[![CI](https://github.com/altamash7ai/REPO_NAME/actions/workflows/ci.yml/badge.svg)](https://github.com/altamash7ai/REPO_NAME/actions)

A QA assignment covering manual testing, bug reporting, UI automation and API testing.

- **Web app under test:** https://www.saucedemo.com/ (Swag Labs demo store)
- **API under test:** https://reqres.in

## Deliverables at a glance

| Part | What | Where |
|------|------|-------|
| 1 | Test plan | [`docs/TEST_PLAN.md`](docs/TEST_PLAN.md) |
| 1 | Test cases (60) | [`docs/SauceDemo_Automation_Test_Cases.xlsx`](docs/SauceDemo_Automation_Test_Cases.xlsx) |
| 2 | Bug reports | [GitHub Issues](../../issues) and [`docs/bug-reports/`](docs/bug-reports/) |
| 2 | Kanban board | [Project board](PROJECT_BOARD_LINK) (To Do / In Progress / Done) |
| 3 | UI automation (Playwright) | [`tests/`](tests/) |
| 4 | API tests (Postman / Newman) | [`api-tests/`](api-tests/) |
| Bonus | GitHub Actions workflow | [`.github/workflows/ci.yml`](.github/workflows/ci.yml) |

## Repository structure

```
.
├── docs/
│   ├── TEST_PLAN.md                           Part 1: test plan
│   ├── SauceDemo_Automation_Test_Cases.xlsx   Part 1: test cases
│   └── bug-reports/                           Part 2: bug write-ups + screenshots
├── tests/                                     Part 3: Playwright specs
├── api-tests/
│   └── ReqResApiTest.postman_collection.json  Part 4: API tests
├── .github/workflows/ci.yml                   Bonus: CI
├── playwright.config.js
├── package.json
└── README.md
```

## Setup

Requires **Node.js 20 or newer**.

```bash
npm install
```

`npm install` also downloads the Chromium browser used by Playwright. No other manual setup is needed.

## Part 1: Test plan and test cases

- The test plan covers scope, approach, test users, environments, entry/exit criteria and risks for login, product listing/sorting, cart and checkout.
- The spreadsheet holds 60 test cases with ID, title, preconditions, steps, expected result and priority. They include functional, UI, negative and edge cases, such as empty fields, special characters, the locked-out user, back-button behavior and repeated actions.
- Test users used: `standard_user`, `locked_out_user`, `problem_user`, `performance_glitch_user` (password `secret_sauce`).

## Part 2: Bug reports

Bugs were found with the seeded `problem_user` and `performance_glitch_user` accounts. Each is filed as a GitHub Issue with severity, priority, steps to reproduce, expected vs actual result and an inline screenshot, and tracked on the Kanban board.

| Issue | Title | Severity | Priority |
|-------|-------|----------|----------|
| #1 | [problem_user] All product images show the same dog photo | Medium | Medium |
| #2 | [problem_user] Sorting dropdown has no effect | High | High |
| #3 | [problem_user] Product details page shows wrong data | High | High |
| #4 | [performance_glitch_user] Login is very slow with no loading indicator | Medium | Low |

> Update the issue numbers and titles to match what you filed.

## Part 3: UI automation (Playwright)

```bash
npm test                # run the whole suite headless
npm run test:headed     # watch the browser
npm run report          # open the HTML report
```

### What each test covers

| Test ID | File | What it checks | Manual case |
|---------|------|----------------|-------------|
| TC-LOGIN-01 | login.spec.js | Valid login lands on the Products page | SD-001 |
| TC-LOGIN-02 | login.spec.js | `locked_out_user` gets a "locked out" error | SD-009 |
| TC-LOGIN-03 | login.spec.js | Wrong password shows a mismatch error | SD-005 |
| TC-LOGIN-04 | login.spec.js | Empty username shows "Username is required" | SD-007 |
| TC-LOGIN-05 | login.spec.js | Logout returns to the login page | SD-014 |
| TC-LOGIN-06 | login.spec.js | `/inventory.html` is blocked without login | n/a |
| TC-INV-01 | inventory.spec.js | 6 products shown with name and price | SD-015, SD-016 |
| TC-INV-02 | inventory.spec.js | Price low to high sorts numerically | SD-025 |
| TC-INV-03 | inventory.spec.js | Name Z to A sorts correctly | SD-024 |
| TC-CART-01 | cart.spec.js | Add item: badge shows 1 and item is in the cart | SD-030 |
| TC-CART-02 | cart.spec.js | Remove item clears the badge | SD-033 |
| TC-CHK-01 | checkout.spec.js | Full purchase shows "Thank you for your order!" | SD-054 |
| TC-CHK-02 | checkout.spec.js | Missing first name shows an error | SD-043 |
| TC-CHK-03 | checkout.spec.js | Missing postal code shows an error | SD-045 |

Failures save a screenshot and a trace under `test-results/`.

## Part 4: API tests (reqres.in)

The Postman collection is in [`api-tests/`](api-tests/). Each request asserts the status code **and** the response body shape (field presence and types).

| Request | Method and endpoint | Checks |
|---------|--------------------|--------|
| Get data | `GET /api/users?page=2` | 200, JSON content type, pagination fields, every user has a typed `id`, `email`, `first_name`, `last_name`, `avatar` |
| Post data | `POST /api/users` | 201, response echoes `name` and `job`, `id` and `createdAt` exist |
| Missing data | `POST /api/register` (no password) | 400 and the error message in the body |
| Not found | `GET /api/users/23` | 404 and an empty object body |

> Add the last two requests to the collection before submitting.

### Run with Newman

```bash
npm run test:api
```

This runs `newman run api-tests/ReqResApiTest.postman_collection.json --env-var base=https://reqres.in`. If reqres.in returns 401/403, set your own API key as an environment variable and pass it as `--env-var api_key=YOUR_KEY`. Never commit a real key.

### Run in Postman

Import the collection, set the `base` variable to `https://reqres.in`, and run it.

## Bonus: Continuous integration

A GitHub Actions workflow runs the Playwright suite on every push. See the [Actions tab](../../actions) and the CI badge at the top of this README.

## Author

Altamash ([@altamash7ai](https://github.com/altamash7ai))
