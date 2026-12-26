import { test, expect } from "../../../_fixtures/fixtures";
import { UserBuilder } from "../../../../src/common/testData/builders/UserBuilder";
import { WRONG_EMAIL } from "../../../../src/ui/constants/authErrorMessages";

test('TC-HOME-NSU-005: Get offers without @ in the "Email" field', async ({
  page,
  homePage,
}) => {
  const user = new UserBuilder().withEmailWithoutAt().build();

  await homePage.open();
  await homePage.fillEmail(user.email);
  await homePage.clickGetOffers();

  await homePage.assertOpened();
  await homePage.assertBrowserEmailMessage(
    "Please include an '@' in the email address",
  );
  await expect(page.getByText(WRONG_EMAIL)).toBeHidden();
});
