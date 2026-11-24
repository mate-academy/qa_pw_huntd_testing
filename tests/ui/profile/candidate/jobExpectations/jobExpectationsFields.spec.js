import { LABEL, mark, test } from '../../../../_fixtures/index';
import {
  CITY,
  CITY_QUERY,
  ENGLISH_LEVELS,
  EXPERIENCES,
  SALARY_LIMIT,
  formatSalary,
} from '../../../../../src/common/testData/jobExpectations';
import { JobExpectationsPage } from '../../../../../src/ui/pages/profile/JobExpectationsPage';

const annual = SALARY_LIMIT.annual;
const monthly = SALARY_LIMIT.monthly;

test('Job experience can be found by part of the word', mark(LABEL.normalPositive), async ({
  session,
}) => {
  const expectations = session.at(JobExpectationsPage);

  await expectations.open();
  await expectations.form.searchExperience('less');

  await expectations.form.assertOptions(['Less than 1 year']);
});

test('English level can be found by part of the word', mark(LABEL.normalPositive), async ({
  session,
}) => {
  const expectations = session.at(JobExpectationsPage);

  await expectations.open();
  await expectations.form.searchEnglishLevel('inter');

  await expectations.form.assertOptions([
    'Pre intermediate',
    'Intermediate',
    'Upper intermediate',
  ]);
});

test('Location can be found by part of the word', mark(LABEL.normalPositive), async ({
  session,
}) => {
  const expectations = session.at(JobExpectationsPage);

  await expectations.open();
  await expectations.form.searchLocation('Ber');

  await expectations.form.assertSuggestionsInclude(CITY);
});

test('Job experience can be selected from the list', mark(LABEL.normalPositive), async ({
  session,
}) => {
  const expectations = session.at(JobExpectationsPage);

  await expectations.open();
  await expectations.form.selectExperience(EXPERIENCES[0]);

  await expectations.form.assertExperience(EXPERIENCES[0]);
});

test('English level can be selected from the list', mark(LABEL.normalPositive), async ({
  session,
}) => {
  const expectations = session.at(JobExpectationsPage);

  await expectations.open();
  await expectations.form.searchEnglishLevel('adv');
  await expectations.form.assertOptions(['Advanced']);
  await expectations.form.chooseListedOption('Advanced');

  await expectations.form.assertEnglishLevel('Advanced');
});

test('Location can be selected from the suggestions', mark(LABEL.normalPositive), async ({
  session,
}) => {
  const expectations = session.at(JobExpectationsPage);

  await expectations.open();
  await expectations.form.selectLocation(CITY);

  await expectations.form.assertLocation(CITY);
});

test('A Ukrainian city name is saved in English', mark(LABEL.normalPositive), async ({
  session,
}) => {
  const expectations = session.at(JobExpectationsPage);

  await expectations.open();
  await expectations.form.selectLocation(CITY_QUERY.ukrainian);

  await expectations.form.assertLocation(CITY_QUERY.ukrainianResult);
});

test('Salary shows grouped digits', mark(LABEL.normalPositive), async ({
  session,
}) => {
  const expectations = session.at(JobExpectationsPage);

  await expectations.open();
  await expectations.form.fillSalary(annual.max);

  await expectations.form.assertSalary(formatSalary(annual.max));
});

test('Salary keeps only digits', mark(LABEL.normalNegative), async ({
  session,
}) => {
  const expectations = session.at(JobExpectationsPage);

  await expectations.open();
  await expectations.form.typeSalary('12a3');

  await expectations.form.assertSalary('123');
});

test('Salary ignores letters', mark(LABEL.normalNegative), async ({
  session,
}) => {
  const expectations = session.at(JobExpectationsPage);

  await expectations.open();
  await expectations.form.typeSalary('abc');
  await expectations.form.save();

  await expectations.form.assertSalary('');
  await expectations.form.assertRequired();
});

test('Job experience is cleared when no option is selected', mark(LABEL.normalNegative), async ({
  session,
}) => {
  const expectations = session.at(JobExpectationsPage);

  await expectations.open();
  await expectations.form.searchExperience('year');
  await expectations.form.dismissEntry();

  await expectations.form.assertExperienceEmpty();
});

test('Location is cleared when no city is selected', mark(LABEL.normalNegative), async ({
  session,
}) => {
  const expectations = session.at(JobExpectationsPage);

  await expectations.open();
  await expectations.form.searchLocation(CITY);
  await expectations.form.dismissEntry();

  await expectations.form.assertLocationEmpty();
});

test.describe('Salary limits', () => {
  const cases = [
    {
      name: 'Annual salary below the minimum stays on the page',
      period: 'annual',
      amount: annual.below,
      error: annual.minMessage,
    },
    {
      name: 'Annual salary at the minimum is accepted',
      period: 'annual',
      amount: annual.min,
    },
    {
      name: 'Annual salary at the maximum is accepted',
      period: 'annual',
      amount: annual.max,
    },
    {
      name: 'Annual salary above the maximum stays on the page',
      period: 'annual',
      amount: annual.above,
      error: annual.maxMessage,
    },
    {
      name: 'Monthly salary below the minimum stays on the page',
      period: 'monthly',
      amount: monthly.below, error:
        monthly.minMessage
    },
    {
      name: 'Monthly salary at the minimum is accepted',
      period: 'monthly',
      amount: monthly.min,
    },
    {
      name: 'Monthly salary at the maximum is accepted',
      period: 'monthly',
      amount: monthly.max,
    },
    {
      name: 'Monthly salary above the maximum stays on the page',
      period: 'monthly',
      amount: monthly.above,
      error: monthly.maxMessage,
    },
  ];

  for (const { name, period, amount, error } of cases) {
    test(name, mark(error ? LABEL.normalNegative : LABEL.normalPositive), async ({
      session,
    }) => {
      const expectations = session.at(JobExpectationsPage);

      await expectations.open();
      await expectations.form.fillExpectations({
        monthly: period === 'monthly',
        salary: amount,
        experience: '3-5 years',
        english: 'Upper intermediate',
      });
      await expectations.form.save();

      if (error) {
        await expectations.form.assertSalaryError(error);
      } else {
        await expectations.form.assertNoSalaryError();
        await expectations.form.assertLocationRequired();
      }

      await expectations.assertOpened();
    });
  }
});

test('The full job experience list can be opened', mark(LABEL.normalPositive), async ({
  session,
}) => {
  const expectations = session.at(JobExpectationsPage);

  await expectations.open();
  await expectations.form.searchExperience('');

  await expectations.form.assertOptions(EXPERIENCES);
});

test('The full English level list can be opened', mark(LABEL.normalPositive), async ({
  session,
}) => {
  const expectations = session.at(JobExpectationsPage);

  await expectations.open();
  await expectations.form.searchEnglishLevel('');

  await expectations.form.assertOptions(ENGLISH_LEVELS);
});
