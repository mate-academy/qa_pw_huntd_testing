import { LABEL, mark, test } from '../../../../_fixtures/index';
import { ExperiencePage } from '../../../../../src/ui/pages/profile/ExperiencePage';
import {
  CURRENT_YEAR,
  ERROR,
  MIN_YEAR,
  WORK,
  period,
} from '../../../../../src/common/testData/workExperience';

test.describe.configure({ timeout: 60_000 });
test.use({ users: ['candidateDraft'] });

const ready = {
  role: WORK.role,
  company: WORK.company,
  startMonth: 'January',
};

test('A month can be found by its English name', mark(LABEL.normalPositive), async ({
  session,
}) => {
  const experience = session.at(ExperiencePage);
  await experience.open();

  await experience.form.addManually();
  await experience.form.searchMonth('startMonth', 'mar');
  await experience.form.assertMonthOptions(['March']);
  await experience.form.searchMonth('startMonth', 'JAN');
  await experience.form.assertMonthOptions(['January']);
  await experience.form.selectMonth('startMonth', 'January');

  await experience.form.assertMonth('startMonth', 'January');
});

test('The full month list is in English', mark(LABEL.normalPositive), async ({ session }) => {
  const experience = session.at(ExperiencePage);
  await experience.open();

  await experience.form.addManually();
  await experience.form.searchMonth('startMonth', '');

  await experience.form.assertMonths();
});

test('A month can be found by its number', mark(LABEL.normalPositive), async ({ session }) => {
  const experience = session.at(ExperiencePage);
  await experience.open();

  await experience.form.addManually();
  await experience.form.searchMonth('startMonth', '1');
  await experience.form.assertMonthOptions(['January']);
  await experience.form.searchMonth('startMonth', '12');
  await experience.form.assertMonthOptions(['December']);
});

test('End month can be found by its English name', mark(LABEL.normalPositive), async ({
  session,
}) => {
  const experience = session.at(ExperiencePage);
  await experience.open();

  await experience.form.addManually();
  await experience.form.chooseEndDate();
  await experience.form.searchMonth('endMonth', 'dec');

  await experience.form.assertMonthOptions(['December']);
});

test('I’m working here hides the end date', mark(LABEL.normalPositive), async ({ session }) => {
  const experience = session.at(ExperiencePage);
  await experience.open();

  await experience.form.addManually();
  await experience.form.assertWorkingHere();
  await experience.form.chooseEndDate();
  await experience.form.assertEndDateOpen();
  await experience.form.chooseWorkingHere();

  await experience.form.assertWorkingHere();
});

test('An empty end date cannot be saved', mark(LABEL.normalNegative), async ({ session }) => {
  const experience = session.at(ExperiencePage);
  await experience.open();

  await experience.form.addManually();
  await experience.form.fillWorkplace({
    ...ready,
    startYear: WORK.year,
    workingHere: false,
  });
  await experience.form.save();

  await experience.form.assertError(ERROR.endBeforeStart);
  await experience.form.assertStaysOnForm();
  await experience.assertOpened();
});

test('An end date after the start date is saved', mark(LABEL.normalPositive), async ({
  session,
}) => {
  const experience = session.at(ExperiencePage);
  await experience.open();
  const end = { month: 'January', year: '2021' };

  await experience.form.addManually();
  await experience.form.fillWorkplace({
    role: WORK.role,
    company: WORK.company,
    startMonth: WORK.month,
    startYear: WORK.year,
    workingHere: false,
    endMonth: end.month,
    endYear: end.year,
  });
  await experience.form.save();

  await experience.form.assertWorkplace({
    role: WORK.role,
    company: WORK.company,
    period: period(WORK.month, WORK.year, end),
  });
});

test('An earlier end year stays on the form', mark(LABEL.normalNegative), async ({ session }) => {
  const experience = session.at(ExperiencePage);
  await experience.open();

  await experience.form.addManually();
  await experience.form.fillWorkplace({
    role: WORK.role,
    company: WORK.company,
    startMonth: 'June',
    startYear: '2022',
    workingHere: false,
    endMonth: 'January',
    endYear: '2021',
  });
  await experience.form.save();

  await experience.form.assertError(ERROR.endBeforeStart);
  await experience.form.assertStaysOnForm();
  await experience.assertOpened();
});

test('An earlier end month in the same year stays on the form', mark(LABEL.normalNegative), async ({
  session,
}) => {
  const experience = session.at(ExperiencePage);
  await experience.open();

  await experience.form.addManually();
  await experience.form.fillWorkplace({
    role: WORK.role,
    company: WORK.company,
    startMonth: 'June',
    startYear: '2022',
    workingHere: false,
    endMonth: 'January',
    endYear: '2022',
  });
  await experience.form.save();

  await experience.form.assertError(ERROR.endBeforeStart);
  await experience.form.assertStaysOnForm();
  await experience.assertOpened();
});

test('The same start and end month is saved', mark(LABEL.normalPositive), async ({ session }) => {
  const experience = session.at(ExperiencePage);
  await experience.open();
  const end = { month: 'June', year: '2022' };

  await experience.form.addManually();
  await experience.form.fillWorkplace({
    role: WORK.role,
    company: WORK.company,
    startMonth: 'June',
    startYear: '2022',
    workingHere: false,
    endMonth: end.month,
    endYear: end.year,
  });
  await experience.form.save();

  await experience.form.assertWorkplace({
    role: WORK.role,
    company: WORK.company,
    period: period('June', '2022', end),
  });
});

test.describe('Year boundaries', () => {
  const cases = [
    {
      name: 'A year before 1925 stays on the form',
      year: MIN_YEAR - 1,
      error: ERROR.minYear,
    },
    {
      name: 'The minimum year 1925 is accepted',
      year: MIN_YEAR,
    },
    {
      name: 'The current year is accepted',
      year: CURRENT_YEAR,
    },
    {
      name: 'A year after the current one stays on the form',
      year: CURRENT_YEAR + 1,
      stays: true,
    },
  ];

  for (const { name, year, error, stays } of cases) {
    test(name, mark(error || stays ? LABEL.normalNegative : LABEL.normalPositive), async ({ session }) => {
      const experience = session.at(ExperiencePage);
      await experience.open();

      await experience.form.addManually();
      await experience.form.fillWorkplace({ ...ready, startYear: year });
      await experience.form.save();

      if (stays) {
        await experience.form.assertStaysOnForm();
        await experience.assertOpened();
        return;
      }

      if (error) {
        await experience.form.assertError(error);
        await experience.form.assertErrors([]);
        await experience.form.assertStaysOnForm();
        await experience.assertOpened();
        return;
      }

      await experience.form.assertWorkplace({
        role: WORK.role,
        company: WORK.company,
        period: period('January', year),
      });
    });
  }
});

test('A year with letters stays on the form', mark(LABEL.normalNegative), async ({ session }) => {
  const experience = session.at(ExperiencePage);
  await experience.open();

  await experience.form.addManually();
  await experience.form.fillWorkplace({ ...ready, startYear: '20ab' });
  await experience.form.save();

  await experience.form.assertError(ERROR.yearFormat);
  await experience.form.assertStaysOnForm();
  await experience.assertOpened();
});

test('A year longer than four digits stays on the form', mark(LABEL.normalNegative), async ({
  session,
}) => {
  const experience = session.at(ExperiencePage);
  await experience.open();

  await experience.form.addManually();
  await experience.form.fillWorkplace({ ...ready, startYear: '20201' });
  await experience.form.save();

  await experience.form.assertError(ERROR.yearFormat);
  await experience.form.assertErrors([]);
  await experience.form.assertStaysOnForm();
  await experience.assertOpened();
});
