import { RecruiterProfileApi } from '../RecruiterProfileApi';
import { buildCompleteRecruiter } from '../../common/testData/completeRecruiter';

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
export class RecruiterProfileBuilder {
  #user;
  #only = null;
  #without = new Set();
  #overrides = {};

  constructor(user) {
    this.#user = user;
  }

  only(sections = []) {
    this.#only = new Set(this.#names(sections));
    return this;
  }

  without(sections = []) {
    for (const section of this.#names(sections)) {
      this.#without.add(section);
    }

    return this;
  }

  with(overrides = {}) {
    this.#overrides = overrides;
    return this;
  }

  async create() {
    if (this.#enabled('activate') && !this.#enabled('contacts')) {
      throw new Error('Active recruiter needs contacts');
    }

    const data = buildCompleteRecruiter(this.#overrides);
    const saved = {};

    await RecruiterProfileApi.withStorage(this.#user.storageState, async (api) => {
      for (const step of STEPS) {
        if (!this.#enabled(step.name)) {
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

    const kind = this.#enabled('activate') ? 'recruiter' : 'recruiterDraft';

    return { ...this.#user, kind, ...saved };
  }

  #enabled(name) {
    if (this.#only) {
      return this.#only.has(name);
    }

    return !this.#without.has(name);
  }

  #names(sections) {
    const list = Array.isArray(sections) ? sections : [sections];

    for (const section of list) {
      if (!SECTIONS.includes(section)) {
        throw new Error(`Unknown recruiter section: ${section}`);
      }
    }

    return list;
  }
}
