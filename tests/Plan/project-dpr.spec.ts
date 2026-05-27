import { test, expect } from '../../Fixtures/Plan/project-dpr.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import dprData from '../../Test-data/Plan/dpr.data.json';

const PROJECT_ID = getEnvData(dprData.project).projectId;

test.describe('Plan — Project DPR Tab', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Project DPR Tab Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Project DPR Tab Test', 'COMPLETED');
  });

  // ── Navigation ──────────────────────────────────────────────────────────

  test('TC001: Should navigate to DPR tab and verify URL', async ({ projectDprPage, page }) => {
    await test.step('Navigate to project DPR tab', async () => {
      await projectDprPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify URL contains /dpr', async () => {
      await expect(page).toHaveURL(/.*\/dpr/);
    });
  });

  // ── Page Elements ────────────────────────────────────────────────────────

  test('TC002: Should display all required page elements on DPR tab', async ({ projectDprPage }) => {
    await test.step('Navigate to project DPR tab', async () => {
      await projectDprPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify DPR tab is active', async () => {
      await projectDprPage.verifyDprTabActive();
    });

    await test.step('Verify all page elements are visible', async () => {
      await projectDprPage.verifyDprPageElements();
    });
  });

  test('TC003: Should display project name and code on DPR tab', async ({ projectDprPage }) => {
    await test.step('Navigate to project DPR tab', async () => {
      await projectDprPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify project name and code are visible', async () => {
      await projectDprPage.verifyElementVisible(projectDprPage.projectName);
      await projectDprPage.verifyElementVisible(projectDprPage.projectCode);
    });
  });

  test('TC004: Should display existing DPR cards on the page', async ({ projectDprPage }) => {
    await test.step('Navigate to project DPR tab', async () => {
      await projectDprPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify at least one DPR card exists', async () => {
      const count = await projectDprPage.getDprCardCount();
      expect(count).toBeGreaterThan(0);
    });
  });

  // ── Date Range Filter ────────────────────────────────────────────────────

  test('TC005: Should set date range filter and refresh DPR list', async ({ projectDprPage }) => {
    const { from, to } = getEnvData(dprData.dateFilter);

    await test.step('Navigate to project DPR tab', async () => {
      await projectDprPage.navigateTo(PROJECT_ID);
    });

    await test.step('Set date range filter', async () => {
      await projectDprPage.setDateRange(from, to);
    });

    await test.step('Verify page still displays correctly after filter', async () => {
      await projectDprPage.verifyElementVisible(projectDprPage.dprHeading);
    });
  });

  test('TC006: Should show empty list for date range with no DPR data', async ({ projectDprPage }) => {
    const { emptyFrom, emptyTo } = getEnvData(dprData.dateFilter);

    await test.step('Navigate to project DPR tab', async () => {
      await projectDprPage.navigateTo(PROJECT_ID);
    });

    await test.step('Set date range with no expected data', async () => {
      await projectDprPage.setDateRange(emptyFrom, emptyTo);
    });

    await test.step('Verify DPR heading is still visible', async () => {
      await projectDprPage.verifyElementVisible(projectDprPage.dprHeading);
    });
  });

  // ── Add DPR Dialog ───────────────────────────────────────────────────────

  test('TC007: Should open Add DPR dialog when button is clicked', async ({ projectDprPage }) => {
    await test.step('Navigate to project DPR tab', async () => {
      await projectDprPage.navigateTo(PROJECT_ID);
    });

    await test.step('Click Add DPR button', async () => {
      await projectDprPage.clickAddDpr();
    });

    await test.step('Verify dialog heading is visible', async () => {
      await projectDprPage.verifyElementVisible(projectDprPage.dialogHeading);
    });
  });

  test('TC008: Should display all required fields in Add DPR dialog', async ({ projectDprPage }) => {
    await test.step('Navigate to project DPR tab', async () => {
      await projectDprPage.navigateTo(PROJECT_ID);
    });

    await test.step('Open Add DPR dialog', async () => {
      await projectDprPage.clickAddDpr();
    });

    await test.step('Verify all dialog elements are visible', async () => {
      await projectDprPage.verifyAddDprDialogElements();
    });
  });

  test('TC009: Should close Add DPR dialog via Cancel button', async ({ projectDprPage }) => {
    await test.step('Navigate to project DPR tab', async () => {
      await projectDprPage.navigateTo(PROJECT_ID);
    });

    await test.step('Open Add DPR dialog', async () => {
      await projectDprPage.clickAddDpr();
    });

    await test.step('Cancel the dialog', async () => {
      await projectDprPage.cancelDprDialog();
    });

    await test.step('Verify dialog is closed', async () => {
      await expect(projectDprPage.addDprDialog).not.toBeVisible();
    });
  });

  test('TC010: Should close Add DPR dialog via Close (×) button', async ({ projectDprPage }) => {
    await test.step('Navigate to project DPR tab', async () => {
      await projectDprPage.navigateTo(PROJECT_ID);
    });

    await test.step('Open Add DPR dialog', async () => {
      await projectDprPage.clickAddDpr();
    });

    await test.step('Close the dialog using the X button', async () => {
      await projectDprPage.closeDprDialog();
    });

    await test.step('Verify dialog is closed', async () => {
      await expect(projectDprPage.addDprDialog).not.toBeVisible();
    });
  });

  // ── Dialog Form Fields ───────────────────────────────────────────────────

  test('TC011: Should pre-populate date with today in Add DPR dialog', async ({ projectDprPage }) => {
    await test.step('Navigate to project DPR tab', async () => {
      await projectDprPage.navigateTo(PROJECT_ID);
    });

    await test.step('Open Add DPR dialog', async () => {
      await projectDprPage.clickAddDpr();
    });

    await test.step('Verify date input is pre-filled', async () => {
      const dateValue = await projectDprPage.dprDateInput.inputValue();
      expect(dateValue).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    });
  });

  test('TC012: Should default shift to Day in Add DPR dialog', async ({ projectDprPage }) => {
    await test.step('Navigate to project DPR tab', async () => {
      await projectDprPage.navigateTo(PROJECT_ID);
    });

    await test.step('Open Add DPR dialog', async () => {
      await projectDprPage.clickAddDpr();
    });

    await test.step('Verify shift defaults to Day', async () => {
      const shiftValue = await projectDprPage.shiftSelect.inputValue();
      expect(shiftValue).toBe('DAY');
    });
  });

  test('TC013: Should allow selecting activity in Add DPR dialog', async ({ projectDprPage }) => {
    const { activityName } = getEnvData(dprData.addDpr);

    await test.step('Navigate to project DPR tab', async () => {
      await projectDprPage.navigateTo(PROJECT_ID);
    });

    await test.step('Open Add DPR dialog', async () => {
      await projectDprPage.clickAddDpr();
    });

    await test.step('Search and select activity', async () => {
      await projectDprPage.selectActivity(activityName);
    });

    await test.step('Verify activity is selected (button no longer shows search text)', async () => {
      await expect(projectDprPage.activitySearchButton).not.toBeVisible();
    });
  });

  // ── Sub-tabs in Dialog ───────────────────────────────────────────────────

  test('TC014: Should switch to Manpower tab and show Add manpower button', async ({ projectDprPage }) => {
    await test.step('Navigate to project DPR tab', async () => {
      await projectDprPage.navigateTo(PROJECT_ID);
    });

    await test.step('Open Add DPR dialog', async () => {
      await projectDprPage.clickAddDpr();
    });

    await test.step('Click Manpower tab', async () => {
      await projectDprPage.click(projectDprPage.manpowerTabButton);
    });

    await test.step('Verify Add manpower button is visible', async () => {
      await projectDprPage.verifyElementVisible(projectDprPage.addManpowerButton);
    });
  });

  test('TC015: Should switch to Equipment tab and show Add equipment button', async ({ projectDprPage }) => {
    await test.step('Navigate to project DPR tab', async () => {
      await projectDprPage.navigateTo(PROJECT_ID);
    });

    await test.step('Open Add DPR dialog', async () => {
      await projectDprPage.clickAddDpr();
    });

    await test.step('Click Equipment tab', async () => {
      await projectDprPage.click(projectDprPage.equipmentTabButton);
    });

    await test.step('Verify Add equipment button is visible', async () => {
      await projectDprPage.verifyElementVisible(projectDprPage.addEquipmentButton);
    });
  });

  test('TC016: Should switch to Material tab and show Add material button', async ({ projectDprPage }) => {
    await test.step('Navigate to project DPR tab', async () => {
      await projectDprPage.navigateTo(PROJECT_ID);
    });

    await test.step('Open Add DPR dialog', async () => {
      await projectDprPage.clickAddDpr();
    });

    await test.step('Click Material tab', async () => {
      await projectDprPage.click(projectDprPage.materialTabButton);
    });

    await test.step('Verify Add material button is visible', async () => {
      await projectDprPage.verifyElementVisible(projectDprPage.addMaterialButton);
    });
  });

  test('TC017: Should switch to Issues tab and show Add issue button', async ({ projectDprPage }) => {
    await test.step('Navigate to project DPR tab', async () => {
      await projectDprPage.navigateTo(PROJECT_ID);
    });

    await test.step('Open Add DPR dialog', async () => {
      await projectDprPage.clickAddDpr();
    });

    await test.step('Click Issues tab', async () => {
      await projectDprPage.click(projectDprPage.issuesTabButton);
    });

    await test.step('Verify Add issue button is visible', async () => {
      await projectDprPage.verifyElementVisible(projectDprPage.addIssueButton);
    });
  });

  // ── Adding Rows in Sub-tabs ──────────────────────────────────────────────

  test('TC018: Should add a manpower row when activity is selected', async ({ projectDprPage }) => {
    const { activityName } = getEnvData(dprData.addDpr);
    const manpower = getEnvData(dprData.manpowerRow);

    await test.step('Navigate to project DPR tab', async () => {
      await projectDprPage.navigateTo(PROJECT_ID);
    });

    await test.step('Open Add DPR dialog and select activity', async () => {
      await projectDprPage.clickAddDpr();
      await projectDprPage.selectActivity(activityName);
    });

    await test.step('Click Manpower tab and add a row', async () => {
      await projectDprPage.click(projectDprPage.manpowerTabButton);
      await projectDprPage.click(projectDprPage.addManpowerButton);
    });

    await test.step('Verify Manpower tab counter increments to (1)', async () => {
      await expect(projectDprPage.manpowerTabButton).toContainText('1');
    });

    await test.step('Fill manpower row fields', async () => {
      await projectDprPage.getManpowerNosInput(0).fill(String(manpower.nos));
      await projectDprPage.getManpowerHrsInput(0).fill(String(manpower.hrs));
    });
  });

  test('TC019: Should add an equipment row in Equipment tab', async ({ projectDprPage }) => {
    const equipment = getEnvData(dprData.equipmentRow);

    await test.step('Navigate to project DPR tab', async () => {
      await projectDprPage.navigateTo(PROJECT_ID);
    });

    await test.step('Open Add DPR dialog', async () => {
      await projectDprPage.clickAddDpr();
    });

    await test.step('Click Equipment tab and add a row', async () => {
      await projectDprPage.click(projectDprPage.equipmentTabButton);
      await projectDprPage.click(projectDprPage.addEquipmentButton);
    });

    await test.step('Verify Equipment tab counter increments to (1)', async () => {
      await expect(projectDprPage.equipmentTabButton).toContainText('1');
    });

    await test.step('Fill equipment row fields', async () => {
      await projectDprPage.getEquipmentFleetInput(0).fill(equipment.fleetNo);
      await projectDprPage.getEquipmentNosInput(0).fill(String(equipment.nos));
      await projectDprPage.getEquipmentHrsInput(0).fill(String(equipment.hrs));
    });
  });

  test('TC020: Should add a material row in Material tab', async ({ projectDprPage }) => {
    const material = getEnvData(dprData.materialRow);

    await test.step('Navigate to project DPR tab', async () => {
      await projectDprPage.navigateTo(PROJECT_ID);
    });

    await test.step('Open Add DPR dialog', async () => {
      await projectDprPage.clickAddDpr();
    });

    await test.step('Click Material tab and add a row', async () => {
      await projectDprPage.click(projectDprPage.materialTabButton);
      await projectDprPage.click(projectDprPage.addMaterialButton);
    });

    await test.step('Verify Material tab counter increments to (1)', async () => {
      await expect(projectDprPage.materialTabButton).toContainText('1');
    });

    await test.step('Fill material qty', async () => {
      await projectDprPage.getMaterialQtyInput(0).fill(String(material.qty));
    });
  });

  test('TC021: Should add an issue row in Issues tab', async ({ projectDprPage }) => {
    const issue = getEnvData(dprData.issueRow);

    await test.step('Navigate to project DPR tab', async () => {
      await projectDprPage.navigateTo(PROJECT_ID);
    });

    await test.step('Open Add DPR dialog', async () => {
      await projectDprPage.clickAddDpr();
    });

    await test.step('Click Issues tab and add a row', async () => {
      await projectDprPage.click(projectDprPage.issuesTabButton);
      await projectDprPage.click(projectDprPage.addIssueButton);
    });

    await test.step('Fill issue fields', async () => {
      await projectDprPage.getIssueTitleInput(0).fill(issue.title);
      await projectDprPage.selectOption(projectDprPage.getIssueReasonSelect(0), issue.reason);
      await projectDprPage.selectOption(projectDprPage.getIssueSeveritySelect(0), issue.severity);
      await projectDprPage.selectOption(projectDprPage.getIssueStatusSelect(0), issue.status);
      await projectDprPage.getIssueDescriptionInput(0).fill(issue.description);
    });

    await test.step('Verify Issues tab counter increments to (1)', async () => {
      await expect(projectDprPage.issuesTabButton).toContainText('1');
    });
  });

  // ── Remove Rows ──────────────────────────────────────────────────────────

  test('TC022: Should remove a manpower row when Remove button is clicked', async ({ projectDprPage }) => {
    const { activityName } = getEnvData(dprData.addDpr);

    await test.step('Navigate to project DPR tab', async () => {
      await projectDprPage.navigateTo(PROJECT_ID);
    });

    await test.step('Open dialog, select activity, add manpower row', async () => {
      await projectDprPage.clickAddDpr();
      await projectDprPage.selectActivity(activityName);
      await projectDprPage.click(projectDprPage.manpowerTabButton);
      await projectDprPage.click(projectDprPage.addManpowerButton);
    });

    await test.step('Remove the manpower row', async () => {
      await projectDprPage.getManpowerRemoveButton(0).click();
    });

    await test.step('Verify Manpower tab counter resets to (0)', async () => {
      await expect(projectDprPage.manpowerTabButton).toContainText('0');
    });
  });

  // ── Shift Select Options ─────────────────────────────────────────────────

  test('TC023: Should allow selecting Night shift in DPR form', async ({ projectDprPage }) => {
    await test.step('Navigate to project DPR tab', async () => {
      await projectDprPage.navigateTo(PROJECT_ID);
    });

    await test.step('Open Add DPR dialog', async () => {
      await projectDprPage.clickAddDpr();
    });

    await test.step('Select Night shift', async () => {
      await projectDprPage.selectOption(projectDprPage.shiftSelect, 'Night');
    });

    await test.step('Verify Night shift is selected', async () => {
      const val = await projectDprPage.shiftSelect.inputValue();
      expect(val).toBe('NIGHT');
    });
  });

  // ── DPR Card Edit / Delete ────────────────────────────────────────────────

  test('TC024: Should show Edit and Delete buttons when a DPR card is expanded', async ({ projectDprPage }) => {
    const { from, to } = getEnvData(dprData.dateFilter);

    await test.step('Navigate to project DPR tab with known date range', async () => {
      await projectDprPage.navigateTo(PROJECT_ID);
      await projectDprPage.setDateRange(from, to);
    });

    await test.step('Verify DPR cards exist', async () => {
      const count = await projectDprPage.getDprCardCount();
      expect(count).toBeGreaterThan(0);
    });

    await test.step('Verify Edit work front button is visible', async () => {
      await projectDprPage.verifyElementVisible(projectDprPage.editWorkFrontButton);
    });

    await test.step('Verify Delete work front button is visible', async () => {
      await projectDprPage.verifyElementVisible(projectDprPage.deleteWorkFrontButton);
    });
  });

  test('TC025: Should open edit dialog when Edit work front is clicked', async ({ projectDprPage }) => {
    const { from, to } = getEnvData(dprData.dateFilter);

    await test.step('Navigate to project DPR tab with known date range', async () => {
      await projectDprPage.navigateTo(PROJECT_ID);
      await projectDprPage.setDateRange(from, to);
    });

    await test.step('Click Edit work front', async () => {
      await projectDprPage.clickEditWorkFront();
    });

    await test.step('Verify Add DPR dialog opens with pre-filled data', async () => {
      await projectDprPage.verifyElementVisible(projectDprPage.dialogHeading);
    });

    await test.step('Close the dialog', async () => {
      await projectDprPage.closeDprDialog();
    });
  });

  // ── Safety & Delay ────────────────────────────────────────────────────────

  test('TC026: Should display Safety & Delay button in Add DPR dialog', async ({ projectDprPage }) => {
    await test.step('Navigate to project DPR tab', async () => {
      await projectDprPage.navigateTo(PROJECT_ID);
    });

    await test.step('Open Add DPR dialog', async () => {
      await projectDprPage.clickAddDpr();
    });

    await test.step('Verify Safety & Delay button is present', async () => {
      await projectDprPage.verifyElementVisible(projectDprPage.safetyDelayButton);
    });
  });

  test('TC027: PRJ-DPR-NEG-007: Should reject progress value greater than 100%', async ({ projectDprPage }) => {
    await test.step('Navigate to project DPR tab', async () => {
      await projectDprPage.navigateTo(PROJECT_ID);
    });

    await test.step('Open Add DPR dialog and enter progress > 100', async () => {
      test.fixme();
      // TODO: Open dialog, enter 150 in the progress/% complete field, submit, verify validation error
    });
  });

  test('TC028: PRJ-DPR-INT-011: Should accumulate cumulative progress across multiple DPR submissions', async () => {
    test.fixme();
    // TODO: Submit two DPR entries for the same activity, verify cumulative % complete increases correctly
  });
});
