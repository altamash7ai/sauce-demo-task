# SauceDemo & reqres.in QA Project

[![CI](https://github.com/altamash7ai/sauce-demo-task/actions/workflows/initial-workflow.yml/badge.svg)](https://github.com/altamash7ai/sauce-demo-task/actions)

A QA assignment covering manual testing, bug reporting, UI automation and API testing.

- **Web app under test:** https://www.saucedemo.com/ (Swag Labs demo store)
- **API under test:** https://reqres.in

## Deliverables at a glance

| Part | What | Where |
|------|------|-------|
| 1 | Test plan | [`TEST_PLAN.md`](TEST_PLAN.md) |
| 1 | Test cases (60) | [`SauceDemo_Automation_Test_Cases.xlsx`](SauceDemo_Automation_Test_Cases.xlsx) |
| 2 | Bug reports | [GitHub Issues](https://github.com/altamash7ai/sauce-demo-task/issues) |
| 2 | Kanban board | [Project board](https://github.com/altamash7ai/sauce-demo-task/projects) (To Do / In Progress / Done) |
| 3 | UI automation (Playwright) | [`tests/`](tests/) and [`page/`](page/) |
| 4 | API tests (Postman / Newman) | [`ReqResApiTest.postman_collection.json`](ReqResApiTest.postman_collection.json) |
| Bonus | GitHub Actions workflow | [`.github/`](.github/) |

## Repository structure

```
.
├── .github/                                 Bonus: CI workflow
├── page/                                    Page objects used by the tests
├── tests/                                   Part 3: Playwright specs
├── ReqResApiTest.postman_collection.json    Part 4: API tests
├── SauceDemo_Automation_Test_Cases.xlsx     Part 1: test cases
├── TEST_PLAN.md                             Part 1: test plan
├── playwright.config.ts
├── package.json
└── README.md
```

## Setup

Requires **Node.js 20 or newer**.

```bash
npm install
npx playwright install chromium
```

## Part 1: Test plan and test cases

- The test plan covers scope, approach, test users, environments, entry/exit criteria and risks for login, product listing/sorting, cart and checkout.
- The spreadsheet holds 60 test cases with ID, title, preconditions, steps, expected result and priority. They include functional, UI, negative and edge cases such as empty fields, special characters, the locked-out user, back-button behavior and an empty cart.
- Test users: `standard_user`, `locked_out_user`, `problem_user`, `performance_glitch_user` (password `secret_sauce`).

## Part 2: Bug reports

Bugs were found with the seeded `problem_user` and `performance_glitch_user` accounts. Each is a GitHub Issue with severity, priority, steps to reproduce, expected vs actual result and an inline screenshot, and is tracked on the Kanban board.

| Issue | Title | Severity | Priority |
|-------|-------|----------|----------|
| [#1](https://github.com/altamash7ai/sauce-demo-task/issues/1) | [problem_user] All product images show the same dog photo | Medium | Medium |
| [#2](https://github.com/altamash7ai/sauce-demo-task/issues/2) | [problem_user] Sorting dropdown has no effect | High | High |
| [#3](https://github.com/altamash7ai/sauce-demo-task/issues/3) | [problem_user] Product details page shows wrong product | High | High |
| [#4](https://github.com/altamash7ai/sauce-demo-task/issues/4) | [performance_glitch_user] Login is very slow with no loading indicator | Medium | Low |

## Part 3: UI automation (Playwright)

```bash
npm test
```

Other useful commands:

```bash
npx playwright test --headed     # watch the browser
npx playwright show-report       # open the HTML report
```

### What each test covers

All specs are in the [`tests/`](tests/) folder.

| Area | What it checks | Manual case |
|------|----------------|-------------|
| Login | Valid login lands on the Products page | SD-001 |
| Login | locked_out_user sees a "locked out" error | SD-009 |
| Login | Wrong password shows an error | SD-005 |
| Login | Empty username shows "Username is required" | SD-007 |
| Login | Logout returns to the login page | SD-014 |
| Inventory | Six products shown with name and price | SD-015, SD-016 |
| Inventory | Sort by name (Z to A) works | SD-024 |
| Inventory | Sort by price (low to high) works | SD-025 |
| Cart | Add item, badge shows 1 | SD-030 |
| Cart | Remove item, badge clears | SD-033 |
| Checkout | Missing first name shows an error | SD-043 |
| Checkout | Missing postal code shows an error | SD-045 |
| Checkout | Full checkout shows "Thank you for your order!" | SD-054 |

## Part 4: API tests (reqres.in)

The Postman collection is [`ReqResApiTest.postman_collection.json`](ReqResApiTest.postman_collection.json). Each request asserts the status code **and** the response body shape.

| Request | Method and endpoint | Checks |
|---------|--------------------|--------|
| Get data | `GET /api/users?page=2` | 200, pagination fields, each user has typed `id`, `email`, `first_name`, `last_name`, `avatar` |
| Post data | `POST /api/users` | 201, response echoes `name` and `job`, `id` and `createdAt` exist |
| Missing data | `POST /api/register` (no password) | 400 and an error message |
| Not found | `GET /api/users/23` | 404 and empty object body |

### Run with Newman

```bash
npx newman run ReqResApiTest.postman_collection.json
```

If reqres.in returns 401 or 403, it needs a free API key. Pass it as an environment variable, and never commit a real key.

### Run in Postman

Import the JSON file into Postman and run the collection.

## Bonus: Continuous integration

A GitHub Actions workflow runs the test suite on every push. See the [Actions tab](https://github.com/altamash7ai/sauce-demo-task/actions).

## Author

Altamash ([@altamash7ai](https://github.com/altamash7ai))
