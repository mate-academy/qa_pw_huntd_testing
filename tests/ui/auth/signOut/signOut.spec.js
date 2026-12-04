import { LABEL, mark, test } from '../../../_fixtures/index';
import { signOut } from '../../../../src/ui/actions/signOut';
import { CandidateProfilePage } from '../../../../src/ui/pages/profile/CandidateProfilePage';
import { CandidatePreviewPage } from '../../../../src/ui/pages/profile/CandidatePreviewPage';
import { RecruiterProfilePage } from '../../../../src/ui/pages/profile/RecruiterProfilePage';

test.describe('registered user', () => {
  test.use({ users: ['registered'] });

  test('Registered user can sign out', mark(LABEL.smoke), async ({ session }) => {
    await signOut(session.at(CandidateProfilePage));
  });
});

test.describe('candidate', () => {
  test.use({ users: ['candidate'] });

  test('Candidate can sign out', mark(LABEL.normalPositive), async ({ session }) => {
    await signOut(session.at(CandidatePreviewPage));
  });
});

test.describe('candidate draft', () => {
  test.use({ users: ['candidateDraft'] });

  test('Draft candidate can sign out', mark(LABEL.normalPositive), async ({ session }) => {
    await signOut(session.at(CandidateProfilePage));
  });
});

test.describe('recruiter', () => {
  test.use({ users: ['recruiter'] });

  test('Recruiter can sign out', mark(LABEL.normalPositive), async ({ session }) => {
    await signOut(session.at(RecruiterProfilePage));
  });
});

test.describe('recruiter draft', () => {
  test.use({ users: ['recruiterDraft'] });

  test('Draft recruiter can sign out', mark(LABEL.normalPositive), async ({ session }) => {
    await signOut(session.at(RecruiterProfilePage));
  });
});
