import { RecruiterProfileApi } from '../RecruiterProfileApi';
import { buildCompleteRecruiter } from '../../common/testData/completeRecruiter';
import { ProfileBuilder } from './ProfileBuilder';

const STEPS = [
  {
    name: 'company',
    savedAs: 'company',
    run: (api, data) => api.update(data.request),
    check: (api, result, data) => api.assertSaved(result, data.request),
  },
  {
    name: 'contacts',
    savedAs: 'contacts',
    run: (api, data) => api.updateContacts(data.request),
    check: (api, result, data) => api.assertContactsSaved(result, data.request),
  },
  {
    name: 'activate',
    run: (api) => api.sendToReview(),
    check: (api, result) => api.assertActive(result),
  },
];

const SECTIONS = STEPS.map((step) => step.name);

/**
 * Собирает профиль рекрутера поверх уже зарегистрированного пользователя.
 * without пропускает шаги, only оставляет только перечисленные.
 * with заменяет поля шага, например { company: { companyName } }.
 * Активация требует контакты: без них сайт не ставит статус ACTIVE.
 */
export class RecruiterProfileBuilder extends ProfileBuilder {
  constructor(user) {
    super(user, SECTIONS, 'recruiter');
  }

  async create() {
    if (this.isEnabled('activate') && !this.isEnabled('contacts')) {
      throw new Error('Active recruiter needs contacts');
    }

    const data = buildCompleteRecruiter(this.overrides());
    const saved = {};

    await RecruiterProfileApi.withStorage(this.user().storageState, async (api) => {
      for (const step of STEPS) {
        if (!this.isEnabled(step.name)) {
          continue;
        }

        const section = step.savedAs ? data[step.name] : null;
        const result = await step.run(api, section);
        step.check(api, result, section);

        if (step.savedAs) {
          saved[step.savedAs] = section.saved;
        }
      }
    });

    const kind = this.isEnabled('activate') ? 'recruiter' : 'recruiterDraft';

    return { ...this.user(), kind, ...saved };
  }
}
