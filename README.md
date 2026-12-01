# Huntd Test Automation Framework

## Task Description

The task assignment is available [here](https://github.com/mate-academy/qa_pw_huntd_testing/blob/main/TaskDescription.md).

## Repository Overview

This repository contains an automated testing framework for the [Huntd](https://huntd.tech/) web application.

The framework is implemented using JavaScript and Playwright.

## Technologies

- JavaScript
- Node.js
- Playwright
- Allure Report
- Faker.js
- ESLint
- Prettier
- Docker
- GitHub Actions

## Framework Architecture

The framework uses:

- Page Object Model (POM)
- Object-Oriented Programming (OOP)
- Inheritance
- Composition
- Factory Pattern
- Facade Pattern
- Playwright fixtures
- Parameterized tests
- Allure suite hierarchy
- Test steps

## Test Coverage

| Suite           | Number of tests |
| --------------- | --------------: |
| Sign In         |               3 |
| Sign Up         |               6 |
| Forgot Password |               4 |
| Candidates      |               5 |
| Jobs            |               8 |
| Total           |              26 |

## Project Structure

```text
qa_pw_huntd_testing/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── src/
│   ├── common/
│   │   └── testData/
│   └── ui/
│       ├── components/
│       └── pages/
├── tests/
│   ├── _fixtures/
│   ├── authentication/
│   ├── candidates/
│   └── jobs/
├── .dockerignore
├── .env.example
├── .gitignore
├── Dockerfile
├── package.json
├── playwright.config.js
└── README.md
```

## Installation

### Prerequisites

- Node.js 24
- npm
- Java 17 for Allure Report
- Docker (optional)

Install project dependencies:

```bash
npm ci
```

Install Playwright browsers:

```bash
npx playwright install chromium
```

Install Allure commandline:

```bash
npm install -g allure-commandline
```

## How to run the tests

Run all tests:

```bash
npm test
```

Run all tests using one worker:

```bash
npm test -- --workers=1
```

Run tests in headed mode:

```bash
npm run test:headed
```

Run tests in Playwright UI mode:

```bash
npm run test:ui
```

Run authentication tests:

```bash
npx playwright test tests/authentication
```

Run candidates tests:

```bash
npx playwright test tests/candidates
```

Run jobs tests:

```bash
npx playwright test tests/jobs
```

Run previously failed tests:

```bash
npx playwright test --last-failed
```

## How to generate report

Run the tests:

```bash
npm test -- --workers=1
```

Generate the Allure report:

```bash
npm run report:generate
```

Open the Allure report:

```bash
npm run report:open
```

Open the Playwright HTML report:

```bash
npx playwright show-report
```

## Code Quality

Run ESLint:

```bash
npm run lint
```

Format project files:

```bash
npm run format
```

Check code formatting:

```bash
npm run format:check
```

## Environment Variables

The application base URL can be configured using the BASE_URL environment variable.

The default URL is:

```text
https://huntd.tech/
```

An example configuration is available in `.env.example`.

## Running Tests in Docker

Build the Docker image:

```bash
docker build -t huntd-tests .
```

Run the tests:

```bash
docker run --rm huntd-tests
```

Run tests and generate an Allure report:

```bash
docker run --name huntd-report huntd-tests sh -c "npm test -- --workers=1; result=$?; npm run report:generate; exit $result"
```

Copy the generated report to the local machine:

```bash
docker cp huntd-report:/app/allure-report ./docker-allure-report
```

Remove the container:

```bash
docker rm huntd-report
```

Open the copied report:

```bash
allure open docker-allure-report
```

## Continuous Integration

GitHub Actions automatically runs the workflow on:

- Pushes to the main and task_solution branches
- Pull requests targeting the main branch
- Manual workflow execution

The workflow performs:

1. Dependency installation
2. Prettier formatting checks
3. ESLint checks
4. Playwright browser installation
5. Automated test execution
6. Uploading test results
7. Allure report generation
8. Publishing reports as GitHub Actions artifacts

Reports are available in the Artifacts section of the workflow run.
