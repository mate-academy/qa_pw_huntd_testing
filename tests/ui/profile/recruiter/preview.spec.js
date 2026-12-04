import { LABEL, mark, test } from '../../../_fixtures/index';
import { CandidateProfileApi } from '../../../../src/api/CandidateProfileApi';
import { RecruiterPreviewPage } from '../../../../src/ui/pages/profile/RecruiterPreviewPage';
import { FIRST_NAME, LAST_NAME, LINKEDIN } from '../../../../src/common/testData/candidateContacts';

const NAME = `${FIRST_NAME} ${LAST_NAME}`;

test.describe.configure({ timeout: 60_000 });

async function openPreview(session) {
  const preview = session.at(RecruiterPreviewPage);

  await preview.open();
  await preview.assertOpened();
  await preview.header.assertVisible();

  return preview;
}

test.describe('company only', () => {
  test.use({ users: ['recruiterDraft'] });

  test('Company details without contacts show the role and the email', mark(LABEL.smoke), async ({
    session,
  }) => {
    const preview = await openPreview(session);
    const { position, companyName } = session.user.company;

    await preview.assertUnpublished();
    await preview.assertCompany({ role: position, company: companyName });
    await preview.assertEmailHeading(session.user.email);
    await preview.assertContactEmail(session.user.email);
  });
});

test.describe('with contacts', () => {
  test.use({ users: ['recruiterDraft'] });

  test('Contacts replace the email heading with the name', mark(LABEL.normalPositive), async ({
    session,
  }) => {
    await CandidateProfileApi.withStorage(session.user.storageState, async (api) => {
      const saved = await api.updateContacts({
        firstName: FIRST_NAME,
        lastName: LAST_NAME,
        linkedinUrl: LINKEDIN,
      });

      api.assertContactsSaved(saved, {
        firstName: FIRST_NAME,
        lastName: LAST_NAME,
        linkedinUrl: LINKEDIN,
      });
    });

    const preview = await openPreview(session);
    const { position, companyName } = session.user.company;

    await preview.assertUnpublished();
    await preview.assertCompany({ role: position, company: companyName });
    await preview.assertName(NAME);
    await preview.assertContactEmail(session.user.email);
  });
});

test('A profile without company details stays empty', mark(LABEL.normalPositive), async ({ session }) => {
  const preview = session.at(RecruiterPreviewPage);

  await preview.open();
  await preview.assertOpened();
  await preview.header.assertUserVisible();
  await preview.assertCompanyMissing();
});

test('Guest is sent to sign in', mark(LABEL.criticalNegative), async ({
  recruiterPreviewPage,
  signInPage,
}) => {
  await recruiterPreviewPage.open();
  await recruiterPreviewPage.assertRedirectedToSignIn();
  await signInPage.assertVisible();
});
