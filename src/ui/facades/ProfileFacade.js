import { CandidateProfilePage } from "../pages/profile/CandidateProfilePage";
import { testStep } from "../../common/helpers/pw";

export class ProfileFacade {
  constructor(page, userId = 0) {
    this.page = page;
    this.userId = userId;
    this.candidateProfilePage = new CandidateProfilePage(page, userId);
  }

  async completeCandidateProfile(data) {
    await testStep(
      "Complete and activate the candidate profile",
      async () => {
        const profile = this.candidateProfilePage;
        await profile.open();
        await profile.fillRoleStep(data);
        await profile.clickSaveAndContinue();
        await profile.fillExpectationsStep(data);
        await profile.clickSaveAndContinue(/\/profile\/candidate\/experience/);
        await profile.addWorkplaceManually(data.workplace);
        await profile.clickSaveAndContinue();
        await profile.fillBioStep(data);
        await profile.clickSaveAndContinue();
        await profile.fillContacts(data);
        await profile.clickActivateProfile();
        await profile.assertFeedbackPage();
      },
      this.userId,
    );
  }
}
