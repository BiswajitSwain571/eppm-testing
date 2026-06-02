import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class ProjectMaterialConsumptionPage extends BasePage {
  // ── Breadcrumbs
  readonly breadcrumbProjects: Locator;
  readonly breadcrumbMaterialConsumption: Locator;

  // ── Tip banner & heading
  readonly tipBanner: Locator;
  readonly materialConsumptionHeading: Locator;

  // ── Filters
  readonly fromDateInput: Locator;
  readonly toDateInput: Locator;
  readonly enteredByRoleSelect: Locator;
  readonly issuedByUserButton: Locator;
  readonly applyButton: Locator;

  // ── Table area
  readonly searchInput: Locator;
  readonly entriesTable: Locator;
  readonly emptyStateRow: Locator;

  // ── Add Entry form (visible only when form is open)
  readonly addEntryButton: Locator;
  readonly addEntryForm: Locator;
  readonly formActivitySelect: Locator;
  readonly formDateInput: Locator;
  readonly formMaterialNameInput: Locator;
  readonly formUnitSelect: Locator;
  readonly formOpeningStockInput: Locator;
  readonly formReceivedInput: Locator;
  readonly formConsumedInput: Locator;
  readonly formWastageInput: Locator;
  readonly formIssuedByButton: Locator;
  readonly formReceivedByButton: Locator;
  readonly formEnteredByRoleSelect: Locator;
  readonly formRemarksInput: Locator;
  readonly saveEntryButton: Locator;
  readonly cancelFormButton: Locator;

  constructor(page: Page) {
    super(page);

    // Breadcrumbs
    this.breadcrumbProjects             = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByRole('link', { name: 'Projects' });
    this.breadcrumbMaterialConsumption  = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByText('Material Consumption');

    // Tip banner & heading
    this.tipBanner                     = page.locator('div').filter({ hasText: /Tip · Material Consumption/ }).first();
    this.materialConsumptionHeading    = page.getByRole('heading', { name: 'Material Consumption', level: 1 });

    // Filters
    this.fromDateInput       = page.getByText('From').locator('xpath=..').getByRole('textbox');
    this.toDateInput         = page.getByText('To').locator('xpath=..').getByRole('textbox');
    this.enteredByRoleSelect = page.getByText('Entered by role').first().locator('xpath=..').getByRole('combobox');
    this.issuedByUserButton  = page.getByRole('button', { name: /All issuers/ });
    this.applyButton         = page.getByRole('button', { name: 'Apply', exact: true });

    // Table area
    this.searchInput   = page.getByRole('textbox', { name: 'Search...' });
    this.entriesTable  = page.locator('table').filter({ has: page.locator('th', { hasText: 'Material' }) });
    this.emptyStateRow = page.getByText('No material consumption entries for this date range.');

    // Add Entry toggle button (changes to "Cancel" when form is open)
    this.addEntryButton = page.getByRole('button', { name: 'Add Entry' });

    // Form container — present only when Add Entry form is open
    this.addEntryForm = page.locator('div').filter({ has: page.getByRole('button', { name: 'Save Entry' }) }).first();

    // Form fields (scoped to form container to avoid conflicts with filter/table elements)
    this.formActivitySelect    = this.addEntryForm.getByText('Activity (optional)').locator('xpath=..').getByRole('combobox');
    this.formDateInput         = this.addEntryForm.getByText('Date', { exact: true }).locator('xpath=..').getByRole('textbox');
    this.formMaterialNameInput = this.addEntryForm.getByText('Material Name').locator('xpath=..').getByRole('textbox');
    this.formUnitSelect        = this.addEntryForm.getByText('Unit', { exact: true }).locator('xpath=..').getByRole('combobox');
    this.formOpeningStockInput = this.addEntryForm.getByText('Opening Stock').locator('xpath=..').getByRole('spinbutton');
    this.formReceivedInput     = this.addEntryForm.getByText('Received', { exact: true }).locator('xpath=..').getByRole('spinbutton');
    this.formConsumedInput     = this.addEntryForm.getByText('Consumed', { exact: true }).locator('xpath=..').getByRole('spinbutton');
    this.formWastageInput      = this.addEntryForm.getByText('Wastage %').locator('xpath=..').getByRole('spinbutton');
    this.formIssuedByButton    = this.addEntryForm.getByText('Issued By (user)').locator('xpath=..').getByRole('button', { name: /Select user/ });
    this.formReceivedByButton  = this.addEntryForm.getByText('Received By (user)').locator('xpath=..').getByRole('button', { name: /Select user/ });
    this.formEnteredByRoleSelect = this.addEntryForm.getByText('Entered by role').locator('xpath=..').getByRole('combobox');
    this.formRemarksInput      = this.addEntryForm.getByText('Remarks', { exact: true }).locator('xpath=..').getByRole('textbox');
    this.saveEntryButton       = page.getByRole('button', { name: 'Save Entry' });
    this.cancelFormButton      = this.addEntryForm.getByRole('button', { name: 'Cancel' });
  }

  // ── Navigation

  async navigateTo(projectId: string): Promise<void> {
    await this.goto(`/projects/${projectId}/material-consumption`);
    await this.page.waitForLoadState('load', { timeout: 30000 });
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  // ── Form actions

  async clickAddEntry(): Promise<void> {
    await this.addEntryButton.dispatchEvent('click');
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async cancelEntryForm(): Promise<void> {
    await this.cancelFormButton.dispatchEvent('click');
  }

  // ── Filter actions

  async setDateRange(from: string, to: string): Promise<void> {
    await this.fromDateInput.fill(from);
    await this.toDateInput.fill(to);
  }

  async clickApply(): Promise<void> {
    await this.click(this.applyButton);
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  // ── Table header verification

  async verifyTableHeaders(headers: string[]): Promise<void> {
    for (const header of headers) {
      await this.verifyElementVisible(this.entriesTable.locator('th', { hasText: header }));
    }
  }
}