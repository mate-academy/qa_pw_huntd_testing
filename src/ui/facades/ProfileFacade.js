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

        await testStep(
          'Fill "Role" step and save',
          async () => {
            await profile.fillRoleStep(data);
            await profile.clickSaveAndContinue(PROFILE_URLS.expectations);
          },
          this.userId,
        );

        if (last >= 1) {
          await testStep(
            'Fill "Expectations" step and save',
            async () => {
              await profile.fillExpectationsStep(data);
              await profile.clickSaveAndContinue(PROFILE_URLS.experience);
            },
            this.userId,
          );
        }

        if (last >= 2) {
          await testStep(
            'Add workplace in the "Experience" step and save',
            async () => {
              await profile.addWorkplaceManually(data.workplace);
              await profile.clickSaveAndContinue(PROFILE_URLS.bio);
            },
            this.userId,
          );
        }

        if (last >= 3) {
          await testStep(
            'Fill "Bio" step and save',
            async () => {
              await profile.fillBioStep(data);
              await profile.clickSaveAndContinue(PROFILE_URLS.contacts);
            },
            this.userId,
          );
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

        await testStep(
          'Fill "Contacts" step',
          async () => {
            await profile.fillContacts(data);
          },
          this.userId,
        );

        await testStep(
          "Activate the profile and check the feedback page",
          async () => {
            await profile.clickActivateProfile();
            await profile.assertFeedbackPage();
          },
          this.userId,
        );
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

        await testStep(
          'Fill "Company" step and save',
          async () => {
            await profile.fillCompanyDetails(data);
            await profile.clickSaveAndContinue(RECRUITER_URLS.contacts);
          },
          this.userId,
        );

        if (last >= 1) {
          await testStep(
            'Fill "Contacts" step and send the profile to review',
            async () => {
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
            },
            this.userId,
          );

          await testStep(
            'Open the "Perfect candidate" page',
            async () => {
              await profile.openPerfectCandidate();
            },
            this.userId,
          );
        }
      },
      this.userId,
    );
  }
}
