import { graphqlBody } from './graphqlRequest';

export function isCategoryJobsRequest(keywords) {
  return (request) => {
    const body = graphqlBody(request);
    const sent = body?.variables?.options?.keywords;

    return Boolean(body?.query?.includes('vacancies('))
      && Array.isArray(sent)
      && sent.join(',') === keywords.join(',');
  };
}
