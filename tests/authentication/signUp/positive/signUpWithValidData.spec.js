import { test } from "../../../_fixtures/fixtures";
import { testStep } from "../../../../src/common/helpers/pw";
import { UserBuilder } from "../../../../src/common/testData/builders/UserBuilder";

test(`TC-AUTH-001: Sign up with valid data`, async ({
  signUpPage,
  chooseProfilePage,
}) => {
  const user = await testStep("Generate user data", async () =>
    new UserBuilder().build(),
  );

  await signUpPage.open();
  await signUpPage.signUp(user);
  await chooseProfilePage.assertOpened();
  await chooseProfilePage.assertTitleVisible();
  await chooseProfilePage.assertProfileOptionsVisible();
});
