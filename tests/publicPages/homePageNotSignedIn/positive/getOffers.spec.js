import { test } from "../../../_fixtures/fixtures";
import { UserBuilder } from "../../../../src/common/testData/builders/UserBuilder";

test("TC-HOME-NSU-006: Get offers with valid email", async ({
  homePage,
  signUpPage,
}) => {
  const user = new UserBuilder().build();

  await homePage.open();
  await homePage.fillEmail(user.email);
  await homePage.clickGetOffers();

  await signUpPage.assertOpened();
  await signUpPage.assertQueryParams({
    email: user.email,
    redirect: "/profile/candidate",
  });
  await signUpPage.assertTitleVisible();
  await signUpPage.assertSubtitleVisible();
  await signUpPage.emailField.assertValue(user.email);
});
