import { CandidatesPage } from '../pages/candidates/CandidatesPage';
import { ChatsPage } from '../pages/chats/ChatsPage';

// The facade: the list of candidates, the first message window and the chat page.
export class ChatFacade {
  #session;

  constructor(session) {
    this.#session = session;
  }

  // Write the first message to the first candidate in the list. The site does not allow writing to its own profile.
  async messageFirst(message) {
    const candidates = this.#session.at(CandidatesPage);

    await candidates.open();
    const name = await candidates.nameOfFirstChat();

    await candidates.openFirstChat();
    await candidates.connection.send(message);

    return name;
  }

  // Write the same message to the first candidates, who do not have a chat yet.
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

  // Write to the first candidate and open this chat.
  async openFirst(message) {
    const name = await this.messageFirst(message);
    const chats = this.#session.at(ChatsPage);

    await chats.open();
    await chats.all.openConversation(name);

    return { name, chats };
  }
}
