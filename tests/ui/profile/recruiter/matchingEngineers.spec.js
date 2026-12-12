import { expect, LABEL, mark, test } from '../../../_fixtures/index';
import { PerfectCandidatePage } from '../../../../src/ui/pages/profile/PerfectCandidatePage';
import { ROLE } from '../../../../src/common/testData/candidateProfile';

const NARROW_TECHNOLOGY = 'Kotlin';

test.describe.configure({ timeout: 90_000 });
test.use({ users: ['recruiterDraft'] });

test('The shown number is the amount from the server', mark(LABEL.smoke), async ({ session }) => {
  const perfect = session.at(PerfectCandidatePage);

  await perfect.open();
  const amount = await perfect.amountAfter(() => perfect.form.selectRole(ROLE.qa));

  await perfect.assertAmountShown(amount);
});

test('A narrower filter does not raise the amount', mark(LABEL.normalPositive), async ({ session }) => {
  const perfect = session.at(PerfectCandidatePage);

  await perfect.open();
  const broad = await perfect.amountAfter(() => perfect.form.selectRole(ROLE.frontend));
  await perfect.assertAmountShown(broad);
  const narrow = await perfect.amountAfter(() => perfect.form.selectTechnology(NARROW_TECHNOLOGY));
  await perfect.assertAmountShown(narrow);

  expect(narrow).toBeLessThanOrEqual(broad);

  // Removing a technology sends no new request: the page shows the already checked count.
  await perfect.form.removeTechnology(NARROW_TECHNOLOGY);
  await perfect.assertAmountShown(broad);
});
