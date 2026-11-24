/**
 * Метки теста для Playwright и Allure. Это не фикстура: файл ничего не создаёт
 * и не открывает браузер.
 *
 * Он лежит в _fixtures, потому что спеки берут его из того же index.ts, что и test:
 * test('...', mark(LABEL.smoke), async ({ session }) => {}).
 *
 * Расширение .ts здесь такое же, как у остальных файлов папки. Playwright
 * компилирует их сам, а параметр mark описан типом. Спеки при этом могут оставаться .js.
 */

/** Уровни severity. Allure показывает их в отчёте через annotation из mark(). */
export const SEVERITY = {
  blocker: 'blocker',
  critical: 'critical',
  normal: 'normal',
  minor: 'minor',
  trivial: 'trivial',
};

/** Теги прогона. npm run test:smoke ищет @smoke, npm run test:negative ищет @negative. */
export const TAG = {
  smoke: '@smoke',
  regression: '@regression',
  positive: '@positive',
  negative: '@negative',
};

/**
 * Готовые пары «severity + теги».
 * В тест передаётся имя набора, а не отдельные теги: mark(LABEL.smoke).
 */
export const LABEL = {
  smoke: {
    severity: SEVERITY.critical,
    tag: [TAG.smoke, TAG.regression, TAG.positive],
  },
  criticalNegative: {
    severity: SEVERITY.critical,
    tag: [TAG.regression, TAG.negative],
  },
  normalNegative: {
    severity: SEVERITY.normal,
    tag: [TAG.regression, TAG.negative],
  },
  minorNegative: {
    severity: SEVERITY.minor,
    tag: [TAG.regression, TAG.negative],
  },
  normalPositive: {
    severity: SEVERITY.normal,
    tag: [TAG.regression, TAG.positive],
  },
};

/**
 * Второй аргумент test().
 * tag уходит в Playwright и работает с --grep.
 * annotation уходит в Allure как label severity.
 * tag в LABEL бывает массивом, а Playwright принимает и одну строку, поэтому оба случая сведены к массиву.
 */
export function mark({ severity, tag }: { severity: string; tag: string | string[] }) {
  const tags = Array.isArray(tag) ? tag : [tag];

  return {
    tag: tags,
    annotation: { type: 'allure.label.severity', description: severity },
  };
}
