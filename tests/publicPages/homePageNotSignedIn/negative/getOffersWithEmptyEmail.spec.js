import { test, expect } from "../../../_fixtures/fixtures";
import { EMPTY_EMAIL } from "../../../../src/ui/constants/authErrorMessages";

test('TC-HOME-NSU-004: Get offers with empty "Email" field', async ({
  page,
  homePage,
  signUpPage,
}) => {
  await homePage.open();
  await homePage.clickGetOffers();

  await signUpPage.assertOpened();
  await expect(page).toHaveURL(
    (url) =>
      url.pathname === "/sign-up" &&
      url.searchParams.get("redirect") === "/profile/candidate",
  );
  await signUpPage.assertTitleVisible();
  await signUpPage.assertSubtitleVisible();
  await signUpPage.emailField.assertValue("");
});
