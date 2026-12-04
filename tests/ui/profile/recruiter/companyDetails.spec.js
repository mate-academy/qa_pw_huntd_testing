import { LABEL, mark, test } from '../../../_fixtures/index';
import { saveCompanyDetails } from '../../../../src/ui/actions/companyDetails';
import { RecruiterProfilePage } from '../../../../src/ui/pages/profile/RecruiterProfilePage';
import { RECRUITER_COMPANY, RECRUITER_ROLE } from '../../../../src/common/testData/recruiterCompany';

const ROLE = RECRUITER_ROLE;
const COMPANY = RECRUITER_COMPANY;

test('User sees an empty company details form', mark(LABEL.smoke), async ({
  session,
}) => {
  const profile = session.at(RecruiterProfilePage);

  await profile.open();
  await profile.assertOpened();
  await profile.header.assertVisible();
  await profile.assertVisible();
});

test('Company details step stays open from the profile navigation', mark(LABEL.normalPositive), async ({
  session,
}) => {
  const profile = session.at(RecruiterProfilePage);

  await profile.open();
  await profile.openCompanyDetailsStep();
  await profile.assertVisible();
});

test('Guest is sent to sign in', mark(LABEL.criticalNegative), async ({
  recruiterProfilePage,
  signInPage,
}) => {
  await recruiterProfilePage.open();
  await recruiterProfilePage.assertRedirectedToSignIn();
  await signInPage.assertVisible();
});

test('Empty company details stay required', mark(LABEL.normalNegative), async ({
  session,
}) => {
  const profile = session.at(RecruiterProfilePage);

  await saveCompanyDetails(profile);

  await profile.form.assertRequired();
  await profile.assertOpened();
});

test('Role is required when only the company is filled', mark(LABEL.normalNegative), async ({
  session,
}) => {
  const profile = session.at(RecruiterProfilePage);

  await saveCompanyDetails(profile, { company: COMPANY });

  await profile.form.assertRoleRequired();
  await profile.assertOpened();
});

test('Company is required when only the role is filled', mark(LABEL.normalNegative), async ({
  session,
}) => {
  const profile = session.at(RecruiterProfilePage);

  await saveCompanyDetails(profile, { role: ROLE });

  await profile.form.assertCompanyRequired();
  await profile.assertOpened();
});

test('Blank company details are rejected', mark(LABEL.normalNegative), async ({
  session,
}) => {
  const profile = session.at(RecruiterProfilePage);

  await saveCompanyDetails(profile, { role: '   ', company: '   ' });

  await profile.form.assertCannotBeEmpty();
  await profile.assertOpened();
});

test('Recruiter saves company details and keeps the draft', mark(LABEL.smoke), async ({
  session,
}) => {
  const profile = session.at(RecruiterProfilePage);

  await saveCompanyDetails(profile, { role: ROLE, company: COMPANY });
  await profile.assertContinuedToContacts();

  await profile.open();
  await profile.assertDraft({ role: ROLE, company: COMPANY });
});
