import { saveProfileInformation } from './candidateProfile';
import { CandidateProfilePage } from '../pages/profile/CandidateProfilePage';
import { JobExpectationsPage } from '../pages/profile/JobExpectationsPage';
import { ExperiencePage } from '../pages/profile/ExperiencePage';
import { BioPage } from '../pages/profile/BioPage';
import { ContactsPage } from '../pages/profile/ContactsPage';
import { FeedbackPage } from '../pages/profile/FeedbackPage';
import { buildCompleteCandidate } from '../../common/testData/completeCandidate';
import { COMMENT, SCORE } from '../../common/testData/candidateFeedback';

/** Пройти все шаги кандидата от Role до отзыва. В конце открыто превью. */
export async function completeCandidateProfile(session) {
  const filled = buildCompleteCandidate();
  const role = session.at(CandidateProfilePage);

  await saveProfileInformation(role, {
    position: filled.role.request.position,
    roles: [filled.role.saved.roleName],
    skills: filled.role.saved.skills,
  });
  await role.assertContinuedToExpectations();

  const expectations = session.at(JobExpectationsPage);

  await expectations.form.fillExpectations({
    monthly: filled.expectations.saved.monthly,
    salary: filled.expectations.request.salary,
    experience: filled.expectations.saved.experienceLabel,
    english: filled.expectations.saved.englishLabel,
    city: filled.expectations.request.cities[0].cityName,
  });
  await expectations.form.save();
  await expectations.assertContinuedToExperiencePage();

  const experience = session.at(ExperiencePage);

  await experience.form.addManually();
  await experience.form.fillWorkplace({
    role: filled.experience.request.title,
    company: filled.experience.request.companyName,
    startMonth: filled.experience.saved.startMonth,
    startYear: filled.experience.saved.startYear,
    description: filled.experience.request.description,
  });
  await experience.form.save();
  await experience.form.continue();
  await experience.assertContinuedToBio();

  const bio = session.at(BioPage);

  await bio.form.fillAchievements(filled.bio.request.achievements);
  await bio.form.fillExpectations(filled.bio.request.workExpectations);
  await bio.form.save();
  await bio.assertContinuedToContacts();

  const contacts = session.at(ContactsPage);

  await contacts.form.fillFirstName(filled.contacts.request.firstName);
  await contacts.form.fillLastName(filled.contacts.request.lastName);
  await contacts.form.fillLinkedin(filled.contacts.request.linkedinUrl);
  await contacts.form.save();
  await contacts.assertContinuedToFeedback();

  const feedback = session.at(FeedbackPage);

  await feedback.form.selectScore(SCORE);
  await feedback.form.fillComment(COMMENT);
  await feedback.form.send();
  await feedback.assertContinuedToPreview();

  return filled;
}
