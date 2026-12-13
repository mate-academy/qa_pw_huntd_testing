import { LABEL, mark, test } from '../../../../_fixtures/index';
import { BioPage } from '../../../../../src/ui/pages/profile/BioPage';
import { saveBio } from '../../../../../src/ui/actions/candidateBio';
import { ACHIEVEMENTS, WORK_EXPECTATIONS } from '../../../../../src/common/testData/candidateBio';

test.describe.configure({ timeout: 60_000 });

test('User sees an empty bio form', mark(LABEL.smoke), async ({ session }) => {
  const bio = session.at(BioPage);

  await bio.open();
  await bio.assertOpened();
  await bio.header.assertVisible();
  await bio.assertVisible();
});

test('Empty bio keeps achievements required', mark(LABEL.normalNegative), async ({ session }) => {
  const bio = session.at(BioPage);

  await bio.open();
  await bio.form.save();

  await bio.form.assertAchievementsRequired();
  await bio.assertOpened();
});

test('Achievements are required when only work expectations are filled', mark(LABEL.normalNegative), async ({
  session,
}) => {
  const bio = session.at(BioPage);

  await saveBio(bio, { expectations: WORK_EXPECTATIONS });

  await bio.form.assertAchievementsRequired();
  await bio.assertOpened();
});

test('Achievements continue to contacts', mark(LABEL.smoke), async ({ session }) => {
  const bio = session.at(BioPage);

  await saveBio(bio, { achievements: ACHIEVEMENTS });

  await bio.assertContinuedToContacts();
});

test('Achievements and work expectations continue to contacts', mark(LABEL.normalPositive), async ({
  session,
}) => {
  const bio = session.at(BioPage);

  await saveBio(bio, { achievements: ACHIEVEMENTS, expectations: WORK_EXPECTATIONS });

  await bio.assertContinuedToContacts();
});

test('Saved bio stays on return', mark(LABEL.normalPositive), async ({ session }) => {
  const bio = session.at(BioPage);

  await saveBio(bio, { achievements: ACHIEVEMENTS, expectations: WORK_EXPECTATIONS });
  await bio.assertContinuedToContacts();

  await bio.open();
  await bio.form.assertAchievements(ACHIEVEMENTS);
  await bio.form.assertExpectations(WORK_EXPECTATIONS);
});

test('Blank achievements are rejected', mark(LABEL.normalNegative), async ({ session }) => {
  const bio = session.at(BioPage);

  await saveBio(bio, { achievements: '   ', expectations: WORK_EXPECTATIONS });

  await bio.form.assertAchievementsRequired();
  await bio.assertOpened();
});

test('Guest is sent to sign in', mark(LABEL.criticalNegative), async ({
  bioPage,
  signInPage,
}) => {
  await bioPage.open();
  await bioPage.assertRedirectedToSignIn();
  await signInPage.assertVisible();
});
