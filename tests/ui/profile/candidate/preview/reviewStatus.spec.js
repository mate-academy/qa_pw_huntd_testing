import { LABEL, mark, test } from '../../../../_fixtures/index';
import { CandidateProfileApi } from '../../../../../src/api/CandidateProfileApi';
import { CandidatePreviewPage } from '../../../../../src/ui/pages/profile/CandidatePreviewPage';

test.describe.configure({ timeout: 90_000 });
test.use({ users: ['candidate'] });

test('A filled profile shows in review, then inactive, then in review again', mark(LABEL.smoke), async ({
  session,
}) => {
  const preview = session.at(CandidatePreviewPage);

  await preview.open();
  await preview.assertOpened();
  await preview.header.assertVisible();
  await preview.header.assertDraft();
  await preview.header.assertNoInReview();

  await preview.activateProfile();
  await preview.header.assertInReview();
  await preview.header.assertNoDraft();
  await preview.header.assertNoInactive();

  await CandidateProfileApi.withStorage(session.user.storageState, async (api) => {
    api.assertOnReview(await api.latest());
    // Кнопка Deactivate profile есть только у статуса active. Из in review статус снимает мутация.
    api.assertDeactivated(await api.deactivate());
    api.assertInactive(await api.latest());
  });

  await preview.open();
  await preview.header.assertInactive();
  await preview.header.assertNoInReview();
  await preview.header.assertNoDraft();

  await preview.activateProfile();
  await preview.header.assertInReview();
  await preview.header.assertNoInactive();
  await preview.header.assertNoDraft();

  await CandidateProfileApi.withStorage(session.user.storageState, async (api) => {
    api.assertOnReview(await api.latest());
  });
});
