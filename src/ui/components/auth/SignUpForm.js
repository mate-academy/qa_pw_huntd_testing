import { AuthForm } from './AuthForm';
import { PAGES } from '../../constants/pageRoutes';
import { expect } from '@playwright/test';

export class SignUpForm extends AuthForm {
  #repeatPasswordInput;
  #repeatPasswordToggle;
  #submitButton;
  #signInLink;
  #passwordsDoNotMatchError;
  #repeatPasswordRequiredError;
  #wrongEmailError;
  #emptyFieldError;
  #emailTakenError;

  constructor(page, userId = 0) {
    super(page, userId);

    this.#repeatPasswordInput = page.getByRole('textbox', { name: 'Repeat password', exact: true });
    this.#repeatPasswordToggle = page.getByRole('checkbox', { name: 'Toggle' }).nth(1);
    this.#submitButton = page.getByRole('button', { name: /^create account$/i });
    this.#signInLink = page.getByText('Already have an account?').getByRole('link', { name: /^sign in$/i });
    this.#passwordsDoNotMatchError = this.errorMessage('Please make sure your passwords match');
    this.#repeatPasswordRequiredError = this.errorMessage('Please repeat your password');
    this.#wrongEmailError = this.errorMessage('Wrong email');
    this.#emptyFieldError = this.errorMessage("This field can't be empty");
    this.#emailTakenError = this.errorMessage('Email is already taken.');
  }

  async fillRepeatPassword(password) {
    await this.step('Fill repeat password', async () => {
      await this.#repeatPasswordInput.fill(password);
    });
  }

  async toggleRepeatPasswordVisibility() {
    await this.step('Show repeat password', async () => {
      await this.#repeatPasswordToggle.click({ force: true });
      await expect(this.#repeatPasswordInput).toHaveAttribute('type', 'text');
    });
  }

  async hideRepeatPassword() {
    await this.step('Hide repeat password', async () => {
      await this.#repeatPasswordToggle.click({ force: true });
      await expect(this.#repeatPasswordInput).toHaveAttribute('type', 'password');
    });
  }

  async assertRepeatPasswordHidden() {
    await this.step('Assert repeat password is hidden', async () => {
      await expect(this.#repeatPasswordInput).toHaveAttribute('type', 'password');
    });
  }

  async submit() {
    await this.step('Submit sign up form', async () => {
      await this.#submitButton.click();
    });
  }

  async clickSignInLink() {
    await this.step('Click Sign in link', async () => {
      await this.#signInLink.click();
      await expect(this.page).toHaveURL(PAGES.signIn);
    });
  }

  async assertPasswordsDoNotMatch() {
    await this.step('Assert passwords do not match', async () => {
      await expect(this.#passwordsDoNotMatchError).toBeVisible();
    });
  }

  async assertRepeatPasswordRequired() {
    await this.step('Assert repeat password is required', async () => {
      await expect(this.#repeatPasswordRequiredError).toBeVisible();
    });
  }

  async assertWrongEmail() {
    await this.step('Assert wrong email', async () => {
      await expect(this.#wrongEmailError).toBeVisible();
    });
  }

  async assertPasswordsCannotBeEmpty() {
    await this.step('Assert password fields cannot be blank', async () => {
      await expect(this.#emptyFieldError).toHaveCount(2);
    });
  }

  async assertEmailAlreadyTaken() {
    await this.step('Assert email is already taken', async () => {
      await expect(this.#emailTakenError).toBeVisible();
    });
  }

  async assertPasswordsDoNotMatchHidden() {
    await this.step('Assert passwords mismatch error is hidden', async () => {
      await expect(this.#passwordsDoNotMatchError).toBeHidden();
    });
  }

  async assertRepeatPasswordRequiredHidden() {
    await this.step('Assert repeat password error is hidden', async () => {
      await expect(this.#repeatPasswordRequiredError).toBeHidden();
    });
  }

  async assertWrongEmailHidden() {
    await this.step('Assert wrong email error is hidden', async () => {
      await expect(this.#wrongEmailError).toBeHidden();
    });
  }

  async assertNoErrors() {
    await this.step('Assert sign up errors are hidden', async () => {
      await super.assertNoErrors();
      await expect(this.#passwordsDoNotMatchError).toBeHidden();
      await expect(this.#repeatPasswordRequiredError).toBeHidden();
      await expect(this.#wrongEmailError).toBeHidden();
    });
  }

  async assertVisible() {
    await this.step('Assert sign up form is visible', async () => {
      await super.assertVisible();
      await expect(this.#repeatPasswordInput).toBeVisible();
      await expect(this.#submitButton).toBeVisible();
      await expect(this.#signInLink).toBeVisible();
    });
  }
}
