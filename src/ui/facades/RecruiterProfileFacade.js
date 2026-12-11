import { RecruiterProfilePage } from '../pages/profile/RecruiterProfilePage';
import { RecruiterContactsPage } from '../pages/profile/RecruiterContactsPage';
import { PerfectCandidatePage } from '../pages/profile/PerfectCandidatePage';
import { buildCompleteRecruiter } from '../../common/testData/completeRecruiter';

/** Фасад: компания, контакты и экран идеального кандидата за одним объектом. */
export class RecruiterProfileFacade {
  #session;

  constructor(session) {
    this.#session = session;
  }

  /** Заполнить компанию и контакты. Куда сайт откроет дальше, решает вызывающий тест. */
  async fill() {
    const filled = buildCompleteRecruiter();
    const profile = this.#session.at(RecruiterProfilePage);

    await profile.open();
    await profile.form.fill(filled.company.saved);
    await profile.form.save();
    await profile.assertContinuedToContacts();

    const contacts = this.#session.at(RecruiterContactsPage);

    await contacts.form.fill(filled.contacts.request);
    await contacts.form.save();

    return filled;
  }

  /** Дойти до экрана идеального кандидата. */
  async complete() {
    const filled = await this.fill();

    await this.#session.at(RecruiterContactsPage).assertContinuedToPerfectCandidate();
    await this.#session.at(PerfectCandidatePage).assertVisible();

    return filled;
  }
}
