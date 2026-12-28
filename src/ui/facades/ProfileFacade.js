import { CandidateProfilePage } from "../pages/profile/CandidateProfilePage";
import { RecruiterProfilePage } from "../pages/profile/RecruiterProfilePage";
import { testStep } from "../../common/helpers/pw";
import { PROFILE_URLS } from "../constants/candidateProfile";
import { RECRUITER_URLS } from "../constants/recruiterProfile";

const STEPS = ["role", "expectations", "experience", "bio"];
const RECRUITER_STEPS = ["company", "contacts"];

export class ProfileFacade {
  constructor(page, userId = 0) {
    this.page = page;
    this.userId = userId;
    this.candidateProfilePage = new CandidateProfilePage(page, userId);
    this.recruiterProfilePage = new RecruiterProfilePage(page, userId);
  }

  async completeUntil(data, lastStep) {
    await testStep(
      `Complete the candidate profile steps up to "${lastStep}"`,
      async () => {
        const profile = this.candidateProfilePage;
        const last = STEPS.indexOf(lastStep);

        await profile.open();
        await profile.fillRoleStep(data);
        await profile.clickSaveAndContinue(PROFILE_URLS.expectations);
        if (last >= 1) {
          await profile.fillExpectationsStep(data);
          await profile.clickSaveAndContinue(PROFILE_URLS.experience);
        }
        if (last >= 2) {
          await profile.addWorkplaceManually(data.workplace);
          await profile.clickSaveAndContinue(PROFILE_URLS.bio);
        }
        if (last >= 3) {
          await profile.fillBioStep(data);
          await profile.clickSaveAndContinue(PROFILE_URLS.contacts);
        }
      },
      this.userId,
    );
  }

  async completeCandidateProfile(data) {
    await testStep(
      "Complete and activate the candidate profile",
      async () => {
        const profile = this.candidateProfilePage;
        await this.completeUntil(data, "bio");
        await profile.fillContacts(data);
        await profile.clickActivateProfile();
        await profile.assertFeedbackPage();
      },
      this.userId,
    );
  }

  async completeRecruiterUntil(data, lastStep) {
    await testStep(
      `Complete the recruiter profile steps up to "${lastStep}"`,
      async () => {
        const profile = this.recruiterProfilePage;
        const last = RECRUITER_STEPS.indexOf(lastStep);

        await profile.open();
        await profile.fillCompanyDetails(data);
        await profile.clickSaveAndContinue(RECRUITER_URLS.contacts);
        if (last >= 1) {
          await profile.fillContacts(data);
          const sentToReview = this.page.waitForResponse(
            (response) =>
              response.url().includes("/graphql") &&
              response
                .request()
                .postData()
                ?.includes("sendRecruiterProfileToReview"),
          );
          await profile.clickSaveAndContinue();
          await sentToReview;
          await profile.openPerfectCandidate();
        }
      },
      this.userId,
    );
  }
}
