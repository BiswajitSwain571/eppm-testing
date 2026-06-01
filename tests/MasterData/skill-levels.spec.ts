import { test, expect } from '../../Fixtures/MasterData/skill-levels.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import skillLevelsData from '../../Test-data/MasterData/skill-levels.data.json';

test.describe('Master Data — Skill Levels', () => {
  // Shared across both tests — Test 1 sets it, Test 2 deletes it
  let createdCode = '';

  // ── Test 1: Full flow ───────────────────────────────────────────────────────
  test('Skill Levels: navigation, elements, add, edit', async ({ skillLevelsPage, page }) => {
    Logger.testStart('Skill Levels Test');

    const { tableHeaders, newLevel } = getEnvData(skillLevelsData);
    const suffix = Date.now().toString().slice(-6);
    const code = `${newLevel.codePrefix}${suffix}`;
    createdCode = code;

    // ── TC001: Navigate and verify URL ─────────────────────────────────────
    await test.step('TC001: Navigate to Skill Levels page and verify URL', async () => {
      await skillLevelsPage.navigateToSkillLevels();
      await expect(page).toHaveURL(/.*\/admin\/skill-levels/);
    });

    // ── TC002: Page heading ─────────────────────────────────────────────────
    await test.step('TC002: Verify page heading is "Skill Levels"', async () => {
      await skillLevelsPage.verifyPageHeading();
    });

    // ── TC003: Table headers ────────────────────────────────────────────────
    await test.step('TC003: Verify all column headers are present', async () => {
      await skillLevelsPage.verifyTableHeaders(tableHeaders);
    });

    // ── TC004: All page elements ────────────────────────────────────────────
    await test.step('TC004: Verify heading, tip banner, add button, search and breadcrumbs', async () => {
      await skillLevelsPage.verifyAllPageElements();
    });

    // ── TC005: Table has at least one row ───────────────────────────────────
    await test.step('TC005: Verify table has at least one existing skill level', async () => {
      const count = await skillLevelsPage.getRowCount();
      expect(count).toBeGreaterThan(0);
    });

    // ── TC006: Add form opens and can be cancelled ──────────────────────────
    await test.step('TC006: Open Add form and cancel it', async () => {
      await skillLevelsPage.clickAddLevel();
      await skillLevelsPage.verifyAddFormVisible();
      await skillLevelsPage.cancelForm();
    });

    // ── TC007: Add new skill level ──────────────────────────────────────────
    await test.step('TC007: Add a new skill level and verify it appears in the table', async () => {
      await skillLevelsPage.clickAddLevel();
      await skillLevelsPage.fillAddForm({
        code,
        name: `${newLevel.name} ${suffix}`,
        description: newLevel.description,
        sortOrder: newLevel.sortOrder,
      });
      await skillLevelsPage.submitAddForm();
      await skillLevelsPage.verifyRowExists(code);
    });

    // ── TC008: Edit the skill level ─────────────────────────────────────────
    await test.step('TC008: Edit the skill level name and verify update', async () => {
      await skillLevelsPage.clickEditByCode(code);
      await skillLevelsPage.verifyEditFormVisible();
      await skillLevelsPage.nameInput.clear();
      await skillLevelsPage.fill(skillLevelsPage.nameInput, `${newLevel.updatedName} ${suffix}`);
      await skillLevelsPage.submitEditForm();
      await skillLevelsPage.verifyRowExists(code);
    });

    Logger.testEnd('Skill Levels Test', 'COMPLETED');
  });

  // ── Test 2: Cleanup ─────────────────────────────────────────────────────────
  test('Skill Levels: Cleanup — delete the skill level created in Test 1', async ({ skillLevelsPage }) => {
    Logger.testStart('Skill Levels Cleanup');

    await test.step('Navigate to Skill Levels page', async () => {
      await skillLevelsPage.navigateToSkillLevels();
    });

    await test.step('Delete the created skill level and verify it is removed', async () => {
      if (createdCode && (await skillLevelsPage.getRowByCode(createdCode).count()) > 0) {
        await skillLevelsPage.deleteByCode(createdCode);
        await skillLevelsPage.verifyRowNotExists(createdCode);
      }
    });

    Logger.testEnd('Skill Levels Cleanup', 'COMPLETED');
  });
});