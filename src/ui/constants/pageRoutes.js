const BASE_URL = process.env.BASE_URL;

export const PAGES = {
  home: BASE_URL,
  forCompanies: `${BASE_URL}/for-companies`,

  signIn: `${BASE_URL}/sign-in`,
  signUp: `${BASE_URL}/sign-up`,
  forgotPassword: `${BASE_URL}/forgot-password`,

  candidates: `${BASE_URL}/candidates`,
  developers: `${BASE_URL}/developers`,
  jobs: `${BASE_URL}/jobs`,
  chats: `${BASE_URL}/chats`,

  accountSettings: `${BASE_URL}/settings/social-profiles`,
  changePassword: `${BASE_URL}/settings/change-password`,

  chooseProfile: `${BASE_URL}/choose-profile`,
  candidateProfile: `${BASE_URL}/profile/candidate`,
  candidateJobExpectations: `${BASE_URL}/profile/candidate/job-expectations`,
  candidateExperience: `${BASE_URL}/profile/candidate/experience`,
  candidateBio: `${BASE_URL}/profile/candidate/bio`,
  candidateEditProfile: `${BASE_URL}/profile/candidate/speciality`,
  candidateContacts: `${BASE_URL}/profile/contacts?preview=candidate`,
  candidateFeedback: `${BASE_URL}/profile/feedback?preview=candidate`,
  candidatePreview: `${BASE_URL}/profile-preview/candidate`,

  recruiterProfile: `${BASE_URL}/profile/recruiter`,
  recruiterEditProfile: `${BASE_URL}/profile/recruiter/company-info`,
  recruiterContacts: `${BASE_URL}/profile/contacts?preview=recruiter`,
  perfectCandidate: `${BASE_URL}/profile/perfect-candidate`,

  recruiterPreview: `${BASE_URL}/profile-preview/recruiter`,
  hiringManagement: `${BASE_URL}/profile/hiring-management/hirings`,
  aboutUs: `${BASE_URL}/about-us`,
  pricing: `${BASE_URL}/pricing`,
  faqs: `${BASE_URL}/pricing#faq`,
  termsOfUse: `${BASE_URL}/terms-of-use.pdf`,
  cookiesPolicy: `${BASE_URL}/cookies-policy.pdf`,
  privacyPolicy: `${BASE_URL}/privacy-policy.pdf`,
  topCompanies: `${BASE_URL}/web3-companies`,
};
