# Toolshop Playwright Automation

This repository contains end-to-end browser tests for the Practice Software Testing Toolshop demo at `https://practicesoftwaretesting.com/`. Tests use Playwright Test, TypeScript, and page objects.

## Project layout

- `tests/*.spec.ts` — browser tests grouped by user journey.
- `pages/` — page objects and shared navigation.
- `pages/account/` — account-area page objects.
- `playwright.config.ts` — base URL, browser projects, reporters, and CI settings.
- `TESTING.md` — coverage inventory, test strategy, and planned coverage.
- `Jenkinsfile` — Jenkins install and Chromium test pipeline.

## Running tests

There are currently no npm scripts. Run Playwright through `npx` from this directory:

```sh
npm ci
npx playwright install
npx playwright test
```

Useful focused commands:

```sh
npx playwright test tests/login.spec.ts
npx playwright test --project=chromium
npx playwright test --grep @smoke
npx playwright test --list
npx playwright show-report
```

The configured projects are `chromium`, `firefox`, and `webkit`. Jenkins sets `CI=true` and runs Chromium only; this also enables two retries, one worker, and the `forbidOnly` check. Locally there are no retries, and tests within a file run in order (`fullyParallel: false`) while files run in parallel. The configured reporters write an HTML report to `playwright-report/` and JUnit results to `test-results/results.xml`; failed tests also keep a trace, video, and screenshot in `test-results/`.

Tests run against the live public site, so they need network access, and the registration, checkout, and contact tests submit real data to it. Prefer a focused run while iterating, and check whether the site itself is down or changed before treating a failure as a test bug.

## Implementation conventions

- Add or update tests in the relevant `tests/*.spec.ts` file. Use `test` and `expect` from `@playwright/test`.
- Put reusable page-specific locators and actions in the corresponding page object under `pages/`; keep journey assertions and orchestration in the spec.
- Prefer the app's `data-test` attributes for locators. Use role- or label-based locators when appropriate, especially for controls without stable test attributes.
- Reuse existing page objects, such as `HomePage` and its `NavBar`, rather than duplicating navigation or selectors.
- Use `test.step()` for the meaningful stages of longer user journeys, as in the checkout tests.
- For UI that updates asynchronously, use Playwright's web-first assertions; use `expect(...).toPass()` when checking a group of values that may settle after a rerender.
- Make tests independent and use Playwright's per-test browser context. Generate unique email addresses for flows that create accounts or submit guest details.
- Use the public demo site's seeded products and test credentials only where needed. Keep assertions based on visible behavior and avoid relying on incidental timing or hard-coded delays.
- Keep smoke tags on representative critical-path tests; use `--grep @smoke` to run them.
- Match the existing style: 4-space indentation, no semicolons in specs and page objects, kebab-case filenames, and page-object locators declared as `readonly` fields and assigned in the constructor. Keep page-object APIs typed.

## Gotchas

- Start home-page flows with `HomePage.goto()`, not `page.goto('/')`. It waits for product tiles, because Angular's re-render can otherwise wipe inputs.
- Card payment needs the finish button clicked twice: `CheckoutPage.payWithCreditCard()` clicks it once to pay, then the spec asserts the success message and clicks `finishButton` again to place the order.
- The seeded customer account (`customer@practicesoftwaretesting.com`) is shared, and `TESTING.md` records it as having been locked. Never submit a wrong password for it; use a different address for invalid-login tests, as `login.spec.ts` does.
- Locate category filters by label: their `data-test` values contain unstable IDs. Use `HomePage.categoryFilter()` and `brandFilter()`.
- `tests/my-messages.spec.ts` is a comment-only placeholder, so running it alone fails with "No tests found".

## Scope and coverage

Check `TESTING.md` before adding coverage: it describes implemented journeys and items that are still planned or deferred. Do not treat planned tests or proposed strategies there as existing functionality; for example, REST login, `storageState`, and nightly cross-browser runs are not implemented. Update its coverage table and checklist when you add or remove tests. Keep changes focused on the requested behavior and avoid changing the demo application or introducing new dependencies for ordinary test additions.
