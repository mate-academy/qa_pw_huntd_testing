import { test, expect } from "../../../_fixtures/fixtures";

test("TC-AUTH-030: Redirect to the requested page after sign in", async ({
  page,
  signInPage,
  registeredCandidate,
}) => {
  await page.goto("/profile/candidate", { waitUntil: "domcontentloaded" });
  await signInPage.assertRedirectedFrom("/profile/candidate");

  await signInPage.emailField.fill(registeredCandidate.email);
  await signInPage.passwordField.fill(registeredCandidate.password);
  await signInPage.clickSubmit();
  await expect(page).toHaveURL(/\/profile\/candidate/);
});
