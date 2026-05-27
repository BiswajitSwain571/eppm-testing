import { test, expect } from '../../Fixtures/Admin/admin.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import adminData from '../../Test-data/Admin/admin.data.json';

test.describe('Admin — Organisations', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Organisations Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Organisations Test', 'COMPLETED');
  });

  test('TC001: Should navigate to Organisations page and verify URL', async ({ organisationsPage, page }) => {
    await test.step('Navigate to Organisations page', async () => {
      await organisationsPage.navigateToOrganisations();
    });

    await test.step('Verify URL contains /admin/organisations', async () => {
      await expect(page).toHaveURL(/.*\/admin\/organisations/);
    });
  });

  test('TC002: Should display correct page heading and subtitle', async ({ organisationsPage }) => {
    await test.step('Navigate to Organisations page', async () => {
      await organisationsPage.navigateToOrganisations();
    });

    await test.step('Verify page heading is "Contractor & Organisation Master"', async () => {
      await organisationsPage.verifyPageHeading();
    });

    await test.step('Verify subtitle contains "Main contractors, sub-contractors"', async () => {
      await organisationsPage.verifyPageSubtitle();
    });
  });

  test('TC003: Should display New Organisation link', async ({ organisationsPage }) => {
    await test.step('Navigate to Organisations page', async () => {
      await organisationsPage.navigateToOrganisations();
    });

    await test.step('Verify New Organisation link is visible', async () => {
      await organisationsPage.verifyNewOrganisationLinkVisible();
    });
  });

  test('TC004: Should display search input on Organisations page', async ({ organisationsPage }) => {
    await test.step('Navigate to Organisations page', async () => {
      await organisationsPage.navigateToOrganisations();
    });

    await test.step('Verify search input is visible', async () => {
      await organisationsPage.verifySearchInputVisible();
    });
  });

  test('TC005: Should display the organisations table with correct column headers', async ({ organisationsPage }) => {
    await test.step('Navigate to Organisations page', async () => {
      await organisationsPage.navigateToOrganisations();
    });

    await test.step('Verify all column headers from test data are present', async () => {
      const { tableHeaders } = getEnvData(adminData.organisations);
      for (const header of tableHeaders) {
        await organisationsPage.verifyElementVisible(
          organisationsPage.tableHeaders.filter({ hasText: header }),
        );
      }
    });
  });

  test('TC006: Should display organisation rows in the table', async ({ organisationsPage }) => {
    await test.step('Navigate to Organisations page', async () => {
      await organisationsPage.navigateToOrganisations();
    });

    await test.step('Verify at least one organisation row is displayed', async () => {
      const rowCount = await organisationsPage.getRowCount();
      expect(rowCount).toBeGreaterThan(0);
    });
  });

  test('TC007: Should verify all Organisations page elements are present', async ({ organisationsPage }) => {
    await test.step('Navigate to Organisations page', async () => {
      await organisationsPage.navigateToOrganisations();
    });

    await test.step('Verify all page elements: heading, subtitle, New Organisation link, search, table and pagination', async () => {
      await organisationsPage.verifyAllPageElements();
    });
  });

  test('TC008: ORG-POS-001: Should display organisation details in the table', async ({ organisationsPage }) => {
    await test.step('Navigate to Organisations page', async () => {
      await organisationsPage.navigateToOrganisations();
    });

    await test.step('Verify table is visible with at least one organisation row', async () => {
      await organisationsPage.verifyTableVisible();
      const count = await organisationsPage.getRowCount();
      expect(count).toBeGreaterThan(0);
    });
  });

  test('TC009: ORG-POS-002: Should update an organisation name successfully', async () => {
    test.fixme();
    // TODO: Open edit form for an organisation, change name, save and verify updated name in table
  });

  test('TC010: ORG-POS-003: Should upload a valid image as organisation logo', async () => {
    test.fixme();
    // TODO: Open org edit form, upload a PNG/JPG via file picker, save and verify logo is displayed
  });

  test('TC011: ORG-POS-004: Should display members associated with the organisation', async () => {
    test.fixme();
    // TODO: Open an organisation detail page/members tab and verify the user list is shown
  });

  test('TC012: ORG-NEG-006: Should reject an invalid file type uploaded as organisation logo', async () => {
    test.fixme();
    // TODO: Try uploading a .txt or .exe file as logo and verify an error message appears
  });

  test('TC013: ORG-NEG-007: Should show a validation error when saving with an empty organisation name', async () => {
    test.fixme();
    // TODO: Clear the organisation name field and attempt to save; verify required-field error
  });

  test('TC014: ORG-NEG-008: Should reject a member invitation with an invalid email address', async () => {
    test.fixme();
    // TODO: Enter a malformed email (e.g. "not-an-email"), verify validation error on invite
  });

  test('TC015: ORG-NEG-009: Should prevent non-admin users from editing organisation settings', async () => {
    test.fixme();
    // TODO: Login as non-admin and verify edit controls are absent or restricted
  });

  test('TC016: ORG-INT-010: Should reflect an organisation name change across the entire application', async () => {
    test.fixme();
    // TODO: Update org name, navigate to other modules and verify the new name appears everywhere
  });

  test('TC017: ORG-INT-011: Should show an invited member in the list after they accept the invitation', async () => {
    test.fixme();
    // TODO: Invite a member, accept in another session, verify they appear in the members list
  });
});
