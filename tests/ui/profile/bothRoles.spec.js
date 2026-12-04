import { LABEL, mark, test } from '../../_fixtures/index';
import { completeCandidateProfile } from '../../../src/ui/actions/completeCandidateProfile';
import { fillRecruiterProfile } from '../../../src/ui/actions/completeRecruiterProfile';
import { CandidatePreviewPage } from '../../../src/ui/pages/profile/CandidatePreviewPage';
import { FeedbackPage } from '../../../src/ui/pages/profile/FeedbackPage';

test.describe.configure({ timeout: 180_000 });

test.describe('candidate', () => {
  test.use({ users: ['candidate'] });

  test('A candidate can become a recruiter', mark(LABEL.smoke), async ({ session }) => {
    await fillRecruiterProfile(session);

    const feedback = session.at(FeedbackPage);

    await feedback.assertOpened();
    await feedback.header.assertCandidateMenu();
    await feedback.header.assertRecruiterMenu();
  });
});

test.describe('recruiter', () => {
  test.use({ users: ['recruiter'] });

  test('A recruiter can become a candidate', mark(LABEL.smoke), async ({ session }) => {
    await completeCandidateProfile(session);

    const preview = session.at(CandidatePreviewPage);

    await preview.header.assertCandidateMenu();
    await preview.header.assertRecruiterMenu();
  });
});
