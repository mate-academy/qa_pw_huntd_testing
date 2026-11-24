import { LABEL, mark, test } from '../../../../_fixtures/index';
import {
  CITY,
  ENGLISH_LEVEL,
  EXPERIENCE,
  SALARY,
  SALARY_LIMIT,
  formatSalary,
} from '../../../../../src/common/testData/jobExpectations';
import { JobExpectationsPage } from '../../../../../src/ui/pages/profile/JobExpectationsPage';

const ready = {
  experience: EXPERIENCE,
  english: ENGLISH_LEVEL,
};

test('User sees an empty job expectations form', mark(LABEL.smoke), async ({
  session,
}) => {
  const expectations = session.at(JobExpectationsPage);

  await expectations.open();
  await expectations.assertOpened();
  await expectations.header.assertVisible();
  await expectations.assertVisible();
});

test('Empty job expectations stay required', mark(LABEL.normalNegative), async ({
  session,
}) => {
  const expectations = session.at(JobExpectationsPage);

  await expectations.open();
  await expectations.form.save();

  await expectations.form.assertRequired();
  await expectations.assertOpened();
});

test('Location is required when salary, experience and English are filled', mark(LABEL.normalNegative), async ({
  session,
}) => {
  const expectations = session.at(JobExpectationsPage);

  await expectations.open();
  await expectations.form.fillSalary(SALARY);
  await expectations.form.selectExperience(EXPERIENCE);
  await expectations.form.selectEnglishLevel(ENGLISH_LEVEL);
  await expectations.form.save();

  await expectations.form.assertLocationRequired();
  await expectations.assertOpened();
});

test('Guest is sent to sign in', mark(LABEL.criticalNegative), async ({
  jobExpectationsPage,
  signInPage,
}) => {
  await jobExpectationsPage.open();
  await jobExpectationsPage.assertRedirectedToSignIn();
  await signInPage.assertVisible();
});

test('Annual salary continues to experience page', mark(LABEL.smoke), async ({
  session,
}) => {
  test.setTimeout(60_000);
  const expectations = session.at(JobExpectationsPage);

  await expectations.open();
  await expectations.form.fillExpectations({
    ...ready,
    salary: SALARY,
    city: CITY,
  });
  await expectations.form.assertSalary(formatSalary(SALARY));
  await expectations.form.assertPeriod('Annual');
  await expectations.form.assertExperience(EXPERIENCE);
  await expectations.form.assertEnglishLevel(ENGLISH_LEVEL);
  await expectations.form.assertLocation(CITY);
  await expectations.form.save();

  await expectations.assertContinuedToExperiencePage();
});

test('Monthly salary continues to experience page', mark(LABEL.normalPositive), async ({
  session,
}) => {
  test.setTimeout(60_000);
  const expectations = session.at(JobExpectationsPage);
  const salary = SALARY_LIMIT.monthly.min;

  await expectations.open();
  await expectations.form.fillExpectations({
    ...ready,
    monthly: true,
    salary,
    city: CITY,
  });
  await expectations.form.assertSalary(String(salary));
  await expectations.form.assertPeriod('Monthly');
  await expectations.form.save();

  await expectations.assertContinuedToExperiencePage();
});

test('Salary is required when the other fields are filled', mark(LABEL.normalNegative), async ({
  session,
}) => {
  test.setTimeout(60_000);
  const expectations = session.at(JobExpectationsPage);

  await expectations.open();
  await expectations.form.fillExpectations({ ...ready, city: CITY });
  await expectations.form.save();

  await expectations.form.assertSalaryMissing();
  await expectations.assertOpened();
});

test('Job experience is required when the other fields are filled', mark(LABEL.normalNegative), async ({
  session,
}) => {
  test.setTimeout(60_000);
  const expectations = session.at(JobExpectationsPage);

  await expectations.open();
  await expectations.form.fillExpectations({
    salary: SALARY,
    english: ENGLISH_LEVEL,
    city: CITY,
  });
  await expectations.form.save();

  await expectations.form.assertExperienceMissing();
  await expectations.assertOpened();
});

test('English level is required when the other fields are filled', mark(LABEL.normalNegative), async ({
  session,
}) => {
  test.setTimeout(60_000);
  const expectations = session.at(JobExpectationsPage);

  await expectations.open();
  await expectations.form.fillExpectations({
    salary: SALARY,
    experience: EXPERIENCE,
    city: CITY,
  });
  await expectations.form.save();

  await expectations.form.assertEnglishMissing();
  await expectations.assertOpened();
});

test('Office with any city continues to experience page', mark(LABEL.normalPositive), async ({
  session,
}) => {
  test.setTimeout(60_000);
  const expectations = session.at(JobExpectationsPage);

  await expectations.open();
  await expectations.form.fillExpectations({
    ...ready,
    salary: SALARY,
    city: CITY,
  });
  await expectations.form.chooseOffice();
  await expectations.form.assertOfficeChecked();
  await expectations.form.assertOfficesVisible();
  await expectations.form.assertOfficesEmpty();
  await expectations.form.save();

  await expectations.assertContinuedToExperiencePage();
});
