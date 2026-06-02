import { test, expect } from '../../Fixtures/Plan/project-general-expenses.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import geData from '../../Test-data/Plan/general-expenses.data.json';

const { projectId: PROJECT_ID }    = getEnvData(geData.page);
const planItemsHeaders             = getEnvData(geData.planItemsHeaders);
const actualsHeaders               = getEnvData(geData.actualsHeaders);
const { expectedCount, firstItemDescription } = getEnvData(geData.planItems);

test.describe('Plan — Project General Expenses Tab', () => {
  test('General Expenses: navigation, elements, tip banner, plan items table, monthly actuals table', async ({ projectGeneralExpensesPage, page }) => {
    Logger.testStart('Project General Expenses Tab Test');

    // ── TC001: Navigate to General Expenses tab and verify URL ───────────────
    await test.step('TC001: Navigate to General Expenses tab and verify URL contains /general-expenses', async () => {
      await projectGeneralExpensesPage.navigateTo(PROJECT_ID);
      await expect(page).toHaveURL(/.*\/general-expenses/);
    });

    // ── TC002: Breadcrumb ────────────────────────────────────────────────────
    await test.step('TC002: Verify breadcrumb shows Projects link and General Expenses label', async () => {
      await projectGeneralExpensesPage.verifyElementVisible(projectGeneralExpensesPage.breadcrumbProjects);
      await projectGeneralExpensesPage.verifyElementVisible(projectGeneralExpensesPage.breadcrumbGeneralExpenses);
    });

    // ── TC003: Tip banner ────────────────────────────────────────────────────
    await test.step('TC003: Verify tip banner "Tip · Section G — General Expenses" is visible', async () => {
      await projectGeneralExpensesPage.verifyElementVisible(projectGeneralExpensesPage.tipBanner);
    });

    // ── TC004: Page heading ──────────────────────────────────────────────────
    await test.step('TC004: Verify "General Expenses" h1 heading is visible', async () => {
      await projectGeneralExpensesPage.verifyElementVisible(projectGeneralExpensesPage.generalExpensesHeading);
    });

    // ── TC005: Plan items section heading ────────────────────────────────────
    await test.step('TC005: Verify "Plan items (20 seeded defaults)" section heading is visible', async () => {
      await projectGeneralExpensesPage.verifyElementVisible(projectGeneralExpensesPage.planItemsHeading);
    });

    // ── TC006: Plan total display ────────────────────────────────────────────
    await test.step('TC006: Verify "Plan total:" label is visible', async () => {
      await projectGeneralExpensesPage.verifyElementVisible(projectGeneralExpensesPage.planTotalDisplay);
    });

    // ── TC007: Plan items table ──────────────────────────────────────────────
    await test.step('TC007: Verify plan items table is visible', async () => {
      await projectGeneralExpensesPage.verifyElementVisible(projectGeneralExpensesPage.planItemsTable);
    });

    // ── TC008: Plan items table column headers ───────────────────────────────
    await test.step('TC008: Verify plan items table column headers (#, Description, Unit, Rate, Plan Qty, Plan Amount, Formula)', async () => {
      await projectGeneralExpensesPage.verifyPlanItemsTableHeaders(planItemsHeaders);
    });

    // ── TC009: Plan items row count ──────────────────────────────────────────
    await test.step(`TC009: Verify plan items table has ${expectedCount} rows`, async () => {
      const count = await projectGeneralExpensesPage.getPlanItemCount();
      expect(count).toBe(expectedCount);
    });

    // ── TC010: First plan item description ───────────────────────────────────
    await test.step(`TC010: Verify first plan item description is "${firstItemDescription}"`, async () => {
      const desc = await projectGeneralExpensesPage.getPlanItemDescriptionText(0);
      expect(desc).toContain(firstItemDescription);
    });

    // ── TC011: Monthly actuals section heading ───────────────────────────────
    await test.step('TC011: Verify "Monthly actuals" section heading is visible', async () => {
      await projectGeneralExpensesPage.verifyElementVisible(projectGeneralExpensesPage.monthlyActualsHeading);
    });

    // ── TC012: Month input ───────────────────────────────────────────────────
    await test.step('TC012: Verify month input is visible and contains a valid YYYY-MM value', async () => {
      await projectGeneralExpensesPage.verifyElementVisible(projectGeneralExpensesPage.monthInput);
      const monthValue = await projectGeneralExpensesPage.monthInput.inputValue();
      expect(monthValue).toMatch(/^\d{4}-\d{2}$/);
    });

    // ── TC013: Actuals total display ─────────────────────────────────────────
    await test.step('TC013: Verify "Total:" label is visible in monthly actuals section', async () => {
      await projectGeneralExpensesPage.verifyElementVisible(projectGeneralExpensesPage.actualsTotalDisplay);
    });

    // ── TC014: Actuals table ─────────────────────────────────────────────────
    await test.step('TC014: Verify monthly actuals table is visible', async () => {
      await projectGeneralExpensesPage.verifyElementVisible(projectGeneralExpensesPage.actualsTable);
    });

    // ── TC015: Actuals table column headers ──────────────────────────────────
    await test.step('TC015: Verify actuals table column headers (#, Description, Plan Amount, Achieved Qty, Achieved Amount, Notes)', async () => {
      await projectGeneralExpensesPage.verifyActualsTableHeaders(actualsHeaders);
    });

    // ── TC016: Actuals row count ─────────────────────────────────────────────
    await test.step(`TC016: Verify actuals table has ${expectedCount} rows matching plan items count`, async () => {
      const count = await projectGeneralExpensesPage.getActualsItemCount();
      expect(count).toBe(expectedCount);
    });

    Logger.testEnd('Project General Expenses Tab Test', 'COMPLETED');
  });
});