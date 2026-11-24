import { BaseComponent } from '../BaseComponent';
import { PAGES } from '../../constants/pageRoutes';
import { expect } from '@playwright/test';

const SOCIAL = {
  linkedIn: 'https://www.linkedin.com/company/huntd-tech',
  facebook: 'https://www.facebook.com/huntd.tech',
  twitter: 'https://twitter.com/huntd_tech',
  instagram: 'https://www.instagram.com/huntd.tech/',
};

export class Footer extends BaseComponent {
  #root;
  #logo;
  #linkedInLink;
  #facebookLink;
  #twitterLink;
  #instagramLink;
  #termsOfUseLink;
  #cookiesPolicyLink;
  #privacyPolicyLink;
  #aboutUsLink;
  #faqsLink;
  #pricingLink;
  #viewTop100Link;
  #copyright;

  constructor(page, userId = 0) {
    super(page, userId);

    this.#root = this.page.getByRole('contentinfo');
    this.#logo = this.#root.getByRole('link', { name: 'Huntd' });
    this.#linkedInLink = this.#root.getByRole('link', { name: 'LinkedIn' });
    this.#facebookLink = this.#root.getByRole('link', { name: 'Facebook' });
    this.#twitterLink = this.#root.getByRole('link', { name: 'Twitter' });
    this.#instagramLink = this.#root.getByRole('link', { name: 'Instagram' });
    this.#termsOfUseLink = this.#root.getByRole('link', { name: 'Terms of use' });
    this.#cookiesPolicyLink = this.#root.getByRole('link', { name: 'Cookies policy' });
    this.#privacyPolicyLink = this.#root.getByRole('link', { name: 'Privacy policy' });
    this.#aboutUsLink = this.#root.getByRole('link', { name: 'About us' });
    this.#faqsLink = this.#root.getByRole('link', { name: 'FAQs' });
    this.#pricingLink = this.#root.getByRole('link', { name: 'Pricing', exact: true });
    this.#viewTop100Link = this.#root.getByRole('link', { name: 'View top 100' });
    this.#copyright = this.#root.getByText(/All rights reserved/);
  }

  link(name) {
    return this.#root.getByRole('link', { name, exact: true });
  }

  async #open(link, name, url) {
    await this.step(`Click ${name}`, async () => {
      await link.click();
      await expect(this.page).toHaveURL(url);
    });
  }

  async clickLogo() {
    await this.#open(this.#logo, 'footer logo', PAGES.home);
  }

  async clickAboutUs() {
    await this.#open(this.#aboutUsLink, 'About us', PAGES.aboutUs);
  }

  async clickFaqs() {
    await this.#open(this.#faqsLink, 'FAQs', PAGES.faqs);
  }

  async clickPricing() {
    await this.#open(this.#pricingLink, 'Pricing', PAGES.pricing);
  }

  async clickViewTop100() {
    await this.#open(this.#viewTop100Link, 'View top 100', PAGES.topCompanies);
  }

  async clickLink(name) {
    await this.step(`Click ${name}`, async () => {
      await this.link(name).click();
    });
  }

  async assertVisible() {
    await this.step('Assert footer is visible', async () => {
      await expect(this.#logo).toBeVisible();
      await expect(this.#root.getByRole('heading', { name: 'Top 100 web3 companies' })).toBeVisible();
      await expect(this.#root.getByRole('heading', { name: 'Hire Web3 Developer' })).toBeVisible();
      await expect(this.#root.getByRole('heading', { name: 'Remote Web3 jobs' })).toBeVisible();
      await expect(this.#root.getByRole('heading', { name: 'Remote Web3 Salaries' })).toBeVisible();
      await expect(this.#termsOfUseLink).toHaveAttribute('href', '/terms-of-use.pdf');
      await expect(this.#cookiesPolicyLink).toHaveAttribute('href', '/cookies-policy.pdf');
      await expect(this.#privacyPolicyLink).toHaveAttribute('href', '/privacy-policy.pdf');
      await expect(this.#linkedInLink).toHaveAttribute('href', SOCIAL.linkedIn);
      await expect(this.#facebookLink).toHaveAttribute('href', SOCIAL.facebook);
      await expect(this.#twitterLink).toHaveAttribute('href', SOCIAL.twitter);
      await expect(this.#instagramLink).toHaveAttribute('href', SOCIAL.instagram);
      await expect(this.#copyright).toBeVisible();
    });
  }
}
