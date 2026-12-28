import { defineConfig, devices } from "@playwright/test";
import "dotenv/config"; // reads .env into process.env

export default defineConfig({
  testDir: "./tests", // where Playwright looks for *.spec.js files
  fullyParallel: true, // tests run in parallel
  timeout: 120_000,
  expect: {
    timeout: 15_000,
  },
  workers: process.env.CI ? 2 : 3,
  retries: process.env.CI ? 1 : 0, // 1 retry in GitHub Actions, none locally
  reporter: [
    ["list"], // results printed in the terminal
    ["allure-playwright"], // raw results saved to allure-results/
  ],
  use: {
    baseURL: process.env.BASE_URL || "https://huntd.tech", // page.goto('/jobs') → https://huntd.tech/jobs
    trace: "retain-on-failure", // keep the trace only for failed tests
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] }, // Chrome window size, user agent, etc.
    },
  ],
});
