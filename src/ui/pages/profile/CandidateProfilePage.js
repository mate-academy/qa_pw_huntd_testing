import { expect } from "@playwright/test";
import { BasePage } from "../BasePage";

export class CandidateProfilePage extends BasePage {
  _url = "/profile/candidate";
  _title = "Profile information";

  get title() {
    return this.page.getByRole("heading", { name: this.titleText() }).first();
  }

  get positionField() {
    return this.page.getByRole("textbox", { name: "Desired position" });
  }

  async changePosition(value) {
    await this.step(`Change "Desired position" to "${value}"`, async () => {
      await this.positionField.fill(value);
    });
  }

  async clickSaveChanges() {
    await this.step("Save the profile changes", async () => {
      const saved = this.page.waitForResponse(
        (response) =>
          response.url().includes("/graphql") &&
          response.request().postData()?.includes("updateCandidateProfile"),
      );
      await this.page
        .getByRole("button", {
          name: /save changes|save and continue|update profile/i,
        })
        .first()
        .click();
      const response = await saved;
      expect(response.ok()).toBeTruthy();
      console.log(await response.text());
    });
  }

  async assertFirstStepDisplayed() {
    await this.step(
      'Assert "Profile information" step is displayed',
      async () => {
        await this.assertTitleVisible();
        await expect(
          this.page.getByText(
            "Hiring managers filter engineers based on this information",
          ),
        ).toBeVisible();

        for (const step of ["Role", "Expectations", "Experience", "Bio"]) {
          await expect(
            this.page.getByText(step, { exact: true }).first(),
          ).toBeVisible();
        }

        await expect(
          this.page.getByRole("textbox", { name: "Desired position" }),
        ).toBeVisible();

        await expect(
          this.page.getByRole("textbox", { name: "Desired roles" }),
        ).toBeVisible();

        await expect(
          this.page.getByRole("textbox", { name: /Core technical skills/ }),
        ).toBeVisible();

        await expect(
          this.page.getByRole("button", { name: "Save and continue" }),
        ).toBeVisible();
        await expect(
          this.header.root.getByText("Profile", { exact: true }),
        ).toBeVisible();
      },
    );
  }

  get saveAndContinueButton() {
    return this.page.getByRole("button", { name: "Save and continue" });
  }

  get options() {
    return this.page.locator(".select__option");
  }

  async chooseFromDropdown(placeholder, optionText) {
    const control = this.page
      .locator(".select__control")
      .filter({ hasText: placeholder });
    await control.locator("input").focus();
    await this.page.keyboard.press("ArrowDown");
    await this.options.filter({ hasText: optionText }).first().click();
  }

  async clickSaveAndContinue(nextUrl) {
    await this.step('Click "Save and continue" button', async () => {
      if (!nextUrl) {
        await this.saveAndContinueButton.click();
        return;
      }
      await expect(async () => {
        await this.saveAndContinueButton.click();
        await expect(this.page).toHaveURL(nextUrl, { timeout: 5000 });
      }).toPass({ timeout: 30000 });
    });
  }

  async fillRoleStep({ position, role, skills }) {
    await this.step('Fill the "Role" step', async () => {
      await this.page
        .getByRole("textbox", { name: "Desired position" })
        .fill(position);
      await this.chooseFromDropdown("Select roles", role);
      const skillsField = this.page.getByRole("textbox", {
        name: /Core technical skills/,
      });
      for (const skill of skills) {
        await skillsField.fill(skill);
        await this.options.filter({ hasText: skill }).first().click();
      }
    });
  }

  async fillExpectationsStep({ salary, experience, englishLevel, location }) {
    await this.step('Fill the "Expectations" step', async () => {
      const salaryField = this.page.getByRole("textbox", {
        name: /Desired base salary/,
      });
      await salaryField.click();
      await salaryField.pressSequentially(salary, { delay: 50 });
      await expect(salaryField).not.toHaveValue("");

      await this.chooseFromDropdown("Job experience", experience);
      await this.chooseFromDropdown("English level", englishLevel);

      const locationField = this.page.getByRole("textbox", {
        name: "Your location",
      });
      await expect(async () => {
        await locationField.fill("");
        await locationField.pressSequentially(location, { delay: 100 });
        await expect(this.page.locator(".pac-item").first()).toBeVisible();

        const placeDetails = this.page.waitForResponse(/GetPlaceDetails/, {
          timeout: 5000,
        });
        await this.page.keyboard.press("ArrowDown");
        await this.page.keyboard.press("Enter");
        await placeDetails;
      }).toPass({ timeout: 40000 });

      await this.page.keyboard.press("Tab");
      await expect(this.page.getByText("Location is required")).toHaveCount(0);
    });
  }

  async addWorkplaceManually({ role, company, startMonth, startYear }) {
    await this.step("Add job experience manually", async () => {
      await this.page.getByRole("button", { name: "Add manually" }).click();
      await this.page.getByRole("textbox", { name: "Role" }).fill(role);
      await this.page
        .getByRole("textbox", { name: "Company name" })
        .fill(company);
      await this.chooseFromDropdown("Month", new RegExp(`^${startMonth}`));

      const yearField = this.page.getByRole("textbox", { name: "Year" });
      await yearField.click();
      await yearField.pressSequentially(startYear, { delay: 50 });
      await this.options
        .filter({ hasText: startYear })
        .first()
        .click({ timeout: 2000 })
        .catch(() => {});

      await this.page.getByText(/working here/i).click();
      await this.page
        .getByRole("button", { name: "Save", exact: true })
        .click();
    });
  }

  async fillBioStep({ achievements }) {
    await this.step('Fill the "Bio" step', async () => {
      await this.page
        .getByRole("textbox", { name: /Achievements/ })
        .fill(achievements);
    });
  }

  async fillContacts({ firstName, lastName }) {
    await this.step("Fill the contact information", async () => {
      await this.page
        .getByRole("textbox", { name: "First name" })
        .fill(firstName);
      await this.page
        .getByRole("textbox", { name: "Last name" })
        .fill(lastName);
    });
  }

  async clickActivateProfile() {
    await this.step('Click "Activate profile" button', async () => {
      await this.page.getByRole("button", { name: "Activate profile" }).click();
    });
  }

  async assertFeedbackPage() {
    await this.step("Assert the Feedback page is displayed", async () => {
      await expect(this.page).toHaveURL(
        /\/profile\/feedback\?preview=candidate/,
      );
      await expect(
        this.page.getByText("Congrats, your Hunter profile is all set!"),
      ).toBeVisible();
    });
  }
}
