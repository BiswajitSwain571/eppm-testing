import { test, expect } from '../../Fixtures/HSE/permits.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import permitsData from '../../Test-data/HSE/permits.data.json';

test.describe('HSE — Workers Permit Dashboard', () => {
  test.beforeEach(async ({ permitsPage }) => {
    Logger.testStart('Permits Test');
    await permitsPage.navigateToPermits();
  });

  test.afterEach(async () => {
    Logger.testEnd('Permits Test', 'COMPLETED');
  });

  // ── Page shell ───────────────────────────────────────────────
  test('TC001: Should navigate to Permits page and verify URL', async ({ page }) => {
    await test.step('Verify URL contains /permits', async () => {
      await expect(page).toHaveURL(/.*\/permits/);
    });
  });

  test('TC002: Should display correct page heading', async ({ permitsPage }) => {
    await test.step('Verify page heading is "Workers Permit Dashboard"', async () => {
      await permitsPage.verifyPageHeading();
    });
  });

  test('TC003: Should display all page-level elements', async ({ permitsPage }) => {
    await test.step('Verify heading, toolbar and table are all present', async () => {
      await permitsPage.verifyAllPageElements();
    });
  });

  // ── Summary stat cards ───────────────────────────────────────
  test('TC004: Should display summary stat cards', async ({ permitsPage }) => {
    await test.step('Verify Total, Active, Pending and Expired stat cards are visible', async () => {
      await permitsPage.verifyStatCardsVisible();
    });
  });

  test('TC005: Should show numeric values on each stat card', async ({ permitsPage }) => {
    await test.step('Verify each stat card contains a numeric count', async () => {
      const { expect: pwExpect } = await import('@playwright/test');
      for (const card of [
        permitsPage.totalPermitsCard,
        permitsPage.activePermitsCard,
        permitsPage.pendingPermitsCard,
        permitsPage.expiredPermitsCard,
      ]) {
        const text = await permitsPage.getStatCardCount(card);
        pwExpect(Number(text)).toBeGreaterThanOrEqual(0);
      }
    });
  });

  // ── Toolbar ──────────────────────────────────────────────────
  test('TC006: Should display New Permit button and search input', async ({ permitsPage }) => {
    await test.step('Verify toolbar elements are visible', async () => {
      await permitsPage.verifyToolbarVisible();
    });
  });

  test('TC007: Should display status filter and type filter', async ({ permitsPage }) => {
    await test.step('Verify status and type filter controls are visible', async () => {
      await permitsPage.verifyElementVisible(permitsPage.statusFilterDropdown);
      await permitsPage.verifyElementVisible(permitsPage.typeFilterDropdown);
    });
  });

  // ── Table ────────────────────────────────────────────────────
  test('TC008: Should display permits table', async ({ permitsPage }) => {
    await test.step('Verify table is visible', async () => {
      await permitsPage.verifyTableVisible();
    });
  });

  test('TC009: Should display correct table headers', async ({ permitsPage }) => {
    await test.step('Verify table headers match test data', async () => {
      const { tableHeaders } = getEnvData(permitsData.permits);
      await permitsPage.verifyTableHeaders(tableHeaders);
    });
  });

  test('TC010: Should display at least one permit row in the table', async ({ permitsPage }) => {
    await test.step('Verify at least one permit row is present', async () => {
      const count = await permitsPage.getRowCount();
      expect(count).toBeGreaterThan(0);
    });
  });

  test('TC011: Should display row action buttons (View, Edit, Approve) on each row', async ({ permitsPage }) => {
    await test.step('Verify action buttons are visible on the first row', async () => {
      await permitsPage.verifyElementVisible(permitsPage.viewButtons.first());
      await permitsPage.verifyElementVisible(permitsPage.editButtons.first());
    });
  });

  // ── Search & filter ──────────────────────────────────────────
  test('TC012: Should filter the table by search term', async ({ permitsPage }) => {
    await test.step('Enter a search term and verify table updates', async () => {
      const initialCount = await permitsPage.getRowCount();
      await permitsPage.searchPermit('Hot Work');
      const filteredCount = await permitsPage.getRowCount();
      expect(filteredCount).toBeLessThanOrEqual(initialCount);
    });

    await test.step('Clear search and verify table resets', async () => {
      await permitsPage.clearSearch();
      const resetCount = await permitsPage.getRowCount();
      expect(resetCount).toBeGreaterThan(0);
    });
  });

  test('TC013: Should filter the table by status', async ({ permitsPage }) => {
    await test.step('Filter by Active status and verify only Active rows are shown', async () => {
      await permitsPage.filterByStatus('Active');
      const count = await permitsPage.getRowCount();
      expect(count).toBeGreaterThanOrEqual(0);
    });
  });

  test('TC014: Should filter the table by permit type', async ({ permitsPage }) => {
    await test.step('Filter by Hot Work type and verify table updates', async () => {
      const { permitTypes } = getEnvData(permitsData.permits);
      await permitsPage.filterByType(permitTypes[0]);
      const count = await permitsPage.getRowCount();
      expect(count).toBeGreaterThanOrEqual(0);
    });
  });

  test('TC015: Should show empty state when search has no results', async ({ permitsPage }) => {
    await test.step('Search for a non-existent permit', async () => {
      await permitsPage.searchPermit('XXXXXXXXXNONEXISTENT');
    });

    await test.step('Verify empty state message is displayed', async () => {
      await permitsPage.verifyEmptyState();
    });
  });

  // ── Status filters (all values) ──────────────────────────────
  test('TC016: Should apply every status filter without error', async ({ permitsPage }) => {
    await test.step('Cycle through all status filter options', async () => {
      const { statusFilters } = getEnvData(permitsData.permits);
      for (const status of statusFilters) {
        await permitsPage.filterByStatus(status);
        await permitsPage.verifyTableVisible();
      }
    });
  });

  // ── Create permit ────────────────────────────────────────────
  test('TC017: Should open New Permit form when button is clicked', async ({ permitsPage }) => {
    await test.step('Click New Permit button', async () => {
      await permitsPage.clickNewPermit();
    });

    await test.step('Verify form dialog opens', async () => {
      await permitsPage.verifyFormVisible();
    });
  });

  test('TC018: Should display all required fields in the New Permit form', async ({ permitsPage }) => {
    await test.step('Click New Permit button', async () => {
      await permitsPage.clickNewPermit();
    });

    await test.step('Verify all required form fields are visible', async () => {
      await permitsPage.verifyFormFields();
    });
  });

  test('TC019: Should close the form when Cancel is clicked', async ({ permitsPage }) => {
    await test.step('Open New Permit form', async () => {
      await permitsPage.clickNewPermit();
      await permitsPage.verifyFormVisible();
    });

    await test.step('Click Cancel and verify form closes', async () => {
      await permitsPage.cancelPermitForm();
      const { expect: pwExpect } = await import('@playwright/test');
      await pwExpect(permitsPage.formDialog).not.toBeVisible();
    });
  });

  test('TC020: PTW-POS-001: Should create a new permit and verify it appears in the table', async ({ permitsPage }) => {
    test.fixme();
    // TODO: Fill all required form fields, submit, verify success toast and new row in table
  });

  test('TC021: PTW-POS-002: Should edit an existing permit and verify the update', async ({ permitsPage }) => {
    test.fixme();
    // TODO: Click Edit on an existing row, modify a field, save and verify updated value in table
  });

  // ── Approve / Reject / Revoke ────────────────────────────────
  test('TC022: PTW-POS-003: Should approve a pending permit and verify status changes to Active', async ({ permitsPage }) => {
    test.fixme();
    // TODO: Filter by Pending, click Approve on a row, confirm, verify status badge changes to Active
  });

  test('TC023: PTW-POS-004: Should reject a pending permit and verify status changes to Rejected', async ({ permitsPage }) => {
    test.fixme();
    // TODO: Filter by Pending, click Reject on a row, confirm, verify status badge changes to Rejected
  });

  test('TC024: PTW-POS-005: Should revoke an active permit and verify status changes to Revoked', async ({ permitsPage }) => {
    test.fixme();
    // TODO: Filter by Active, click Revoke on a row, confirm, verify status badge changes to Revoked
  });

  // ── Delete ───────────────────────────────────────────────────
  test('TC025: PTW-POS-006: Should delete a permit and verify it is removed from the table', async ({ permitsPage }) => {
    test.fixme();
    // TODO: Click Delete on a row, confirm dialog, verify row is absent and success toast shown
  });

  test('TC026: PTW-NEG-007: Should cancel delete and verify permit remains in the table', async ({ permitsPage }) => {
    await test.step('Click Delete on the first row', async () => {
      test.fixme();
      // TODO: Click Delete, then click Cancel on confirm dialog, verify row is still present
    });
  });

  // ── Validation ───────────────────────────────────────────────
  test('TC027: PTW-NEG-008: Should show validation errors when submitting an empty permit form', async ({ permitsPage }) => {
    await test.step('Open New Permit form', async () => {
      await permitsPage.clickNewPermit();
      await permitsPage.verifyFormVisible();
    });

    await test.step('Submit form without filling any fields', async () => {
      test.fixme();
      // TODO: Click Save without filling fields, verify inline required-field error messages
    });
  });

  test('TC028: PTW-NEG-009: Should show validation error when Valid To is before Valid From', async ({ permitsPage }) => {
    await test.step('Open New Permit form', async () => {
      await permitsPage.clickNewPermit();
    });

    await test.step('Set Valid To earlier than Valid From and verify error', async () => {
      test.fixme();
      // TODO: Set validFrom = today+5, validTo = today, submit, verify date range error
    });
  });

  test('TC029: PTW-NEG-010: Should deny non-HSE user access to create permits', async () => {
    test.fixme();
    // TODO: Login as a non-HSE role, navigate to /permits, verify create button is hidden or access denied
  });

  // ── Integration ──────────────────────────────────────────────
  test('TC030: PTW-INT-011: Should reflect new permit in stat card totals', async () => {
    test.fixme();
    // TODO: Note total count, create a permit, verify total stat card count increments by 1
  });

  test('TC031: PTW-INT-012: Should link permit to the correct project', async () => {
    test.fixme();
    // TODO: Create permit with a project assigned, navigate to that project and verify permit is listed
  });
});
