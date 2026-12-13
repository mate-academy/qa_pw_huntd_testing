import { LABEL, mark, test } from '../../../_fixtures/index';
import { openAndSignIn } from '../../../../src/ui/actions/signIn';

test('User can sign in with email and password', mark(LABEL.smoke), async ({
  signInPage,
  chooseProfilePage,
  registeredUser,
}) => {
  await openAndSignIn(signInPage, registeredUser);
  await chooseProfilePage.assertOpened();
  await chooseProfilePage.assertVisible();
});
