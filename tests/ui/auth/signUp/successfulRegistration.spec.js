import { LABEL, mark, test } from '../../../_fixtures/index';
import { openAndSignUp } from '../../../../src/ui/actions/signUp';

test('User can register with email and password', mark(LABEL.smoke), async ({
  signUpPage,
  chooseProfilePage,
  newUser,
}) => {
  await openAndSignUp(signUpPage, newUser);
  await chooseProfilePage.assertOpened();
  await chooseProfilePage.assertVisible();
});
