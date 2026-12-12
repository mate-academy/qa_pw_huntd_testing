import { saveProfileInformation } from '../actions/candidateProfile';
import { CandidateProfilePage } from '../pages/profile/CandidateProfilePage';
import { JobExpectationsPage } from '../pages/profile/JobExpectationsPage';
import { ExperiencePage } from '../pages/profile/ExperiencePage';
import { BioPage } from '../pages/profile/BioPage';
import { ContactsPage } from '../pages/profile/ContactsPage';
import { FeedbackPage } from '../pages/profile/FeedbackPage';
import { buildCompleteCandidate } from '../../common/testData/completeCandidate';
import { COMMENT, SCORE } from '../../common/testData/candidateFeedback';

// The facade: all candidate steps from Role to preview.
export class CandidateProfileFacade {
  #session;

  constructor(session) {
    this.#session = session;
  }

  async complete() {
    const filled = buildCompleteCandidate();
    const role = this.#session.at(CandidateProfilePage);

    await saveProfileInformation(role, {
      position: filled.role.request.position,
      roles: [filled.role.saved.roleName],
      skills: filled.role.saved.skills,
    });
    await role.assertContinuedToExpectations();

    const expectations = this.#session.at(JobExpectationsPage);

    await expectations.form.fillExpectations({
      monthly: filled.expectations.saved.monthly,
      salary: filled.expectations.request.salary,
      experience: filled.expectations.saved.experienceLabel,
      english: filled.expectations.saved.englishLabel,
      city: filled.expectations.request.cities[0].cityName,
    });
    await expectations.form.save();
    await expectations.assertContinuedToExperiencePage();

    const experience = this.#session.at(ExperiencePage);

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

    const bio = this.#session.at(BioPage);

    await bio.form.fill(filled.bio.request);
    await bio.form.save();
    await bio.assertContinuedToContacts();

    const contacts = this.#session.at(ContactsPage);

    await contacts.form.fill(filled.contacts.request);
    await contacts.form.save();
    await contacts.assertContinuedToFeedback();

    const feedback = this.#session.at(FeedbackPage);

    await feedback.form.selectScore(SCORE);
    await feedback.form.fillComment(COMMENT);
    await feedback.form.send();
    await feedback.assertContinuedToPreview();

    return filled;
  }
}
