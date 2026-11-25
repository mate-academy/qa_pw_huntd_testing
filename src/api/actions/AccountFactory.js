import { request as apiRequest } from '@playwright/test';
import { UserBuilder } from '../../common/testData/builder/UserBuilder';
import { SignUpApi } from '../SignUpApi';
import { CandidateProfileApi } from '../CandidateProfileApi';
import { RecruiterProfileApi } from '../RecruiterProfileApi';
import { VALID_PROFILE } from '../../common/testData/candidateProfile';
import { ACHIEVEMENTS } from '../../common/testData/candidateBio';

const DEFAULT_COMPANY = {
  position: 'Head of Talent',
  companyName: 'Northwind',
};

/**
 * Фабрика аккаунтов.
 * create(kind) выбирает способ. Каждый способ сам регистрирует нового пользователя
 * и дописывает только свои данные.
 */
export class AccountFactory {
  async create(kind) {
    const creators = {
      registered: () => this.registered(),
      candidate: () => this.candidate(),
      draft: () => this.draft(),
      recruiter: () => this.recruiter(),
    };
    const create = creators[kind];

    if (!create) {
      throw new Error(`Unknown user kind: ${kind}`);
    }

    return create();
  }

  /** Только signUp и cookie. Профиль пустой. */
  async registered() {
    const user = new UserBuilder().build();
    const context = await apiRequest.newContext();

    try {
      const { body } = await new SignUpApi(context).signUp(user);
      const id = body.data?.signUp?.id;

      if (!id) {
        throw new Error(`User was not registered: ${JSON.stringify(body)}`);
      }

      const storageState = await context.storageState();
      const token = storageState.cookies.find((cookie) => cookie.name === 'x-token')?.value;

      if (!token) {
        throw new Error('x-token cookie was not set after sign up');
      }

      return { ...user, kind: 'registered', id, token, storageState };
    } finally {
      await context.dispose();
    }
  }

  /** Регистрация плюс должность, роль и скиллы. */
  async candidate(profile = VALID_PROFILE) {
    const user = await this.registered();
    const saved = copyProfile(profile);

    await withApi(user.storageState, async (context) => {
      const api = new CandidateProfileApi(context);
      const result = await api.updateInformation(saved);
      api.expectInformationSaved(result, { position: saved.position });
    });

    return { ...user, kind: 'candidate', profile: saved };
  }

  /**
   * Регистрация плюс одно сохранённое поле Bio.
   * Сайт отвечает статусом DRAFT, Experience после этого показывает форму.
   */
  async draft(achievements = ACHIEVEMENTS) {
    const user = await this.registered();

    await withApi(user.storageState, async (context) => {
      const api = new CandidateProfileApi(context);
      const result = await api.updateBio({ achievements });
      api.expectBioSaved(result, { achievements });
    });

    return { ...user, kind: 'draft', achievements };
  }

  /** Регистрация плюс роль и компания рекрутера. */
  async recruiter(company = DEFAULT_COMPANY) {
    const user = await this.registered();
    const saved = { ...company };

    await withApi(user.storageState, async (context) => {
      const api = new RecruiterProfileApi(context);
      const result = await api.update(saved);
      api.expectSaved(result, saved);
    });

    return { ...user, kind: 'recruiter', company: saved };
  }
}

async function withApi(storageState, run) {
  const context = await apiRequest.newContext({ storageState });

  try {
    return await run(context);
  } finally {
    await context.dispose();
  }
}

function copyProfile(profile) {
  return {
    position: profile.position,
    specializationsIds: [...profile.specializationsIds],
    technologiesIds: [...profile.technologiesIds],
  };
}

