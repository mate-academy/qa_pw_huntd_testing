import { ChatsPage } from '../pages/chats/ChatsPage';
import { messageFirstCandidate } from './messageFirstCandidate';

/** Написать первому кандидату и открыть этот чат. */
export async function openFirstConversation(session, message) {
  const name = await messageFirstCandidate(session, message);
  const chats = session.at(ChatsPage);

  await chats.open();
  await chats.all.openConversation(name);

  return { name, chats };
}
