import { ChatFacade } from '../facades/ChatFacade';

// Write the first message to the first candidate in the list. The site does not allow writing to its own profile.
export async function messageFirstCandidate(session, message) {
  return new ChatFacade(session).messageFirst(message);
}

// Write the same message to the first candidates, who do not have a chat yet.
export async function messageCandidates(session, message, count) {
  return new ChatFacade(session).messageMany(message, count);
}
