import { ChatFacade } from '../facades/ChatFacade';

// Write the first message to the first candidate and open this chat.
export async function openFirstConversation(session, message) {
  return new ChatFacade(session).openFirst(message);
}
