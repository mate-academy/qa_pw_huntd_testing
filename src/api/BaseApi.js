import { expect, testStep } from '../common/helpers/pw';
import { GraphqlClient } from './GraphqlClient';
import { SUCCESS_CODE } from './constants/responseCodes';
import { withStorage as openStorage } from './withStorage';

export class BaseApi {
  constructor(request, userId) {
    this.userId = userId;
    this.client = new GraphqlClient(request);
  }

  static async withStorage(storageState, run) {
    return openStorage(storageState, (context) => run(new this(context)));
  }

  async step(title, stepToRun) {
    return await testStep(title, stepToRun, this.userId);
  }

  async graphql(query, variables) {
    return await this.client.graphql(query, variables);
  }

  payloadOf(body, operation) {
    return body.data?.[operation] ?? null;
  }

  assertSucceeded(status, body) {
    expect(status).toBe(SUCCESS_CODE);
    expect(body.errors).toBeUndefined();
  }
}
