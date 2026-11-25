import { request as apiRequest } from '@playwright/test';
import { expect, testStep } from '../common/helpers/pw';
import { GraphqlClient } from './GraphqlClient';
import { SUCCESS_CODE } from './constants/responceCodes';

const SESSION_COOKIE = 'x-token';

export class BaseApi {
  constructor(request, userId = 0) {
    this.request = request;
    this.userId = userId;
    this.client = new GraphqlClient(request);
  }

  /**
   * Клиент с cookie уже открытого окна.
   * Фикстура request этих cookie не видит.
   */
  static async withStorage(storageState, run) {
    const context = await apiRequest.newContext({ storageState });

    try {
      return await run(new this(context));
    } finally {
      await context.dispose();
    }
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

  expectSucceeded(status, body) {
    expect(status).toBe(SUCCESS_CODE);
    expect(body.errors).toBeUndefined();
  }

  async expectSessionToken() {
    const { cookies } = await this.request.storageState();
    const token = cookies.find((cookie) => cookie.name === SESSION_COOKIE)?.value;

    expect(token).toEqual(expect.any(String));
    expect(token).not.toHaveLength(0);
  }

  expectRejected(body, operation, validation) {
    expect(this.payloadOf(body, operation)).toBeNull();
    expect(this.validationOf(body)).toEqual(validation);
  }
}
