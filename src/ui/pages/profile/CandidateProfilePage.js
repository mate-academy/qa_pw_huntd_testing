import { expect } from "@playwright/test";
import { BasePage } from "../BasePage";
import { PROFILE_URLS } from "../../constants/candidateProfile";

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
    });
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
      const locationField = this.page.getByRole("textbox", {
        name: "Your location",
      });
      await expect(async () => {
        if (!(await locationField.isVisible())) {
          await this.page.reload({ waitUntil: "domcontentloaded" });
        }
        await expect(locationField).toBeVisible({ timeout: 15000 });
      }).toPass({ timeout: 60000 });

      const salaryField = this.page.getByRole("textbox", {
        name: /Desired base salary/,
      });
      await salaryField.click();
      await salaryField.pressSequentially(salary, { delay: 50 });
      await expect(salaryField).not.toHaveValue("");

      await this.chooseFromDropdown("Job experience", experience);
      await this.chooseFromDropdown("English level", englishLevel);

      const suggestion = this.page.locator(".pac-item").first();

      let detailsLoaded = false;
      const onResponse = (response) => {
        if (/GetPlaceDetails/.test(response.url())) {
          detailsLoaded = true;
        }
      };
      this.page.on("response", onResponse);

      try {
        await expect(async () => {
          const alreadySelected =
            detailsLoaded &&
            (await locationField.inputValue()) === location &&
            !(await suggestion.isVisible());
          if (alreadySelected) {
            return;
          }
          await locationField.fill("");
          await locationField.pressSequentially(location, { delay: 100 });
          await expect(suggestion).toBeVisible();
          await this.page.keyboard.press("ArrowDown");
          await this.page.keyboard.press("Enter");
          await expect(suggestion).toBeHidden({ timeout: 5000 });
          await expect(locationField).toHaveValue(location, { timeout: 5000 });
          await expect.poll(() => detailsLoaded, { timeout: 10000 }).toBe(true);
        }).toPass({ timeout: 45000 });
      } finally {
        this.page.off("response", onResponse);
      }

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

  async assertUrl(url) {
    await this.step("Assert the page URL", async () => {
      await expect(this.page).toHaveURL(url);
    });
  }

  async assertPositionValue(value) {
    await this.step(
      `Assert "Position" field has value "${value}"`,
      async () => {
        await expect(this.positionField).toHaveValue(value);
      },
    );
  }

  async assertErrors(messages) {
    await this.step("Assert validation messages are displayed", async () => {
      for (const message of messages) {
        await expect(
          this.page.getByText(message, { exact: true }),
        ).toBeVisible();
      }
    });
  }

  async assertDraftStatus() {
    await this.step('Assert "Draft" profile status in the header', async () => {
      await expect(this.header.root.getByText(/Draft/)).toBeVisible();
    });
  }

  async assertExperienceOptionsDisplayed() {
    await this.step(
      'Assert "Job experience" options are displayed',
      async () => {
        await expect(
          this.page.getByText("Job experience").first(),
        ).toBeVisible();
        await expect(
          this.page.getByRole("button", { name: /Upload from LinkedIn/i }),
        ).toBeVisible();
        await expect(
          this.page.getByRole("button", { name: "Add manually" }),
        ).toBeVisible();
      },
    );
  }

  async clickAddManually() {
    await this.step('Click "Add manually" button', async () => {
      await this.page.getByRole("button", { name: "Add manually" }).click();
    });
  }

  async assertWorkplaceAdded({ role, company, startYear }) {
    await this.step(
      "Assert the job experience is added to the list",
      async () => {
        await expect(
          this.page.getByText(company, { exact: true }),
        ).toBeVisible();
        await expect(this.page.getByText(role, { exact: true })).toBeVisible();
        await expect(this.page.getByText(new RegExp(startYear))).toBeVisible();
        await expect(
          this.page.getByText(
            /Company names and experience descriptions will be hidden/,
          ),
        ).toBeVisible();
      },
    );
  }

  async assertBioDisplayed() {
    await this.step('Assert "Bio" step is displayed', async () => {
      for (const link of [
        "Frontend Engineer",
        "Mobile Engineer",
        "Backend Engineer",
      ]) {
        await expect(this.page.getByRole("link", { name: link })).toBeVisible();
      }
      await expect(
        this.page.getByRole("textbox", { name: /Achievements/ }),
      ).toBeVisible();
      await expect(
        this.page.getByRole("textbox", { name: /Expectations from work/ }),
      ).toBeVisible();
    });
  }

  async openPreview() {
    await this.step("Open the candidate profile preview", async () => {
      await this.page.goto("/profile-preview/candidate", {
        waitUntil: "domcontentloaded",
      });
    });
  }

  async assertHeaderTextVisible(text, options = {}) {
    await this.step(`Assert "${text}" is visible in the header`, async () => {
      await expect(this.header.root.getByText(text, options)).toBeVisible();
    });
  }

  async assertProfileStepsVisible(steps) {
    await this.step("Assert profile steps are displayed", async () => {
      for (const step of steps) {
        await expect(
          this.page.getByText(step, { exact: true }).first(),
        ).toBeVisible();
      }
    });
  }

  async assertSalaryPeriodActive(name) {
    await this.step(`Assert "${name}" salary period is active`, async () => {
      await expect(this.page.getByRole("button", { name })).toHaveClass(
        /ctive/,
      );
    });
  }

  async assertCheckbox(name, checked) {
    await this.step(
      `Assert "${name}" checkbox is ${checked ? "checked" : "not checked"}`,
      async () => {
        const checkbox = this.page.getByRole("checkbox", { name });
        if (checked) {
          await expect(checkbox).toBeChecked();
        } else {
          await expect(checkbox).not.toBeChecked();
        }
      },
    );
  }

  async assertFirstStepDisplayed() {
    await this.step(
      'Assert "Profile information" step is displayed',
      async () => {
        await this.assertTitleVisible();
        await this.assertTextVisible(
          "Hiring managers filter engineers based on this information",
        );
        await this.assertProfileStepsVisible([
          "Role",
          "Expectations",
          "Experience",
          "Bio",
        ]);
        await this.assertTextboxVisible("Desired position");
        await this.assertTextboxVisible("Desired roles");
        await this.assertTextboxVisible(/Core technical skills/);
        await this.assertButtonVisible("Save and continue");
        await this.assertHeaderTextVisible("Profile", { exact: true });
      },
    );
  }

  async assertExpectationsDisplayed() {
    await this.step('Assert "Expectations" step is displayed', async () => {
      await this.assertTextVisible(/specializes only on Full-time jobs/i);
      await this.assertSalaryPeriodActive("Annual");
      await this.assertButtonVisible("Monthly");
      await this.assertCheckbox("Remote", true);
      await this.assertCheckbox("Office", false);
    });
  }

  async assertWorkplaceFormDisplayed() {
    await this.step("Assert the job experience form is displayed", async () => {
      await this.assertTextboxVisible("Role");
      await this.assertTextboxVisible("Company name");
      await this.assertTextboxVisible("Year");
      await this.assertTextVisible(/working here/i);
      await this.assertTextboxVisible(/Achievements/);
      await this.assertButtonVisible("Save", { exact: true });
      await this.assertButtonVisible("Cancel");
    });
  }

  async assertFeedbackDetails() {
    await this.step("Assert the Feedback page elements", async () => {
      await this.assertUrlMatches(PROFILE_URLS.feedback);
      await this.assertTextVisible("Congrats, your Hunter profile is all set!");
      await this.assertTextVisible(/How would you rate your experience/i);
      await this.assertTextVisible(
        /How can we make the profile creation process better/i,
      );
      await this.assertButtonVisible("Send");
      await this.assertHeaderTextVisible(/In review/);
    });
  }

  async assertContactsDisplayed() {
    await this.step(
      'Assert "Contact Information" page is displayed',
      async () => {
        await this.assertHeadingVisible("Contact Information");
        await this.assertTextVisible(
          /can be viewed by a particular hiring manager/i,
        );
        await this.assertButtonVisible("NFT avatar", { exact: true });
        await this.assertButtonVisible("Usual avatar", { exact: true });
        await this.assertButtonVisible(/Choose NFT avatar/);
        await this.assertTextboxVisible(/Wallet address to receive free NFT/);
        await this.assertTextboxVisible("First name");
        await this.assertTextboxVisible("Last name");
        await this.assertTextVisible("CV file/PDF");
        await this.assertTextVisible("Attach CV");
        await this.assertTextboxVisible("Linkedin (optional)");
        await this.assertTextboxVisible("Behance (optional)");
        await this.assertTextboxVisible("GitHub (optional)");
        await this.assertButtonVisible("Activate profile");
        await this.assertButtonVisible("Preview profile");
      },
    );
  }

  async assertPreviewSummary(data) {
    await this.step("Assert the profile summary in the preview", async () => {
      await this.assertHeadingVisible(data.position, { level: 1 });
      await this.assertTextVisible("Ukraine, Lviv");
      await this.assertTextVisible(data.experience);
      await this.assertTextVisible(/\$200k \(\$16\.7k \/ month\)/);
      await this.assertTextVisible(data.englishLevel);
    });
  }

  async assertPreviewStatus() {
    await this.step("Assert the review status in the preview", async () => {
      await this.assertTextVisible("In review");
      await this.assertTextVisible(/Review takes up to 24 hours/i);
      await this.assertLinkVisible("Edit profile");
    });
  }

  async assertPreviewSkillsAndRoles(data) {
    await this.step("Assert skills and roles in the preview", async () => {
      await this.assertTextVisible("Achievements / Key results");
      await this.assertTextVisible(data.achievements);
      await this.assertTextVisible("Core technical skills");
      for (const skill of data.skills) {
        await this.assertTextVisible(skill, { exact: true });
      }
      await this.assertTextVisible("Considering roles");
      await this.assertTextVisible(data.role, { exact: true });
      await this.assertTextVisible("Ready to work");
      await this.assertTextVisible("Remotely");
    });
  }

  async assertPreviewWorkplace(data) {
    await this.step("Assert the workplace in the preview", async () => {
      await this.assertTextVisible(data.workplace.company, { exact: true });
      await this.assertTextVisible(data.workplace.role, { exact: true });
      await this.assertTextVisible(/Jan 2020 - current time/);
    });
  }

  async assertPreviewContacts(data, email) {
    await this.step("Assert the contacts in the preview", async () => {
      await this.assertTextVisible(`${data.firstName} ${data.lastName}`, {
        exact: true,
      });
      await this.assertLinkVisible(email);
      await this.assertLinkVisible(/^https:\/\/huntd\.tech\/candidate\//);
      await this.assertButtonVisible("Copy profile link");
    });
  }

  async assertPreviewDisplayed(data, email) {
    await this.step("Assert the profile preview is displayed", async () => {
      await this.assertPreviewSummary(data);
      await this.assertPreviewStatus();
      await this.assertPreviewSkillsAndRoles(data);
      await this.assertPreviewWorkplace(data);
      await this.assertPreviewContacts(data, email);
    });
  }
}
