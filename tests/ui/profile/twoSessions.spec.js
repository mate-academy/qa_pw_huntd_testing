import { LABEL, mark, test } from '../../_fixtures/index';
import { ChooseProfilePage } from '../../../src/ui/pages/profile/ChooseProfilePage';
import { CandidateProfilePage } from '../../../src/ui/pages/profile/CandidateProfilePage';
import { RecruiterProfilePage } from '../../../src/ui/pages/profile/RecruiterProfilePage';

test.use({ users: ['registered', 'registered'] });

test('Each user chooses a role in their own session', mark(LABEL.normalPositive), async ({
  sessions,
}) => {
  const [candidate, recruiter] = sessions;
  const candidateChoice = candidate.at(ChooseProfilePage);
  const candidateProfile = candidate.at(CandidateProfilePage);
  const recruiterChoice = recruiter.at(ChooseProfilePage);
  const recruiterProfile = recruiter.at(RecruiterProfilePage);

  await candidateChoice.open();
  await candidateChoice.chooseCandidate();
  await candidateProfile.assertOpened();

  await recruiterChoice.open();
  await recruiterChoice.assertVisible();
  await recruiterChoice.chooseRecruiter();
  await recruiterProfile.assertOpened();

  await candidateProfile.assertOpened();
});
