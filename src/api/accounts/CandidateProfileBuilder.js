import { CandidateProfileApi } from '../CandidateProfileApi';
import { buildCompleteCandidate } from '../../common/testData/completeCandidate';

const STEPS = [
  {
    name: 'role',
    savedAs: 'profile',
    profile: true,
    run: (api, data) => api.updateInformation(data.request),
    check: (api, result, data) => api.assertInformationSaved(result, { position: data.request.position }),
  },
  {
    name: 'expectations',
    savedAs: 'expectations',
    profile: true,
    run: (api, data) => api.update(data.request),
    check: (api, result, data) => api.assertSaved(result, { salary: data.request.salary }),
  },
  {
    name: 'bio',
    savedAs: 'bio',
    profile: true,
    run: (api, data) => api.updateBio(data.request),
    check: (api, result, data) => api.assertBioSaved(result, data.request),
  },
  {
    name: 'experience',
    savedAs: 'experience',
    run: (api, data, profileId) => api.createWorkPlace({
      candidateProfileId: profileId,
      ...data.request,
    }),
    check: (api, result, data) => api.assertWorkPlaceSaved(result, data.request),
  },
  {
    name: 'contacts',
    savedAs: 'contacts',
    run: (api, data) => api.updateContacts(data.request),
    check: (api, result, data) => api.assertContactsSaved(result, data.request),
  },
];

const SECTIONS = STEPS.map((step) => step.name);

/**
 * Собирает профиль кандидата поверх уже зарегистрированного пользователя.
 * without пропускает шаги, only оставляет только перечисленные.
 * with заменяет поля шага, например { bio: { achievements } }.
 * Место работы требует профиль: его создаёт Role, Expectations или Bio.
 */
export class CandidateProfileBuilder {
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
    const wantsExperience = this.#enabled('experience');
    const hasProfile = STEPS.some((step) => step.profile && this.#enabled(step.name));

    if (wantsExperience && !hasProfile) {
      throw new Error('Experience needs a profile from role, expectations, or bio');
    }

    const data = buildCompleteCandidate(this.#overrides);
    const saved = {
      profile: null,
      expectations: null,
      experience: null,
      bio: null,
      contacts: null,
    };

    await CandidateProfileApi.withStorage(this.#user.storageState, async (api) => {
      let profileId = null;

      for (const step of STEPS) {
        if (!this.#enabled(step.name)) {
          continue;
        }

        const section = data[step.name];
        const result = await step.run(api, section, profileId);
        step.check(api, result, section);

        if (step.profile) {
          profileId = profileIdOf(result);
        }

        saved[step.savedAs] = section.saved;
      }
    });

    return { ...this.#user, kind: 'candidate', ...saved };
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
        throw new Error(`Unknown candidate section: ${section}`);
      }
    }

    return list;
  }
}

function profileIdOf(result) {
  const id = result.body?.data?.updateCandidateProfile?.id;

  if (!id) {
    throw new Error(`Candidate profile was not created: ${JSON.stringify(result.body)}`);
  }

  return id;
}
