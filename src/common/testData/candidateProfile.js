export const POSITION = 'Senior Java Engineer';

export const ROLES = [
  'PM',
  'DEVOPS',
  'FULL STACK',
  'FRONTEND',
  'MOBILE',
  'BACKEND',
  'QA',
  'UI/UX DESIGN',
  'DATA SCIENCE',
];

export const ROLE = {
  frontend: 'FRONTEND',
  backend: 'BACKEND',
  qa: 'QA',
  mobile: 'MOBILE',
};

// Имена, которые поиск технологий возвращает точным совпадением.
// Первые 5 — минимум, 15 — максимум, 16-й нужен для границы сверху.
export const SKILLS = [
  'JavaScript',
  'TypeScript',
  'React.js',
  'Node.js',
  'Python',
  'Java',
  'Docker',
  'PostgreSQL',
  'HTML & CSS',
  'C#',
  'PHP',
  'Ruby',
  'Kotlin',
  'Swift',
  'Go',
  'Django',
];

// Следующий скилл после заполненного поля. Поиск возвращает его точным совпадением.
export const EXTRA_SKILL = 'AWS';

export const ROLE_ID = {
  frontend: 1,
  qa: 3,
  design: 4,
  backend: 5,
  fullStack: 6,
  mobile: 13,
  dataScience: 17,
  pm: 22,
  devops: 23,
  unknown: 999999,
};

export const SKILL_ID = {
  javaScript: 5,
  java: 10,
  node: 40,
  typeScript: 42,
  csharp: 43,
  python: 46,
  django: 47,
  postgreSql: 105,
  swift: 123,
  docker: 134,
  kotlin: 156,
  php: 157,
  ruby: 273,
  go: 530,
  react: 830,
  htmlCss: 1469,
  aws: 184,
  unknown: 999999,
};

// Порядок совпадает со SKILLS: первые 5 — минимум, 15 — максимум, 16-й — за границей.
export const SKILL_IDS = [
  SKILL_ID.javaScript,
  SKILL_ID.typeScript,
  SKILL_ID.react,
  SKILL_ID.node,
  SKILL_ID.python,
  SKILL_ID.java,
  SKILL_ID.docker,
  SKILL_ID.postgreSql,
  SKILL_ID.htmlCss,
  SKILL_ID.csharp,
  SKILL_ID.php,
  SKILL_ID.ruby,
  SKILL_ID.kotlin,
  SKILL_ID.swift,
  SKILL_ID.go,
  SKILL_ID.django,
];

export const VALID_PROFILE = {
  position: POSITION,
  specializationsIds: [ROLE_ID.frontend],
  technologiesIds: SKILL_IDS.slice(0, 5),
};
