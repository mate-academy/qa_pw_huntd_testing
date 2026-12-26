import { test, expect } from "../../../_fixtures/fixtures";
import { UserBuilder } from "../../../../src/common/testData/builders/UserBuilder";
import { EMPTY_PASSWORD } from "../../../../src/ui/constants/authErrorMessages";

test("TC-HOME-NSU-006: Get offers with valid email", async ({
  page,
  homePage,
  signUpPage,
}) => {
  const user = new UserBuilder().build();

  await homePage.open();
  await homePage.fillEmail(user.email);
  await homePage.clickGetOffers();

  await signUpPage.assertOpened();
  await expect(page).toHaveURL(
    (url) =>
      url.pathname === "/sign-up" &&
      url.searchParams.get("email") === user.email &&
      url.searchParams.get("redirect") === "/profile/candidate",
  );
  await signUpPage.assertTitleVisible();
  await signUpPage.assertSubtitleVisible();
  await signUpPage.emailField.assertValue(user.email);
});
