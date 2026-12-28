# Task Description

To see the description of the task assignment [follow the link](https://github.com/mate-academy/qa_pw_huntd_testing/blob/main/TaskDescription.md).

# Repository Overview

This repository contains a test automation framework for the [Huntd](https://huntd.tech/) application testing.

The tests are written with Playwright (JavaScript, ES modules) and the results are shown in an Allure report.

# How to use this project

## Installation steps

To install the project follow the next steps:

1. Install Node.js.
2. Run the installation command in the project root.:

```bash
npm ci
```

3. Run the browsers installation in the project root.

```bash
npx playwright install
```

4. Install Allure commandline tool (Allure requires Java 8 or higher).

```bash
npm install -g allure-commandline
```

## Project structure

```text
src/api/                      API calls used for test preconditions (sign up through GraphQL)
src/ui/pages/                 Page Objects (one class per page)
src/ui/components/            Reusable components (header, footer, filters, job card, modals, form fields)
src/ui/facades/               Facades: AuthFacade (register a user), ProfileFacade (complete the profile steps)
src/ui/constants/             Texts, URLs and test data
src/common/testData/builders/ UserBuilder (builds test users with unique emails)
src/common/helpers/           Helpers (Allure hierarchy, test case priority)
src/common/logger/            Logger
tests/_fixtures/              Playwright fixtures (signed in candidate, recruiter and others)
tests/                        Tests, grouped in folders: parentSuite / suite / subSuite
docs/                         Test coverage and the list of found bugs
```

## Design

- **OOP and Composition:** pages are built from components (for example the header and the footer are parts of every page).
- **Facade:** `AuthFacade` and `ProfileFacade` hide long flows (registration, filling the profile steps) behind one method.
- **Builder:** `UserBuilder` creates users with unique emails for each test.
- **Composite:** the footer is made of link-list components.
- **Fixtures:** a test asks for `signedInRecruiter`, `signedInCandidate` or `activeCandidate` and gets a ready user.
- **API pre-conditions:** users are registered through the GraphQL `signUp` request (`src/api/UserApi.js`), so the browser does not fill the sign up form in every test. The sign up form itself is tested in `tests/authentication/signUp`.
- **Allure:** the suites come from the folder names, and every test has a `priority` label (High / Medium / Low) taken from the test case.

## Test cases and coverage

Every test title starts with the test case ID (for example `TC-AUTH-016`).

- What is covered, what is not automated and why: [docs/test-coverage.md](docs/test-coverage.md)
- Bugs found on the site: [docs/bugs.md](docs/bugs.md)

## How to run the tests

Run all tests (headless Chromium). The old `allure-results` folder is cleaned automatically before the run:

```bash
npm test
```

Other ways to run:

```bash
npm run test:ui        # Playwright UI mode
npm run test:headed    # with a visible browser
npm run test:debug     # step-by-step debugging
```

Run one test file or one folder (the argument is a part of the file path):

```bash
npx playwright test signInWithEmptyFields
npx playwright test tests/authentication/signUp
```

Run one test by its title:

```bash
npx playwright test -g "TC-AUTH-016"
```

The tests use `https://huntd.tech` by default. To test another environment, create a `.env` file in the project root (it is not committed):

```
BASE_URL=https://your-environment.example.com
```

## How to generate report

The tests write raw Allure results to the `allure-results` folder. After a test run:

1. Generate the HTML report:

```bash
npm run allure:generate
```

2. Open it in the browser:

```bash
npm run allure:open
```

The report is created in the `allure-report` folder. Run `npm test` again before generating a new report, so that the report shows only the latest run. (If you start the tests with `npx playwright test`, delete the `allure-results` folder first, otherwise the report will also contain the old runs.)

## How to run the tests in Docker

Docker Desktop (or Docker Engine) must be running.

1. Build the image (once, and again after you change the code):

```bash
docker build -t huntd-tests .
```

2. Run the tests in a container:

```bash
docker run --rm --ipc=host huntd-tests
```

3. Optional: keep the Allure results on your computer, to build the report afterwards with `npm run allure:generate`:

```bash
docker run --rm --ipc=host -v "$(pwd)/allure-results:/app/allure-results" huntd-tests
```

The image is based on the official Playwright image (`mcr.microsoft.com/playwright`), so Node.js and the browsers are already installed. Its version must match the `@playwright/test` version in `package.json`.

## Continuous integration (GitHub Actions)

The workflow `.github/workflows/tests.yml` runs on every push to `task_solution` and `main`, on pull requests into `main`, and manually from the Actions tab. It has three jobs:

1. **test**: installs Node and Chromium and runs the tests.
2. **report**: builds the Allure report from the results (with the history of the previous report).
3. **deploy**: publishes the report to GitHub Pages.

The report link is shown in the `deploy` job of each run. The raw `allure-results` are kept as an artifact of the run for 14 days.

## AI assistance

The test cases and the code were written with the help of an AI assistant (Claude). I managed, ran, debugged and reviewed all tests myself.
