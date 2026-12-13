# Task Description

To see the description of the task assignment [follow the link](https://github.com/mate-academy/qa_pw_huntd_testing/blob/main/TaskDescription.md).

# Repository Overview

This repository contains a test automation framework for the [Huntd](https://huntd.tech/) application testing.

The suite covers registration, sign in, sign out, role choice, two parallel user sessions, and the candidate and recruiter profile flows. Every test file and the known site bugs are listed in [test-map.md](test-map.md).

## Project structure

```
src/
  api/          GraphQL clients and builders that prepare users and profiles before UI tests
  common/       test data, UserBuilder, logger, and Playwright/Allure helpers
  ui/
    pages/      page objects based on BasePage
    components/ components based on BaseComponent: headers, forms, composite form fields
    facades/    CandidateProfileFacade and RecruiterProfileFacade for full profile flows
    actions/    short reusable UI steps
tests/
  _fixtures/    fixtures for pages, users, browser sessions, and Allure labels
  ui/           specs; folders form the Allure parentSuite / suite / subSuite hierarchy
```

Patterns used: Page Object with base classes, Builder and Factory for test data (`UserBuilder`, `AccountFactory`, profile builders), Facade for profile flows, and Composite for form fields (`FormComposite`).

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

## How to run the tests

The commands in this section run in a local terminal. The same suite can run in Docker. That flow is in the next section.

Create a `.env` file in the project root. Tests open Huntd by this address:

```
BASE_URL=https://huntd.tech
```

`LOG_LEVEL` is optional. Allowed values are `debug`, `info`, `warn`, and `error`. The default is `info`.

Run every test from the project root:

```bash
npx playwright test
```

Smoke tests carry the `@smoke` tag. Negative tests carry `@negative`.

```bash
npm run test:smoke
npm run test:negative
```

Open the Playwright UI:

```bash
npm run test:ui-mode
```

Run one file:

```bash
npx playwright test tests/ui/auth/signIn/successfulSignIn.spec.js
```

The suite signs up new users on https://huntd.tech through the application API. Some tests fail because of known site bugs; see [test-map.md](test-map.md).

## How to run the tests in Docker

Docker runs the suite in a Linux container. The image already contains Node.js, the project dependencies, and the Playwright browsers. Install [Docker Desktop](https://www.docker.com/products/docker-desktop/) and start it before the commands below.

Run every command from the project root. `--env-file .env` passes `BASE_URL` and the optional `LOG_LEVEL` into the container. The image also sets `BASE_URL=https://huntd.tech` and `CI=true`. With `CI=true` Playwright uses four workers and retries a failed test twice.

Build the image. The first build downloads the Playwright image, so it takes longer than the next ones.

```bash
docker build -t huntd-tests .
```

Run every test. `--rm` removes the container when the run finishes. The image stays, so the next run uses the same build.

`--init` and `--ipc=host` are needed because the tests launch Chromium. `--init` collects browser processes after they exit, so they do not keep hanging in the container. `--ipc=host` shares the computer's memory with the container. By default a container gets 64 MB of that memory, and Chromium often crashes when it runs out.

```bash
docker run --rm --init --ipc=host --env-file .env huntd-tests
```

Smoke tests and negative tests. A command written after the image name is what the container runs.

```bash
docker run --rm --init --ipc=host --env-file .env huntd-tests npm run test:smoke
docker run --rm --init --ipc=host --env-file .env huntd-tests npm run test:negative
```

Run one file:

```bash
docker run --rm --init --ipc=host --env-file .env huntd-tests npx playwright test tests/ui/auth/signIn/successfulSignIn.spec.js
```

After a change in tests or dependencies, build the image again:

```bash
docker build -t huntd-tests .
```

The container uses the files copied during the build.

### Open a shell inside the container

This starts the container and attaches your terminal to a bash prompt in `/app`. The prompt waits for a command.

```bash
docker run --rm -it --init --ipc=host --env-file .env huntd-tests bash
```

`-it` keeps the session interactive. From that prompt the project commands run the same way as on the host. Dependencies and browsers are already installed.

```bash
npx playwright test
npm run test:smoke
npm run test:negative
npx playwright test tests/ui/auth/signIn/successfulSignIn.spec.js
```

`npm run test:ui-mode` stays on the host. Playwright UI mode needs a desktop display, and the container runs the browsers headless.

Leave the shell with:

```bash
exit
```

### Save Docker reports on the host

A Docker run writes `playwright-report` and `allure-results` inside the container. These mounts copy both folders into the project directory. Create the folders before the run.

```bash
mkdir -p playwright-report allure-results
docker run --rm --init --ipc=host --env-file .env \
  -v "$(pwd)/playwright-report:/app/playwright-report" \
  -v "$(pwd)/allure-results:/app/allure-results" \
  huntd-tests
```

On Git Bash for Windows, prefix the `docker run` line with `MSYS_NO_PATHCONV=1`. Git Bash otherwise rewrites the container paths.

Open the saved folders with the commands in the next section. `npx playwright show-report` and `allure serve` run on the host, where a browser can open.

## How to generate report

A test run writes two reports.

The Playwright HTML report is saved to `playwright-report`. Open it after the run:

```bash
npx playwright show-report
```

Allure raw results are saved to `allure-results`. Allure Commandline and Java 8 or higher are required. See the installation steps above.

Show the Allure report in a browser:

```bash
allure serve allure-results
```

Build a static report and open that folder:

```bash
allure generate allure-results --clean -o allure-report
allure open allure-report
```

Shortcuts: `npm run allure:clean` deletes the previous `allure-results`, and `npm run allure:serve` serves the report from it.

## CI

The GitHub Actions workflow `.github/workflows/playwright.yml` runs on every push, pull request, and manual start. It installs dependencies and Chromium, runs the tests, uploads `allure-results` and `playwright-report` as artifacts, generates the Allure report, and publishes it to GitHub Pages. The report link is shown in the `Publish report to GitHub Pages` job.
