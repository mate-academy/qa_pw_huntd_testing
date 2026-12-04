import { BasePage } from '../BasePage';
import { MinimalHeader } from '../../components/header/MinimalHeader';
import { HEADER_ROLE } from '../../components/header/AuthorizedHeader';
import { PerfectCandidateForm } from '../../components/profile/PerfectCandidateForm';
import { REACH_OUT_HEADING, ReachOutForm, matchingEngineersFound } from '../../components/profile/ReachOutForm';
import { PAGES } from '../../constants/pageRoutes';
import { isFilteredAmountRequest } from '../../../api/constants/queries/perfectCandidateQueries';
import { expect } from '@playwright/test';

export class PerfectCandidatePage extends BasePage {
  #title;
  #intro;
  #amountHeading;

  constructor(page, userId) {
    super(page, userId);

    this._url = PAGES.perfectCandidate;
    this.header = new MinimalHeader(page, userId, HEADER_ROLE.recruiter);
    this.form = new PerfectCandidateForm(page, userId);
    this.reachOut = new ReachOutForm(page, userId);

    this.#title = page.getByRole('heading', { name: "Let's find your first engineers!", level: 1 });
    this.#intro = page.getByText('Describe your perfect engineer using filters below');
    this.#amountHeading = page.getByRole('heading', { name: /^\d[\d\s]* matching engineers found$/ });
  }

  async amountAfter(action) {
    return await this.step('Wait for the matching engineers amount', async () => {
      const [request] = await Promise.all([
        this.page.waitForRequest(isFilteredAmountRequest),
        action(),
      ]);
      const { data } = await (await request.response()).json();

      return Number(data.perfectCandidatesAmount);
    });
  }

  async assertAmountShown(amount) {
    await this.step(`Assert ${amount} matching engineers are shown`, async () => {
      await expect(this.#amountHeading).toHaveText(matchingEngineersFound(amount));
    });
  }

  async assertReachOut() {
    await this.step('Assert reach out step is opened', async () => {
      await expect(this.page).toHaveURL(/\/profile\/perfect-candidate$/);
      await expect(this.page.getByRole('heading', { name: REACH_OUT_HEADING, level: 1 })).toBeVisible();
    });
  }

  async assertRedirectedToSignIn() {
    await this.step('Assert guest is sent to sign in', async () => {
      await expect(this.page).toHaveURL(/\/sign-in\?redirectUrl=/);
    });
  }

  async assertVisible() {
    await this.step('Assert perfect candidate page is visible', async () => {
      await expect(this.#title).toBeVisible();
      await expect(this.#intro).toBeVisible();
      await this.form.assertVisible();
    });
  }
}
