import { Logger } from '../common/logger/Logger';
import { API } from './constants/apiRoutes';

const SECRET_KEYS = ['password', 'repeatPassword'];

export class GraphqlClient {
  constructor(request) {
    this.request = request;
    this.logger = new Logger(process.env.LOG_LEVEL);
  }

  async graphql(query, variables) {
    this.logger.requestLog('POST', API.graphql, {
      query,
      variables: this.#variablesForLog(variables),
    });

    const response = await this.request.post(API.graphql, {
      data: { query, variables },
    });
    const raw = await response.text();
    let body;

    try {
      body = JSON.parse(raw);
    } catch {
      throw new Error(
        `GraphQL response is not JSON (status ${response.status()}): ${raw.slice(0, 300)}`,
      );
    }

    this.logger.responseLog('POST', API.graphql, body, response.status());

    return {
      status: response.status(),
      body,
    };
  }

  #variablesForLog(variables) {
    if (!variables) {
      return variables;
    }

    return Object.fromEntries(
      Object.entries(variables).map(([key, value]) => [
        key,
        SECRET_KEYS.includes(key) ? '***' : value,
      ]),
    );
  }
}
