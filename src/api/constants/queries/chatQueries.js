import { API } from '../apiRoutes';

export const USER_MESSAGE_TEMPLATES = `
  query UserMessageTemplates($messageType: PrimaryProfile!) {
    authUser {
      messageTemplates(messageType: $messageType) {
        id
        messageTitle
        messageBody
      }
    }
  }
`;

export function isBulkGreetingRequest(request) {
  if (request.url() !== API.graphql) {
    return false;
  }

  try {
    const body = JSON.parse(request.postData() || '');

    return body.query?.includes('bulkSendMessage(');
  } catch {
    return false;
  }
}
