import { LABEL, mark, test } from '../../../_fixtures/index';
import { ChooseProfilePage } from '../../../../src/ui/pages/profile/ChooseProfilePage';
import { CandidateProfilePage } from '../../../../src/ui/pages/profile/CandidateProfilePage';
import { RecruiterProfilePage } from '../../../../src/ui/pages/profile/RecruiterProfilePage';

test('User sees both roles on the choose profile page', mark(LABEL.normalPositive), async ({
  session,
}) => {
  const chooseProfilePage = session.at(ChooseProfilePage);

  await chooseProfilePage.open();
  await chooseProfilePage.assertVisible();
});

test('User can choose the candidate role', mark(LABEL.smoke), async ({
  session,
}) => {
  const chooseProfilePage = session.at(ChooseProfilePage);
  const candidateProfilePage = session.at(CandidateProfilePage);

  await chooseProfilePage.open();
  await chooseProfilePage.chooseCandidate();
  await candidateProfilePage.assertOpened();
  await candidateProfilePage.assertVisible();
});

test('User can choose the recruiter role', mark(LABEL.smoke), async ({
  session,
}) => {
  const chooseProfilePage = session.at(ChooseProfilePage);
  const recruiterProfilePage = session.at(RecruiterProfilePage);

  await chooseProfilePage.open();
  await chooseProfilePage.chooseRecruiter();
  await recruiterProfilePage.assertOpened();
  await recruiterProfilePage.assertVisible();
});
