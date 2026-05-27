import { test, expect } from '../../Fixtures/MasterData/skill-levels.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import masterData from '../../Test-data/MasterData/master-data.data.json';

test.describe('Master Data — Skill Levels', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Skill Levels Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Skill Levels Test', 'COMPLETED');
  });

  test('TC001: Should navigate to Skill Levels page and verify URL', async ({ skillLevelsPage, page }) => {
    await test.step('Navigate to Skill Levels page', async () => {
      await skillLevelsPage.navigateToSkillLevels();
    });

    await test.step('Verify URL contains /admin/skill-levels', async () => {
      await expect(page).toHaveURL(/.*\/admin\/skill-levels/);
    });
  });

  test('TC002: Should display correct page heading', async ({ skillLevelsPage }) => {
    await test.step('Navigate to Skill Levels page', async () => {
      await skillLevelsPage.navigateToSkillLevels();
    });

    await test.step('Verify page heading is "Skill Levels"', async () => {
      const { expectedHeading } = getEnvData(masterData.skillLevels);
      await skillLevelsPage.verifyElementVisible(skillLevelsPage.pageHeading);
      await skillLevelsPage.verifyText(skillLevelsPage.pageHeading, expectedHeading);
    });
  });

  test('TC003: Should display correct page subtitle', async ({ skillLevelsPage }) => {
    await test.step('Navigate to Skill Levels page', async () => {
      await skillLevelsPage.navigateToSkillLevels();
    });

    await test.step('Verify subtitle describes the Skill Level field purpose', async () => {
      const { expectedSubtitle } = getEnvData(masterData.skillLevels);
      await skillLevelsPage.verifyElementVisible(skillLevelsPage.pageSubtitle);
      await skillLevelsPage.verifyText(skillLevelsPage.pageSubtitle, expectedSubtitle);
    });
  });

  test('TC004: Should display Add Level button', async ({ skillLevelsPage }) => {
    await test.step('Navigate to Skill Levels page', async () => {
      await skillLevelsPage.navigateToSkillLevels();
    });

    await test.step('Verify Add Level button is visible', async () => {
      await skillLevelsPage.verifyAddLevelButtonVisible();
    });
  });

  test('TC005: Should display the skill levels table with correct column headers', async ({ skillLevelsPage }) => {
    await test.step('Navigate to Skill Levels page', async () => {
      await skillLevelsPage.navigateToSkillLevels();
    });

    await test.step('Verify all column headers are present', async () => {
      const { tableHeaders } = getEnvData(masterData.skillLevels);
      for (const header of tableHeaders) {
        await skillLevelsPage.verifyElementVisible(
          skillLevelsPage.tableHeaders.filter({ hasText: header }),
        );
      }
    });
  });

  test('TC006: Should display skill level rows in the table', async ({ skillLevelsPage }) => {
    await test.step('Navigate to Skill Levels page', async () => {
      await skillLevelsPage.navigateToSkillLevels();
    });

    await test.step('Verify at least one skill level row is displayed', async () => {
      const rowCount = await skillLevelsPage.getRowCount();
      expect(rowCount).toBeGreaterThan(0);
    });
  });

  test('TC007: Should verify all Skill Levels page elements are present', async ({ skillLevelsPage }) => {
    await test.step('Navigate to Skill Levels page', async () => {
      await skillLevelsPage.navigateToSkillLevels();
    });

    await test.step('Verify all page elements: heading, subtitle, Add Level button and table', async () => {
      await skillLevelsPage.verifyAllPageElements();
    });
  });
});
