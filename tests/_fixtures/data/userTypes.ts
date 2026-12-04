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

export type CandidateSection = 'role' | 'expectations' | 'experience' | 'bio' | 'contacts';

export type CandidateProfileOptions = {
  without?: CandidateSection[];
  only?: CandidateSection[];
  with?: {
    role?: object;
    expectations?: object;
    experience?: object;
    bio?: { achievements?: string; workExpectations?: string };
    contacts?: object;
  };
};

type CandidateProfileData = {
  position: string;
  specializationsIds: number[];
  technologiesIds: number[];
  roleName: string;
  skills: string[];
  slug: string;
};

type CandidateExpectationsData = {
  salary: number;
  jobExperienceId: number;
  englishLevelId: number;
  cities: object[];
  employmentLocationsIds: number[];
  salaryLabel: string;
  experienceLabel: string;
  englishLabel: string;
  locationLabel: string;
  employmentLabel: string;
};

type CandidateExperienceData = {
  title: string;
  companyName: string;
  description: string;
  startDate: string;
  endDate: null;
  periodLabel: string;
};

type CandidateBioData = {
  achievements: string;
  workExpectations: string;
};

type CandidateContactsData = {
  firstName: string;
  lastName: string;
  linkedinUrl: string;
  name: string;
};

type RecruiterCompanyData = {
  position: string;
  companyName: string;
};


/** Регистрация плюс шаги профиля. Пропущенный шаг приходит как null. */
export type CandidateUser = Omit<RegisteredUser, 'kind'> & {
  kind: 'candidate';
  profile: CandidateProfileData | null;
  expectations: CandidateExpectationsData | null;
  experience: CandidateExperienceData | null;
  bio: CandidateBioData | null;
  contacts: CandidateContactsData | null;
};

/** Регистрация плюс достижения. Сайт уже вернул статус DRAFT, Role при этом пустая. */
export type CandidateDraftUser = Omit<RegisteredUser, 'kind'> & {
  kind: 'candidateDraft';
  achievements: string;
};

/** Регистрация плюс роль и компания. Профиль рекрутера в статусе DRAFT. */
export type RecruiterDraftUser = Omit<RegisteredUser, 'kind'> & {
  kind: 'recruiterDraft';
  company: RecruiterCompanyData;
};

type RecruiterContactsData = {
  firstName: string;
  lastName: string;
  linkedinUrl: string;
  name: string;
};

/** Компания, контакты и статус ACTIVE. */
export type RecruiterUser = Omit<RegisteredUser, 'kind'> & {
  kind: 'recruiter';
  company: RecruiterCompanyData;
  contacts: RecruiterContactsData;
};

/** Полный кандидат и активный рекрутер на одном аккаунте. */
export type CandidateRecruiterUser = Omit<CandidateUser, 'kind'> & {
  kind: 'candidateRecruiter';
  company: RecruiterCompanyData;
};

export type AccountUser = RegisteredUser | CandidateUser | CandidateDraftUser | RecruiterDraftUser | RecruiterUser | CandidateRecruiterUser;

export type UserKind = AccountUser['kind'];
