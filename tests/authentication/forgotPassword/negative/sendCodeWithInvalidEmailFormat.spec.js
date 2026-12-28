import { test } from "../../../_fixtures/fixtures";
import { WRONG_EMAIL } from "../../../../src/ui/constants/authErrorMessages";
import { UserBuilder } from "../../../../src/common/testData/builders/UserBuilder";

const cases = [
  {
    id: "TC-AUTH-035",
    title: 'without @ in the "Email" field',
    breakEmail: (builder) => builder.withEmailWithoutAt(),
  },
  {
    id: "TC-AUTH-036",
    title: 'without "." in the "Email" field',
    breakEmail: (builder) => builder.withEmailWithoutDomainDot(),
  },
];

for (const { id, title, breakEmail } of cases) {
  test(`${id}: Send code ${title}`, async ({ forgotPasswordPage }) => {
    const invalidEmail = breakEmail(new UserBuilder()).build().email;

    await forgotPasswordPage.open();
    await forgotPasswordPage.emailField.fill(invalidEmail);
    await forgotPasswordPage.clickSendCode();
    await forgotPasswordPage.emailField.assertErrorText(WRONG_EMAIL);
  });
}
