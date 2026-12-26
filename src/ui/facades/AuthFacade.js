import { SignUpPage } from "../pages/auth/SignUpPage";
import { ChooseProfilePage } from "../pages/profile/ChooseProfilePage";
import { testStep } from "../../common/helpers/pw";

export class AuthFacade {
  constructor(page, userId = 0) {
    this.page = page;
    this.userId = userId;
    this.signUpPage = new SignUpPage(page, userId);
    this.chooseProfilePage = new ChooseProfilePage(page, userId);
  }

  async registerUser(user) {
    await testStep(
      "Register user",
      async () => {
        await this.signUpPage.open();
        await this.signUpPage.signUp(user);
        await this.chooseProfilePage.assertOpened();
      },
      this.userId,
    );
  }
}
