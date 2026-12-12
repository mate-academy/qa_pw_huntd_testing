export const SEVERITY = {
  blocker: 'blocker',
  critical: 'critical',
  normal: 'normal',
  minor: 'minor',
  trivial: 'trivial',
};

export const TAG = {
  smoke: '@smoke',
  regression: '@regression',
  positive: '@positive',
  negative: '@negative',
};

// Ready pairs of "severity + tags".
// The test passes the name of the set, not individual tags: mark(LABEL.smoke).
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

export function mark({ severity, tag }: { severity: string; tag: string | string[] }) {
  const tags = Array.isArray(tag) ? tag : [tag];

  return {
    tag: tags,
    annotation: { type: 'allure.label.severity', description: severity },
  };
}
