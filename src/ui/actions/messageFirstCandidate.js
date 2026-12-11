import { ChatFacade } from '../facades/ChatFacade';

/** Написать первое сообщение первому кандидату в списке. Своему профилю сайт писать не даёт. */
export async function messageFirstCandidate(session, message) {
  return new ChatFacade(session).messageFirst(message);
}

/** Написать одно и то же сообщение первым кандидатам, у которых ещё нет чата. */
export async function messageCandidates(session, message, count) {
  return new ChatFacade(session).messageMany(message, count);
}
