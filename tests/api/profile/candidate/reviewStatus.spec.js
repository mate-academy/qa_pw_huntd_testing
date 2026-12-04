import { LABEL, mark, test } from '../../../_fixtures/index';
import { AccountFactory } from '../../../../src/api/accounts/AccountFactory';
import { CandidateProfileApi } from '../../../../src/api/CandidateProfileApi';

test('A filled profile stays draft until it is sent to review', mark(LABEL.smoke), async () => {
  const user = await AccountFactory.candidate();

  await CandidateProfileApi.withStorage(user.storageState, async (api) => {
    api.assertDraft(await api.latest());

    const sent = await api.sendToReview();

    api.assertOnReview(sent);
    api.assertOnReview(await api.latest());
  });
});

test('Deactivation sets inactive, and sending to review brings it back', mark(LABEL.smoke), async () => {
  const user = await AccountFactory.candidate();

  await CandidateProfileApi.withStorage(user.storageState, async (api) => {
    api.assertOnReview(await api.sendToReview());
    api.assertDeactivated(await api.deactivate());
    api.assertInactive(await api.latest());
    api.assertOnReview(await api.sendToReview());
    api.assertOnReview(await api.latest());
  });
});
