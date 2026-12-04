import { saveProfileInformation } from './candidateProfile';
import { CandidateProfilePage } from '../pages/profile/CandidateProfilePage';
import { JobExpectationsPage } from '../pages/profile/JobExpectationsPage';
import { ExperiencePage } from '../pages/profile/ExperiencePage';
import { BioPage } from '../pages/profile/BioPage';
import { ContactsPage } from '../pages/profile/ContactsPage';
import { FeedbackPage } from '../pages/profile/FeedbackPage';
import { buildCompleteCandidate } from '../../common/testData/completeCandidate';
import { POSITION, ROLE, SKILLS } from '../../common/testData/candidateProfile';
import {
  CITY,
  ENGLISH_LEVEL,
  EXPERIENCE,
  SALARY_LIMIT,
} from '../../common/testData/jobExpectations';
import { ACHIEVEMENTS, WORK_EXPECTATIONS } from '../../common/testData/candidateBio';
import { WORK } from '../../common/testData/workExperience';
import { FIRST_NAME, LAST_NAME, LINKEDIN } from '../../common/testData/candidateContacts';
import { COMMENT, SCORE } from '../../common/testData/candidateFeedback';

/** Пройти все шаги кандидата от Role до отзыва. В конце открыто превью. */
export async function completeCandidateProfile(session) {
  const filled = buildCompleteCandidate();
  const role = session.at(CandidateProfilePage);

  await saveProfileInformation(role, {
    position: POSITION,
    roles: [ROLE.frontend],
    skills: SKILLS.slice(0, 5),
  });
  await role.assertContinuedToExpectations();

  const expectations = session.at(JobExpectationsPage);

  await expectations.form.fillExpectations({
    monthly: true,
    salary: SALARY_LIMIT.monthly.min,
    experience: EXPERIENCE,
    english: ENGLISH_LEVEL,
    city: CITY,
  });
  await expectations.form.save();
  await expectations.assertContinuedToExperiencePage();

  const experience = session.at(ExperiencePage);

  await experience.form.addManually();
  await experience.form.fillWorkplace({
    role: WORK.role,
    company: WORK.company,
    startMonth: WORK.month,
    startYear: WORK.year,
    description: WORK.description,
  });
  await experience.form.save();
  await experience.form.continue();
  await experience.assertContinuedToBio();

  const bio = session.at(BioPage);

  await bio.form.fillAchievements(ACHIEVEMENTS);
  await bio.form.fillExpectations(WORK_EXPECTATIONS);
  await bio.form.save();
  await bio.assertContinuedToContacts();

  const contacts = session.at(ContactsPage);

  await contacts.form.fillFirstName(FIRST_NAME);
  await contacts.form.fillLastName(LAST_NAME);
  await contacts.form.fillLinkedin(LINKEDIN);
  await contacts.form.save();
  await contacts.assertContinuedToFeedback();

  const feedback = session.at(FeedbackPage);

  await feedback.form.selectScore(SCORE);
  await feedback.form.fillComment(COMMENT);
  await feedback.form.send();
  await feedback.assertContinuedToPreview();

  return filled;
}
