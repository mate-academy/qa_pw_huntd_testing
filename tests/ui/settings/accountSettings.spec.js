import { LABEL, mark, test } from '../../_fixtures/index';
import { AccountSettingsPage } from '../../../src/ui/pages/settings/AccountSettingsPage';
import { ChatsPage } from '../../../src/ui/pages/chats/ChatsPage';

// Only a candidate has Draft in the header. A recruiter and a just registered user do not see it.
const ACCOUNTS = [
  { role: 'registered', users: ['registered'], draft: false },
  { role: 'candidate draft', users: ['candidateDraft'], draft: true },
  { role: 'candidate', users: ['candidate'], draft: true },
  { role: 'candidate and recruiter', users: ['candidateRecruiter'], draft: true },
  { role: 'recruiter draft', users: ['recruiterDraft'], draft: false },
  { role: 'recruiter', users: ['recruiter'], draft: false },
];

test.describe.configure({ timeout: 120_000 });

test('Guest is sent to sign in', mark(LABEL.criticalNegative), async ({
  accountSettingsPage,
  signInPage,
}) => {
  await accountSettingsPage.open();
  await accountSettingsPage.assertRedirectedToSignIn();
  await signInPage.assertVisible();
});

for (const account of ACCOUNTS) {
  test.describe(account.role, () => {
    test.use({ users: account.users });

    test(`A ${account.role} opens account settings`, mark(LABEL.smoke), async ({ session }) => {
      const chats = session.at(ChatsPage);

      await chats.open();
      await chats.header.clickAccountSettings();

      const settings = session.at(AccountSettingsPage);

      await settings.assertOpened();
      await settings.header.assertVisible();

      if (account.draft) {
        await settings.header.assertDraft();
      } else {
        await settings.header.assertNoDraft();
      }

      await settings.assertSocialProfiles();
      await settings.openChangePassword();
      await settings.assertChangePassword();
    });
  });
}
