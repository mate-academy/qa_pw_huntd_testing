import { API } from '../apiRoutes';

/** Тело GraphQL-запроса или null, если это не наш /graphql. Query-параметр в URL не мешает. */
export function graphqlBody(request) {
  if (request.url().split('?')[0] !== API.graphql) {
    return null;
  }

  try {
    return JSON.parse(request.postData() || '');
  } catch {
    return null;
  }
}

export function queryIncludes(snippet) {
  return (request) => Boolean(graphqlBody(request)?.query?.includes(snippet));
}
