import { LABEL, mark, test } from '../../../_fixtures/index';
import { CandidateProfileApi } from '../../../../src/api/CandidateProfileApi';
import { CandidateProfilePage } from '../../../../src/ui/pages/profile/CandidateProfilePage';
import { JobExpectationsPage } from '../../../../src/ui/pages/profile/JobExpectationsPage';
import { BioPage } from '../../../../src/ui/pages/profile/BioPage';
import { saveProfileInformation } from '../../../../src/ui/actions/candidateProfile';
import { saveBio } from '../../../../src/ui/actions/candidateBio';
import { POSITION, ROLE, SKILLS } from '../../../../src/common/testData/candidateProfile';
import { ACHIEVEMENTS, WORK_EXPECTATIONS } from '../../../../src/common/testData/candidateBio';
import {
  CITY,
  ENGLISH_LEVEL,
  EXPERIENCE,
  SALARY,
  formatSalary,
} from '../../../../src/common/testData/jobExpectations';

test.describe.configure({ timeout: 60_000 });
test.use({ users: ['registered'] });

test('Opening the role page does not make a candidate', mark(LABEL.normalPositive), async ({
  session,
}) => {
  const profile = session.at(CandidateProfilePage);

  await profile.open();
  await profile.header.assertNoDraft();

  await CandidateProfileApi.withStorage(session.user.storageState, async (api) => {
    api.expectMissing(await api.latest());
  });
});

test('Saving the role shows draft in the header', mark(LABEL.smoke), async ({
  session,
}) => {
  const profile = session.at(CandidateProfilePage);

  await saveProfileInformation(profile, {
    position: POSITION,
    roles: [ROLE.frontend],
    skills: SKILLS.slice(0, 5),
  });
  await profile.header.assertDraft();

  await CandidateProfileApi.withStorage(session.user.storageState, async (api) => {
    api.expectDraft(await api.latest(), { position: POSITION });
  });
});

test('Saving job expectations shows draft in the header', mark(LABEL.smoke), async ({
  session,
}) => {
  const expectations = session.at(JobExpectationsPage);

  await expectations.open();
  await expectations.header.assertNoDraft();
  await expectations.form.fillExpectations({
    salary: SALARY,
    experience: EXPERIENCE,
    english: ENGLISH_LEVEL,
    city: CITY,
  });
  await expectations.form.assertSalary(formatSalary(SALARY));
  await expectations.form.assertExperience(EXPERIENCE);
  await expectations.form.assertEnglishLevel(ENGLISH_LEVEL);
  await expectations.form.assertLocation(CITY);
  await expectations.form.save();
  await expectations.assertContinuedToExperiencePage();
  await expectations.header.assertDraft();

  await CandidateProfileApi.withStorage(session.user.storageState, async (api) => {
    api.expectDraft(await api.latest());
  });
});

test('Saving bio shows draft in the header', mark(LABEL.smoke), async ({
  session,
}) => {
  const bio = session.at(BioPage);

  await saveBio(bio, { achievements: ACHIEVEMENTS, expectations: WORK_EXPECTATIONS });
  await bio.assertContinuedToContacts();
  await bio.header.assertDraft();

  await CandidateProfileApi.withStorage(session.user.storageState, async (api) => {
    api.expectDraft(await api.latest(), { achievements: ACHIEVEMENTS });
  });
});
