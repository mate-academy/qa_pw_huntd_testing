import { graphqlBody } from './graphqlRequest';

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
  return Boolean(graphqlBody(request)?.query?.includes('bulkSendMessage('));
}
