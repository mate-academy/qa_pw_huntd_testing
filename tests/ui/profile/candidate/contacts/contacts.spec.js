import { LABEL, mark, test } from '../../../../_fixtures/index';
import { ContactsPage } from '../../../../../src/ui/pages/profile/ContactsPage';
import { saveContacts } from '../../../../../src/ui/actions/candidateContacts';
import {
  AVATAR_PNG,
  FIRST_NAME,
  INVALID_LINKEDIN,
  LAST_NAME,
} from '../../../../../src/common/testData/candidateContacts';

test.describe.configure({ timeout: 60_000 });

test.describe('without draft', () => {
  test('User sees the contacts form', mark(LABEL.smoke), async ({ session }) => {
    const contacts = session.at(ContactsPage);

    await contacts.open();
    await contacts.assertOpened();
    await contacts.header.assertVisible();
    await contacts.header.assertNoDraft();
    await contacts.header.assertEmptyAvatar();
    await contacts.assertVisible();
    await contacts.form.assertWithoutDraft();
  });

  test('Empty contacts keep the name required', mark(LABEL.normalNegative), async ({ session }) => {
    const contacts = session.at(ContactsPage);

    await contacts.open();
    await contacts.form.save();

    await contacts.form.assertNamesRequired();
    await contacts.assertOpened();
  });

  test('Last name is required when only the first name is filled', mark(LABEL.normalNegative), async ({
    session,
  }) => {
    const contacts = session.at(ContactsPage);

    await saveContacts(contacts, { firstName: FIRST_NAME });

    await contacts.form.assertLastNameRequired();
    await contacts.assertOpened();
  });

  test('First name is required when only the last name is filled', mark(LABEL.normalNegative), async ({
    session,
  }) => {
    const contacts = session.at(ContactsPage);

    await saveContacts(contacts, { lastName: LAST_NAME });

    await contacts.form.assertFirstNameRequired();
    await contacts.assertOpened();
  });

  test('Blank names are rejected', mark(LABEL.normalNegative), async ({ session }) => {
    const contacts = session.at(ContactsPage);

    await saveContacts(contacts, { firstName: '   ', lastName: '   ' });

    await contacts.form.assertNamesRequired();
    await contacts.assertOpened();
  });

  test('An invalid Linkedin link stays on the form', mark(LABEL.normalNegative), async ({ session }) => {
    const contacts = session.at(ContactsPage);

    await saveContacts(contacts, {
      firstName: FIRST_NAME,
      lastName: LAST_NAME,
      linkedin: INVALID_LINKEDIN,
    });

    await contacts.form.assertLinkedinInvalid();
    await contacts.assertOpened();
  });

  test('Names are saved and the profile stays without draft', mark(LABEL.smoke), async ({ session }) => {
    const contacts = session.at(ContactsPage);

    await saveContacts(contacts, { firstName: FIRST_NAME, lastName: LAST_NAME });

    await contacts.assertOpened();
    await contacts.header.assertNoDraft();
    await contacts.open();
    await contacts.form.assertNames({ firstName: FIRST_NAME, lastName: LAST_NAME });
    await contacts.header.assertNoDraft();
  });

  test('An uploaded photo replaces the empty avatar', mark(LABEL.normalPositive), async ({ session }) => {
    const contacts = session.at(ContactsPage);

    await contacts.open();
    await contacts.header.assertEmptyAvatar();
    await contacts.form.uploadPhoto(AVATAR_PNG);

    await contacts.header.assertAvatarPhoto();
  });
});

test.describe('with draft', () => {
  test.use({ users: ['candidateDraft'] });

  test('User sees activate profile', mark(LABEL.smoke), async ({ session }) => {
    const contacts = session.at(ContactsPage);

    await contacts.open();
    await contacts.assertOpened();
    await contacts.header.assertDraft();
    await contacts.header.assertEmptyAvatar();
    await contacts.assertVisible();
    await contacts.form.assertWithDraft();
  });

  test('Empty activation keeps the name required', mark(LABEL.normalNegative), async ({ session }) => {
    const contacts = session.at(ContactsPage);

    await contacts.open();
    await contacts.form.save();

    await contacts.form.assertNamesRequired();
    await contacts.assertOpened();
    await contacts.header.assertDraft();
  });

  test('Last name is required when only the first name is filled', mark(LABEL.normalNegative), async ({
    session,
  }) => {
    const contacts = session.at(ContactsPage);

    await saveContacts(contacts, { firstName: FIRST_NAME });

    await contacts.form.assertLastNameRequired();
    await contacts.assertOpened();
    await contacts.header.assertDraft();
  });

  test('First name is required when only the last name is filled', mark(LABEL.normalNegative), async ({
    session,
  }) => {
    const contacts = session.at(ContactsPage);

    await saveContacts(contacts, { lastName: LAST_NAME });

    await contacts.form.assertFirstNameRequired();
    await contacts.assertOpened();
    await contacts.header.assertDraft();
  });

  test('An invalid Linkedin link stays on the form', mark(LABEL.normalNegative), async ({ session }) => {
    const contacts = session.at(ContactsPage);

    await saveContacts(contacts, {
      firstName: FIRST_NAME,
      lastName: LAST_NAME,
      linkedin: INVALID_LINKEDIN,
    });

    await contacts.form.assertLinkedinInvalid();
    await contacts.assertOpened();
    await contacts.header.assertDraft();
  });

  test('Activate profile sends the draft to review', mark(LABEL.smoke), async ({ session }) => {
    const contacts = session.at(ContactsPage);

    await saveContacts(contacts, { firstName: FIRST_NAME, lastName: LAST_NAME });

    await contacts.assertContinuedToFeedback();
    await contacts.header.assertInReview();
  });

  test('A usual avatar photo replaces the empty avatar', mark(LABEL.normalPositive), async ({ session }) => {
    const contacts = session.at(ContactsPage);

    await contacts.open();
    await contacts.header.assertEmptyAvatar();
    await contacts.form.chooseUsualAvatar();
    await contacts.form.uploadPhoto(AVATAR_PNG);

    await contacts.header.assertAvatarPhoto();
  });
});

test('Guest is sent to sign in', mark(LABEL.criticalNegative), async ({
  contactsPage,
  signInPage,
}) => {
  await contactsPage.open();
  await contactsPage.assertRedirectedToSignIn();
  await signInPage.assertVisible();
});
