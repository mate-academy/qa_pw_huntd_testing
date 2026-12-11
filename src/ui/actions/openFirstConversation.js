import { ChatFacade } from '../facades/ChatFacade';

/** Написать первому кандидату и открыть этот чат. */
export async function openFirstConversation(session, message) {
  return new ChatFacade(session).openFirst(message);
}
