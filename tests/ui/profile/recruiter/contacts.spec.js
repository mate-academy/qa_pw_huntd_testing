import { LABEL, mark, test } from '../../../_fixtures/index';
import { RecruiterContactsPage } from '../../../../src/ui/pages/profile/RecruiterContactsPage';
import { saveContacts } from '../../../../src/ui/actions/candidateContacts';
import {
  FIRST_NAME,
  INVALID_LINKEDIN,
  LAST_NAME,
  LINKEDIN,
} from '../../../../src/common/testData/candidateContacts';

test.describe.configure({ timeout: 60_000 });
test.use({ users: ['recruiterDraft'] });

test('User sees the recruiter contacts form', mark(LABEL.smoke), async ({ session }) => {
  const contacts = session.at(RecruiterContactsPage);

  await contacts.open();
  await contacts.assertOpened();
  await contacts.header.assertVisible();
  await contacts.header.assertNoDraft();
  await contacts.header.assertEmptyAvatar();
  await contacts.assertVisible();
  await contacts.form.assertWithoutDraft();
});

test('Empty contacts keep the name required', mark(LABEL.normalNegative), async ({ session }) => {
  const contacts = session.at(RecruiterContactsPage);

  await contacts.open();
  await contacts.form.save();

  await contacts.form.assertNamesRequired();
  await contacts.assertOpened();
});

test('Last name is required when only the first name is filled', mark(LABEL.normalNegative), async ({
  session,
}) => {
  const contacts = session.at(RecruiterContactsPage);

  await saveContacts(contacts, { firstName: FIRST_NAME });

  await contacts.form.assertLastNameRequired();
  await contacts.assertOpened();
});

test('First name is required when only the last name is filled', mark(LABEL.normalNegative), async ({
  session,
}) => {
  const contacts = session.at(RecruiterContactsPage);

  await saveContacts(contacts, { lastName: LAST_NAME });

  await contacts.form.assertFirstNameRequired();
  await contacts.assertOpened();
});

test('An invalid Linkedin link stays on the form', mark(LABEL.normalNegative), async ({ session }) => {
  const contacts = session.at(RecruiterContactsPage);

  await saveContacts(contacts, {
    firstName: FIRST_NAME,
    lastName: LAST_NAME,
    linkedin: INVALID_LINKEDIN,
  });

  await contacts.form.assertLinkedinInvalid();
  await contacts.assertOpened();
});

test('Names continue to the perfect candidate', mark(LABEL.smoke), async ({ session }) => {
  const contacts = session.at(RecruiterContactsPage);

  await saveContacts(contacts, {
    firstName: FIRST_NAME,
    lastName: LAST_NAME,
    linkedin: LINKEDIN,
  });

  await contacts.assertContinuedToPerfectCandidate();
});

test('Saved names stay on return', mark(LABEL.normalPositive), async ({ session }) => {
  const contacts = session.at(RecruiterContactsPage);

  await saveContacts(contacts, {
    firstName: FIRST_NAME,
    lastName: LAST_NAME,
    linkedin: LINKEDIN,
  });
  await contacts.assertContinuedToPerfectCandidate();

  await contacts.open();
  await contacts.form.assertNames({ firstName: FIRST_NAME, lastName: LAST_NAME });
});

test('Guest is sent to sign in', mark(LABEL.criticalNegative), async ({
  recruiterContactsPage,
  signInPage,
}) => {
  await recruiterContactsPage.open();
  await recruiterContactsPage.assertRedirectedToSignIn();
  await signInPage.assertVisible();
});
