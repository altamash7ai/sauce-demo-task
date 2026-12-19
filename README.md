# SauceDemo & reqres.in QA Project

[![CI](https://github.com/altamash7ai/sauce-demo-task/actions/workflows/ci.yml/badge.svg)](https://github.com/altamash7ai/sauce-demo-task/actions)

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

| File | What it checks |
|------|----------------|
| File | What it checks |
|------|----------------|
| tests/FILE-NAME.spec.ts | Valid login lands on the Products page |
| tests/FILE-NAME.spec.ts | locked_out_user sees a "locked out" error |
| tests/FILE-NAME.spec.ts | Wrong password shows an error |
| tests/FILE-NAME.spec.ts | Empty username shows "Username is required" |
| tests/FILE-NAME.spec.ts | Logout returns to the login page |
| tests/FILE-NAME.spec.ts | Sorting by name (Z to A) works |
| tests/FILE-NAME.spec.ts | Sorting by price (low to high) works |
| tests/FILE-NAME.spec.ts | Add item to cart, badge shows 1 |
| tests/FILE-NAME.spec.ts | Remove item from cart, badge clears |
| tests/FILE-NAME.spec.ts | Full checkout shows "Thank you for your order!" |
| tests/FILE-NAME.spec.ts | Checkout with missing first name shows an error |
| tests/FILE-NAME.spec.ts | Checkout with missing postal code shows an error |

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
