const BASE_URL = process.env.BASE_URL;

export const PAGES = {
  signIn: `${BASE_URL}/sign-in`,
  signUp: `${BASE_URL}/sign-up`,

  chooseProfile: `${BASE_URL}/choose-profile`,
  candidateProfile: `${BASE_URL}/profile/candidate`,
  candidateJobExpectations: `${BASE_URL}/profile/candidate/job-expectations`,
  candidateExperience: `${BASE_URL}/profile/candidate/experience`,
  candidateBio: `${BASE_URL}/profile/candidate/bio`,
  candidateContacts: `${BASE_URL}/profile/contacts?preview=candidate`,
  candidateFeedback: `${BASE_URL}/profile/feedback?preview=candidate`,
  candidatePreview: `${BASE_URL}/profile-preview/candidate`,

  recruiterProfile: `${BASE_URL}/profile/recruiter`,
  recruiterEditProfile: `${BASE_URL}/profile/recruiter/company-info`,
  recruiterContacts: `${BASE_URL}/profile/contacts?preview=recruiter`,
  perfectCandidate: `${BASE_URL}/profile/perfect-candidate`,

  recruiterPreview: `${BASE_URL}/profile-preview/recruiter`,
};
