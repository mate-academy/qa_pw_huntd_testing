export const RECRUITER_DATA = {
  role: "Some role",
  company: "Some company",
  firstName: "Name",
  lastName: "Surname",
  searchRole: "QA",
};

export const RECRUITER_URLS = {
  company: /\/profile\/recruiter(\?.*)?$/,
  contacts: /\/profile\/contacts\?preview=recruiter/,
  perfectCandidate: /\/profile\/perfect-candidate/,
};

export const RECRUITER_ERRORS = {
  ROLE_REQUIRED: "Role is required",
  COMPANY_REQUIRED: "Company is required",
  FIRST_NAME_REQUIRED: "First name is required",
  LAST_NAME_REQUIRED: "Last name is required",
};
