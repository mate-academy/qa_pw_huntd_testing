import { test } from "../../../_fixtures/fixtures";
import { DeveloperPage } from "../../../../src/ui/pages/DeveloperPage";
import { SIGN_UP_PROMPTS } from "../../../../src/ui/constants/signUpPrompts";

test(`TC-DEV-NSU-005: Open "Sign up" page from the "Let's create a profile" modal`, async ({
  page,
  signUpPage,
}) => {
  const developerPage = new DeveloperPage(page, "solidity");

  await developerPage.open();
  await developerPage.clickStartChat();
  await developerPage.signUpPrompt.clickAction(
    SIGN_UP_PROMPTS.START_CHAT.action,
  );
  await signUpPage.assertOpened();
  await signUpPage.assertTitleVisible();
  await signUpPage.assertSubtitleVisible();
});
