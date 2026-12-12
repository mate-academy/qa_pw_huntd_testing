import { expect, testStep } from '../common/helpers/pw';
import { GraphqlClient } from './GraphqlClient';
import { SUCCESS_CODE } from './constants/responseCodes';
import { withStorage as openStorage } from './withStorage';

const SESSION_COOKIE = 'x-token';

export class BaseApi {
  constructor(request, userId) {
    this.request = request;
    this.userId = userId;
    this.client = new GraphqlClient(request);
  }

  /**
   * Client with cookies from the already opened window.
   * The fixture request does not see these cookies.
   */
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

  validationOf(body) {
    const message = body.errors?.[0]?.message ?? '';

    try {
      return JSON.parse(message).validation ?? {};
    } catch {
      return {};
    }
  }

  assertSucceeded(status, body) {
    expect(status).toBe(SUCCESS_CODE);
    expect(body.errors).toBeUndefined();
  }

  async assertSessionToken() {
    const { cookies } = await this.request.storageState();
    const token = cookies.find((cookie) => cookie.name === SESSION_COOKIE)?.value;

    expect(token).toEqual(expect.any(String));
    expect(token).not.toHaveLength(0);
  }

  assertRejected(body, operation, validation) {
    expect(this.payloadOf(body, operation)).toBeNull();
    expect(this.validationOf(body)).toEqual(validation);
  }

  assertForbidden(body, operation) {
    expect(this.payloadOf(body, operation)).toBeNull();
    expect(body.errors?.[0]?.message).toBe('login_not_authorized');
    expect(body.errors?.[0]?.extensions?.code).toBe('FORBIDDEN');
  }
}
