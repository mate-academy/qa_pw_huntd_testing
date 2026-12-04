import { PreviewPage } from './PreviewPage';
import { InternalHeader } from '../../components/header/InternalHeader';
import { HEADER_ROLE } from '../../components/header/AuthorizedHeader';
import { PublicationStatus } from '../../components/profile/PublicationStatus';
import { PAGES } from '../../constants/pageRoutes';
import { expect } from '@playwright/test';

export class CandidatePreviewPage extends PreviewPage {
  #status;
  #activateButton;

  constructor(page, userId) {
    super(page, userId);

    this._url = PAGES.candidatePreview;
    this.header = new InternalHeader(page, userId, HEADER_ROLE.candidate);
    this.#status = new PublicationStatus(page, userId);
    this.#activateButton = page.getByRole('button', { name: 'Activate profile', exact: true });
  }

  async activateProfile() {
    await this.step('Activate profile', async () => {
      await this.#activateButton.scrollIntoViewIfNeeded();
      await this.#activateButton.click();
    });
  }

  async assertProfile(user) {
    await this.header.assertDraft();
    await this.header.assertNoInReview();
    await this.assertUnpublished();

    if (user.profile) {
      await this.assertRole(user.profile);
    } else {
      await this.assertRoleMissing();
    }

    if (user.expectations) {
      await this.assertExpectations(user.expectations);
    } else {
      await this.assertExpectationsMissing();
    }

    if (user.experience) {
      await this.assertExperience(user.experience);
    } else {
      await this.assertExperienceMissing();
    }

    if (user.bio) {
      await this.assertBio(user.bio);
    } else {
      await this.assertBioMissing();
    }

    if (user.contacts) {
      await this.assertContacts(user.contacts);
    } else {
      await this.assertContactsMissing(user.email);
    }
  }

  async assertUnpublished() {
    await this.step('Assert profile is not published', async () => {
      await this.#status.assertUnpublished();
      await expect(this.page.getByText('contacts are hidden from companies', { exact: true })).toBeVisible();
    });
  }

  async openPublicLink() {
    await this.step('Open the public profile link', async () => {
      const href = (await this.page.getByText(/https?:\/\/\S*\/candidate\//).first().innerText()).trim();

      await this.page.goto(href);
    });
  }

  async assertRole(profile) {
    await this.step('Assert role is shown', async () => {
      await expect(this.page.getByRole('heading', { name: 'Not filled', level: 1 })).toBeHidden();
      await expect(this.page.getByRole('heading', { name: profile.position, level: 1 })).toBeVisible();
      await expect(this.page.getByText('Core technical skills')).toBeVisible();

      for (const skill of profile.skills) {
        await expect(this.page.getByText(skill, { exact: true })).toBeVisible();
      }

      await expect(this.page.getByText('Considering roles')).toBeVisible();
      await expect(this.page.getByText(profile.roleName, { exact: true })).toBeVisible();
      await expect(this.page.getByText(new RegExp(`/candidate/${profile.slug}-`))).toBeVisible();
    });
  }

  async assertRoleMissing() {
    await this.step('Assert role is missing', async () => {
      await expect(this.page.getByRole('heading', { name: 'Not filled', level: 1 })).toBeVisible();
      await expect(this.page.getByText('Core technical skills')).toBeHidden();
      await expect(this.page.getByText('Considering roles')).toBeHidden();
      await expect(this.page.getByText(/\/candidate\/null/)).toBeVisible();
    });
  }

  async assertExpectations(expectations) {
    await this.step('Assert job expectations are shown', async () => {
      await expect(this.page.getByText('Job experience is missing', { exact: true })).toBeHidden();
      await expect(this.page.getByText('English level is missing', { exact: true })).toBeHidden();
      await expect(this.page.getByText(expectations.locationLabel, { exact: true })).toBeVisible();
      await expect(this.page.getByText(expectations.experienceLabel, { exact: true })).toBeVisible();
      await expect(this.page.getByText(expectations.salaryLabel, { exact: true })).toBeVisible();
      await expect(this.page.getByText(expectations.englishLabel, { exact: true })).toBeVisible();
      await expect(this.page.getByText('Ready to work')).toBeVisible();
      await expect(this.page.getByText(expectations.employmentLabel, { exact: true })).toBeVisible();
    });
  }

  async assertExpectationsMissing() {
    await this.step('Assert job expectations are missing', async () => {
      await expect(this.page.getByText('Job experience is missing', { exact: true })).toBeVisible();
      await expect(this.page.getByText('English level is missing', { exact: true })).toBeVisible();
      await expect(this.page.getByText('Ready to work')).toBeHidden();
    });
  }

  async assertExperience(experience) {
    await this.step('Assert workplace is shown', async () => {
      await expect(this.page.getByText('Experience', { exact: true })).toBeVisible();
      await expect(this.page.getByText(experience.title, { exact: true })).toBeVisible();
      await expect(this.page.getByText(experience.companyName, { exact: true })).toBeVisible();
      await expect(this.page.getByText(experience.periodLabel, { exact: true })).toBeVisible();
    });
  }

  async assertExperienceMissing() {
    await this.step('Assert workplace is missing', async () => {
      await expect(this.page.getByText('Experience', { exact: true })).toBeHidden();
    });
  }

  async assertBio(bio) {
    await this.step('Assert bio is shown', async () => {
      await expect(this.page.getByText('Achievements / Key results', { exact: true })).toBeVisible();
      await expect(this.page.getByRole('definition').filter({ hasText: bio.achievements })).toBeVisible();
      await expect(this.page.getByText('Job expectations', { exact: true })).toBeVisible();
      await expect(this.page.getByText(bio.workExpectations, { exact: true })).toBeVisible();
    });
  }

  async assertBioMissing() {
    await this.step('Assert bio is missing', async () => {
      await expect(this.page.getByText('Achievements / Key results', { exact: true })).toBeHidden();
      await expect(this.page.getByText('Job expectations', { exact: true })).toBeHidden();
    });
  }

  async assertContacts(contacts) {
    await this.step('Assert contacts show the name', async () => {
      await expect(this.page.getByText(contacts.name, { exact: true })).toBeVisible();
      await expect(this.page.getByRole('link', { name: 'Linkedin', exact: true })).toBeVisible();
    });
  }

  async assertContactsMissing(email) {
    await this.step('Assert contacts show the email', async () => {
      await expect(this.page.getByText(email, { exact: true })).toHaveCount(2);
      await expect(this.page.getByRole('link', { name: 'Linkedin', exact: true })).toBeHidden();
    });
  }
}
