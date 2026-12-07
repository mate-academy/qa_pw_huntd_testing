# Task Description

To see the description of the task assignment [follow the link](https://github.com/mate-academy/qa_pw_huntd_testing/blob/main/TaskDescription.md).

# Repository Overview

This repository contains a test automation framework for the [Huntd](https://huntd.tech/) application testing.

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
npm run test:ui
```

Run one file:

```bash
npx playwright test tests/ui/auth/signIn/successfulSignIn.spec.js
```

The suite signs up new users on https://huntd.tech through the application API.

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

`npm run test:allurerm` deletes the previous `allure-results`, runs the tests, and then serves the Allure report.
