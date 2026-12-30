import { test } from "../../../_fixtures/fixtures";
import { DeveloperPage } from "../../../../src/ui/pages/DeveloperPage";
import { SIGN_UP_PROMPTS } from "../../../../src/ui/constants/signUpPrompts";

test('TC-DEV-NSU-002: Sign up prompt is displayed on clicking "Start chat" button', async ({
  page,
}) => {
  const developerPage = new DeveloperPage(page, "solidity");

  await developerPage.open();
  await developerPage.clickStartChat();
  await developerPage.signUpPrompt.assertDisplayed(SIGN_UP_PROMPTS.START_CHAT);
  await developerPage.assertUrlMatches(/\/developers\/solidity$/);
});
