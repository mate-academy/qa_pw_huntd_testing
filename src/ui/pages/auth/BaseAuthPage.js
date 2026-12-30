import { BasePage } from "../BasePage";
import { InputField } from "../../components/form/InputField";
import { PasswordField } from "../../components/form/PasswordField";

export class BaseAuthPage extends BasePage {
  _submitText;

  constructor(page, userId = 0) {
    super(page, userId);

    this.emailField = new InputField(
      page,
      this._fieldRoot("email"),
      "Email",
      userId,
    );

    this.passwordField = new PasswordField(
      page,
      this._fieldRoot("password"),
      "Password",
      userId,
    );
  }

  _fieldRoot(id) {
    return this.page
      .locator("div")
      .filter({ has: this.page.locator(`label[for="${id}"]`) })
      .filter({ has: this.page.locator(`#${id}`) })
      .last();
  }

  submitButtonText() {
    if (this._submitText) {
      return this._submitText;
    } else {
      throw new Error(`The property '_submitText' must be implemented`);
    }
  }

  get submitButton() {
    return this.page.getByRole("button", {
      name: this.submitButtonText(),
      exact: true,
    });
  }

  async clickSubmit() {
    await this.step(`Click "${this.submitButtonText()}" button`, async () => {
      await this.submitButton.click();
    });
  }
}
