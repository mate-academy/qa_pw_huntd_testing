import { test } from "../../../_fixtures/fixtures";
import { WRONG_EMAIL } from "../../../../src/ui/constants/authErrorMessages";
import { UserBuilder } from "../../../../src/common/testData/builders/UserBuilder";

const cases = [
  {
    id: "TC-AUTH-020",
    title: 'without @ in the "Email" field',
    breakEmail: (builder) => builder.withEmailWithoutAt(),
  },

  {
    id: "TC-AUTH-021",
    title: 'without "." in the "Email" field',
    breakEmail: (builder) => builder.withEmailWithoutDomainDot(),
  },
];

for (const { id, title, breakEmail } of cases) {
  test(`${id}: Sign in ${title}`, async ({ signInPage, registeredUser }) => {
    const builder = new UserBuilder().withEmail(registeredUser.email);
    const invalidEmail = breakEmail(builder).build().email;

    await signInPage.open();
    await signInPage.emailField.fill(invalidEmail);
    await signInPage.passwordField.fill(registeredUser.password);
    await signInPage.clickSubmit();
    await signInPage.emailField.assertErrorText(WRONG_EMAIL);
    await signInPage.passwordField.assertNoError();
    await signInPage.assertOpened();
  });
}
