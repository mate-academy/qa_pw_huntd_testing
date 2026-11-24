import { expect } from '../common/helpers/pw';
import { BaseApi } from './BaseApi';

const SIGN_UP = `
  mutation signUp($email: String!, $password: String!, $repeatPassword: String!) {
    signUp(email: $email, password: $password, repeatPassword: $repeatPassword) {
      id
      email
    }
  }
`;

export class SignUpApi extends BaseApi {
  async signUp({ email, password, repeatPassword }) {
    return await this.step('Sign up', async () => {
      return await this.graphql(SIGN_UP, { email, password, repeatPassword });
    });
  }

  expectSignedUp({ status, body }, { email }) {
    this.expectSucceeded(status, body);
    expect(this.payloadOf(body, 'signUp').email).toBe(email);
  }

  expectRejected(body, validation) {
    super.expectRejected(body, 'signUp', validation);
  }
}
