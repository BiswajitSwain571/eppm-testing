/**
 * Capacity Utilisation — Integration Tests (DPR data drives CU tables)
 * Manual TC refs: TC-I-DPR-CU-MNP-*, TC-I-DPR-CU-EQ-*
 * Business rules: BR-06, BR-07, BR-12
 *
 * Precondition: OMAN-KH project has seeded manpower data in CU (with productivity tracking).
 *               DEMO project has both manpower + equipment data in CU.
 *               NH16-BBSR-6L has no data — validates empty states.
 */
import { test, expect } from '../../Fixtures/Plan/project-capacity-util.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import cuData from '../../Test-data/Plan/capacity-util.data.json';

async function loginBeforeTest(loginPage: any, page: any): Promise<void> {
  await loginPage.navigateToLoginPage();
  await loginPage.verifyLoginPageLoaded();
  const { username, password } = getEnvData(loginData.validCredentials);
  await loginPage.login(username, password);
  await page.waitForLoadState('networkidle', { timeout: 15000 });
}

// ── DPR Manpower → Capacity Util (DEMO project) ───────────────────────────────

test.describe('CU Integration — DPR Manpower feeds CU table (BR-06)', () => {
  const demo = getEnvData(cuData.demoProject);

  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('CU Manpower Integration Test');
    await loginBeforeTest(loginPage, page);
  });

  test.afterEach(async () => {
    Logger.testEnd('CU Manpower Integration Test', 'COMPLETED');
  });

  // TC-I-DPR-CU-MNP-001
  test('TC-I-DPR-CU-MNP-001: [BR-06] DEMO project — Manpower table should be visible after DPR with manpower rows', async ({ projectCapacityUtilPage }) => {
    await test.step('Navigate to DEMO project Capacity Utilisation', async () => {
      await projectCapacityUtilPage.navigateTo(demo.projectId);
    });

    await test.step('Verify manpower table is visible (not empty state)', async () => {
      const isVisible = await projectCapacityUtilPage.isManpowerDataVisible();
      expect(isVisible).toBe(true);
    });

    await test.step('Verify manpower table has at least one data row', async () => {
      const rowCount = await projectCapacityUtilPage.getManpowerRowCount();
      expect(rowCount).toBeGreaterThan(0);
    });
  });

  // TC-I-DPR-CU-MNP-002
  test('TC-I-DPR-CU-MNP-002: [BR-06] DEMO project — "For the Day" column should have non-empty values in manpower table', async ({ projectCapacityUtilPage }) => {
    await test.step('Navigate to DEMO project Capacity Utilisation', async () => {
      await projectCapacityUtilPage.navigateTo(demo.projectId);
    });

    await test.step('Verify manpower table is visible', async () => {
      const isVisible = await projectCapacityUtilPage.isManpowerDataVisible();
      expect(isVisible).toBe(true);
    });

    await test.step('Verify "For the Day" value for first manpower row is non-empty', async () => {
      const forDay = await projectCapacityUtilPage.getManpowerForDayText(0);
      expect(forDay.trim()).not.toBe('');
    });
  });

  // TC-I-DPR-CU-MNP-003: Eff% column present when productivity norms set (OMAN-KH)
  test('TC-I-DPR-CU-MNP-003: [BR-12] OMAN-KH project — Eff% column should be visible when productivity norms are set', async ({ projectCapacityUtilPage }) => {
    const oman = getEnvData(cuData.omanKhProject);

    await test.step('Navigate to OMAN-KH Capacity Utilisation', async () => {
      await projectCapacityUtilPage.navigateTo(oman.projectId);
    });

    await test.step('Verify manpower table is visible', async () => {
      const isVisible = await projectCapacityUtilPage.isManpowerDataVisible();
      expect(isVisible).toBe(true);
    });

    await test.step('Verify Eff% column header exists in manpower table', async () => {
      await expect(
        projectCapacityUtilPage.manpowerTable.getByRole('columnheader', { name: /Eff\s*%/i }),
      ).toBeVisible();
    });

    await test.step('Verify Cost Saved column header exists in manpower table', async () => {
      await expect(
        projectCapacityUtilPage.manpowerTable.getByRole('columnheader', { name: /Cost\s*Saved/i }),
      ).toBeVisible();
    });
  });
});

// ── DPR Equipment → Capacity Util (DEMO project) ──────────────────────────────

test.describe('CU Integration — DPR Equipment feeds CU table (BR-07)', () => {
  const demo = getEnvData(cuData.demoProject);

  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('CU Equipment Integration Test');
    await loginBeforeTest(loginPage, page);
  });

  test.afterEach(async () => {
    Logger.testEnd('CU Equipment Integration Test', 'COMPLETED');
  });

  // TC-I-DPR-CU-EQ-001
  test('TC-I-DPR-CU-EQ-001: [BR-07] DEMO project — Equipment table should be visible after DPR with equipment rows', async ({ projectCapacityUtilPage }) => {
    await test.step('Navigate to DEMO project Capacity Utilisation', async () => {
      await projectCapacityUtilPage.navigateTo(demo.projectId);
    });

    await test.step('Verify equipment table is visible (not empty state)', async () => {
      const isVisible = await projectCapacityUtilPage.isEquipmentDataVisible();
      expect(isVisible).toBe(true);
    });

    await test.step('Verify equipment table has at least one data row', async () => {
      const rowCount = await projectCapacityUtilPage.getEquipmentRowCount();
      expect(rowCount).toBeGreaterThan(0);
    });
  });

  // Verify known equipment roles appear in DEMO
  test('TC-I-DPR-CU-EQ-002: [BR-07] DEMO project — Equipment table should show known equipment roles from DPR', async ({ projectCapacityUtilPage }) => {
    await test.step('Navigate to DEMO project Capacity Utilisation', async () => {
      await projectCapacityUtilPage.navigateTo(demo.projectId);
    });

    await test.step('Verify known equipment roles appear in the table', async () => {
      for (const role of demo.eqRoles as string[]) {
        await expect(
          projectCapacityUtilPage.equipmentTable.getByRole('cell', { name: role }),
        ).toBeVisible();
      }
    });
  });
});

// ── No DPR → CU shows empty states (NH16 project) ────────────────────────────

test.describe('CU Integration — No DPR data shows empty states (NH16 project)', () => {
  const nh16 = getEnvData(cuData.nh16Project);

  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('CU Empty State Integration Test');
    await loginBeforeTest(loginPage, page);
  });

  test.afterEach(async () => {
    Logger.testEnd('CU Empty State Integration Test', 'COMPLETED');
  });

  // TC-N-INT-006 / TC-N-INT-014
  test('TC-N-INT-006: [BR-06, BR-07] NH16 project with no DPR data — both empty states should be visible', async ({ projectCapacityUtilPage }) => {
    await test.step('Navigate to NH16 Capacity Utilisation', async () => {
      await projectCapacityUtilPage.navigateTo(nh16.projectId);
    });

    await test.step('Verify manpower empty state is visible', async () => {
      const emptyMnp = await projectCapacityUtilPage.isManpowerEmptyStateVisible();
      expect(emptyMnp).toBe(true);
    });

    await test.step('Verify equipment empty state is visible', async () => {
      const emptyEq = await projectCapacityUtilPage.isEquipmentEmptyStateVisible();
      expect(emptyEq).toBe(true);
    });

    await test.step('Verify no manpower or equipment table is present', async () => {
      expect(await projectCapacityUtilPage.isManpowerDataVisible()).toBe(false);
      expect(await projectCapacityUtilPage.isEquipmentDataVisible()).toBe(false);
    });
  });

  // OMAN-KH: equipment empty, manpower has data
  test('TC-I-CU-MIXED: [BR-07] OMAN-KH project — equipment section should show empty state when no equipment DPR', async ({ projectCapacityUtilPage }) => {
    const oman = getEnvData(cuData.omanKhProject);

    await test.step('Navigate to OMAN-KH Capacity Utilisation', async () => {
      await projectCapacityUtilPage.navigateTo(oman.projectId);
    });

    await test.step('Verify equipment empty state is visible', async () => {
      const emptyEq = await projectCapacityUtilPage.isEquipmentEmptyStateVisible();
      expect(emptyEq).toBe(true);
    });

    await test.step('Verify manpower table IS visible (has data)', async () => {
      const mnpVisible = await projectCapacityUtilPage.isManpowerDataVisible();
      expect(mnpVisible).toBe(true);
    });
  });
});
