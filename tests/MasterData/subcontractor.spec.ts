import { test, expect } from '../../Fixtures/MasterData/subcontractor.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import masterData from '../../Test-data/MasterData/master-data.data.json';

test.describe('Master Data — Subcontractor', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Subcontractor Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Subcontractor Test', 'COMPLETED');
  });

  // ── Navigation ──────────────────────────────────────────────────────────────

  test('TC001: SUB-POS-001: Should navigate to Subcontractor page and verify URL', async ({ subcontractorPage, page }) => {
    await test.step('Navigate to Subcontractor page', async () => {
      await subcontractorPage.navigateToSubcontractor();
    });

    await test.step('Verify URL contains /admin/subcontractors', async () => {
      await expect(page).toHaveURL(/.*\/admin\/subcontractors/);
    });
  });

  // ── Page elements ───────────────────────────────────────────────────────────

  test('TC002: SUB-POS-002: Should display correct page heading', async ({ subcontractorPage }) => {
    await test.step('Navigate to Subcontractor page', async () => {
      await subcontractorPage.navigateToSubcontractor();
    });

    await test.step('Verify page heading contains "Subcontractor"', async () => {
      await subcontractorPage.verifyPageHeading();
    });
  });

  test('TC003: SUB-POS-003: Should display the subcontractor table with correct column headers', async ({ subcontractorPage }) => {
    const { tableHeaders } = getEnvData(masterData.subcontractor);

    await test.step('Navigate to Subcontractor page', async () => {
      await subcontractorPage.navigateToSubcontractor();
    });

    await test.step('Verify all expected column headers are present', async () => {
      await subcontractorPage.verifyTableHeaders(tableHeaders);
    });
  });

  test('TC004: SUB-POS-004: Should display at least one subcontractor row in the table', async ({ subcontractorPage }) => {
    await test.step('Navigate to Subcontractor page', async () => {
      await subcontractorPage.navigateToSubcontractor();
    });

    await test.step('Verify table has at least one row', async () => {
      const rowCount = await subcontractorPage.getRowCount();
      expect(rowCount).toBeGreaterThan(0);
    });
  });

  test('TC005: SUB-POS-005: Should display Add Subcontractor button and open the add dialog', async ({ subcontractorPage }) => {
    await test.step('Navigate to Subcontractor page', async () => {
      await subcontractorPage.navigateToSubcontractor();
    });

    await test.step('Verify Add Subcontractor button is visible', async () => {
      await subcontractorPage.verifyElementVisible(subcontractorPage.addSubcontractorButton);
    });

    await test.step('Click Add Subcontractor and verify dialog opens', async () => {
      await subcontractorPage.clickAddSubcontractor();
      await subcontractorPage.verifyAddDialogElements();
    });

    await test.step('Cancel the dialog', async () => {
      await subcontractorPage.cancelDialog();
    });
  });

  test('TC006: SUB-POS-006: Should verify all page elements are present', async ({ subcontractorPage }) => {
    await test.step('Navigate to Subcontractor page', async () => {
      await subcontractorPage.navigateToSubcontractor();
    });

    await test.step('Verify heading, add button and table are all visible', async () => {
      await subcontractorPage.verifyAllPageElements();
    });
  });

  // ── CRUD ────────────────────────────────────────────────────────────────────

  test('TC007: SUB-POS-007: Should add a new subcontractor with valid data', async ({ subcontractorPage }) => {
    await test.step('Navigate to Subcontractor page', async () => {
      await subcontractorPage.navigateToSubcontractor();
    });

    await test.step('Fill in and submit the add subcontractor form', async () => {
      test.fixme();
      // TODO: Click Add Subcontractor, fill Code/Name/Contact/Email/Phone, click Save
      //       Verify the new row appears in the table
    });
  });

  test('TC008: SUB-POS-008: Should edit an existing subcontractor\'s details', async ({ subcontractorPage }) => {
    await test.step('Navigate to Subcontractor page', async () => {
      await subcontractorPage.navigateToSubcontractor();
    });

    await test.step('Edit the first subcontractor and save changes', async () => {
      test.fixme();
      // TODO: Click Edit on the first row, update Name or Contact, click Save
      //       Verify the updated value is reflected in the table
    });
  });

  test('TC009: SUB-POS-009: Should delete a subcontractor and remove it from the list', async ({ subcontractorPage }) => {
    await test.step('Navigate to Subcontractor page', async () => {
      await subcontractorPage.navigateToSubcontractor();
    });

    await test.step('Delete a subcontractor and verify row count decreases', async () => {
      test.fixme();
      // TODO: Click Delete on a row, confirm the dialog, verify the row is removed
    });
  });

  test('TC010: SUB-POS-010: Should toggle subcontractor active/inactive status', async ({ subcontractorPage }) => {
    await test.step('Navigate to Subcontractor page', async () => {
      await subcontractorPage.navigateToSubcontractor();
    });

    await test.step('Toggle status for the first subcontractor', async () => {
      test.fixme();
      // TODO: Click the status toggle/button on a row, verify status label changes
    });
  });

  // ── Search ──────────────────────────────────────────────────────────────────

  test('TC011: SUB-POS-011: Should filter the list when a search term is entered', async ({ subcontractorPage }) => {
    await test.step('Navigate to Subcontractor page', async () => {
      await subcontractorPage.navigateToSubcontractor();
    });

    await test.step('Search for a term and verify results narrow down', async () => {
      test.fixme();
      // TODO: Type a known name/code in the search box, verify only matching rows are shown
    });
  });

  // ── Negative ────────────────────────────────────────────────────────────────

  test('TC012: SUB-NEG-012: Should not save a subcontractor when required fields are empty', async ({ subcontractorPage }) => {
    await test.step('Navigate to Subcontractor page', async () => {
      await subcontractorPage.navigateToSubcontractor();
    });

    await test.step('Open add dialog, leave required fields blank, attempt to save', async () => {
      test.fixme();
      // TODO: Open dialog, click Save without filling Code/Name, verify validation error messages
    });
  });

  test('TC013: SUB-NEG-013: Should reject a duplicate subcontractor code', async ({ subcontractorPage }) => {
    await test.step('Navigate to Subcontractor page', async () => {
      await subcontractorPage.navigateToSubcontractor();
    });

    await test.step('Add a subcontractor with an already-used code and verify error', async () => {
      test.fixme();
      // TODO: Enter an existing Code in the add form, click Save, verify duplicate-code error
    });
  });

  // ── Integration ─────────────────────────────────────────────────────────────

  test('TC014: SUB-INT-014: Should reflect subcontractor in the project assignment or unit-rate list', async () => {
    test.fixme();
    // TODO: Add a subcontractor in MasterData, navigate to a project or Unit Rate Master,
    //       verify the subcontractor appears as a selectable option
  });
});
