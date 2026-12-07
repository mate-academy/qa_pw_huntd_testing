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

// Имя и id в одной записи. Первые 5 — минимум, 15 — максимум, 16-й — за границей.
const SKILL_CATALOG = [
  { name: 'JavaScript', id: SKILL_ID.javaScript },
  { name: 'TypeScript', id: SKILL_ID.typeScript },
  { name: 'React.js', id: SKILL_ID.react },
  { name: 'Node.js', id: SKILL_ID.node },
  { name: 'Python', id: SKILL_ID.python },
  { name: 'Java', id: SKILL_ID.java },
  { name: 'Docker', id: SKILL_ID.docker },
  { name: 'PostgreSQL', id: SKILL_ID.postgreSql },
  { name: 'HTML & CSS', id: SKILL_ID.htmlCss },
  { name: 'C#', id: SKILL_ID.csharp },
  { name: 'PHP', id: SKILL_ID.php },
  { name: 'Ruby', id: SKILL_ID.ruby },
  { name: 'Kotlin', id: SKILL_ID.kotlin },
  { name: 'Swift', id: SKILL_ID.swift },
  { name: 'Go', id: SKILL_ID.go },
  { name: 'Django', id: SKILL_ID.django },
];

const SKILL_NAME_BY_ID = {
  ...Object.fromEntries(SKILL_CATALOG.map((skill) => [skill.id, skill.name])),
  [SKILL_ID.aws]: EXTRA_SKILL,
};

export const ROLE_NAME_BY_ID = {
  [ROLE_ID.frontend]: ROLE.frontend,
  [ROLE_ID.backend]: ROLE.backend,
  [ROLE_ID.qa]: ROLE.qa,
  [ROLE_ID.mobile]: ROLE.mobile,
};

export const SKILLS = SKILL_CATALOG.map((skill) => skill.name);

export const SKILL_IDS = SKILL_CATALOG.map((skill) => skill.id);

export function skillName(id) {
  const name = SKILL_NAME_BY_ID[id];

  if (!name) {
    throw new Error(`No skill name for id ${id}`);
  }

  return name;
}

export const VALID_PROFILE = {
  position: POSITION,
  specializationsIds: [ROLE_ID.frontend],
  technologiesIds: SKILL_IDS.slice(0, 5),
};
