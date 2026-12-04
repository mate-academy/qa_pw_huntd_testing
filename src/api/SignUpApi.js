import { expect } from '../common/helpers/pw';
import { BaseApi } from './BaseApi';
import { SIGN_UP } from './constants/queries/signUpQuery';

export class SignUpApi extends BaseApi {
  async signUp({ email, password, repeatPassword }) {
    return await this.step('Sign up', async () => {
      return await this.graphql(SIGN_UP, { email, password, repeatPassword });
    });
  }

  assertSignedUp({ status, body }, { email }) {
    this.assertSucceeded(status, body);
    expect(this.payloadOf(body, 'signUp').email).toBe(email);
  }

  assertRejected(body, validation) {
    super.assertRejected(body, 'signUp', validation);
  }
}
