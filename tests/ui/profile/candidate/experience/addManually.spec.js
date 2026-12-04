import { LABEL, mark, test } from '../../../../_fixtures/index';
import { ExperiencePage } from '../../../../../src/ui/pages/profile/ExperiencePage';
import { ERROR, WORK, period } from '../../../../../src/common/testData/workExperience';

test.describe.configure({ timeout: 60_000 });
test.use({ users: ['candidateDraft'] });

const ready = {
  role: WORK.role,
  company: WORK.company,
  startMonth: WORK.month,
  startYear: WORK.year,
};

test('User sees upload and add manually', mark(LABEL.smoke), async ({ session }) => {
  const experience = session.at(ExperiencePage);
  await experience.open();

  await experience.header.assertVisible();
  await experience.header.assertDraft();
  await experience.assertVisible();
});

test('User sees an empty manual form', mark(LABEL.normalPositive), async ({ session }) => {
  const experience = session.at(ExperiencePage);
  await experience.open();

  await experience.form.addManually();

  await experience.form.assertManualVisible();
});

test('A filled manual form continues to bio', mark(LABEL.smoke), async ({ session }) => {
  const experience = session.at(ExperiencePage);
  await experience.open();

  await experience.form.addManually();
  await experience.form.fillWorkplace({ ...ready, description: WORK.description });
  await experience.form.save();

  await experience.form.assertWorkplace({
    role: WORK.role,
    company: WORK.company,
    period: period(WORK.month, WORK.year),
    description: WORK.description,
  });
  await experience.form.continue();

  await experience.assertContinuedToBio();
});

test('Achievements are optional', mark(LABEL.normalPositive), async ({ session }) => {
  const experience = session.at(ExperiencePage);
  await experience.open();

  await experience.form.addManually();
  await experience.form.fillWorkplace(ready);
  await experience.form.save();

  await experience.form.assertWorkplace({
    role: WORK.role,
    company: WORK.company,
    period: period(WORK.month, WORK.year),
  });
});

test.describe('Required fields', () => {
  const cases = [
    {
      name: 'An empty manual form shows every required field',
      fill: {},
      shown: [ERROR.role, ERROR.company, ERROR.startMonth, ERROR.startYear],
    },
    {
      name: 'Company and start date are required when only the role is filled',
      fill: { role: WORK.role },
      shown: [ERROR.company, ERROR.startMonth, ERROR.startYear],
    },
    {
      name: 'Role is required when the other fields are filled',
      fill: { company: WORK.company, startMonth: WORK.month, startYear: WORK.year },
      shown: [ERROR.role],
    },
    {
      name: 'Company is required when the other fields are filled',
      fill: { role: WORK.role, startMonth: WORK.month, startYear: WORK.year },
      shown: [ERROR.company],
    },
    {
      name: 'Start month is required when the other fields are filled',
      fill: { role: WORK.role, company: WORK.company, startYear: WORK.year },
      shown: [ERROR.startMonth],
    },
    {
      name: 'Start year is required when the other fields are filled',
      fill: { role: WORK.role, company: WORK.company, startMonth: WORK.month },
      shown: [ERROR.startYear],
    },
  ];

  for (const { name, fill, shown } of cases) {
    test(name, mark(LABEL.normalNegative), async ({ session }) => {
      const experience = session.at(ExperiencePage);
      await experience.open();

      await experience.form.addManually();
      await experience.form.fillWorkplace(fill);
      await experience.form.save();

      await experience.form.assertErrors(shown);
      await experience.form.assertStaysOnForm();
      await experience.assertOpened();
    });
  }
});

test('Cancel returns to upload and add manually', mark(LABEL.normalPositive), async ({ session }) => {
  const experience = session.at(ExperiencePage);
  await experience.open();

  await experience.form.addManually();
  await experience.form.fillRole(WORK.role);
  await experience.form.cancel();

  await experience.form.assertChoices();
  await experience.form.addManually();
  await experience.form.assertRole('');
});

test('The form can be deleted with the trash button', mark(LABEL.normalPositive), async ({
  session,
}) => {
  const experience = session.at(ExperiencePage);
  await experience.open();

  await experience.form.addManually();
  await experience.form.fillRole(WORK.role);
  await experience.form.deleteForm();

  await experience.form.assertChoices();
});

test('A saved workplace can be deleted with the trash button', mark(LABEL.normalPositive), async ({
  session,
}) => {
  const experience = session.at(ExperiencePage);
  await experience.open();

  await experience.form.addManually();
  await experience.form.fillWorkplace(ready);
  await experience.form.save();
  await experience.form.assertWorkplace({
    role: WORK.role,
    company: WORK.company,
    period: period(WORK.month, WORK.year),
  });
  await experience.form.deleteWorkplace(WORK.role);

  await experience.form.assertWorkplaceGone(WORK.role);
  await experience.form.assertChoices();
});

test('Spaces in role and company are not saved', mark(LABEL.normalNegative), async ({
  session,
}) => {
  const experience = session.at(ExperiencePage);
  await experience.open();

  await experience.form.addManually();
  await experience.form.fillWorkplace({
    role: '   ',
    company: '   ',
    startMonth: WORK.month,
    startYear: WORK.year,
  });
  await experience.form.save();

  await experience.form.assertStaysOnForm();
  await experience.assertOpened();
});

test('Guest is sent to sign in', mark(LABEL.criticalNegative), async ({
  experiencePage,
  signInPage,
}) => {
  await experiencePage.open();
  await experiencePage.assertRedirectedToSignIn();
  await signInPage.assertVisible();
});
