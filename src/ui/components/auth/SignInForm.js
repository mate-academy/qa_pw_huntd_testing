import { AuthForm } from './AuthForm';
import { PAGES } from '../../constants/pageRoutes';
import { expect } from '@playwright/test';

export class SignInForm extends AuthForm {
  #submitButton;
  #forgotPasswordLink;
  #signUpLink;
  #wrongCredentialsError;
  #wrongEmailError;
  #emptyFieldError;

  constructor(page, userId = 0) {
    super(page, userId);

    this.#submitButton = page.getByRole('button', { name: /^sign in$/i });
    this.#forgotPasswordLink = page.getByRole('link', { name: 'Forgot password' });
    this.#signUpLink = page.getByText("Don't have an account?").getByRole('link', { name: /sign up/i });
    this.#wrongCredentialsError = this.errorMessage('Wrong credentials');
    this.#wrongEmailError = this.errorMessage('Wrong email');
    this.#emptyFieldError = this.errorMessage("This field can't be empty");
  }

  async submit() {
    await this.step('Submit sign in form', async () => {
      await this.#submitButton.click();
    });
  }

  async clickForgotPassword() {
    await this.step('Click Forgot password', async () => {
      await this.#forgotPasswordLink.click();
      await expect(this.page).toHaveURL(PAGES.forgotPassword);
    });
  }

  async clickSignUpLink() {
    await this.step('Click Sign up link', async () => {
      await this.#signUpLink.click();
      await expect(this.page).toHaveURL(PAGES.signUp);
    });
  }

  async assertWrongCredentials() {
    await this.step('Assert wrong credentials', async () => {
      await expect(this.#wrongCredentialsError).toBeVisible();
    });
  }

  async assertWrongEmail() {
    await this.step('Assert wrong email', async () => {
      await expect(this.#wrongEmailError).toBeVisible();
    });
  }

  async assertPasswordCannotBeEmpty() {
    await this.step('Assert password cannot be blank', async () => {
      await expect(this.#emptyFieldError).toBeVisible();
    });
  }

  async assertWrongCredentialsHidden() {
    await this.step('Assert wrong credentials error is hidden', async () => {
      await expect(this.#wrongCredentialsError).toBeHidden();
    });
  }

  async assertNoErrors() {
    await this.step('Assert sign in errors are hidden', async () => {
      await super.assertNoErrors();
      await expect(this.#wrongCredentialsError).toBeHidden();
    });
  }

  async assertVisible() {
    await this.step('Assert sign in form is visible', async () => {
      await super.assertVisible();
      await expect(this.#submitButton).toBeVisible();
      await expect(this.#forgotPasswordLink).toBeVisible();
      await expect(this.#signUpLink).toBeVisible();
    });
  }
}
