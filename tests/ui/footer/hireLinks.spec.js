import { LABEL, mark, test } from '../../_fixtures/index';
import { HIRE_DIRECTIONS } from '../../../src/common/testData/hireDirections';

test.describe.configure({ timeout: 60_000 });

for (const direction of HIRE_DIRECTIONS) {
  test(`${direction.link} opens candidates of that direction`, mark(LABEL.smoke), async ({
    signInPage,
    developersPage,
  }) => {
    await signInPage.open();
    await signInPage.assertOpened();
    await signInPage.footer.clickLink(direction.link);

    await developersPage.assertDirection(direction);
  });
}
