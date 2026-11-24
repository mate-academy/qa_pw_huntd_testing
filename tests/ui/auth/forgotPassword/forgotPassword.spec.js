import { LABEL, mark, test } from '../../../_fixtures/index';
import { WRONG_EMAILS } from '../../../../src/common/testData/registrationCases';
import { requestPasswordReset } from '../../../../src/ui/actions/resetPassword';

const UNREAL_EMAIL = 'test@test.test';

test('Shows email required when the form is empty', mark(LABEL.normalNegative), async ({
  forgotPasswordPage,
}) => {
  await requestPasswordReset(forgotPasswordPage);

  await forgotPasswordPage.assertEmailRequired();
  await forgotPasswordPage.assertOpened();
});

for (const email of WRONG_EMAILS) {
  test(`Shows wrong email for ${email}`, mark(LABEL.minorNegative), async ({
    forgotPasswordPage,
  }) => {
    await requestPasswordReset(forgotPasswordPage, email);

    await forgotPasswordPage.assertWrongEmail();
    await forgotPasswordPage.assertOpened();
  });
}

test('Sends a reset link for an address that is not a real mailbox', mark(LABEL.normalPositive), async ({
  forgotPasswordPage,
}) => {
  await requestPasswordReset(forgotPasswordPage, UNREAL_EMAIL);

  await forgotPasswordPage.assertResetLinkSent();
});

test('Sends a reset link for a registered email', mark(LABEL.normalPositive), async ({
  forgotPasswordPage,
  registeredUser,
}) => {
  await requestPasswordReset(forgotPasswordPage, registeredUser.email);

  await forgotPasswordPage.assertResetLinkSent();
});

test('Sign in link opens the sign in page', mark(LABEL.normalPositive), async ({
  forgotPasswordPage,
  signInPage,
}) => {
  await forgotPasswordPage.open();
  await forgotPasswordPage.clickSignIn();

  await signInPage.assertOpened();
  await signInPage.assertVisible();
});
