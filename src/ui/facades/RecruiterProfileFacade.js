import { RecruiterProfilePage } from '../pages/profile/RecruiterProfilePage';
import { RecruiterContactsPage } from '../pages/profile/RecruiterContactsPage';
import { PerfectCandidatePage } from '../pages/profile/PerfectCandidatePage';
import { buildCompleteRecruiter } from '../../common/testData/completeRecruiter';

export class RecruiterProfileFacade {
  #session;

  constructor(session) {
    this.#session = session;
  }

  async complete() {
    const filled = buildCompleteRecruiter();
    const profile = this.#session.at(RecruiterProfilePage);

    await profile.open();
    await profile.form.fill(filled.company.saved);
    await profile.form.save();
    await profile.assertContinuedToContacts();

    const contacts = this.#session.at(RecruiterContactsPage);

    await contacts.form.fill(filled.contacts.request);
    await contacts.form.save();
    await contacts.assertContinuedToPerfectCandidate();
    await this.#session.at(PerfectCandidatePage).assertVisible();

    return filled;
  }
}
