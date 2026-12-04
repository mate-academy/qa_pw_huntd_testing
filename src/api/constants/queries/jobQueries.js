import { API } from '../apiRoutes';

export function isCategoryJobsRequest(keywords) {
  return (request) => {
    if (request.url() !== API.graphql) {
      return false;
    }

    try {
      const body = JSON.parse(request.postData() || '');
      const sent = body.variables?.options?.keywords;

      return body.query?.includes('vacancies(')
        && Array.isArray(sent)
        && sent.join(',') === keywords.join(',');
    } catch {
      return false;
    }
  };
}
