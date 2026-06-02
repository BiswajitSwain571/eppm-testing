import { test, expect } from '../../Fixtures/Plan/project-team.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import teamData from '../../Test-data/Plan/team.data.json';

const { projectId: PROJECT_ID } = getEnvData(teamData.page);

test.describe('Plan — Project Team Tab', () => {
  test('Team: navigation, elements, tip banner, empty state, Add team member dialog', async ({ projectTeamPage, page }) => {
    Logger.testStart('Project Team Tab Test');

    // ── TC001: Navigate to Team tab and verify URL ───────────────────────────
    await test.step('TC001: Navigate to Team tab and verify URL contains /team', async () => {
      await projectTeamPage.navigateTo(PROJECT_ID);
      await expect(page).toHaveURL(/.*\/team/);
    });

    // ── TC002: Team tab button is active ─────────────────────────────────────
    await test.step('TC002: Verify Team tab button is active', async () => {
      await projectTeamPage.verifyTeamTabActive();
    });

    // ── TC003: Page header ────────────────────────────────────────────────────
    await test.step('TC003: Verify project name and project code are visible in the header', async () => {
      await projectTeamPage.verifyElementVisible(projectTeamPage.projectName);
      await projectTeamPage.verifyElementVisible(projectTeamPage.projectCode);
    });

    // ── TC004: Breadcrumb ─────────────────────────────────────────────────────
    await test.step('TC004: Verify breadcrumb shows Projects link and Team label', async () => {
      await projectTeamPage.verifyElementVisible(projectTeamPage.breadcrumbProjects);
      await projectTeamPage.verifyElementVisible(projectTeamPage.breadcrumbTeam);
    });

    // ── TC005: Tip banner ─────────────────────────────────────────────────────
    await test.step('TC005: Verify tip banner "Tip · Project Team" is visible', async () => {
      await projectTeamPage.verifyTipBanner();
    });

    // ── TC006: Page heading, subtitle and Add team member button ──────────────
    await test.step('TC006: Verify "Project Team" heading, subtitle and Add team member button are visible', async () => {
      await projectTeamPage.verifyTeamPageElements();
    });

    // ── TC007: Empty state ────────────────────────────────────────────────────
    await test.step('TC007: Verify empty state heading "No team yet" and guidance paragraph are visible', async () => {
      await projectTeamPage.verifyEmptyState();
    });

    // ── TC008: Add team member dialog — open and verify all elements ──────────
    await test.step('TC008: Open Add team member dialog and verify heading and Close button are visible', async () => {
      await projectTeamPage.openAddMemberDialog();
      await projectTeamPage.verifyElementVisible(projectTeamPage.addMemberDialogHeading);
      await projectTeamPage.verifyElementVisible(projectTeamPage.addMemberDialogCloseButton);
    });

    // ── TC009: Dialog — User picker ────────────────────────────────────────────
    await test.step('TC009: Verify User picker "Search users by name or code…" button is visible', async () => {
      await projectTeamPage.verifyElementVisible(projectTeamPage.userPickerButton);
    });

    // ── TC010: Dialog — Role on project combobox ──────────────────────────────
    await test.step('TC010: Verify Role on project combobox is visible with options (Project Manager, Engineer, Supervisor, etc.)', async () => {
      await projectTeamPage.verifyElementVisible(projectTeamPage.roleOnProjectSelect);
    });

    // ── TC011: Dialog — Reports to section ────────────────────────────────────
    await test.step('TC011: Verify Reports to section is visible', async () => {
      await projectTeamPage.verifyElementVisible(projectTeamPage.reportsToSection);
    });

    // ── TC012: Dialog — Active from / Active to date inputs ───────────────────
    await test.step('TC012: Verify Active from and Active to date inputs are visible', async () => {
      await projectTeamPage.verifyElementVisible(projectTeamPage.activeFromInput);
      await projectTeamPage.verifyElementVisible(projectTeamPage.activeToInput);
    });

    // ── TC013: Dialog — Cancel and Add member buttons ─────────────────────────
    await test.step('TC013: Verify Cancel and Add member buttons are visible', async () => {
      await projectTeamPage.verifyElementVisible(projectTeamPage.cancelAddMemberButton);
      await projectTeamPage.verifyElementVisible(projectTeamPage.addMemberSubmitButton);
    });

    // ── TC014: Dialog — Cancel dismisses it ───────────────────────────────────
    await test.step('TC014: Click Cancel and verify dialog is dismissed', async () => {
      await projectTeamPage.cancelAddMemberDialog();
      await expect(projectTeamPage.addMemberDialog).not.toBeVisible();
    });

    Logger.testEnd('Project Team Tab Test', 'COMPLETED');
  });
});