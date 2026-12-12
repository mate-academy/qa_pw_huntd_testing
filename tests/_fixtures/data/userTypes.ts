import { type APIRequestContext } from '@playwright/test';

// Form data. The account does not exist on the site yet.
export type User = {
  email: string;
  password: string;
  repeatPassword: string;
};

// User after signUp. The profile on the site is still empty.
export type RegisteredUser = User & {
  kind: 'registered';
  id: number;
  token: string;
  storageState: StorageState;
};

// Cookies and localStorage that Playwright can put into a new window.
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


// Registration plus profile steps. A skipped step comes as null.
export type CandidateUser = Omit<RegisteredUser, 'kind'> & {
  kind: 'candidate';
  profile: CandidateProfileData | null;
  expectations: CandidateExpectationsData | null;
  experience: CandidateExperienceData | null;
  bio: CandidateBioData | null;
  contacts: CandidateContactsData | null;
};

// Registration plus achievements. The site already returned the DRAFT status, Role is empty.
export type CandidateDraftUser = Omit<RegisteredUser, 'kind'> & {
  kind: 'candidateDraft';
  achievements: string;
};

// Registration plus role and company. The recruiter profile is in the DRAFT status.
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

// Company, contacts and ACTIVE status.
export type RecruiterUser = Omit<RegisteredUser, 'kind'> & {
  kind: 'recruiter';
  company: RecruiterCompanyData;
  contacts: RecruiterContactsData;
};

// A complete candidate and an active recruiter on the same account.
export type CandidateRecruiterUser = Omit<CandidateUser, 'kind'> & {
  kind: 'candidateRecruiter';
  company: RecruiterCompanyData;
};

export type AccountUser = RegisteredUser | CandidateUser | CandidateDraftUser | RecruiterDraftUser | RecruiterUser | CandidateRecruiterUser;

export type UserKind = AccountUser['kind'];
