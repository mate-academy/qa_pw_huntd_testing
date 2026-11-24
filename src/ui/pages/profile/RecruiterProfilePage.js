import { BasePage } from '../BasePage';
import { MinimalHeader } from '../../components/header/MinimalHeader';
import { HEADER_ROLE } from '../../components/header/AuthorizedHeader';
import { Footer } from '../../components/footer/Footer';
import { CompanyDetailsForm } from '../../components/profile/CompanyDetailsForm';
import { PAGES } from '../../constants/pageRoutes';
import { expect } from '@playwright/test';

export class RecruiterProfilePage extends BasePage {
  #title;
  #notFilledStatus;
  #draftStatus;
  #companyDetailsLink;

  constructor(page, userId = 0) {
    super(page, userId);

    this._url = PAGES.recruiterProfile;
    this.header = new MinimalHeader(page, userId, HEADER_ROLE.recruiter);
    this.footer = new Footer(page, userId);
    this.form = new CompanyDetailsForm(page, userId);

    this.#title = page.getByRole('heading', { name: 'Company details', level: 1 });
    this.#notFilledStatus = page.getByText('NOT FILLED', { exact: true });
    this.#draftStatus = page.getByText('DRAFT', { exact: true });
    this.#companyDetailsLink = page.getByRole('link', { name: 'Company details', exact: true });
  }

  async openCompanyDetailsStep() {
    await this.step('Open company details step', async () => {
      await this.#companyDetailsLink.click();
      await expect(this.page).toHaveURL(PAGES.recruiterEditProfile);
    });
  }

  async assertContinuedToContacts() {
    await this.step('Assert contacts step is opened', async () => {
      await expect(this.page).toHaveURL(PAGES.recruiterContacts);
    });
  }

  async assertRedirectedToSignIn() {
    await this.step('Assert guest is sent to sign in', async () => {
      await expect(this.page).toHaveURL(/\/sign-in\?redirectUrl=%252Fprofile%252Frecruiter$/);
    });
  }

  async assertDraft({ role, company }) {
    await this.step('Assert company details are saved as a draft', async () => {
      await expect(this.#draftStatus).toBeVisible();
      await expect(this.#notFilledStatus).toBeHidden();
      await this.form.assertValues({ role, company });
    });
  }

  async assertVisible() {
    await this.step('Assert recruiter profile page is visible', async () => {
      await expect(this.#title).toBeVisible();
      await expect(this.#notFilledStatus).toBeVisible();
      await expect(this.#companyDetailsLink).toBeVisible();
      await expect(this.#companyDetailsLink).toHaveAttribute('href', '/profile/recruiter/company-info');
      await this.form.assertVisible();
    });
  }
}
