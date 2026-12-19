# Test Plan: SauceDemo (Swag Labs) and reqres.in API

**Author:** Altamash
**Date:** December 2026
**Version:** 1.0

## 1. Introduction

This plan explains how the SauceDemo web store and the reqres.in API will be tested. It covers what will be tested, how, with which tools, and when testing is complete.

## 2. Objectives

- Check that login, product listing and sorting, cart and checkout work correctly.
- Find bugs, especially with the seeded users `problem_user` and `performance_glitch_user`.
- Automate the important test cases so they run with one command.
- Check that the reqres.in API gives correct status codes and response bodies.

## 3. Scope

### In scope

| Area | What is tested |
|------|----------------|
| Login | Valid and invalid login, locked-out user, empty fields, logout, direct URL access without login |
| Product listing and sorting | Products shown with name, price and image, sorting by name and price, product details page |
| Cart | Add item, remove item, cart badge count, cart page contents, continue shopping |
| Checkout | Form fields, validation messages, order summary, order completion, empty cart checkout, back button after payment |
| API (reqres.in) | GET, POST, missing data, 404 not found |

### Out of scope

- Performance and load testing
- Security and penetration testing
- Mobile apps and real devices
- Browsers other than Chromium (for automation)

## 4. Test items

- Web application: https://www.saucedemo.com/
- API: https://reqres.in

## 5. Test users

| User | Password | Purpose |
|------|----------|---------|
| standard_user | secret_sauce | Normal user, main happy path |
| locked_out_user | secret_sauce | Should be blocked from login |
| problem_user | secret_sauce | Seeded with broken behavior (images, sorting, product details) |
| performance_glitch_user | secret_sauce | Seeded with slow behavior |

## 6. Test approach

| Type | Description |
|------|-------------|
| Functional | Check each feature does what it should |
| UI | Check images, text, buttons, layout and badge |
| Negative | Wrong or empty inputs, blocked user, protected pages |
| Edge cases | Special characters in forms, very long text, empty cart checkout, back button after payment, repeated actions |
| Exploratory | Free testing with the problem and performance users to find bugs |
| Regression | Automated Playwright tests rerun on every push |
| API | Automated Postman collection run with Newman, checking status codes and body shape |

## 7. Test design

- **Manual:** 60 test cases written in `SauceDemo_Automation_Test_Cases.xlsx` with ID, title, preconditions, steps, expected result and priority (High / Medium / Low).
- **Automation:** At least 8 test cases automated with Playwright (see `tests/`), using page objects (see `page/`).
- **API:** 4 requests in the Postman collection `ReqResApiTest.postman_collection.json`.

## 8. Test environment

| Item | Detail |
|------|--------|
| Operating system | Windows |
| Browser | Chromium (Playwright), Chrome for manual tests |
| Node.js | 20 or newer |
| Automation tool | Playwright |
| API tool | Postman and Newman |
| Version control | GitHub |
| CI | GitHub Actions |

## 9. Entry criteria

- The site and API are reachable.
- Test users and test cases are ready.
- Node.js and dependencies are installed (`npm install`).

## 10. Exit criteria

- All 60 manual test cases are executed.
- All High priority test cases are passed or have a bug filed.
- At least 3 bugs are reported as GitHub Issues with screenshots.
- Automated UI tests and API tests run successfully with one command.

## 11. Defect management

- Every bug is filed as a GitHub Issue with: title, severity, priority, steps to reproduce, expected vs actual result and an inline screenshot.
- Bugs are tracked on a GitHub Project board with the columns **To Do**, **In Progress** and **Done**.
- Severity levels: High (feature broken), Medium (feature works but wrong), Low (small or cosmetic).

## 12. Deliverables

| Deliverable | File or place |
|-------------|---------------|
| Test plan | `TEST_PLAN.md` |
| Test cases | `SauceDemo_Automation_Test_Cases.xlsx` |
| Bug reports | GitHub Issues and Project board |
| UI automation | `tests/` and `page/` |
| API tests | `ReqResApiTest.postman_collection.json` |
| CI workflow | `.github/` |
| README | `README.md` |

## 13. Risks and solutions

| Risk | Solution |
|------|----------|
| Demo site or API is slow or down | Retry later, use Playwright timeouts and retries |
| reqres.in needs an API key (401 or 403) | Use a free key, pass it as an environment variable, never commit it |
| `performance_glitch_user` is slow, so tests may time out | Use longer timeouts for that user |
| Seeded bugs make `problem_user` tests unstable | Use `standard_user` for automation, and `problem_user` for bug hunting |
| Site changes in the future | Keep selectors in page objects so they are easy to update |
