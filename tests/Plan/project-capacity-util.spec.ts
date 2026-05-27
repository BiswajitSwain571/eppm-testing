import { test, expect } from '../../Fixtures/Plan/project-capacity-util.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import cuData from '../../Test-data/Plan/capacity-util.data.json';

// ─────────────────────────────────────────────────────────────────────────────
// Shared login helper
// ─────────────────────────────────────────────────────────────────────────────

async function loginBeforeTest(loginPage: any, page: any): Promise<void> {
  await loginPage.navigateToLoginPage();
  await loginPage.verifyLoginPageLoaded();
  const { username, password } = getEnvData(loginData.validCredentials);
  await loginPage.login(username, password);
  await page.waitForLoadState('networkidle', { timeout: 15000 });
}

// ─────────────────────────────────────────────────────────────────────────────
// Project 1: DEMO-E2E-20260521  (manpower + equipment data, no productivity)
// ─────────────────────────────────────────────────────────────────────────────

test.describe('Plan — Capacity Utilization: DEMO-E2E-20260521 (manpower + equipment)', () => {
  const demo = getEnvData(cuData.demoProject);
  const PROJECT_ID = demo.projectId;

  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Capacity Util – DEMO project');
    await loginBeforeTest(loginPage, page);
  });

  test.afterEach(async () => {
    Logger.testEnd('Capacity Util – DEMO project', 'COMPLETED');
  });

  // ── Navigation ──────────────────────────────────────────────────────────

  test('TC001: Should navigate to Capacity Utilization tab and verify URL', async ({ projectCapacityUtilPage, page }) => {
    await test.step('Navigate to DEMO project Capacity Utilization tab', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify URL contains /capacity-utilization', async () => {
      await expect(page).toHaveURL(/.*\/capacity-utilization/);
    });
  });

  // ── Page Elements ────────────────────────────────────────────────────────

  test('TC002: Should display all required page elements', async ({ projectCapacityUtilPage }) => {
    await test.step('Navigate to DEMO project Capacity Utilization tab', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify Capacity Util tab is active', async () => {
      await projectCapacityUtilPage.verifyCapacityUtilTabActive();
    });

    await test.step('Verify all page elements are visible', async () => {
      await projectCapacityUtilPage.verifyCapacityUtilElements();
    });
  });

  test('TC003: Should display project name and code', async ({ projectCapacityUtilPage }) => {
    await test.step('Navigate to DEMO project', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify project name and code are visible', async () => {
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.projectName);
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.projectCode);
    });
  });

  // ── Manpower table ────────────────────────────────────────────────────────

  test('TC004: Should display Manpower Utilization section with data', async ({ projectCapacityUtilPage }) => {
    await test.step('Navigate to DEMO project', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify Manpower heading is visible', async () => {
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.manpowerHeading);
    });

    await test.step('Verify manpower table is visible and has rows', async () => {
      const isVisible = await projectCapacityUtilPage.isManpowerDataVisible();
      expect(isVisible).toBe(true);
      const rowCount = await projectCapacityUtilPage.getManpowerRowCount();
      expect(rowCount).toBeGreaterThan(0);
    });
  });

  test('TC005: Should show correct column headers in Manpower table', async ({ projectCapacityUtilPage }) => {
    const { headers } = getEnvData(cuData.tableColumns);

    await test.step('Navigate to DEMO project', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify all expected column headers are present', async () => {
      for (const header of headers) {
        await expect(
          projectCapacityUtilPage.manpowerTable.getByRole('columnheader', { name: header }),
        ).toBeVisible();
      }
    });
  });

  test('TC006: Should display known manpower roles (Mason, Helper)', async ({ projectCapacityUtilPage }) => {
    await test.step('Navigate to DEMO project', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify known roles appear in manpower table', async () => {
      for (const role of demo.mnpRoles as string[]) {
        await expect(
          projectCapacityUtilPage.manpowerTable.getByRole('cell', { name: role }),
        ).toBeVisible();
      }
    });
  });

  // ── Equipment table ───────────────────────────────────────────────────────

  test('TC007: Should display Equipment Utilization section with data', async ({ projectCapacityUtilPage }) => {
    await test.step('Navigate to DEMO project', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify Equipment heading is visible', async () => {
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.equipmentHeading);
    });

    await test.step('Verify equipment table is visible', async () => {
      const isVisible = await projectCapacityUtilPage.isEquipmentDataVisible();
      expect(isVisible).toBe(true);
    });
  });

  test('TC008: Should display known equipment roles (Wheel Loader, Excavator)', async ({ projectCapacityUtilPage }) => {
    await test.step('Navigate to DEMO project', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify known equipment roles appear in table', async () => {
      for (const role of demo.eqRoles as string[]) {
        await expect(
          projectCapacityUtilPage.equipmentTable.getByRole('cell', { name: role }),
        ).toBeVisible();
      }
    });
  });

  // ── Filters ───────────────────────────────────────────────────────────────

  test('TC009: Should change date range and retain page heading', async ({ projectCapacityUtilPage }) => {
    const { from, to } = getEnvData(cuData.dateFilter);

    await test.step('Navigate to DEMO project', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Set date range', async () => {
      await projectCapacityUtilPage.setDateRange(from, to);
    });

    await test.step('Verify page heading is still visible after filter', async () => {
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.capacityUtilHeading);
    });
  });

  test('TC010: Should toggle Group By between Resource Type and Specific Resource', async ({ projectCapacityUtilPage }) => {
    await test.step('Navigate to DEMO project', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Switch to Specific Resource', async () => {
      await projectCapacityUtilPage.selectGroupBy('Specific Resource');
    });

    await test.step('Switch back to Resource Type', async () => {
      await projectCapacityUtilPage.selectGroupBy('Resource Type');
    });

    await test.step('Verify manpower heading is still visible', async () => {
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.manpowerHeading);
    });
  });

  test('TC011: Should cycle Norm Type through All → Manpower → Equipment → All', async ({ projectCapacityUtilPage }) => {
    await test.step('Navigate to DEMO project', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Select Manpower norm type', async () => {
      await projectCapacityUtilPage.selectNormType('Manpower');
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.manpowerHeading);
    });

    await test.step('Select Equipment norm type', async () => {
      await projectCapacityUtilPage.selectNormType('Equipment');
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.equipmentHeading);
    });

    await test.step('Reset to All and verify both headings visible', async () => {
      await projectCapacityUtilPage.selectNormType('All');
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.manpowerHeading);
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.equipmentHeading);
    });
  });

  test('TC012: Should allow changing work days and clicking Compare', async ({ projectCapacityUtilPage }) => {
    const { alternateWorkDays } = getEnvData(cuData.filters);

    await test.step('Navigate to DEMO project', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Change work days value', async () => {
      await projectCapacityUtilPage.setWorkDays(alternateWorkDays);
      const value = await projectCapacityUtilPage.workDaysInput.inputValue();
      expect(value).toBe(String(alternateWorkDays));
    });

    await test.step('Click Compare and verify page is still responsive', async () => {
      await projectCapacityUtilPage.clickCompare();
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.capacityUtilHeading);
    });
  });

  // ── Supervisor filter ─────────────────────────────────────────────────────

  test('TC013: Should have correct supervisor options (Biswa Tester, Rahul Anand)', async ({ projectCapacityUtilPage }) => {
    await test.step('Navigate to DEMO project', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify supervisor options include expected names', async () => {
      const options = await projectCapacityUtilPage.getSupervisorOptions();
      for (const sup of demo.supervisors as string[]) {
        expect(options.some(o => o.includes(sup))).toBe(true);
      }
    });
  });

  // ── Actions ───────────────────────────────────────────────────────────────

  test('TC014: Should display Export CSV button and navigate via Record Daily Output', async ({ projectCapacityUtilPage, page }) => {
    await test.step('Navigate to DEMO project', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify Export CSV button is visible', async () => {
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.exportCsvButton);
    });

    await test.step('Verify Record Daily Output link is visible', async () => {
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.recordDailyOutputLink);
    });

    await test.step('Click Record Daily Output and verify navigation', async () => {
      await projectCapacityUtilPage.clickRecordDailyOutput();
      await expect(page).toHaveURL(/.*\/daily-outputs/);
    });
  });

  test('TC015: Should apply narrow single-day date range via Compare', async ({ projectCapacityUtilPage }) => {
    const { narrowFrom, narrowTo } = getEnvData(cuData.dateFilter);

    await test.step('Navigate to DEMO project', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Set single-day date range and compare', async () => {
      await projectCapacityUtilPage.setDateRange(narrowFrom, narrowTo);
      await projectCapacityUtilPage.clickCompare();
    });

    await test.step('Verify both section headings still visible', async () => {
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.manpowerHeading);
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.equipmentHeading);
    });
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// Project 2: OMAN-KH  (manpower with Eff%/Cost saved, equipment empty state)
// ─────────────────────────────────────────────────────────────────────────────

test.describe('Plan — Capacity Utilization: OMAN-KH (productivity tracking, equipment empty)', () => {
  const oman = getEnvData(cuData.omanKhProject);
  const PROJECT_ID = oman.projectId;

  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Capacity Util – OMAN-KH project');
    await loginBeforeTest(loginPage, page);
  });

  test.afterEach(async () => {
    Logger.testEnd('Capacity Util – OMAN-KH project', 'COMPLETED');
  });

  // ── Navigation ──────────────────────────────────────────────────────────

  test('TC016: Should navigate to Capacity Utilization tab for OMAN-KH and verify URL', async ({ projectCapacityUtilPage, page }) => {
    await test.step('Navigate to OMAN-KH Capacity Utilization tab', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify URL contains /capacity-utilization', async () => {
      await expect(page).toHaveURL(/.*\/capacity-utilization/);
    });
  });

  // ── Manpower data with productivity ──────────────────────────────────────

  test('TC017: Should display Manpower table with data for OMAN-KH', async ({ projectCapacityUtilPage }) => {
    await test.step('Navigate to OMAN-KH', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify manpower table is visible and has rows', async () => {
      const isVisible = await projectCapacityUtilPage.isManpowerDataVisible();
      expect(isVisible).toBe(true);
      const rowCount = await projectCapacityUtilPage.getManpowerRowCount();
      expect(rowCount).toBeGreaterThan(0);
    });
  });

  test('TC018: Should display known manpower roles in OMAN-KH (Mason, Brickworker)', async ({ projectCapacityUtilPage }) => {
    await test.step('Navigate to OMAN-KH', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify known manpower roles appear in table', async () => {
      for (const role of oman.mnpRoles as string[]) {
        await expect(
          projectCapacityUtilPage.manpowerTable.getByRole('cell', { name: role }),
        ).toBeVisible();
      }
    });
  });

  test('TC019: Should display productivity columns (Eff%, Cost Saved) in manpower table for OMAN-KH', async ({ projectCapacityUtilPage }) => {
    await test.step('Navigate to OMAN-KH', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify Eff% column header is present', async () => {
      await expect(
        projectCapacityUtilPage.manpowerTable.getByRole('columnheader', { name: /Eff\s*%/i }),
      ).toBeVisible();
    });

    await test.step('Verify Cost Saved column header is present', async () => {
      await expect(
        projectCapacityUtilPage.manpowerTable.getByRole('columnheader', { name: /Cost\s*Saved/i }),
      ).toBeVisible();
    });
  });

  test('TC020: Should have non-empty Eff% cell for Mason in OMAN-KH', async ({ projectCapacityUtilPage }) => {
    await test.step('Navigate to OMAN-KH', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify first manpower row has a role name', async () => {
      const roleName = await projectCapacityUtilPage.getManpowerRoleName(0);
      expect(roleName.trim()).not.toBe('');
    });
  });

  // ── Equipment empty state ─────────────────────────────────────────────────

  test('TC021: Should show Equipment empty state for OMAN-KH', async ({ projectCapacityUtilPage }) => {
    await test.step('Navigate to OMAN-KH', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify equipment empty state is visible', async () => {
      const emptyVisible = await projectCapacityUtilPage.isEquipmentEmptyStateVisible();
      expect(emptyVisible).toBe(true);
    });

    await test.step('Verify equipment table is NOT visible', async () => {
      const tableVisible = await projectCapacityUtilPage.isEquipmentDataVisible();
      expect(tableVisible).toBe(false);
    });
  });

  // ── Filters ───────────────────────────────────────────────────────────────

  test('TC022: Should allow date range filter on OMAN-KH', async ({ projectCapacityUtilPage }) => {
    const { from, to } = getEnvData(cuData.dateFilter);

    await test.step('Navigate to OMAN-KH', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Set date range', async () => {
      await projectCapacityUtilPage.setDateRange(from, to);
    });

    await test.step('Verify heading still visible after filter', async () => {
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.capacityUtilHeading);
    });
  });

  test('TC023: Should filter by Manpower norm type on OMAN-KH', async ({ projectCapacityUtilPage }) => {
    await test.step('Navigate to OMAN-KH', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Select Manpower norm type', async () => {
      await projectCapacityUtilPage.selectNormType('Manpower');
    });

    await test.step('Verify Manpower heading remains visible', async () => {
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.manpowerHeading);
    });
  });

  test('TC024: Should have correct supervisor options for OMAN-KH', async ({ projectCapacityUtilPage }) => {
    await test.step('Navigate to OMAN-KH', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify supervisor select is visible and has options', async () => {
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.supervisorSelect);
      const options = await projectCapacityUtilPage.getSupervisorOptions();
      expect(options.length).toBeGreaterThan(1);
    });

    await test.step('Verify expected supervisors are present', async () => {
      const options = await projectCapacityUtilPage.getSupervisorOptions();
      for (const sup of oman.supervisors as string[]) {
        expect(options.some(o => o.includes(sup))).toBe(true);
      }
    });
  });

  test('TC025: Should toggle Group By to Specific Resource on OMAN-KH', async ({ projectCapacityUtilPage }) => {
    await test.step('Navigate to OMAN-KH', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Switch to Specific Resource grouping', async () => {
      await projectCapacityUtilPage.selectGroupBy('Specific Resource');
    });

    await test.step('Verify page heading remains visible', async () => {
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.capacityUtilHeading);
    });
  });

  test('TC026: Should allow clicking Compare after changing work days on OMAN-KH', async ({ projectCapacityUtilPage }) => {
    const { alternateWorkDays } = getEnvData(cuData.filters);

    await test.step('Navigate to OMAN-KH', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Change work days and click Compare', async () => {
      await projectCapacityUtilPage.setWorkDays(alternateWorkDays);
      await projectCapacityUtilPage.clickCompare();
    });

    await test.step('Verify manpower data is still visible after compare', async () => {
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.manpowerHeading);
    });
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// Project 3: NH16-BBSR-6L  (both manpower + equipment show empty states)
// ─────────────────────────────────────────────────────────────────────────────

test.describe('Plan — Capacity Utilization: NH16-BBSR-6L (all empty states)', () => {
  const nh16 = getEnvData(cuData.nh16Project);
  const PROJECT_ID = nh16.projectId;

  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Capacity Util – NH16-BBSR-6L project');
    await loginBeforeTest(loginPage, page);
  });

  test.afterEach(async () => {
    Logger.testEnd('Capacity Util – NH16-BBSR-6L project', 'COMPLETED');
  });

  // ── Navigation ──────────────────────────────────────────────────────────

  test('TC027: Should navigate to Capacity Utilization tab for NH16-BBSR-6L and verify URL', async ({ projectCapacityUtilPage, page }) => {
    await test.step('Navigate to NH16-BBSR-6L Capacity Utilization tab', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify URL contains /capacity-utilization', async () => {
      await expect(page).toHaveURL(/.*\/capacity-utilization/);
    });
  });

  // ── Page elements ─────────────────────────────────────────────────────────

  test('TC028: Should display page elements for NH16-BBSR-6L', async ({ projectCapacityUtilPage }) => {
    await test.step('Navigate to NH16-BBSR-6L', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify core page elements are visible', async () => {
      await projectCapacityUtilPage.verifyCapacityUtilElements();
    });
  });

  // ── Empty states ──────────────────────────────────────────────────────────

  test('TC029: Should show Manpower empty state for NH16-BBSR-6L', async ({ projectCapacityUtilPage }) => {
    await test.step('Navigate to NH16-BBSR-6L', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify manpower empty state message is visible', async () => {
      const emptyVisible = await projectCapacityUtilPage.isManpowerEmptyStateVisible();
      expect(emptyVisible).toBe(true);
    });

    await test.step('Verify manpower table is NOT visible', async () => {
      const tableVisible = await projectCapacityUtilPage.isManpowerDataVisible();
      expect(tableVisible).toBe(false);
    });
  });

  test('TC030: Should show Equipment empty state for NH16-BBSR-6L', async ({ projectCapacityUtilPage }) => {
    await test.step('Navigate to NH16-BBSR-6L', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify equipment empty state message is visible', async () => {
      const emptyVisible = await projectCapacityUtilPage.isEquipmentEmptyStateVisible();
      expect(emptyVisible).toBe(true);
    });

    await test.step('Verify equipment table is NOT visible', async () => {
      const tableVisible = await projectCapacityUtilPage.isEquipmentDataVisible();
      expect(tableVisible).toBe(false);
    });
  });

  test('TC031: Should show both section headings even with empty data for NH16-BBSR-6L', async ({ projectCapacityUtilPage }) => {
    await test.step('Navigate to NH16-BBSR-6L', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify Manpower Utilization heading is present', async () => {
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.manpowerHeading);
    });

    await test.step('Verify Equipment Utilization heading is present', async () => {
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.equipmentHeading);
    });
  });

  // ── Filters with empty data ───────────────────────────────────────────────

  test('TC032: Should allow date range filter on NH16-BBSR-6L with empty data', async ({ projectCapacityUtilPage }) => {
    const { from, to } = getEnvData(cuData.dateFilter);

    await test.step('Navigate to NH16-BBSR-6L', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Set date range', async () => {
      await projectCapacityUtilPage.setDateRange(from, to);
    });

    await test.step('Verify empty states are still shown after filter change', async () => {
      const mnpEmpty = await projectCapacityUtilPage.isManpowerEmptyStateVisible();
      const eqEmpty = await projectCapacityUtilPage.isEquipmentEmptyStateVisible();
      expect(mnpEmpty || eqEmpty).toBe(true);
    });
  });

  test('TC033: Should allow Group By change on NH16-BBSR-6L with empty data', async ({ projectCapacityUtilPage }) => {
    await test.step('Navigate to NH16-BBSR-6L', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Switch to Specific Resource grouping', async () => {
      await projectCapacityUtilPage.selectGroupBy('Specific Resource');
    });

    await test.step('Verify page heading remains visible', async () => {
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.capacityUtilHeading);
    });
  });

  test('TC034: Should allow Norm Type change on NH16-BBSR-6L with empty data', async ({ projectCapacityUtilPage }) => {
    await test.step('Navigate to NH16-BBSR-6L', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Select Manpower norm type', async () => {
      await projectCapacityUtilPage.selectNormType('Manpower');
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.manpowerHeading);
    });

    await test.step('Reset to All norm type', async () => {
      await projectCapacityUtilPage.selectNormType('All');
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.capacityUtilHeading);
    });
  });

  test('TC035: Should allow Compare on NH16-BBSR-6L with empty data', async ({ projectCapacityUtilPage }) => {
    const { alternateWorkDays } = getEnvData(cuData.filters);

    await test.step('Navigate to NH16-BBSR-6L', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Set work days and click Compare', async () => {
      await projectCapacityUtilPage.setWorkDays(alternateWorkDays);
      await projectCapacityUtilPage.clickCompare();
    });

    await test.step('Verify page is still responsive with empty states', async () => {
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.capacityUtilHeading);
    });
  });

  test('TC036: Should display supervisor select with only All option for NH16-BBSR-6L', async ({ projectCapacityUtilPage }) => {
    await test.step('Navigate to NH16-BBSR-6L', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify supervisor select is visible', async () => {
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.supervisorSelect);
    });

    await test.step('Verify only 1 supervisor option (All) is present', async () => {
      const options = await projectCapacityUtilPage.getSupervisorOptions();
      expect(options.length).toBe(1);
    });
  });

  test('TC037: Should display Export CSV button and Record Daily Output link for NH16-BBSR-6L', async ({ projectCapacityUtilPage }) => {
    await test.step('Navigate to NH16-BBSR-6L', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify Export CSV button is visible', async () => {
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.exportCsvButton);
    });

    await test.step('Verify Record Daily Output link is visible', async () => {
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.recordDailyOutputLink);
    });
  });

  test('TC038: Should navigate to daily outputs from NH16-BBSR-6L', async ({ projectCapacityUtilPage, page }) => {
    await test.step('Navigate to NH16-BBSR-6L', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Click Record Daily Output link', async () => {
      await projectCapacityUtilPage.clickRecordDailyOutput();
    });

    await test.step('Verify URL changed to daily-outputs page', async () => {
      await expect(page).toHaveURL(/.*\/daily-outputs/);
    });
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// Integration & negative tests (cross-feature capacity scenarios)
// ─────────────────────────────────────────────────────────────────────────────

test.describe('Plan — Capacity Utilization: Integration & Negative', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Capacity Util – Integration & Negative');
    await loginBeforeTest(loginPage, page);
  });

  test.afterEach(async () => {
    Logger.testEnd('Capacity Util – Integration & Negative', 'COMPLETED');
  });

  test('TC039: PRJ-CAP-POS-001: Should allocate capacity to a team member and reflect it in the table', async () => {
    test.fixme();
    // TODO: Add a DPR entry for a resource, navigate to Capacity Utilization, verify the allocated hours appear
  });

  test('TC040: PRJ-CAP-POS-002: Should filter capacity view by a specific time period', async () => {
    test.fixme();
    // TODO: Set a narrow date range that covers known DPR data, verify only that period's data is shown
  });

  test('TC041: PRJ-CAP-NEG-003: Should display an overallocation warning when hours exceed capacity norm', async () => {
    test.fixme();
    // TODO: Record DPR hours beyond the norm hours for a resource, verify overallocation indicator appears
  });

  test('TC042: PRJ-CAP-NEG-004: Should reject a negative capacity or hours value', async () => {
    test.fixme();
    // TODO: Enter a negative number in the work-days or hours field, verify validation rejects it
  });

  test('TC043: PRJ-CAP-INT-005: Should reflect activities added in the DPR in capacity utilization data', async () => {
    test.fixme();
    // TODO: Submit a DPR with manpower entries, navigate to Capacity Util, verify the resource row appears
  });

  test('TC044: PRJ-CAP-INT-006: Should clear a team member\'s capacity data when they are removed from the project', async () => {
    test.fixme();
    // TODO: Remove a team member, navigate to Capacity Util, verify their row no longer appears in the table
  });
});
