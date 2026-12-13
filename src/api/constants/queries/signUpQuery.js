export const SIGN_UP = `
  mutation signUp($email: String!, $password: String!, $repeatPassword: String!) {
    signUp(email: $email, password: $password, repeatPassword: $repeatPassword) {
      id
      email
    }
  }
`;