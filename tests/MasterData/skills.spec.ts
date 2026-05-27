import { test, expect } from '../../Fixtures/MasterData/skills.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import masterData from '../../Test-data/MasterData/master-data.data.json';

test.describe('Master Data — Skills', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Skills Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Skills Test', 'COMPLETED');
  });

  test('TC001: Should navigate to Skills page and verify URL', async ({ skillsPage, page }) => {
    await test.step('Navigate to Skills page', async () => {
      await skillsPage.navigateToSkills();
    });

    await test.step('Verify URL contains /admin/skills', async () => {
      await expect(page).toHaveURL(/.*\/admin\/skills/);
    });
  });

  test('TC002: Should display correct page heading', async ({ skillsPage }) => {
    await test.step('Navigate to Skills page', async () => {
      await skillsPage.navigateToSkills();
    });

    await test.step('Verify page heading is "Skills"', async () => {
      const { expectedHeading } = getEnvData(masterData.skills);
      await skillsPage.verifyElementVisible(skillsPage.pageHeading);
      await skillsPage.verifyText(skillsPage.pageHeading, expectedHeading);
    });
  });

  test('TC003: Should display correct page subtitle', async ({ skillsPage }) => {
    await test.step('Navigate to Skills page', async () => {
      await skillsPage.navigateToSkills();
    });

    await test.step('Verify subtitle describes the Skills picker purpose', async () => {
      const { expectedSubtitle } = getEnvData(masterData.skills);
      await skillsPage.verifyElementVisible(skillsPage.pageSubtitle);
      await skillsPage.verifyText(skillsPage.pageSubtitle, expectedSubtitle);
    });
  });

  test('TC004: Should display Add Skill button', async ({ skillsPage }) => {
    await test.step('Navigate to Skills page', async () => {
      await skillsPage.navigateToSkills();
    });

    await test.step('Verify Add Skill button is visible', async () => {
      await skillsPage.verifyAddSkillButtonVisible();
    });
  });

  test('TC005: Should display the skills table with correct column headers', async ({ skillsPage }) => {
    await test.step('Navigate to Skills page', async () => {
      await skillsPage.navigateToSkills();
    });

    await test.step('Verify all column headers are present', async () => {
      const { tableHeaders } = getEnvData(masterData.skills);
      for (const header of tableHeaders) {
        await skillsPage.verifyElementVisible(
          skillsPage.tableHeaders.filter({ hasText: header }),
        );
      }
    });
  });

  test('TC006: Should display skill rows in the table', async ({ skillsPage }) => {
    await test.step('Navigate to Skills page', async () => {
      await skillsPage.navigateToSkills();
    });

    await test.step('Verify at least one skill row is displayed', async () => {
      const rowCount = await skillsPage.getRowCount();
      expect(rowCount).toBeGreaterThan(0);
    });
  });

  test('TC007: Should verify all Skills page elements are present', async ({ skillsPage }) => {
    await test.step('Navigate to Skills page', async () => {
      await skillsPage.navigateToSkills();
    });

    await test.step('Verify all page elements: heading, subtitle, Add Skill button and table', async () => {
      await skillsPage.verifyAllPageElements();
    });
  });
});
