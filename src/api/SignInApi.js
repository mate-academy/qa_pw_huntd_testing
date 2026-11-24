import { expect } from '../common/helpers/pw';
import { BaseApi } from './BaseApi';

const SIGN_IN = `
  mutation signIn($email: String!, $password: String!) {
    signIn(email: $email, password: $password) {
      id
      email
    }
  }
`;

export class SignInApi extends BaseApi {
  async signIn({ email, password }) {
    return await this.step('Sign in', async () => {
      return await this.graphql(SIGN_IN, { email, password });
    });
  }

  expectSignedIn({ status, body }, { email, id }) {
    this.expectSucceeded(status, body);
    expect(this.payloadOf(body, 'signIn')).toEqual({ id, email });
  }

  expectRejected(body, validation) {
    super.expectRejected(body, 'signIn', validation);
  }

  expectInvalidCredentials(body) {
    expect(this.payloadOf(body, 'signIn')).toBeNull();
    expect(body.errors?.[0]?.message).toBe('login_invalid_credentials');
  }
}
