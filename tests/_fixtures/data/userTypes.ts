import { type APIRequestContext } from '@playwright/test';

export type User = {
  email: string;
  password: string;
  repeatPassword: string;
};

export type RegisteredUser = User & {
  kind: 'registered';
  id: number;
  token: string;
  storageState: StorageState;
};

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

export type CandidateUser = Omit<RegisteredUser, 'kind'> & {
  kind: 'candidate';
  profile: CandidateProfileData | null;
  expectations: CandidateExpectationsData | null;
  experience: CandidateExperienceData | null;
  bio: CandidateBioData | null;
  contacts: CandidateContactsData | null;
};

export type CandidateDraftUser = Omit<RegisteredUser, 'kind'> & {
  kind: 'candidateDraft';
  achievements: string;
};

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

export type RecruiterUser = Omit<RegisteredUser, 'kind'> & {
  kind: 'recruiter';
  company: RecruiterCompanyData;
  contacts: RecruiterContactsData;
};

export type AccountUser = RegisteredUser | CandidateUser | CandidateDraftUser | RecruiterDraftUser | RecruiterUser;

export type UserKind = AccountUser['kind'];
