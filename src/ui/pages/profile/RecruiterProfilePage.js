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
        await expect(this.page.getByText("Upload your photo")).toBeVisible();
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
        await expect(
          this.page.getByRole("textbox", { name: "Linkedin (optional)" }),
        ).toBeVisible();
        await expect(
          this.page.getByRole("button", { name: "Save and continue" }),
        ).toBeVisible();
      },
    );
  }

  async assertPerfectCandidateDisplayed() {
    await this.step(
      'Assert "Let\'s find your first engineers!" page is displayed',
      async () => {
        await expect(
          this.page.getByRole("heading", {
            name: /Let.s find your first engineers!/,
          }),
        ).toBeVisible();
        await expect(
          this.page.getByText(
            /Describe your perfect engineer using filters below/i,
          ),
        ).toBeVisible();
        await expect(this.filters.root).toBeVisible();
        await this.filters.assertSwitchActive("Annual");
        await expect(this.filters.switcher("Monthly")).toBeVisible();
        await this.filters.assertSwitchActive("Timezone");
        await expect(this.filters.switcher("Country/city")).toBeVisible();
        await expect(this.filters.root.getByText("Show map")).toBeVisible();
        await expect(this.filters.map).toBeVisible();
        await expect(this.nextButton).toBeVisible();
        await this.assertNextActive(false);
      },
    );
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

  async assertReachOutDisplayed() {
    await this.step(
      'Assert "Reach out to matching engineers" page is displayed',
      async () => {
        await expect(
          this.page.getByText("Reach out to matching engineers"),
        ).toBeVisible();
        await expect(this.matchingCounter).toBeVisible();
        await expect(this.page.getByRole("textbox").first()).toBeVisible();
        await expect(this.page.getByText("Add to templates")).toBeVisible();
        await expect(
          this.page.getByRole("button", { name: "Send", exact: true }),
        ).toBeVisible();
        await expect(
          this.page.getByRole("button", {
            name: /Reach out to \d+ engineers? manually/i,
          }),
        ).toBeVisible();
      },
    );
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
}
