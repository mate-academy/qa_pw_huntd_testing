import { faker } from "@faker-js/faker";
import { test, expect } from "../../../_fixtures/fixtures";
import { PROFILE_DATA } from "../../../../src/ui/constants/candidateProfile";

test("TC-CPROF-SU-017: Edit candidate profile and check that changes are saved", async ({
  page,
  activeCandidate,
  jobsPage,
  candidateProfilePage,
}) => {
  const newPosition = faker.person.jobTitle();

  await jobsPage.open();
  await jobsPage.header.userMenu.clickProfile();
  await jobsPage.header.userMenu.clickOption("Edit profile");
  await expect(page).toHaveURL(/\/profile\/candidate/);
  await expect(candidateProfilePage.positionField).toHaveValue(
    PROFILE_DATA.position,
  );

  await candidateProfilePage.changePosition(newPosition);
  await candidateProfilePage.clickSaveChanges();

  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(candidateProfilePage.positionField).toHaveValue(newPosition);
});
