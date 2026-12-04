import { API } from '../apiRoutes';

const PERFECT_CANDIDATES_AMOUNT = 'perfectCandidatesAmount';

export function isFilteredAmountRequest(request) {
  if (request.url() !== API.graphql) {
    return false;
  }

  try {
    const body = JSON.parse(request.postData() || '');
    const where = body.variables?.where ?? {};

    // Пустой where — запрос страницы без фильтра. Его присылает загрузка, не смена фильтра.
    return body.operationName === PERFECT_CANDIDATES_AMOUNT && Object.keys(where).length > 0;
  } catch {
    return false;
  }
}
