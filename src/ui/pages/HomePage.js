import { BasePage } from './BasePage';
import { ExternalHeader } from '../components/header/ExternalHeader';
import { AudienceSwitcher } from '../components/switcher/AudienceSwitcher';
import { Footer } from '../components/footer/Footer';
import { HeroSection } from '../components/home/sections/HeroSection';
import { HowItWorksSection } from '../components/home/sections/HowItWorksSection';
import { HotJobsSection } from '../components/home/sections/HotJobsSection';
import { Web2Section } from '../components/home/sections/Web2Section';
import { ReviewsSection } from '../components/home/sections/ReviewsSection';
import { PAGES } from '../constants/pageRoutes';
import { expect } from '@playwright/test';

export class HomePage extends BasePage {
  #bonusTitle;

  constructor(page, userId = 0) {
    super(page, userId);

    this._url = PAGES.home;
    this.header = new ExternalHeader(page, userId);
    this.switcher = new AudienceSwitcher(page, userId);
    this.hero = new HeroSection(page, userId);
    this.howItWorks = new HowItWorksSection(page, userId);
    this.hotJobs = new HotJobsSection(page, userId);
    this.web2Section = new Web2Section(page, userId);
    this.reviews = new ReviewsSection(page, userId);
    this.footer = new Footer(page, userId);

    this.#bonusTitle = page.getByRole('heading', {
      name: 'Get $1k bonus as you\'re hired. Use it to buy the NFT of your choice',
    });
  }

  async assertBonusVisible() {
    await this.step('Assert hiring bonus is visible', async () => {
      await expect(this.#bonusTitle).toBeVisible();
    });
  }
}
