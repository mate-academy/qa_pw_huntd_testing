import { test } from "../../../_fixtures/fixtures";
import { DeveloperPage } from "../../../../src/ui/pages/DeveloperPage";
import { SIGN_UP_PROMPTS } from "../../../../src/ui/constants/signUpPrompts";

test(`TC-DEV-NSU-004: Close "Let's create a profile" modal`, async ({
  page,
}) => {
  const developerPage = new DeveloperPage(page, "solidity");
  const modal = developerPage.signUpPrompt;

  await developerPage.open();
  await developerPage.clickStartChat();
  await modal.assertDisplayed(SIGN_UP_PROMPTS.START_CHAT);

  await modal.clickClose();
  await modal.assertClosed();
  await developerPage.assertUrlMatches(/\/developers\/solidity$/);

  await developerPage.clickStartChat();
  await modal.assertDisplayed(SIGN_UP_PROMPTS.START_CHAT);

  await modal.pressEscape();
  await modal.assertClosed();
  await developerPage.assertUrlMatches(/\/developers\/solidity$/);
});
