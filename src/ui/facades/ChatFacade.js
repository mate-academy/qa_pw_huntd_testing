import { CandidatesPage } from '../pages/candidates/CandidatesPage';
import { ChatsPage } from '../pages/chats/ChatsPage';

/** Фасад: список кандидатов, окно первого письма и страница чатов. */
export class ChatFacade {
  #session;

  constructor(session) {
    this.#session = session;
  }

  /** Написать первое сообщение первому кандидату в списке. Своему профилю сайт писать не даёт. */
  async messageFirst(message) {
    const candidates = this.#session.at(CandidatesPage);

    await candidates.open();
    const name = await candidates.nameOfFirstChat();

    await candidates.openFirstChat();
    await candidates.connection.send(message);

    return name;
  }

  /** Написать одно и то же сообщение первым кандидатам, у которых ещё нет чата. */
  async messageMany(message, count) {
    const candidates = this.#session.at(CandidatesPage);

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

  /** Написать первому кандидату и открыть этот чат. */
  async openFirst(message) {
    const name = await this.messageFirst(message);
    const chats = this.#session.at(ChatsPage);

    await chats.open();
    await chats.all.openConversation(name);

    return { name, chats };
  }
}
