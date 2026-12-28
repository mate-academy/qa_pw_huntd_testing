import { test as base } from "@playwright/test";
import { SignInPage } from "../../src/ui/pages/auth/SignInPage";
import { SignUpPage } from "../../src/ui/pages/auth/SignUpPage";
import { UserBuilder } from "../../src/common/testData/builders/UserBuilder";
import { AuthFacade } from "../../src/ui/facades/AuthFacade";
import { ChooseProfilePage } from "../../src/ui/pages/profile/ChooseProfilePage";
import { ForgotPasswordPage } from "../../src/ui/pages/auth/ForgotPasswordPage";
import { ChatsPage } from "../../src/ui/pages/ChatsPage";
import { CandidateProfilePage } from "../../src/ui/pages/profile/CandidateProfilePage";
import { RecruiterProfilePage } from "../../src/ui/pages/profile/RecruiterProfilePage";
import { SettingsPage } from "../../src/ui/pages/profile/SettingsPage";
import { ProfileFacade } from "../../src/ui/facades/ProfileFacade";
import { PROFILE_DATA } from "../../src/ui/constants/candidateProfile";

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

  settingsPage: async ({ page }, use) => {
    await use(new SettingsPage(page));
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
    await authFacade.registerUserViaApi(user);
    await context.close();

    await use(user);
  },

  registeredCandidate: async ({ browser, baseURL }, use) => {
    const user = new UserBuilder().build();

    const context = await browser.newContext({ baseURL });
    const page = await context.newPage();
    await new AuthFacade(page).registerUserViaApi(user);
    await new ChooseProfilePage(page).chooseCandidate();
    await context.close();

    await use(user);
  },

  signedInUser: async ({ page }, use) => {
    const user = new UserBuilder().build();
    await new AuthFacade(page).registerUserViaApi(user);
    await use(user);
  },

  signedInRecruiter: async ({ page }, use) => {
    const user = new UserBuilder().build();
    await new AuthFacade(page).registerUserViaApi(user);
    await new ChooseProfilePage(page).chooseRecruiter();
    await use(user);
  },

  signedInCandidate: async ({ page }, use) => {
    const user = new UserBuilder().build();
    await new AuthFacade(page).registerUserViaApi(user);
    await new ChooseProfilePage(page).chooseCandidate();
    await use(user);
  },

  activeCandidate: async ({ page }, use) => {
    const user = new UserBuilder().build();
    await new AuthFacade(page).registerUserViaApi(user);
    await new ChooseProfilePage(page).chooseCandidate();
    await new ProfileFacade(page).completeCandidateProfile(PROFILE_DATA);
    await use(user);
  },

  candidateProfilePage: async ({ page }, use) => {
    const candidateProfilePage = new CandidateProfilePage(page);
    await use(candidateProfilePage);
  },

  recruiterProfilePage: async ({ page }, use) => {
    const recruiterProfilePage = new RecruiterProfilePage(page);
    await use(recruiterProfilePage);
  },

  profileFacade: async ({ page }, use) => {
    await use(new ProfileFacade(page));
  },
});
