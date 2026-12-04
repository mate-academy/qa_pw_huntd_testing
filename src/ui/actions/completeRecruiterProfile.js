import { saveCompanyDetails } from './companyDetails';
import { RecruiterProfilePage } from '../pages/profile/RecruiterProfilePage';
import { RecruiterContactsPage } from '../pages/profile/RecruiterContactsPage';
import { PerfectCandidatePage } from '../pages/profile/PerfectCandidatePage';
import { buildCompleteRecruiter } from '../../common/testData/completeRecruiter';

/** Заполнить компанию и контакты рекрутера. Куда сайт откроет дальше, решает вызывающий тест. */
export async function fillRecruiterProfile(session) {
  const filled = buildCompleteRecruiter();
  const profile = session.at(RecruiterProfilePage);

  await saveCompanyDetails(profile, {
    role: filled.company.saved.position,
    company: filled.company.saved.companyName,
  });
  await profile.assertContinuedToContacts();

  const contacts = session.at(RecruiterContactsPage);

  await contacts.form.fillFirstName(filled.contacts.request.firstName);
  await contacts.form.fillLastName(filled.contacts.request.lastName);
  await contacts.form.fillLinkedin(filled.contacts.request.linkedinUrl);
  await contacts.form.save();

  return filled;
}

/** Пройти компанию и контакты рекрутера. В конце открыт шаг идеального кандидата. */
export async function completeRecruiterProfile(session) {
  const filled = await fillRecruiterProfile(session);
  const perfect = session.at(PerfectCandidatePage);

  await session.at(RecruiterContactsPage).assertContinuedToPerfectCandidate();
  await perfect.assertVisible();

  return filled;
}
