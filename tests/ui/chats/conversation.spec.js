import { LABEL, mark, test } from '../../_fixtures/index';
import { messageCandidates } from '../../../src/ui/actions/messageFirstCandidate';
import { openFirstConversation } from '../../../src/ui/actions/openFirstConversation';
import { CandidatesPage } from '../../../src/ui/pages/candidates/CandidatesPage';
import { CandidatePublicPage } from '../../../src/ui/pages/candidates/CandidatePublicPage';
import { CandidatePreviewPage } from '../../../src/ui/pages/profile/CandidatePreviewPage';
import { ChatsPage } from '../../../src/ui/pages/chats/ChatsPage';
import { SignInPage } from '../../../src/ui/pages/auth/SignInPage';
import { RecruiterPreviewPage } from '../../../src/ui/pages/profile/RecruiterPreviewPage';
import { CHAT_REPLY, CONNECTION_MESSAGE } from '../../../src/common/testData/chat';

// A recruiter cannot message their own candidate: the request accepts only an active profile.
// The message goes to the first candidate in the list.
test.describe.configure({ timeout: 120_000 });

test.describe('recruiter', () => {
  test.use({ users: ['recruiter'] });

  test('An empty connection message stays required', mark(LABEL.normalNegative), async ({ session }) => {
    const candidates = session.at(CandidatesPage);

    await candidates.open();
    await candidates.openFirstChat();
    await candidates.connection.assertMessageRequired();
  });

  test('A connection message appears in the new chat', mark(LABEL.smoke), async ({ session }) => {
    const { chats } = await openFirstConversation(session, CONNECTION_MESSAGE);

    await chats.assertMessage(CONNECTION_MESSAGE);
  });

  test('A recruiter can reply in the chat', mark(LABEL.normalPositive), async ({ session }) => {
    const { chats } = await openFirstConversation(session, CONNECTION_MESSAGE);

    await chats.reply(CHAT_REPLY);
    await chats.assertMessage(CHAT_REPLY);
  });

  test('A recruiter can archive a chat', mark(LABEL.smoke), async ({ session }) => {
    const { name, chats } = await openFirstConversation(session, CONNECTION_MESSAGE);

    await chats.all.archive(name);
    await chats.all.assertConversationHidden(name);
    await chats.archive.assertConversation(name);
  });

  test('An archived chat comes back with its message', mark(LABEL.normalPositive), async ({ session }) => {
    const { name, chats } = await openFirstConversation(session, CONNECTION_MESSAGE);

    await chats.all.archive(name);
    await chats.archive.unarchive(name);
    await chats.all.openConversation(name);
    await chats.assertMessage(CONNECTION_MESSAGE);
  });

  test('A recruiter can delete a chat', mark(LABEL.smoke), async ({ session }) => {
    const { name, chats } = await openFirstConversation(session, CONNECTION_MESSAGE);

    await chats.all.delete(name);
    await chats.all.assertConversationHidden(name);
  });

  test('A chat stays available after signing in again', mark(LABEL.smoke), async ({ session }) => {
    const { name, chats } = await openFirstConversation(session, CONNECTION_MESSAGE);

    await chats.reply(CHAT_REPLY);
    await chats.header.signOut();
    await session.at(SignInPage).signIn(session.user);
    await session.at(RecruiterPreviewPage).assertOpened();

    await chats.open();
    await chats.all.assertConversation(name);
    await chats.all.openConversation(name);
    await chats.assertMessage(CONNECTION_MESSAGE);
    await chats.assertMessage(CHAT_REPLY);
  });

  test('An open chat opens the candidate profile', mark(LABEL.normalPositive), async ({ session }) => {
    const { name, chats } = await openFirstConversation(session, CONNECTION_MESSAGE);

    await chats.openCandidateProfile(name);
    await session.at(CandidatePublicPage).assertProfile(name);
  });

  test('Send message on the candidate page opens the existing chat', mark(LABEL.normalPositive), async ({
    session,
  }) => {
    const { name, chats } = await openFirstConversation(session, CONNECTION_MESSAGE);

    await chats.openCandidateProfile(name);

    const chat = await session.at(CandidatePublicPage).openExistingChat();

    await new ChatsPage(chat).assertMessage(CONNECTION_MESSAGE);
  });

  test('A chat stays in the list after leaving chats', mark(LABEL.normalPositive), async ({ session }) => {
    const { name, chats } = await openFirstConversation(session, CONNECTION_MESSAGE);

    await chats.header.clickJobsLink();
    await chats.open();
    await chats.all.assertConversation(name);
    await chats.all.openConversation(name);
    await chats.assertMessage(CONNECTION_MESSAGE);
  });

  test('A message shows the time it was sent', mark(LABEL.normalPositive), async ({ session }) => {
    const { chats } = await openFirstConversation(session, CONNECTION_MESSAGE);

    await chats.assertMessageSentNow(CONNECTION_MESSAGE);
  });

  test('A recruiter can hire a candidate', mark(LABEL.normalPositive), async ({ session }) => {
    const { chats } = await openFirstConversation(session, CONNECTION_MESSAGE);

    await chats.hireCandidate();
  });

  test('A recruiter can reject a candidate', mark(LABEL.normalPositive), async ({ session }) => {
    const { chats } = await openFirstConversation(session, CONNECTION_MESSAGE);

    await chats.rejectCandidate();
  });

  test('All chats lists every conversation', mark(LABEL.normalPositive), async ({ session }) => {
    const names = await messageCandidates(session, CONNECTION_MESSAGE, 2);
    const chats = session.at(ChatsPage);

    await chats.open();
    await chats.all.assertConversations(names);
  });

  test('Archive lists every archived conversation', mark(LABEL.normalPositive), async ({ session }) => {
    const names = await messageCandidates(session, CONNECTION_MESSAGE, 2);
    const chats = session.at(ChatsPage);

    await chats.open();

    for (const name of names) {
      await chats.all.archive(name);
    }

    await chats.archive.assertConversations(names);
    await chats.all.assertConversations([]);
  });

  test('Send message on a candidate profile creates the chat', mark(LABEL.normalPositive), async ({
    session,
  }) => {
    const candidates = session.at(CandidatesPage);

    await candidates.open();
    const name = await candidates.nameOfFirstChat();
    const profile = await candidates.openFirstProfile();

    await new CandidatePublicPage(profile).send(CONNECTION_MESSAGE);
    await profile.close();

    const chats = session.at(ChatsPage);

    await chats.open();
    await chats.all.openConversation(name);
    await chats.assertMessage(CONNECTION_MESSAGE);
  });
});

test.describe('candidate-recruiter', () => {
  test.use({ users: ['candidateRecruiter'] });

  test('A candidate-recruiter user cannot message themselves', mark(LABEL.normalNegative), async ({
    session,
  }) => {
    const preview = session.at(CandidatePreviewPage);

    await preview.open();
    await preview.openPublicLink();
    await session.at(CandidatePublicPage).assertMessagingClosed();
  });
});
