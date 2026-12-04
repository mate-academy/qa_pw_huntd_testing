import { request as apiRequest } from '@playwright/test';
import { UserBuilder } from '../../common/testData/builder/UserBuilder';
import { SignUpApi } from '../SignUpApi';
import { DEFAULT_COMPANY } from '../../common/testData/recruiterCompany';
import { CandidateProfileBuilder } from './CandidateProfileBuilder';
import { RecruiterProfileBuilder } from './RecruiterProfileBuilder';

/**
 * Фабрика аккаунтов.
 * create(kind, options) выбирает способ. Каждый способ сам регистрирует нового пользователя
 * и дописывает только свои данные. Состояния у фабрики нет.
 */
export class AccountFactory {
  static async create(kind, options = {}) {
    const create = CREATORS[kind];

    if (!create) {
      throw new Error(`Unknown user kind: ${kind}`);
    }

    return create(options);
  }

  /** Только signUp и cookie. Профиль пустой. */
  static async registered() {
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

  /**
   * Регистрация плюс шаги профиля.
   * options.without пропускает шаги, options.only оставляет только их.
   * options.with заменяет поля шага.
   */
  static async candidate(options = {}) {
    const user = await AccountFactory.registered();
    const builder = new CandidateProfileBuilder(user);

    if (options.only) {
      builder.only(options.only);
    }

    if (options.without) {
      builder.without(options.without);
    }

    if (options.with) {
      builder.with(options.with);
    }

    return builder.create();
  }

  /**
   * Кандидат только с Bio. Сайт отвечает статусом DRAFT, Experience после этого показывает форму.
   * achievements заменяет текст достижений.
   */
  static async candidateDraft(achievements) {
    const user = await AccountFactory.candidate({
      only: ['bio'],
      with: achievements === undefined ? {} : { bio: { achievements } },
    });

    return { ...user, kind: 'candidateDraft', achievements: user.bio.achievements };
  }

  /** Регистрация плюс роль и компания. Профиль рекрутера остаётся DRAFT. */
  static async recruiterDraft(company = DEFAULT_COMPANY) {
    const user = await AccountFactory.registered();

    return new RecruiterProfileBuilder(user).only(['company']).with({ company }).create();
  }

  /** Регистрация, компания, контакты и sendRecruiterProfileToReview. Статус ACTIVE. */
  static async recruiter(company = DEFAULT_COMPANY) {
    const user = await AccountFactory.registered();

    return new RecruiterProfileBuilder(user).with({ company }).create();
  }

  /**
   * Один аккаунт с полным профилем кандидата и активным профилем рекрутера.
   * Контакты общие: их пишет кандидат, рекрутер сохраняет те же ещё раз и затем активируется.
   */
  static async candidateRecruiter(company) {
    const registered = await AccountFactory.registered();
    const candidate = await new CandidateProfileBuilder(registered).create();
    const recruiter = new RecruiterProfileBuilder(candidate);

    if (company !== undefined) {
      recruiter.with({ company });
    }

    const user = await recruiter.create();

    return { ...user, kind: 'candidateRecruiter' };
  }
}

const CREATORS = {
  registered: () => AccountFactory.registered(),
  candidate: (options) => AccountFactory.candidate(options),
  candidateDraft: (options) => AccountFactory.candidateDraft(options.achievements),
  recruiterDraft: (options) => AccountFactory.recruiterDraft(options.company),
  recruiter: (options) => AccountFactory.recruiter(options.company),
  candidateRecruiter: (options) => AccountFactory.candidateRecruiter(options.company),
};
