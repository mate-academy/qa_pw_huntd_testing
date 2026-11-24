import { LABEL, mark, test } from '../../../../_fixtures/index';
import {
  CITY,
  CITY_QUERY,
  ENGLISH_LEVEL,
  EXPERIENCE,
  SALARY,
} from '../../../../../src/common/testData/jobExpectations';
import { JobExpectationsPage } from '../../../../../src/ui/pages/profile/JobExpectationsPage';

test('Remote stays selected when it is the only option', mark(LABEL.normalPositive), async ({
  session,
}) => {
  const expectations = session.at(JobExpectationsPage);

  await expectations.open();
  await expectations.form.assertRemoteChecked();
  await expectations.form.assertOfficeUnchecked();
  await expectations.form.assertOfficesHidden();
  await expectations.form.chooseRemote();

  await expectations.form.assertRemoteChecked();
  await expectations.form.assertOfficesHidden();
});

test('A click on the office box selects office', mark(LABEL.normalPositive), async ({
  session,
}) => {
  const expectations = session.at(JobExpectationsPage);

  await expectations.open();
  await expectations.form.clickOfficeBox();

  await expectations.form.assertOfficeChecked();
  await expectations.form.assertOfficesVisible();
});

test('Office shows desired offices locations', mark(LABEL.normalPositive), async ({
  session,
}) => {
  const expectations = session.at(JobExpectationsPage);

  await expectations.open();
  await expectations.form.chooseOffice();

  await expectations.form.assertOfficeChecked();
  await expectations.form.assertRemoteChecked();
  await expectations.form.assertOfficesVisible();
});

test('Remote can be cleared while office stays selected', mark(LABEL.normalPositive), async ({
  session,
}) => {
  const expectations = session.at(JobExpectationsPage);

  await expectations.open();
  await expectations.form.chooseOffice();
  await expectations.form.chooseRemote();

  await expectations.form.assertRemoteUnchecked();
  await expectations.form.assertOfficeChecked();
  await expectations.form.assertOfficesVisible();
});

test('Clearing both options selects remote', mark(LABEL.normalPositive), async ({
  session,
}) => {
  const expectations = session.at(JobExpectationsPage);

  await expectations.open();
  await expectations.form.chooseOffice();
  await expectations.form.chooseRemote();
  await expectations.form.chooseOffice();

  await expectations.form.assertOfficeUnchecked();
  await expectations.form.assertRemoteChecked();
  await expectations.form.assertOfficesHidden();
});

test('Office city can be found by part of the word', mark(LABEL.normalPositive), async ({
  session,
}) => {
  const expectations = session.at(JobExpectationsPage);

  await expectations.open();
  await expectations.form.chooseOffice();
  await expectations.form.searchOffices('Ber');

  await expectations.form.assertSuggestionsInclude(CITY);
});

test('Office city typed in Ukrainian is saved in English', mark(LABEL.normalPositive), async ({
  session,
}) => {
  const expectations = session.at(JobExpectationsPage);

  await expectations.open();
  await expectations.form.chooseOffice();
  await expectations.form.selectOfficeCity(CITY_QUERY.ukrainian);

  await expectations.form.assertOfficeCity(CITY_QUERY.ukrainianResult);
});

test('Office city is cleared when no suggestion is selected', mark(LABEL.normalNegative), async ({
  session,
}) => {
  const expectations = session.at(JobExpectationsPage);

  await expectations.open();
  await expectations.form.chooseOffice();
  await expectations.form.searchOffices(CITY);
  await expectations.form.dismissEntry();

  await expectations.form.assertOfficesEmpty();
});

test('A selected office city is kept with the rest of the form', mark(LABEL.normalPositive), async ({
  session,
}) => {
  test.setTimeout(60_000);
  const expectations = session.at(JobExpectationsPage);

  await expectations.open();
  await expectations.form.fillExpectations({
    salary: SALARY,
    experience: EXPERIENCE,
    english: ENGLISH_LEVEL,
    city: CITY,
  });
  await expectations.form.chooseOffice();
  await expectations.form.selectOfficeCity(CITY_QUERY.ukrainian);
  await expectations.form.assertOfficeCity(CITY_QUERY.ukrainianResult);
  await expectations.form.save();

  await expectations.assertContinuedToExperiencePage();
});
