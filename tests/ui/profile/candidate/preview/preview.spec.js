import { LABEL, mark, test } from '../../../../_fixtures/index';
import { CandidatePreviewPage } from '../../../../../src/ui/pages/profile/CandidatePreviewPage';

test.describe.configure({ timeout: 60_000 });

async function openPreview(session) {
  const preview = session.at(CandidatePreviewPage);

  await preview.open();
  await preview.assertOpened();
  await preview.header.assertVisible();
  await preview.assertProfile(session.user);

  return preview;
}

test.describe('complete profile', () => {
  test.use({ users: ['candidate'] });

  test('A complete profile shows every filled section', mark(LABEL.smoke), async ({ session }) => {
    await openPreview(session);
  });
});

test.describe('without expectations', () => {
  test.use({ users: ['candidate'], candidateProfile: { without: ['expectations'] } });

  test('Missing job expectations leave experience and English empty', mark(LABEL.normalPositive), async ({
    session,
  }) => {
    await openPreview(session);
  });
});

test.describe('without a workplace', () => {
  test.use({ users: ['candidate'], candidateProfile: { without: ['experience'] } });

  test('A profile without a workplace hides the experience block', mark(LABEL.normalPositive), async ({
    session,
  }) => {
    await openPreview(session);
  });
});

test.describe('without a role', () => {
  test.use({ users: ['candidate'], candidateProfile: { without: ['role'] } });

  test('A profile without a role stays not filled', mark(LABEL.normalPositive), async ({ session }) => {
    await openPreview(session);
  });
});

test.describe('without bio', () => {
  test.use({ users: ['candidate'], candidateProfile: { without: ['bio'] } });

  test('A profile without bio hides achievements and work expectations', mark(LABEL.normalPositive), async ({
    session,
  }) => {
    await openPreview(session);
  });
});

test.describe('without contacts', () => {
  test.use({ users: ['candidate'], candidateProfile: { without: ['contacts'] } });

  test('A profile without contacts shows the email instead of the name', mark(LABEL.normalPositive), async ({
    session,
  }) => {
    await openPreview(session);
  });
});

test('Guest is sent to sign in', mark(LABEL.criticalNegative), async ({
  candidatePreviewPage,
  signInPage,
}) => {
  await candidatePreviewPage.open();
  await candidatePreviewPage.assertRedirectedToSignIn();
  await signInPage.assertVisible();
});
