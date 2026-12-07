import { CandidatesPage } from '../pages/candidates/CandidatesPage';

/** Написать первое сообщение первому кандидату в списке. Своему профилю сайт писать не даёт. */
export async function messageFirstCandidate(session, message) {
  const candidates = session.at(CandidatesPage);

  await candidates.open();
  const name = await candidates.nameOfFirstChat();

  await candidates.openFirstChat();
  await candidates.connection.send(message);

  return name;
}

/** Написать одно и то же сообщение первым кандидатам, у которых ещё нет чата. */
export async function messageCandidates(session, message, count) {
  const candidates = session.at(CandidatesPage);

  await candidates.open();
  const names = [];

  for (let index = 0; index < count; index += 1) {
    names.push(await candidates.nameOfChat(index));
  }

  for (const name of names) {
    await candidates.openFirstChat();
    await candidates.connection.send(message);
    await candidates.assertStartChatGone(name);
  }

  return names;
}
