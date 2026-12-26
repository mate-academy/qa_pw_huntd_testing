import { test } from "../../../_fixtures/fixtures";
import { HIRE_BUTTONS } from "../../../../src/ui/constants/forCompanies";

for (const button of HIRE_BUTTONS) {
  test(`TC-FCOMP-NSU-002: Open "Candidates" page from the "${button}" button`, async ({
    forCompaniesPage,
    candidatesPage,
  }) => {
    await forCompaniesPage.open();
    await forCompaniesPage.clickHireButton(button);
    await candidatesPage.assertOpened();
    await candidatesPage.assertTitleVisible();
  });
}
