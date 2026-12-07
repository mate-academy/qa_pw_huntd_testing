import { PreviewPage } from './PreviewPage';
import { MinimalHeader } from '../../components/header/MinimalHeader';
import { InternalHeader } from '../../components/header/InternalHeader';
import { HEADER_ROLE } from '../../components/header/AuthorizedHeader';
import { PublicationStatus } from '../../components/profile/PublicationStatus';
import { PAGES } from '../../constants/pageRoutes';
import { expect } from '@playwright/test';

export class RecruiterPreviewPage extends PreviewPage {
  #status;
  #activeHeader;
  #companyItems;
  #openedJobs;
  #contacts;
  #activateButton;
  #deactivateButton;
  #inactive;

  constructor(page, userId) {
    super(page, userId);

    this._url = PAGES.recruiterPreview;
    this.header = new MinimalHeader(page, userId, HEADER_ROLE.recruiter);
    this.#activeHeader = new InternalHeader(page, userId, HEADER_ROLE.recruiter);
    this.#status = new PublicationStatus(page, userId);
    this.#companyItems = page.getByRole('listitem');
    this.#openedJobs = page.getByText('Opened jobs:', { exact: true });
    this.#contacts = page.getByText('Contacts', { exact: true });
    this.#activateButton = page.getByRole('button', { name: 'Activate profile', exact: true });
    this.#deactivateButton = page.getByRole('button', { name: 'Deactivate profile', exact: true });
    this.#inactive = page.getByText('Inactive', { exact: true });
  }

  async assertActiveHeader() {
    await this.#activeHeader.assertVisible();
  }

  async assertCompany({ role, company }) {
    await this.step('Assert company details are shown', async () => {
      await expect(this.#companyItems.filter({ hasText: role })).toBeVisible();
      await expect(this.#companyItems.filter({ hasText: company })).toBeVisible();
      await expect(this.#openedJobs).toBeVisible();
      await expect(this.page.getByText('Coming Soon ...', { exact: true })).toBeVisible();
    });
  }

  async assertCompanyMissing() {
    await this.step('Assert company details are missing', async () => {
      await expect(this.#openedJobs).toBeHidden();
      await expect(this.#contacts).toBeHidden();
      await expect(this.page.getByText('Not published', { exact: true })).toBeHidden();
    });
  }

  async assertName(name) {
    await this.step('Assert the heading shows the name', async () => {
      await expect(this.page.getByRole('heading', { name, level: 1 })).toBeVisible();
    });
  }

  async assertEmailHeading(email) {
    await this.step('Assert the heading shows the email', async () => {
      await expect(this.page.getByRole('heading', { name: email, level: 1 })).toBeVisible();
    });
  }

  async assertContactEmail(email) {
    await this.step('Assert contacts show the email', async () => {
      await expect(this.#contacts).toBeVisible();
      await expect(this.page.getByRole('link', { name: email, exact: true })).toHaveAttribute('href', `mailto:${email}`);
    });
  }

  async assertUnpublished() {
    await this.step('Assert profile is not published', async () => {
      await this.#status.assertUnpublished();
      await expect(this.#activateButton).toBeVisible();
    });
  }

  async assertActive() {
    await this.step('Assert profile is active', async () => {
      await this.#status.assertActive();
      await expect(this.#deactivateButton).toBeVisible();
      await expect(this.#activateButton).toBeHidden();
    });
  }

  async deactivateProfile() {
    await this.step('Deactivate profile', async () => {
      await this.#deactivateButton.scrollIntoViewIfNeeded();
      await this.#deactivateButton.click();
      await expect(this.#inactive).toBeVisible();
    });
  }

  async assertInactive() {
    await this.step('Assert profile is inactive', async () => {
      await expect(this.#inactive).toBeVisible();
      await expect(this.page.getByText('Active', { exact: true })).toBeHidden();
      await expect(this.#activateButton).toBeVisible();
      await expect(this.#deactivateButton).toBeHidden();
    });
  }
}
