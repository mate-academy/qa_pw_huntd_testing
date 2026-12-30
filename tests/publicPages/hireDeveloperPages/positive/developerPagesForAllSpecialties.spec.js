import { test } from "../../../_fixtures/fixtures";
import { DeveloperPage } from "../../../../src/ui/pages/DeveloperPage";
import { HIRE_DEVELOPER_LINKS } from "../../../../src/ui/constants/footerLinks";

for (const { name, path } of HIRE_DEVELOPER_LINKS) {
  const slug = path.split("/").pop();

  test(`TC-DEV-NSU-006: Hire developer page is displayed for "${name}"`, async ({
    page,
  }) => {
    test.fail(
      slug === "blockchain",
      "BUG: /developers/blockchain returns HTTP 500",
    );
    const developerPage = new DeveloperPage(page, slug);

    await developerPage.open();
    await developerPage.assertListDisplayed();
  });
}
