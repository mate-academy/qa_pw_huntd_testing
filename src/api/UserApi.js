import { expect } from "@playwright/test";

const SIGN_UP_MUTATION = `
  mutation signUp($email: String!, $password: String!, $repeatPassword: String!) {
    signUp(email: $email, password: $password, repeatPassword: $repeatPassword) {
      id
      email
    }
  }
`;

export class UserApi {
  constructor(request) {
    this.request = request;
  }

  async signUp({ email, password }) {
    const response = await this.request.post("/graphql", {
      data: {
        operationName: "signUp",
        query: SIGN_UP_MUTATION,
        variables: { email, password, repeatPassword: password },
      },
    });
    expect(response.ok()).toBeTruthy();

    const body = await response.json();
    expect(body.errors).toBeUndefined();
    return body.data.signUp;
  }
}
