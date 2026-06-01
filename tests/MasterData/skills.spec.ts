import { test, expect } from '../../Fixtures/MasterData/skills.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import skillsData from '../../Test-data/MasterData/skills.data.json';

test.describe('Master Data — Skills', () => {
  // Shared across both tests — Test 1 sets it, Test 2 deletes it
  let createdCode = '';

  // ── Test 1: Full flow ───────────────────────────────────────────────────────
  test('Skills: navigation, elements, add, edit', async ({ skillsPage, page }) => {
    Logger.testStart('Skills Test');

    const { tableHeaders, newSkill } = getEnvData(skillsData);
    const suffix = Date.now().toString().slice(-6);
    const code = `${newSkill.codePrefix}${suffix}`;
    createdCode = code;

    // ── TC001: Navigate and verify URL ─────────────────────────────────────
    await test.step('TC001: Navigate to Skills page and verify URL', async () => {
      await skillsPage.navigateToSkills();
      await expect(page).toHaveURL(/.*\/admin\/skills/);
    });

    // ── TC002: Page heading ─────────────────────────────────────────────────
    await test.step('TC002: Verify page heading is "Skills"', async () => {
      await skillsPage.verifyPageHeading();
    });

    // ── TC003: Table headers ────────────────────────────────────────────────
    await test.step('TC003: Verify all column headers are present', async () => {
      await skillsPage.verifyTableHeaders(tableHeaders);
    });

    // ── TC004: All page elements ────────────────────────────────────────────
    await test.step('TC004: Verify heading, tip banner, add button, search and breadcrumbs', async () => {
      await skillsPage.verifyAllPageElements();
    });

    // ── TC005: Table has at least one row ───────────────────────────────────
    await test.step('TC005: Verify table has at least one existing skill', async () => {
      const count = await skillsPage.getRowCount();
      expect(count).toBeGreaterThan(0);
    });

    // ── TC006: Add form opens and can be cancelled ──────────────────────────
    await test.step('TC006: Open Add form and cancel it', async () => {
      await skillsPage.clickAddSkill();
      await skillsPage.verifyAddFormVisible();
      await skillsPage.cancelForm();
    });

    // ── TC007: Add new skill ────────────────────────────────────────────────
    await test.step('TC007: Add a new skill and verify it appears in the table', async () => {
      await skillsPage.clickAddSkill();
      await skillsPage.fillAddForm({
        code,
        name: `${newSkill.name} ${suffix}`,
        description: newSkill.description,
        sortOrder: newSkill.sortOrder,
      });
      await skillsPage.submitAddForm();
      await skillsPage.verifyRowExists(code);
    });

    // ── TC008: Edit the skill ───────────────────────────────────────────────
    await test.step('TC008: Edit the skill name and verify update', async () => {
      await skillsPage.clickEditByCode(code);
      await skillsPage.verifyEditFormVisible();
      await skillsPage.nameInput.clear();
      await skillsPage.fill(skillsPage.nameInput, `${newSkill.updatedName} ${suffix}`);
      await skillsPage.submitEditForm();
      await skillsPage.verifyRowExists(code);
    });

    Logger.testEnd('Skills Test', 'COMPLETED');
  });

  // ── Test 2: Cleanup ─────────────────────────────────────────────────────────
  test('Skills: Cleanup — delete the skill created in Test 1', async ({ skillsPage }) => {
    Logger.testStart('Skills Cleanup');

    await test.step('Navigate to Skills page', async () => {
      await skillsPage.navigateToSkills();
    });

    await test.step('Delete the created skill and verify it is removed', async () => {
      if (createdCode && (await skillsPage.getRowByCode(createdCode).count()) > 0) {
        await skillsPage.deleteByCode(createdCode);
        await skillsPage.verifyRowNotExists(createdCode);
      }
    });

    Logger.testEnd('Skills Cleanup', 'COMPLETED');
  });
});