import { WRONG_EMAIL } from "../../../../src/ui/constants/authErrorMessages";
import { UserBuilder } from "../../../../src/common/testData/builders/UserBuilder";
import { test } from "../../../_fixtures/fixtures";

const cases = [
  {
    id: "TC-AUTH-007",
    title: 'without @ in the "Email" field',
    breakEmail: (builder) => builder.withEmailWithoutAt(),
  },
  {
    id: "TC-AUTH-008",
    title: 'without "." in the "Email" field',
    breakEmail: (builder) => builder.withEmailWithoutDomainDot(),
  },
];

for (const { id, title, breakEmail } of cases) {
  test(`${id}: Sign up ${title}`, async ({ signUpPage }) => {
    const user = new UserBuilder().build();
    const invalidEmail = breakEmail(new UserBuilder()).build().email;

    await signUpPage.open();
    await signUpPage.emailField.fill(invalidEmail);
    await signUpPage.passwordField.fill(user.password);
    await signUpPage.repeatPasswordField.fill(user.password);
    await signUpPage.clickSubmit();
    await signUpPage.emailField.assertErrorText(WRONG_EMAIL);
    await signUpPage.passwordField.assertNoError();
    await signUpPage.assertOpened();
  });
}
