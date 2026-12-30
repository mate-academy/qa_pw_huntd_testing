import { expect } from "@playwright/test";
import { BasePage } from "../BasePage";
import { CandidateFiltersComponent } from "../../components/candidates/CandidateFiltersComponent";

export class RecruiterProfilePage extends BasePage {
  _url = "/profile/recruiter";
  _title = "Company details";

  constructor(page, userId = 0) {
    super(page, userId);
    this.filters = new CandidateFiltersComponent(page, userId);
  }

  get title() {
    return this.page.getByRole("heading", { name: this.titleText() }).first();
  }

  get nextButton() {
    return this.page.getByRole("button", { name: "Next", exact: true });
  }

  get matchingCounter() {
    return this.page.getByText(/\d+ matching engineers? found/i);
  }

  async assertFirstStepDisplayed() {
    await this.step('Assert "Company details" step is displayed', async () => {
      await this.assertTitleVisible();
      await expect(this.page.getByText("Not filled")).toBeVisible();

      for (const field of ["My role", "Company"]) {
        await expect(
          this.page.getByText(field, { exact: true }).first(),
        ).toBeVisible();
      }
      await expect(
        this.page.getByRole("button", { name: "Save and continue" }),
      ).toBeVisible();
      await expect(
        this.header.root.getByText("Profile", { exact: true }),
      ).toBeVisible();
    });
  }

  async fillCompanyDetails({ role, company }) {
    await this.step('Fill the "Company details" step', async () => {
      await this.page
        .getByRole("textbox", { name: "My role", exact: true })
        .fill(role);
      await this.page
        .getByRole("textbox", { name: "Company", exact: true })
        .fill(company);
    });
  }

  async fillContacts({ firstName, lastName }) {
    await this.step('Fill the "Contact Information" step', async () => {
      await this.page
        .getByRole("textbox", { name: "First name" })
        .fill(firstName);
      await this.page
        .getByRole("textbox", { name: "Last name" })
        .fill(lastName);
    });
  }

  async clickSaveAndContinue(nextUrl) {
    await this.step('Click "Save and continue" button', async () => {
      await this.page
        .getByRole("button", { name: "Save and continue" })
        .click();
      if (nextUrl) {
        await expect(this.page).toHaveURL(nextUrl, { timeout: 30000 });
      }
    });
  }

  async assertUrl(url, timeout) {
    await this.step("Assert the page URL", async () => {
      await expect(this.page).toHaveURL(url, { timeout });
    });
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

  async assertNextActive(active) {
    await this.step(
      `Assert "Next" button is ${active ? "active" : "inactive"}`,
      async () => {
        if (active) {
          await expect(this.nextButton).toBeEnabled();
        } else {
          await expect(this.nextButton).toBeDisabled();
        }
      },
    );
  }

  async selectRole(role) {
    await this.step(`Select "${role}" in the "Role" field`, async () => {
      await this.filters.selectOption("specializations", role);
    });
  }

  async assertMatchingCounter(shown) {
    await this.step(
      `Assert the matching engineers counter is ${shown ? "shown" : "hidden"}`,
      async () => {
        if (shown) {
          await expect(this.matchingCounter).toBeVisible();
        } else {
          await expect(this.matchingCounter).toHaveCount(0);
        }
      },
    );
  }

  async clickNext() {
    await this.step('Click "Next" button', async () => {
      await this.nextButton.click();
    });
  }

  async openPerfectCandidate() {
    await this.step(
      'Open the "Let\'s find your first engineers!" page',
      async () => {
        await this.page.goto("/profile/perfect-candidate", {
          waitUntil: "domcontentloaded",
        });
      },
    );
  }

  async assertContactsDisplayed() {
    await this.step(
      'Assert "Contact Information" page is displayed',
      async () => {
        await this.assertHeadingVisible("Contact Information");
        await this.assertTextVisible(
          /can be viewed by a particular hiring manager/i,
        );
        await this.assertTextVisible("Upload your photo");
        await this.assertTextboxVisible(/Wallet address to receive free NFT/);
        await this.assertTextboxVisible("First name");
        await this.assertTextboxVisible("Last name");
        await this.assertTextboxVisible("Linkedin (optional)");
        await this.assertButtonVisible("Save and continue");
      },
    );
  }

  async assertPerfectCandidateIntro() {
    await this.step(
      'Assert "Let\'s find your first engineers!" intro',
      async () => {
        await this.assertHeadingVisible(/Let.s find your first engineers!/);
        await this.assertTextVisible(
          /Describe your perfect engineer using filters below/i,
        );
      },
    );
  }

  async assertFiltersPanelVisible() {
    await this.step("Assert the filters panel is visible", async () => {
      await expect(this.filters.root).toBeVisible();
    });
  }

  async assertSwitcherVisible(name) {
    await this.step(`Assert "${name}" switch is visible`, async () => {
      await expect(this.filters.switcher(name)).toBeVisible();
    });
  }

  async assertMapVisible() {
    await this.step('Assert "Show map" and the map are visible', async () => {
      await expect(this.filters.root.getByText("Show map")).toBeVisible();
      await expect(this.filters.map).toBeVisible();
    });
  }

  async assertNextButtonVisible() {
    await this.step('Assert "Next" button is visible', async () => {
      await expect(this.nextButton).toBeVisible();
    });
  }

  async assertPerfectCandidateDisplayed() {
    await this.step(
      'Assert "Let\'s find your first engineers!" page is displayed',
      async () => {
        await this.assertPerfectCandidateIntro();
        await this.assertFiltersPanelVisible();
        await this.filters.assertSwitchActive("Annual");
        await this.assertSwitcherVisible("Monthly");
        await this.filters.assertSwitchActive("Timezone");
        await this.assertSwitcherVisible("Country/city");
        await this.assertMapVisible();
        await this.assertNextButtonVisible();
        await this.assertNextActive(false);
      },
    );
  }

  async assertMatchingCounterVisible() {
    await this.step(
      "Assert the matching engineers counter is visible",
      async () => {
        await expect(this.matchingCounter).toBeVisible();
      },
    );
  }

  async assertMessageFieldVisible() {
    await this.step("Assert the message field is visible", async () => {
      await expect(this.page.getByRole("textbox").first()).toBeVisible();
    });
  }

  async assertReachOutDisplayed() {
    await this.step(
      'Assert "Reach out to matching engineers" page is displayed',
      async () => {
        await this.assertTextVisible("Reach out to matching engineers");
        await this.assertMatchingCounterVisible();
        await this.assertMessageFieldVisible();
        await this.assertTextVisible("Add to templates");
        await this.assertButtonVisible("Send", { exact: true });
        await this.assertButtonVisible(/Reach out to \d+ engineers? manually/i);
      },
    );
  }
}
