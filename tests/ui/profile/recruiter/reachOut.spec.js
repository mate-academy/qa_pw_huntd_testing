import { expect, LABEL, mark, test } from '../../../_fixtures/index';
import { PerfectCandidatePage } from '../../../../src/ui/pages/profile/PerfectCandidatePage';
import { ChatApi } from '../../../../src/api/ChatApi';
import { ROLE } from '../../../../src/common/testData/candidateProfile';
import { GREETING, TEMPLATE_TITLE } from '../../../../src/common/testData/greeting';

test.describe.configure({ timeout: 90_000 });
test.use({ users: ['recruiterDraft'] });

async function openReachOut(session) {
  const perfect = session.at(PerfectCandidatePage);

  await perfect.open();
  const amount = await perfect.amountAfter(() => perfect.form.selectRole(ROLE.qa));
  await perfect.assertAmountShown(amount);
  await perfect.form.next();
  await perfect.assertReachOut();

  return { perfect, amount };
}

test('Reach out shows the same number of engineers', mark(LABEL.smoke), async ({ session }) => {
  const { perfect, amount } = await openReachOut(session);

  await perfect.reachOut.assertVisible();
  await perfect.reachOut.assertCount(amount);
});

test('An empty greeting stays required', mark(LABEL.normalNegative), async ({ session }) => {
  const { perfect } = await openReachOut(session);

  await perfect.reachOut.submitEmpty();

  await perfect.reachOut.assertGreetingRequired();
});

test('Add to templates opens and closes the title', mark(LABEL.normalPositive), async ({ session }) => {
  const { perfect } = await openReachOut(session);

  await perfect.reachOut.assertTemplateClosed();
  await perfect.reachOut.setAddToTemplates(true);
  await perfect.reachOut.assertTemplateOpen();
  await perfect.reachOut.setAddToTemplates(false);
  await perfect.reachOut.assertTemplateClosed();
});

test.describe('greeting', () => {
  test.use({ users: ['recruiter'] });

  test('Sending a greeting message reaches matching engineers', mark(LABEL.smoke), async ({ session }) => {
    const { perfect, amount } = await openReachOut(session);
    const sent = await perfect.reachOut.sendGreeting({ message: GREETING });

    expect(sent.message).toBe(GREETING);
    expect(sent.candidateProfileIds).toHaveLength(amount);
    expect(sent.recruiterProfileId).toEqual(expect.any(Number));
  });

  test('Add to templates stores the greeting', mark(LABEL.normalPositive), async ({ session }) => {
    const { perfect } = await openReachOut(session);

    await perfect.reachOut.sendGreeting({ message: GREETING, title: TEMPLATE_TITLE });
    await ChatApi.withStorage(session.user.storageState, async (api) => {
      api.assertTemplateStored(await api.templates(), {
        title: TEMPLATE_TITLE,
        message: GREETING,
      });
    });
  });
});
