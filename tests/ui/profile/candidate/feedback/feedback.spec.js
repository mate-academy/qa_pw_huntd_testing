import { LABEL, mark, test } from '../../../../_fixtures/index';
import { ContactsPage } from '../../../../../src/ui/pages/profile/ContactsPage';
import { FeedbackPage } from '../../../../../src/ui/pages/profile/FeedbackPage';
import { saveContacts } from '../../../../../src/ui/actions/candidateContacts';
import { sendFeedback } from '../../../../../src/ui/actions/candidateFeedback';
import { FIRST_NAME, LAST_NAME } from '../../../../../src/common/testData/candidateContacts';
import { COMMENT, SCORE } from '../../../../../src/common/testData/candidateFeedback';

test.describe.configure({ timeout: 60_000 });

test('User sees the feedback form', mark(LABEL.smoke), async ({ session }) => {
  const feedback = session.at(FeedbackPage);

  await feedback.open();
  await feedback.assertOpened();
  await feedback.header.assertVisible();
  await feedback.header.assertNoDraft();
  await feedback.header.assertNoInReview();
  await feedback.assertVisible();
});

test('Sending feedback without a profile opens the candidate preview', mark(LABEL.normalPositive), async ({
  session,
}) => {
  const feedback = session.at(FeedbackPage);

  await sendFeedback(feedback, { score: SCORE, comment: COMMENT });

  await feedback.assertContinuedToPreview();
});

test.describe('with draft', () => {
  test.use({ users: ['candidateDraft'] });

  test('Opening feedback keeps the draft', mark(LABEL.smoke), async ({ session }) => {
    const feedback = session.at(FeedbackPage);

    await feedback.open();
    await feedback.assertOpened();
    await feedback.header.assertDraft();
    await feedback.header.assertNoInReview();
    await feedback.assertVisible();
  });

  test('Activate profile opens feedback in review', mark(LABEL.smoke), async ({ session }) => {
    const contacts = session.at(ContactsPage);
    const feedback = session.at(FeedbackPage);

    await saveContacts(contacts, { firstName: FIRST_NAME, lastName: LAST_NAME });

    await feedback.assertOpened();
    await feedback.header.assertInReview();
    await feedback.assertVisible();
  });

  test('Chosen score and comment are sent', mark(LABEL.normalPositive), async ({ session }) => {
    const feedback = session.at(FeedbackPage);

    const sent = await sendFeedback(feedback, { score: SCORE, comment: COMMENT });

    await feedback.form.assertSent(sent, { score: SCORE, comment: COMMENT });
  });

  test('Sending feedback opens the candidate preview', mark(LABEL.normalPositive), async ({ session }) => {
    const feedback = session.at(FeedbackPage);

    await sendFeedback(feedback, { score: SCORE, comment: COMMENT });

    await feedback.assertContinuedToPreview();
  });
});

test('Guest is sent to sign in', mark(LABEL.criticalNegative), async ({
  feedbackPage,
  signInPage,
}) => {
  await feedbackPage.open();
  await feedbackPage.assertRedirectedToSignIn();
  await signInPage.assertVisible();
});
