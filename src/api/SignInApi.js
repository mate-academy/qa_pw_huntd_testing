import { expect } from '../common/helpers/pw';
import { BaseApi } from './BaseApi';
import { SIGN_IN } from './constants/queries/signInQuery';

export class SignInApi extends BaseApi {
  async signIn({ email, password }) {
    return await this.step('Sign in', async () => {
      return await this.graphql(SIGN_IN, { email, password });
    });
  }

  assertSignedIn({ status, body }, { email, id }) {
    this.assertSucceeded(status, body);
    expect(this.payloadOf(body, 'signIn')).toEqual({ id, email });
  }

  assertRejected(body, validation) {
    super.assertRejected(body, 'signIn', validation);
  }

  assertInvalidCredentials(body) {
    expect(this.payloadOf(body, 'signIn')).toBeNull();
    expect(body.errors?.[0]?.message).toBe('login_invalid_credentials');
  }
}
