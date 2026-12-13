import { LABEL, mark, test } from '../../../_fixtures/index';
import { completeCandidateProfile } from '../../../../src/ui/actions/completeCandidateProfile';
import { CandidatePreviewPage } from '../../../../src/ui/pages/profile/CandidatePreviewPage';

test.describe.configure({ timeout: 180_000 });

test('Filling every page opens the final candidate profile', mark(LABEL.smoke), async ({
  session,
}) => {
  const filled = await completeCandidateProfile(session);
  const preview = session.at(CandidatePreviewPage);

  await preview.header.assertVisible();
  await preview.header.assertInReview();
  await preview.header.assertNoDraft();
  await preview.assertRole(filled.role.saved);
  await preview.assertExpectations(filled.expectations.saved);
  await preview.assertExperience(filled.experience.saved);
  await preview.assertBio(filled.bio.saved);
  await preview.assertContacts(filled.contacts.saved);
});
