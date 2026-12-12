import { LABEL, mark, test } from '../../../_fixtures/index';
import { CandidatesPage } from '../../../../src/ui/pages/candidates/CandidatesPage';
import { RecruiterPreviewPage } from '../../../../src/ui/pages/profile/RecruiterPreviewPage';

// Deactivation removes ACTIVE. A new message does not open: the site asks to activate the profile.
test.describe.configure({ timeout: 120_000 });
test.use({ users: ['recruiter'] });

test('A deactivated recruiter cannot message a candidate', mark(LABEL.smoke), async ({ session }) => {
  const preview = session.at(RecruiterPreviewPage);

  await preview.open();
  await preview.assertOpened();
  await preview.assertActive();
  await preview.deactivateProfile();
  await preview.assertInactive();

  const candidates = session.at(CandidatesPage);

  await candidates.open();
  await candidates.openFirstChat();
  await candidates.connection.assertActivateRecruiter();
});
