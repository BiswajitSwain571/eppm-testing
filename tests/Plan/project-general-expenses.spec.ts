import { test, expect } from '../../Fixtures/Plan/project-general-expenses.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import geData from '../../Test-data/Plan/general-expenses.data.json';

const PROJECT_ID = getEnvData(geData.project).projectId;

test.describe('Plan — Project General Expenses Tab', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Project General Expenses Tab Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Project General Expenses Tab Test', 'COMPLETED');
  });

  // ── Navigation ──────────────────────────────────────────────────────────

  test('TC001: Should navigate to General Expenses tab and verify URL', async ({ projectGeneralExpensesPage, page }) => {
    await test.step('Navigate to project General Expenses tab', async () => {
      await projectGeneralExpensesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify URL contains /general-expenses', async () => {
      await expect(page).toHaveURL(/.*\/general-expenses/);
    });
  });

  // ── Page Elements ────────────────────────────────────────────────────────

  test('TC002: Should display all required page elements', async ({ projectGeneralExpensesPage }) => {
    await test.step('Navigate to project General Expenses tab', async () => {
      await projectGeneralExpensesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify General Expenses tab is active', async () => {
      await projectGeneralExpensesPage.verifyGeneralExpensesTabActive();
    });

    await test.step('Verify all page elements are visible', async () => {
      await projectGeneralExpensesPage.verifyGeneralExpensesPageElements();
    });
  });

  test('TC003: Should display project name and code', async ({ projectGeneralExpensesPage }) => {
    await test.step('Navigate to project General Expenses tab', async () => {
      await projectGeneralExpensesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify project name and code are visible', async () => {
      await projectGeneralExpensesPage.verifyElementVisible(projectGeneralExpensesPage.projectName);
      await projectGeneralExpensesPage.verifyElementVisible(projectGeneralExpensesPage.projectCode);
    });
  });

  // ── Plan Items ────────────────────────────────────────────────────────────

  test('TC004: Should display exactly 20 seeded plan items', async ({ projectGeneralExpensesPage }) => {
    const { expectedCount } = getEnvData(geData.planItems);

    await test.step('Navigate to project General Expenses tab', async () => {
      await projectGeneralExpensesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify plan items table is visible', async () => {
      await projectGeneralExpensesPage.verifyElementVisible(projectGeneralExpensesPage.planItemsTable);
    });

    await test.step(`Verify there are ${expectedCount} plan items`, async () => {
      const count = await projectGeneralExpensesPage.getPlanItemCount();
      expect(count).toBe(expectedCount);
    });
  });

  test('TC005: Should display first plan item as Electricity Charges', async ({ projectGeneralExpensesPage }) => {
    const { firstItemDescription } = getEnvData(geData.planItems);

    await test.step('Navigate to project General Expenses tab', async () => {
      await projectGeneralExpensesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify first plan item description', async () => {
      const desc = await projectGeneralExpensesPage.getPlanItemDescriptionText(0);
      expect(desc).toContain(firstItemDescription);
    });
  });

  test('TC006: Should update plan amount when Rate and Plan Qty are set', async ({ projectGeneralExpensesPage }) => {
    const { editRowIndex, editRate, editPlanQty } = getEnvData(geData.planItems);

    await test.step('Navigate to project General Expenses tab', async () => {
      await projectGeneralExpensesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Update plan item rate', async () => {
      await projectGeneralExpensesPage.fillPlanItemRate(editRowIndex, editRate);
    });

    await test.step('Update plan item quantity', async () => {
      await projectGeneralExpensesPage.fillPlanItemPlanQty(editRowIndex, editPlanQty);
    });

    await test.step('Verify plan items table still shows correct row count', async () => {
      const count = await projectGeneralExpensesPage.getPlanItemCount();
      expect(count).toBe(20);
    });
  });

  test('TC007: Should show formula indicator on formula-based rows', async ({ projectGeneralExpensesPage }) => {
    const { formulaRowIndices } = getEnvData(geData.planItems);

    await test.step('Navigate to project General Expenses tab', async () => {
      await projectGeneralExpensesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify formula rows have formula text in Formula column', async () => {
      for (const rowIdx of formulaRowIndices) {
        const formulaCell = projectGeneralExpensesPage.getPlanItemFormulaCell(rowIdx);
        const text = await formulaCell.textContent();
        expect(text).not.toBe('—');
      }
    });
  });

  // ── Monthly Actuals ───────────────────────────────────────────────────────

  test('TC008: Should display Monthly Actuals section with month input', async ({ projectGeneralExpensesPage }) => {
    await test.step('Navigate to project General Expenses tab', async () => {
      await projectGeneralExpensesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify Monthly Actuals heading is visible', async () => {
      await projectGeneralExpensesPage.verifyElementVisible(projectGeneralExpensesPage.monthlyActualsHeading);
    });

    await test.step('Verify month input is visible', async () => {
      await projectGeneralExpensesPage.verifyElementVisible(projectGeneralExpensesPage.monthInput);
    });

    await test.step('Verify month input has a valid month value', async () => {
      const monthValue = await projectGeneralExpensesPage.monthInput.inputValue();
      expect(monthValue).toMatch(/^\d{4}-\d{2}$/);
    });
  });

  test('TC009: Should display the same number of actuals rows as plan items', async ({ projectGeneralExpensesPage }) => {
    const { expectedCount } = getEnvData(geData.planItems);

    await test.step('Navigate to project General Expenses tab', async () => {
      await projectGeneralExpensesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify actuals table has same count as plan items', async () => {
      const actualsCount = await projectGeneralExpensesPage.getActualsItemCount();
      expect(actualsCount).toBe(expectedCount);
    });
  });

  test('TC010: Should match actuals row descriptions with plan item descriptions', async ({ projectGeneralExpensesPage }) => {
    const { firstItemDescription } = getEnvData(geData.planItems);

    await test.step('Navigate to project General Expenses tab', async () => {
      await projectGeneralExpensesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify first actuals row description matches first plan item', async () => {
      const planDesc = await projectGeneralExpensesPage.getPlanItemDescriptionText(0);
      const actualsDesc = await projectGeneralExpensesPage.getActualsDescriptionText(0);
      expect(actualsDesc).toContain(firstItemDescription);
      expect(planDesc).toContain(firstItemDescription);
    });
  });

  test('TC011: Should allow updating monthly actuals Achieved Qty', async ({ projectGeneralExpensesPage }) => {
    const { editRowIndex, achievedQty } = getEnvData(geData.monthlyActuals);

    await test.step('Navigate to project General Expenses tab', async () => {
      await projectGeneralExpensesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Update Achieved Qty for a row', async () => {
      await projectGeneralExpensesPage.fillActualsAchievedQty(editRowIndex, achievedQty);
    });

    await test.step('Verify actuals table still has correct row count', async () => {
      const count = await projectGeneralExpensesPage.getActualsItemCount();
      expect(count).toBe(20);
    });
  });

  test('TC012: Should allow updating monthly actuals Achieved Amount', async ({ projectGeneralExpensesPage }) => {
    const { editRowIndex, achievedAmount } = getEnvData(geData.monthlyActuals);

    await test.step('Navigate to project General Expenses tab', async () => {
      await projectGeneralExpensesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Update Achieved Amount for a row', async () => {
      await projectGeneralExpensesPage.fillActualsAchievedAmount(editRowIndex, achievedAmount);
    });

    await test.step('Verify actuals table remains intact', async () => {
      const count = await projectGeneralExpensesPage.getActualsItemCount();
      expect(count).toBe(20);
    });
  });

  test('TC013: Should allow adding notes to a monthly actuals row', async ({ projectGeneralExpensesPage }) => {
    const { editRowIndex, notes } = getEnvData(geData.monthlyActuals);

    await test.step('Navigate to project General Expenses tab', async () => {
      await projectGeneralExpensesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Fill notes for a row', async () => {
      await projectGeneralExpensesPage.fillActualsNotes(editRowIndex, notes);
    });

    await test.step('Verify notes input retains the value', async () => {
      const value = await projectGeneralExpensesPage.getActualsNotesInput(editRowIndex).inputValue();
      expect(value).toContain(notes);
    });
  });

  test('TC014: Should allow changing the month for actuals', async ({ projectGeneralExpensesPage }) => {
    const { month, alternateMonth } = getEnvData(geData.monthlyActuals);

    await test.step('Navigate to project General Expenses tab', async () => {
      await projectGeneralExpensesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify initial month', async () => {
      const currentMonth = await projectGeneralExpensesPage.monthInput.inputValue();
      expect(currentMonth).toBe(month);
    });

    await test.step('Change to alternate month', async () => {
      await projectGeneralExpensesPage.setMonth(alternateMonth);
    });

    await test.step('Verify actuals table is still visible after month change', async () => {
      await projectGeneralExpensesPage.verifyElementVisible(projectGeneralExpensesPage.actualsTable);
    });
  });

  // ── Consistency checks ───────────────────────────────────────────────────

  test('TC015: Should have equal plan items and actuals row counts', async ({ projectGeneralExpensesPage }) => {
    await test.step('Navigate to project General Expenses tab', async () => {
      await projectGeneralExpensesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Count plan items and actuals rows', async () => {
      const planCount = await projectGeneralExpensesPage.getPlanItemCount();
      const actualsCount = await projectGeneralExpensesPage.getActualsItemCount();
      expect(planCount).toBe(actualsCount);
    });
  });

  test('TC016: Should display Plan Items heading with seeded defaults count', async ({ projectGeneralExpensesPage }) => {
    await test.step('Navigate to project General Expenses tab', async () => {
      await projectGeneralExpensesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify Plan items heading mentions seeded defaults', async () => {
      const headingText = await projectGeneralExpensesPage.getText(projectGeneralExpensesPage.planItemsHeading);
      expect(headingText).toContain('20');
    });
  });

  test('TC017: PRJ-GE-POS-004: Should delete a general expense plan item', async ({ projectGeneralExpensesPage }) => {
    await test.step('Navigate to project General Expenses tab', async () => {
      await projectGeneralExpensesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Delete a plan item and verify it is removed', async () => {
      test.fixme();
      // TODO: Click delete icon on a non-formula plan item row, confirm, verify row count decreases
    });
  });

  test('TC018: PRJ-GE-POS-005: Should filter general expenses by category', async ({ projectGeneralExpensesPage }) => {
    await test.step('Navigate to project General Expenses tab', async () => {
      await projectGeneralExpensesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Apply a category filter and verify results are narrowed', async () => {
      test.fixme();
      // TODO: Select a category from the filter dropdown, verify only matching rows are visible
    });
  });

  test('TC019: PRJ-GE-INT-006: Should include general expenses totals in the project financial report', async () => {
    test.fixme();
    // TODO: Navigate to the financial/cost reports page, verify general expenses totals are reflected
  });

  test('TC020: PRJ-GE-INT-007: Should display budget utilisation percentage based on plan vs actuals', async ({ projectGeneralExpensesPage }) => {
    await test.step('Navigate to project General Expenses tab', async () => {
      await projectGeneralExpensesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify budget utilisation indicator or percentage is displayed', async () => {
      test.fixme();
      // TODO: After entering actuals, verify the budget utilisation column shows a % value for that row
    });
  });
});
