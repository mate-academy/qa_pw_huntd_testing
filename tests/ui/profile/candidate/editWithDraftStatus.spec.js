import { LABEL, mark, test } from '../../../_fixtures/index';
import { CandidateProfilePage } from '../../../../src/ui/pages/profile/CandidateProfilePage';
import { JobExpectationsPage } from '../../../../src/ui/pages/profile/JobExpectationsPage';
import { ExperiencePage } from '../../../../src/ui/pages/profile/ExperiencePage';
import { BioPage } from '../../../../src/ui/pages/profile/BioPage';
import { saveProfileInformation } from '../../../../src/ui/actions/candidateProfile';
import { POSITION, ROLE, SKILLS } from '../../../../src/common/testData/candidateProfile';
import {
  CITY,
  ENGLISH_LEVEL,
  EXPERIENCE,
  SALARY,
  formatSalary,
} from '../../../../src/common/testData/jobExpectations';

test.describe.configure({ timeout: 60_000 });
test.use({ users: ['candidateDraft'] });

test('Role stays editable after draft', mark(LABEL.smoke), async ({ session }) => {
  const profile = session.at(CandidateProfilePage);

  await profile.open();
  await profile.header.assertDraft();
  await profile.assertVisible();

  await saveProfileInformation(profile, {
    position: POSITION,
    roles: [ROLE.frontend],
    skills: SKILLS.slice(0, 5),
  });

  await profile.assertContinuedToExpectations();
  await profile.header.assertDraft();
});

test('Job expectations stay editable after draft', mark(LABEL.smoke), async ({ session }) => {
  const expectations = session.at(JobExpectationsPage);

  await expectations.open();
  await expectations.header.assertDraft();
  await expectations.assertVisible();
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
});

test('Experience form is available after draft', mark(LABEL.smoke), async ({ session }) => {
  const experience = session.at(ExperiencePage);

  await experience.open();
  await experience.header.assertDraft();
  await experience.assertVisible();
});

test('Saved bio stays editable after draft', mark(LABEL.smoke), async ({ session }) => {
  const bio = session.at(BioPage);

  await bio.open();
  await bio.header.assertDraft();
  await bio.form.assertAchievements(session.user.achievements);
  await bio.form.save();

  await bio.assertContinuedToContacts();
  await bio.header.assertDraft();
});
