export const PROFILE_DATA = {
  position: "Senior",
  role: "QA",
  skills: ["CI/CD", "TypeScript", "DevOps", "Mobile testing", "API testing"],
  salary: "200000",
  experience: "5+ years",
  englishLevel: "Advanced",
  location: "Lviv",
  workplace: {
    role: "Senior",
    company: "QA",
    startMonth: "Jan",
    startYear: "2020",
  },
  achievements: "Built the test automation framework from scratch",
  firstName: "J",
  lastName: "T",
};

export const PROFILE_URLS = {
  role: /\/profile\/candidate(\?.*)?$/,
  expectations: /\/profile\/candidate\/job-expectations/,
  experience: /\/profile\/candidate\/experience/,
  bio: /\/profile\/candidate\/bio/,
  contacts: /\/profile\/contacts\?preview=candidate/,
  feedback: /\/profile\/feedback\?preview=candidate/,
};

export const PROFILE_ERRORS = {
  POSITION_REQUIRED: "Position is required",
  ROLE_REQUIRED: "Select at least 1 role",
  SKILLS_REQUIRED: "Select at least 5 skills",
  SALARY_REQUIRED: "Salary is required",
  EXPERIENCE_REQUIRED: "Job experience is required",
  ENGLISH_REQUIRED: "English level is required",
  ACHIEVEMENTS_REQUIRED:
    "2-3 achievements are required to be noticed by startups",
  FIRST_NAME_REQUIRED: "First name is required",
  LAST_NAME_REQUIRED: "Last name is required",
};
