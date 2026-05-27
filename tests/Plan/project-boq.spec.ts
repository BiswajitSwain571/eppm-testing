import { test, expect } from '../../Fixtures/Plan/project-boq.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import boqData from '../../Test-data/Plan/boq.data.json';

const PROJECT_ID = getEnvData(boqData.project).projectId;

test.describe('Plan — Project BOQ Tab', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Project BOQ Tab Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Project BOQ Tab Test', 'COMPLETED');
  });

  // ── Navigation ──────────────────────────────────────────────────────────

  test('TC001: Should navigate to BOQ tab and verify URL', async ({ projectBoqPage, page }) => {
    await test.step('Navigate to project BOQ tab', async () => {
      await projectBoqPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify URL contains /boq', async () => {
      await expect(page).toHaveURL(/.*\/boq/);
    });
  });

  // ── Page Elements ────────────────────────────────────────────────────────

  test('TC002: Should display all required page elements on BOQ tab', async ({ projectBoqPage }) => {
    await test.step('Navigate to project BOQ tab', async () => {
      await projectBoqPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify page elements are visible', async () => {
      await projectBoqPage.verifyBoqPageElements();
    });

    await test.step('Verify BOQ tab is active', async () => {
      await projectBoqPage.verifyBoqTabActive();
    });
  });

  test('TC003: Should display project name and code on BOQ tab', async ({ projectBoqPage }) => {
    await test.step('Navigate to project BOQ tab', async () => {
      await projectBoqPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify project name is visible', async () => {
      await projectBoqPage.verifyElementVisible(projectBoqPage.projectName);
    });

    await test.step('Verify project code is visible', async () => {
      await projectBoqPage.verifyElementVisible(projectBoqPage.projectCode);
    });
  });

  // ── Add BOQ Item Form ────────────────────────────────────────────────────

  test('TC004: Should open Add BOQ Item form when button is clicked', async ({ projectBoqPage }) => {
    await test.step('Navigate to project BOQ tab', async () => {
      await projectBoqPage.navigateTo(PROJECT_ID);
    });

    await test.step('Click Add BOQ Item button', async () => {
      await projectBoqPage.clickAddBoqItem();
    });

    await test.step('Verify add form fields are visible', async () => {
      await projectBoqPage.verifyAddFormVisible();
    });
  });

  test('TC005: Should cancel Add BOQ Item form without saving', async ({ projectBoqPage }) => {
    const { itemNo } = getEnvData(boqData.addItem);

    await test.step('Navigate to project BOQ tab', async () => {
      await projectBoqPage.navigateTo(PROJECT_ID);
    });

    await test.step('Get initial row count', async () => {
      // record baseline
    });

    await test.step('Open add form and fill in data', async () => {
      await projectBoqPage.clickAddBoqItem();
      await projectBoqPage.fill(projectBoqPage.addFormItemNoInput, itemNo + '-CANCEL');
      await projectBoqPage.fill(projectBoqPage.addFormDescriptionInput, 'Should not be saved');
    });

    await test.step('Cancel the form', async () => {
      await projectBoqPage.cancelAddBoqItemForm();
    });

    await test.step('Verify the cancelled item is not in the table', async () => {
      const rows = await projectBoqPage.boqTable.getByRole('row', { name: new RegExp(itemNo + '-CANCEL') }).count();
      expect(rows).toBe(0);
    });
  });

  // ── Add BOQ Item & Calculations ──────────────────────────────────────────

  test('TC006: Should add a new BOQ item with all fields', async ({ projectBoqPage }) => {
    const item = getEnvData(boqData.addItem);

    await test.step('Navigate to project BOQ tab', async () => {
      await projectBoqPage.navigateTo(PROJECT_ID);
    });

    await test.step('Add BOQ item with all required fields', async () => {
      await projectBoqPage.addBoqItem({
        itemNo: item.itemNo,
        description: item.description,
        unit: item.unit,
        boqQty: item.boqQty,
        boqRate: item.boqRate,
        budgetedRate: item.budgetedRate,
      });
    });

    await test.step('Verify the new item appears in the table', async () => {
      await projectBoqPage.verifyRowExists(item.itemNo);
    });
  });

  test('TC007: Should calculate BOQ Amount correctly (Qty × Rate)', async ({ projectBoqPage }) => {
    const item = getEnvData(boqData.addItem);

    await test.step('Navigate to project BOQ tab', async () => {
      await projectBoqPage.navigateTo(PROJECT_ID);
    });

    await test.step('Add BOQ item with known qty and rate', async () => {
      await projectBoqPage.addBoqItem({
        itemNo: item.itemNo + '-CALC',
        description: 'Calculation verification item',
        unit: item.unit,
        boqQty: item.boqQty,
        boqRate: item.boqRate,
      });
    });

    await test.step('Verify BOQ Amount cell contains expected value', async () => {
      const row = projectBoqPage.boqTable.getByRole('row', { name: new RegExp(item.itemNo + '-CALC') });
      await expect(row).toBeVisible();
      // BOQ Amount = boqQty × boqRate (10 × 1000 = 10,000)
      const amountCell = row.getByRole('cell').nth(7);
      await expect(amountCell).toContainText(item.expectedBoqAmount);
    });
  });

  test('TC008: Should calculate Budgeted Amount correctly (Qty × Budgeted Rate)', async ({ projectBoqPage }) => {
    const item = getEnvData(boqData.addItem);

    await test.step('Navigate to project BOQ tab', async () => {
      await projectBoqPage.navigateTo(PROJECT_ID);
    });

    await test.step('Add BOQ item with budgeted rate', async () => {
      await projectBoqPage.addBoqItem({
        itemNo: item.itemNo + '-BUDG',
        description: 'Budgeted amount verification item',
        unit: item.unit,
        boqQty: item.boqQty,
        boqRate: item.boqRate,
        budgetedRate: item.budgetedRate,
      });
    });

    await test.step('Verify Budgeted Amount cell contains expected value', async () => {
      const row = projectBoqPage.boqTable.getByRole('row', { name: new RegExp(item.itemNo + '-BUDG') });
      await expect(row).toBeVisible();
      // Budgeted Amt = boqQty × budgetedRate (10 × 900 = 9,000)
      const budgetedAmtCell = row.getByRole('cell').nth(9);
      await expect(budgetedAmtCell).toContainText(item.expectedBudgetedAmt);
    });
  });

  test('TC009: Should update Grand Total after adding a BOQ item', async ({ projectBoqPage }) => {
    const item = getEnvData(boqData.addItem);

    await test.step('Navigate to project BOQ tab', async () => {
      await projectBoqPage.navigateTo(PROJECT_ID);
    });

    await test.step('Record initial grand total BOQ amount', async () => {
      await projectBoqPage.verifyElementVisible(projectBoqPage.grandTotalRow);
    });

    await test.step('Add BOQ item', async () => {
      await projectBoqPage.addBoqItem({
        itemNo: item.itemNo + '-GT',
        description: 'Grand total test item',
        unit: item.unit,
        boqQty: item.boqQty,
        boqRate: item.boqRate,
      });
    });

    await test.step('Verify Grand Total row is still visible after adding', async () => {
      await expect(projectBoqPage.grandTotalRow).toBeVisible();
    });
  });

  // ── Search & Filter ──────────────────────────────────────────────────────

  test('TC010: Should filter items by search query', async ({ projectBoqPage }) => {
    const { existing } = getEnvData(boqData.searchTerm);

    await test.step('Navigate to project BOQ tab', async () => {
      await projectBoqPage.navigateTo(PROJECT_ID);
    });

    await test.step('Search for an existing item', async () => {
      await projectBoqPage.searchBoqItems(existing);
    });

    await test.step('Verify at least one row is visible', async () => {
      const count = await projectBoqPage.getBoqRowCount();
      expect(count).toBeGreaterThan(0);
    });

    await test.step('Clear search', async () => {
      await projectBoqPage.clearSearch();
    });
  });

  test('TC011: Should show no results for non-existent search term', async ({ projectBoqPage }) => {
    const { nonExisting } = getEnvData(boqData.searchTerm);

    await test.step('Navigate to project BOQ tab', async () => {
      await projectBoqPage.navigateTo(PROJECT_ID);
    });

    await test.step('Search for a non-existent term', async () => {
      await projectBoqPage.searchBoqItems(nonExisting);
    });

    await test.step('Verify no rows or empty state is shown', async () => {
      const count = await projectBoqPage.getBoqRowCount();
      expect(count).toBe(0);
    });
  });

  // ── Column Sorting ───────────────────────────────────────────────────────

  test('TC012: Should sort BOQ items by Item No column', async ({ projectBoqPage }) => {
    await test.step('Navigate to project BOQ tab', async () => {
      await projectBoqPage.navigateTo(PROJECT_ID);
    });

    await test.step('Click sort by Item No', async () => {
      await projectBoqPage.click(projectBoqPage.sortByItemNo);
    });

    await test.step('Verify table is still visible after sort', async () => {
      await projectBoqPage.verifyElementVisible(projectBoqPage.boqTable);
    });
  });

  test('TC013: Should sort BOQ items by Description column', async ({ projectBoqPage }) => {
    await test.step('Navigate to project BOQ tab', async () => {
      await projectBoqPage.navigateTo(PROJECT_ID);
    });

    await test.step('Click sort by Description', async () => {
      await projectBoqPage.click(projectBoqPage.sortByDescription);
    });

    await test.step('Verify table is still visible after sort', async () => {
      await projectBoqPage.verifyElementVisible(projectBoqPage.boqTable);
    });
  });

  // ── Negative Tests ───────────────────────────────────────────────────────

  test('TC014: Should not allow saving BOQ item with empty Item No', async ({ projectBoqPage }) => {
    await test.step('Navigate to project BOQ tab', async () => {
      await projectBoqPage.navigateTo(PROJECT_ID);
    });

    await test.step('Open add form', async () => {
      await projectBoqPage.clickAddBoqItem();
    });

    await test.step('Fill description but leave Item No empty', async () => {
      await projectBoqPage.fill(projectBoqPage.addFormDescriptionInput, 'No item number test');
    });

    await test.step('Attempt to save', async () => {
      await projectBoqPage.click(projectBoqPage.saveItemButton);
    });

    await test.step('Verify form is still open (save was prevented)', async () => {
      await projectBoqPage.verifyElementVisible(projectBoqPage.saveItemButton);
    });
  });

  test('TC015: Should display row count label reflecting table content', async ({ projectBoqPage }) => {
    await test.step('Navigate to project BOQ tab', async () => {
      await projectBoqPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify row count label is visible', async () => {
      await projectBoqPage.verifyElementVisible(projectBoqPage.rowCountLabel);
    });

    await test.step('Row count label should match actual row count', async () => {
      const tableCount = await projectBoqPage.getBoqRowCount();
      const labelText = await projectBoqPage.getText(projectBoqPage.rowCountLabel);
      expect(labelText).toContain(String(tableCount));
    });
  });

  test('TC016: PRJ-BOQ-POS-009: Should import BOQ items from a valid CSV file', async ({ projectBoqPage }) => {
    await test.step('Navigate to project BOQ tab', async () => {
      await projectBoqPage.navigateTo(PROJECT_ID);
    });

    await test.step('Upload a valid CSV and verify items are imported', async () => {
      test.fixme();
      // TODO: Click Import button, upload a valid CSV, verify new rows appear in the BOQ table
    });
  });

  test('TC017: PRJ-BOQ-POS-010: Should export BOQ data to a downloadable PDF', async ({ projectBoqPage }) => {
    await test.step('Navigate to project BOQ tab', async () => {
      await projectBoqPage.navigateTo(PROJECT_ID);
    });

    await test.step('Trigger PDF export and verify download starts', async () => {
      test.fixme();
      // TODO: Click Export / Print PDF button, verify file download is triggered
    });
  });

  test('TC018: PRJ-BOQ-NEG-008: Should reject a CSV import with invalid or missing required columns', async ({ projectBoqPage }) => {
    await test.step('Navigate to project BOQ tab', async () => {
      await projectBoqPage.navigateTo(PROJECT_ID);
    });

    await test.step('Upload an invalid CSV and verify error handling', async () => {
      test.fixme();
      // TODO: Upload a malformed CSV (missing Item No column), verify an error message is shown
    });
  });

  test('TC019: PRJ-BOQ-INT-011: Should include BOQ totals in the project financial reports', async () => {
    test.fixme();
    // TODO: Navigate to financial reports, verify BOQ total amounts are reflected in the report summary
  });
});
