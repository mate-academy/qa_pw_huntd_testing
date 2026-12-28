import { test, expect } from "../../../_fixtures/fixtures";

test("TC-CAND-RSU-013: Change salary range with the slider", async ({
  signedInRecruiter,
  candidatesPage,
}) => {
  const filters = candidatesPage.filters;

  await candidatesPage.open();
  const initial = await filters.salaryValues();

  await filters.moveSalaryHandle(1, "ArrowLeft", 5);
  const afterMax = await filters.salaryValues();
  expect(afterMax.max).toBeLessThan(initial.max);
  expect(afterMax.min).toBeLessThanOrEqual(afterMax.max);

  await filters.moveSalaryHandle(0, "ArrowRight", 3);
  const afterMin = await filters.salaryValues();
  expect(afterMin.min).toBeGreaterThan(afterMax.min);
  expect(afterMin.min).toBeLessThanOrEqual(afterMin.max);
});
