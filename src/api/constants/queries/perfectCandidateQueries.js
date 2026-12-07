import { graphqlBody } from './graphqlRequest';

const PERFECT_CANDIDATES_AMOUNT = 'perfectCandidatesAmount';

export function isFilteredAmountRequest(request) {
  const body = graphqlBody(request);
  const where = body?.variables?.where ?? {};

  // Пустой where — запрос страницы без фильтра. Его присылает загрузка, не смена фильтра.
  return body?.operationName === PERFECT_CANDIDATES_AMOUNT && Object.keys(where).length > 0;
}
