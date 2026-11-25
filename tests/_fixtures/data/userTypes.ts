import { type APIRequestContext } from '@playwright/test';

/** Данные, которыми заполняется форма. Учётки на сайте ещё нет. */
export type User = {
  email: string;
  password: string;
  repeatPassword: string;
};

/** Пользователь после signUp. Профиль на сайте ещё пустой. */
export type RegisteredUser = User & {
  kind: 'registered';
  id: number;
  token: string;
  storageState: StorageState;
};

/** Cookie и localStorage, которые Playwright умеет подставить в новое окно. */
type StorageState = Awaited<ReturnType<APIRequestContext['storageState']>>;

type CandidateProfileData = {
  position: string;
  specializationsIds: number[];
  technologiesIds: number[];
};

type RecruiterCompanyData = {
  position: string;
  companyName: string;
};


/** Регистрация плюс должность, роль и скиллы. Ожидания ещё не сохранены. */
export type CandidateUser = Omit<RegisteredUser, 'kind'> & {
  kind: 'candidate';
  profile: CandidateProfileData;
};

/** Регистрация плюс достижения. Сайт уже вернул статус DRAFT, Role при этом пустая. */
export type DraftUser = Omit<RegisteredUser, 'kind'> & {
  kind: 'draft';
  achievements: string;
};

/** Регистрация плюс роль и компания рекрутера. */
export type RecruiterUser = Omit<RegisteredUser, 'kind'> & {
  kind: 'recruiter';
  company: RecruiterCompanyData;
};

export type AccountUser = RegisteredUser | CandidateUser | DraftUser | RecruiterUser;

export type UserKind = AccountUser['kind'];
