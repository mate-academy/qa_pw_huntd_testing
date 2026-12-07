import { LABEL, mark, test } from '../../../_fixtures/index';
import { PerfectCandidatePage } from '../../../../src/ui/pages/profile/PerfectCandidatePage';
import { ROLES, ROLE, SKILLS } from '../../../../src/common/testData/candidateProfile';
import {
  FILTER_ENGLISH_LEVELS,
  FILTER_EXPERIENCES,
  SALARY_RANGE,
} from '../../../../src/common/testData/perfectCandidate';

test.describe.configure({ timeout: 60_000 });
test.use({ users: ['recruiterDraft'] });

test('User sees empty perfect candidate filters', mark(LABEL.smoke), async ({ session }) => {
  const perfect = session.at(PerfectCandidatePage);

  await perfect.open();
  await perfect.assertOpened();
  await perfect.header.assertVisible();
  await perfect.assertVisible();
});

test('Opening roles lists every role', mark(LABEL.normalPositive), async ({ session }) => {
  const perfect = session.at(PerfectCandidatePage);

  await perfect.open();
  await perfect.form.openRoles();

  await perfect.form.assertRoleOptions(ROLES);
});

test('A role can be selected', mark(LABEL.normalPositive), async ({ session }) => {
  const perfect = session.at(PerfectCandidatePage);

  await perfect.open();
  await perfect.form.selectRole(ROLE.frontend);

  await perfect.form.assertRole(ROLE.frontend);
  await perfect.form.assertNextEnabled();
});

test('A technology can be selected', mark(LABEL.normalPositive), async ({ session }) => {
  const perfect = session.at(PerfectCandidatePage);

  await perfect.open();
  await perfect.form.selectTechnology(SKILLS[0]);

  await perfect.form.assertTechnology(SKILLS[0]);
});

test('Opening job experience lists every option', mark(LABEL.normalPositive), async ({ session }) => {
  const perfect = session.at(PerfectCandidatePage);

  await perfect.open();
  await perfect.form.openExperience();

  await perfect.form.assertExperienceOptions(FILTER_EXPERIENCES);
});

test('Job experience can be selected', mark(LABEL.normalPositive), async ({ session }) => {
  const perfect = session.at(PerfectCandidatePage);

  await perfect.open();
  await perfect.form.selectExperience(FILTER_EXPERIENCES[1]);

  await perfect.form.assertExperience(FILTER_EXPERIENCES[1]);
});

test('Opening English lists every level', mark(LABEL.normalPositive), async ({ session }) => {
  const perfect = session.at(PerfectCandidatePage);

  await perfect.open();
  await perfect.form.openEnglish();

  await perfect.form.assertEnglishOptions(FILTER_ENGLISH_LEVELS);
});

test('English level can be selected', mark(LABEL.normalPositive), async ({ session }) => {
  const perfect = session.at(PerfectCandidatePage);

  await perfect.open();
  await perfect.form.selectEnglish(FILTER_ENGLISH_LEVELS[3]);

  await perfect.form.assertEnglish(FILTER_ENGLISH_LEVELS[3]);
});

test('Monthly salary shows the monthly range', mark(LABEL.normalPositive), async ({ session }) => {
  const perfect = session.at(PerfectCandidatePage);

  await perfect.open();
  await perfect.form.assertSalaryRange(SALARY_RANGE.annual);
  await perfect.form.chooseMonthly();

  await perfect.form.assertMonthly();
});

test('Country or city replaces the timezone', mark(LABEL.normalPositive), async ({ session }) => {
  const perfect = session.at(PerfectCandidatePage);

  await perfect.open();
  await perfect.form.assertTimezone();
  await perfect.form.chooseCountry();

  await perfect.form.assertCountry();
});

test('A selected role opens reach out', mark(LABEL.smoke), async ({ session }) => {
  const perfect = session.at(PerfectCandidatePage);

  await perfect.open();
  await perfect.form.selectRole(ROLE.frontend);
  await perfect.form.next();

  await perfect.assertReachOut();
});

test('Guest is sent to sign in', mark(LABEL.criticalNegative), async ({
  perfectCandidatePage,
  signInPage,
}) => {
  await perfectCandidatePage.open();
  await perfectCandidatePage.assertRedirectedToSignIn();
  await signInPage.assertVisible();
});
