import { LABEL, mark, test } from '../../../../_fixtures/index';
import { ExperiencePage } from '../../../../../src/ui/pages/profile/ExperiencePage';

test.use({ users: ['registered'] });

test('A new user sees upload and add manually', mark(LABEL.normalPositive), async ({
  session,
}) => {
  const experience = session.at(ExperiencePage);

  await experience.open();
  await experience.header.assertNoDraft();
  await experience.assertVisible();
});
