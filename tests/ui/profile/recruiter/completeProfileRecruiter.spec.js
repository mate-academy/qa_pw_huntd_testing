import { LABEL, mark, test } from '../../../_fixtures/index';
import { completeRecruiterProfile } from '../../../../src/ui/actions/completeRecruiterProfile';
import { RecruiterPreviewPage } from '../../../../src/ui/pages/profile/RecruiterPreviewPage';

test.describe.configure({ timeout: 120_000 });

test('Filling every page opens the final recruiter profile', mark(LABEL.smoke), async ({
  session,
}) => {
  const filled = await completeRecruiterProfile(session);

  // В шапке мастера нет перехода на превью: профиль открывается своей страницей.
  const preview = session.at(RecruiterPreviewPage);

  await preview.open();
  await preview.assertActiveHeader();
  await preview.assertActive();
  await preview.assertCompany({
    role: filled.company.saved.position,
    company: filled.company.saved.companyName,
  });
  await preview.assertName(filled.contacts.saved.name);
  await preview.assertContactEmail(session.user.email);
});
