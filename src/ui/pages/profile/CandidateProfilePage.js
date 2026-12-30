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

  async assertExpectationsDisplayed() {
    await this.step('Assert "Expectations" step is displayed', async () => {
      await expect(
        this.page.getByText(/specializes only on Full-time jobs/i),
      ).toBeVisible();
      await expect(
        this.page.getByRole("button", { name: "Annual" }),
      ).toHaveClass(/ctive/);
      await expect(
        this.page.getByRole("button", { name: "Monthly" }),
      ).toBeVisible();
      await expect(
        this.page.getByRole("checkbox", { name: "Remote" }),
      ).toBeChecked();
      await expect(
        this.page.getByRole("checkbox", { name: "Office" }),
      ).not.toBeChecked();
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

  async assertWorkplaceFormDisplayed() {
    await this.step("Assert the job experience form is displayed", async () => {
      await expect(
        this.page.getByRole("textbox", { name: "Role" }),
      ).toBeVisible();
      await expect(
        this.page.getByRole("textbox", { name: "Company name" }),
      ).toBeVisible();
      await expect(
        this.page.getByRole("textbox", { name: "Year" }),
      ).toBeVisible();
      await expect(this.page.getByText(/working here/i)).toBeVisible();
      await expect(
        this.page.getByRole("textbox", { name: /Achievements/ }),
      ).toBeVisible();
      await expect(
        this.page.getByRole("button", { name: "Save", exact: true }),
      ).toBeVisible();
      await expect(
        this.page.getByRole("button", { name: "Cancel" }),
      ).toBeVisible();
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

  async assertFeedbackDetails() {
    await this.step("Assert the Feedback page elements", async () => {
      await expect(this.page).toHaveURL(PROFILE_URLS.feedback);
      await expect(
        this.page.getByText("Congrats, your Hunter profile is all set!"),
      ).toBeVisible();
      await expect(
        this.page.getByText(/How would you rate your experience/i),
      ).toBeVisible();
      await expect(
        this.page.getByText(
          /How can we make the profile creation process better/i,
        ),
      ).toBeVisible();
      await expect(
        this.page.getByRole("button", { name: "Send" }),
      ).toBeVisible();
      await expect(this.header.root.getByText(/In review/)).toBeVisible();
    });
  }

  async openPreview() {
    await this.step("Open the candidate profile preview", async () => {
      await this.page.goto("/profile-preview/candidate", {
        waitUntil: "domcontentloaded",
      });
    });
  }

  async assertContactsDisplayed() {
    await this.step(
      'Assert "Contact Information" page is displayed',
      async () => {
        await expect(
          this.page.getByRole("heading", { name: "Contact Information" }),
        ).toBeVisible();
        await expect(
          this.page.getByText(/can be viewed by a particular hiring manager/i),
        ).toBeVisible();
        await expect(
          this.page.getByRole("button", { name: "NFT avatar", exact: true }),
        ).toBeVisible();
        await expect(
          this.page.getByRole("button", { name: "Usual avatar", exact: true }),
        ).toBeVisible();
        await expect(
          this.page.getByRole("button", { name: /Choose NFT avatar/ }),
        ).toBeVisible();
        await expect(
          this.page.getByRole("textbox", {
            name: /Wallet address to receive free NFT/,
          }),
        ).toBeVisible();
        await expect(
          this.page.getByRole("textbox", { name: "First name" }),
        ).toBeVisible();
        await expect(
          this.page.getByRole("textbox", { name: "Last name" }),
        ).toBeVisible();
        await expect(this.page.getByText("CV file/PDF")).toBeVisible();
        await expect(this.page.getByText("Attach CV")).toBeVisible();
        await expect(
          this.page.getByRole("textbox", { name: "Linkedin (optional)" }),
        ).toBeVisible();
        await expect(
          this.page.getByRole("textbox", { name: "Behance (optional)" }),
        ).toBeVisible();
        await expect(
          this.page.getByRole("textbox", { name: "GitHub (optional)" }),
        ).toBeVisible();
        await expect(
          this.page.getByRole("button", { name: "Activate profile" }),
        ).toBeVisible();
        await expect(
          this.page.getByRole("button", { name: "Preview profile" }),
        ).toBeVisible();
      },
    );
  }

  async assertPreviewDisplayed(data, email) {
    await this.step("Assert the profile preview is displayed", async () => {
      await expect(
        this.page.getByRole("heading", { name: data.position, level: 1 }),
      ).toBeVisible();
      await expect(this.page.getByText("Ukraine, Lviv")).toBeVisible();
      await expect(this.page.getByText(data.experience).first()).toBeVisible();
      await expect(
        this.page.getByText(/\$200k \(\$16\.7k \/ month\)/),
      ).toBeVisible();
      await expect(
        this.page.getByText(data.englishLevel).first(),
      ).toBeVisible();

      await expect(this.page.getByText("In review").first()).toBeVisible();
      await expect(
        this.page.getByText(/Review takes up to 24 hours/i),
      ).toBeVisible();
      await expect(
        this.page.getByRole("link", { name: "Edit profile" }),
      ).toBeVisible();

      await expect(
        this.page.getByText("Achievements / Key results"),
      ).toBeVisible();
      await expect(this.page.getByText(data.achievements)).toBeVisible();
      await expect(this.page.getByText("Core technical skills")).toBeVisible();
      for (const skill of data.skills) {
        await expect(this.page.getByText(skill, { exact: true })).toBeVisible();
      }
      await expect(this.page.getByText("Considering roles")).toBeVisible();
      await expect(
        this.page.getByText(data.role, { exact: true }).first(),
      ).toBeVisible();
      await expect(this.page.getByText("Ready to work")).toBeVisible();
      await expect(this.page.getByText("Remotely")).toBeVisible();

      await expect(
        this.page.getByText(data.workplace.company, { exact: true }).first(),
      ).toBeVisible();
      await expect(
        this.page.getByText(data.workplace.role, { exact: true }).first(),
      ).toBeVisible();
      await expect(
        this.page.getByText(/Jan 2020 - current time/),
      ).toBeVisible();

      await expect(
        this.page.getByText(`${data.firstName} ${data.lastName}`, {
          exact: true,
        }),
      ).toBeVisible();
      await expect(this.page.getByRole("link", { name: email })).toBeVisible();
      await expect(
        this.page.getByRole("link", {
          name: /^https:\/\/huntd\.tech\/candidate\//,
        }),
      ).toBeVisible();
      await expect(
        this.page.getByRole("button", { name: "Copy profile link" }),
      ).toBeVisible();
    });
  }
}
