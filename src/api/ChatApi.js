import { expect } from '../common/helpers/pw';
import { BaseApi } from './BaseApi';
import { USER_MESSAGE_TEMPLATES } from './constants/queries/chatQueries';

const RECRUITER_TEMPLATES = 'RECRUITER';

export class ChatApi extends BaseApi {
  async templates(messageType = RECRUITER_TEMPLATES) {
    return await this.step('Read message templates', async () => {
      return await this.graphql(USER_MESSAGE_TEMPLATES, { messageType });
    });
  }

  assertTemplateStored({ status, body }, { title, message }) {
    this.assertSucceeded(status, body);
    const templates = this.payloadOf(body, 'authUser').messageTemplates;

    expect(templates).toEqual(expect.arrayContaining([
      expect.objectContaining({
        messageTitle: title,
        messageBody: message,
      }),
    ]));
  }
}
