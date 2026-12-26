import { test as base } from "@playwright/test";
import { SignInPage } from "../../src/ui/pages/auth/SignInPage";
import { SignUpPage } from "../../src/ui/pages/auth/SignUpPage";
import { UserBuilder } from "../../src/common/testData/builders/UserBuilder";
import { AuthFacade } from "../../src/ui/facades/AuthFacade";
import { ChooseProfilePage } from "../../src/ui/pages/ChooseProfilePage";
import { ForgotPasswordPage } from "../../src/ui/pages/auth/ForgotPasswordPage";
import { ChatsPage } from "../../src/ui/pages/ChatsPage";

export const test = base.extend({
  signInPage: async ({ page }, use) => {
    const signInPage = new SignInPage(page);
    await use(signInPage);
  },

  signUpPage: async ({ page }, use) => {
    const signUpPage = new SignUpPage(page);
    await use(signUpPage);
  },

  chooseProfilePage: async ({ page }, use) => {
    const chooseProfilePage = new ChooseProfilePage(page);
    await use(chooseProfilePage);
  },

  chatsPage: async ({ page }, use) => {
    const chatsPage = new ChatsPage(page);
    await use(chatsPage);
  },

  forgotPasswordPage: async ({ page }, use) => {
    const forgotPasswordPage = new ForgotPasswordPage(page);
    await use(forgotPasswordPage);
  },

  registeredUser: async ({ browser, baseURL }, use) => {
    const user = new UserBuilder().build();

    const context = await browser.newContext({ baseURL });
    const page = await context.newPage();
    const authFacade = new AuthFacade(page);
    await authFacade.registerUser(user);
    await context.close();

    await use(user);
  },

  signedInUser: async ({ page }, use) => {
    const user = new UserBuilder().build();
    await new AuthFacade(page).registerUser(user);
    await use(user);
  },

  signedInRecruiter: async ({ page }, use) => {
    const user = new UserBuilder().build();
    await new AuthFacade(page).registerUser(user);
    await new ChooseProfilePage(page).chooseRecruiter();
    await use(user);
  },

  signedInCandidate: async ({ page }, use) => {
    const user = new UserBuilder().build();
    await new AuthFacade(page).registerUser(user);
    await new ChooseProfilePage(page).chooseCandidate();
    await use(user);
  },
});
