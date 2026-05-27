import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class ProjectCapacityUtilPage extends BasePage {
  // ── Header
  readonly projectName: Locator;
  readonly projectCode: Locator;
  readonly openDashboardsButton: Locator;

  // ── Tab navigation
  readonly capacityUtilTab: Locator;

  // ── Tip banner & Info message
  readonly tipBanner: Locator;
  readonly infoMessage: Locator;

  // ── Page header
  readonly capacityUtilHeading: Locator;
  readonly exportCsvButton: Locator;
  readonly recordDailyOutputLink: Locator;

  // ── Filters
  readonly fromDateInput: Locator;
  readonly toDateInput: Locator;
  readonly groupBySelect: Locator;
  readonly normTypeSelect: Locator;
  readonly supervisorSelect: Locator;
  readonly workDaysInput: Locator;
  readonly compareButton: Locator;

  // ── Color band legend
  readonly colorBandLegend: Locator;

  // ── Manpower Utilization section
  readonly manpowerHeading: Locator;
  readonly manpowerTable: Locator;
  readonly manpowerTableRows: Locator;
  readonly manpowerTotalRow: Locator;
  readonly manpowerEmptyState: Locator;

  // ── Equipment Utilization section
  readonly equipmentHeading: Locator;
  readonly equipmentTable: Locator;
  readonly equipmentTableRows: Locator;
  readonly equipmentTotalRow: Locator;
  readonly equipmentEmptyState: Locator;

  constructor(page: Page) {
    super(page);

    // Header
    this.projectName = page.locator('h1').first();
    this.projectCode = page.locator('h1 + p').first();
    this.openDashboardsButton = page.getByRole('button', { name: 'Open dashboards' });

    // Tab navigation
    this.capacityUtilTab = page.getByRole('button', { name: 'Capacity Util.', exact: true });

    // Tip banner (always present)
    this.tipBanner = page.locator('div').filter({ hasText: /Tip · Capacity Utilization/ }).first();

    // Info message (always present, above filters)
    this.infoMessage = page.locator('p, div').filter({
      hasText: /This view is computed from Daily Outputs/,
    }).first();

    // Page header
    this.capacityUtilHeading = page.getByRole('heading', { name: 'Capacity Utilization', level: 1 });
    this.exportCsvButton = page.getByRole('button', { name: 'Export CSV' });
    this.recordDailyOutputLink = page.getByRole('link', { name: 'Record Daily Output' });

    // Filters
    this.fromDateInput = page.locator('input[type="date"]').first();
    this.toDateInput = page.locator('input[type="date"]').nth(1);
    this.groupBySelect = page.getByText('Group By').locator('xpath=..').getByRole('combobox');
    this.normTypeSelect = page.getByText('Norm Type').locator('xpath=..').getByRole('combobox');
    this.supervisorSelect = page.getByText('Supervisor').locator('xpath=..').getByRole('combobox');
    this.workDaysInput = page.locator('input[type="number"]').first();
    this.compareButton = page.getByRole('button', { name: 'Compare' });

    // Color band legend — exact text from live UI
    this.colorBandLegend = page.locator('div, p').filter({
      hasText: /Efficiency % color bands/,
    }).first();

    // Manpower Utilization section
    this.manpowerHeading = page.getByRole('heading', { name: 'Manpower Utilization', level: 3 });
    this.manpowerTable = page.locator('table').filter({
      has: page.locator('th', { hasText: 'Role' }),
    }).first();
    this.manpowerTableRows = this.manpowerTable.locator('tbody tr').filter({
      hasNot: page.locator('td', { hasText: /^Total$/ }),
    });
    this.manpowerTotalRow = this.manpowerTable.locator('tbody tr').filter({
      has: page.locator('td', { hasText: /^Total$/ }),
    });
    this.manpowerEmptyState = page.locator('div, p').filter({
      hasText: 'No manpower utilization data in this date range.',
    }).first();

    // Equipment Utilization section
    this.equipmentHeading = page.getByRole('heading', { name: 'Equipment Utilization', level: 3 });
    this.equipmentTable = page.locator('table').filter({
      has: page.locator('th', { hasText: 'Role' }),
    }).last();
    this.equipmentTableRows = this.equipmentTable.locator('tbody tr').filter({
      hasNot: page.locator('td', { hasText: /^Total$/ }),
    });
    this.equipmentTotalRow = this.equipmentTable.locator('tbody tr').filter({
      has: page.locator('td', { hasText: /^Total$/ }),
    });
    this.equipmentEmptyState = page.locator('div, p').filter({
      hasText: 'No equipment utilization data in this date range.',
    }).first();
  }

  // ── Navigation

  async navigateTo(projectId: string): Promise<void> {
    await this.goto(`/projects/${projectId}/capacity-utilization`);
    await this.page.waitForLoadState('load', { timeout: 30000 });
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  // ── Filter actions

  async setDateRange(from: string, to: string): Promise<void> {
    await this.fromDateInput.fill(from);
    await this.toDateInput.fill(to);
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async selectGroupBy(value: 'Resource Type' | 'Specific Resource'): Promise<void> {
    await this.selectOption(this.groupBySelect, value);
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async selectNormType(value: 'All' | 'Equipment' | 'Manpower'): Promise<void> {
    await this.selectOption(this.normTypeSelect, value);
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async selectSupervisor(value: string): Promise<void> {
    await this.selectOption(this.supervisorSelect, value);
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async setWorkDays(days: number): Promise<void> {
    await this.workDaysInput.fill(String(days));
  }

  async clickCompare(): Promise<void> {
    await this.click(this.compareButton);
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async clickExportCsv(): Promise<void> {
    await this.click(this.exportCsvButton);
  }

  async clickRecordDailyOutput(): Promise<void> {
    await this.click(this.recordDailyOutputLink);
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  // ── Manpower table row accessors

  getManpowerRow(rowIndex: number): Locator {
    return this.manpowerTable.locator('tbody tr').filter({
      hasNot: this.page.locator('td', { hasText: /^Total$/ }),
    }).nth(rowIndex);
  }

  async getManpowerRoleName(rowIndex: number): Promise<string> {
    return (await this.getManpowerRow(rowIndex).locator('td').first().textContent()) ?? '';
  }

  async getManpowerRatePerDay(rowIndex: number): Promise<string> {
    return (await this.getManpowerRow(rowIndex).locator('td').nth(1).textContent()) ?? '';
  }

  async getManpowerForDayText(rowIndex: number): Promise<string> {
    return (await this.getManpowerRow(rowIndex).locator('td').nth(2).textContent()) ?? '';
  }

  async getManpowerForMonthText(rowIndex: number): Promise<string> {
    return (await this.getManpowerRow(rowIndex).locator('td').nth(3).textContent()) ?? '';
  }

  async getManpowerCumulativeText(rowIndex: number): Promise<string> {
    return (await this.getManpowerRow(rowIndex).locator('td').nth(4).textContent()) ?? '';
  }

  async getManpowerTotalForDayText(): Promise<string> {
    return (await this.manpowerTotalRow.locator('td').nth(1).textContent()) ?? '';
  }

  // ── Equipment table row accessors

  getEquipmentRow(rowIndex: number): Locator {
    return this.equipmentTable.locator('tbody tr').filter({
      hasNot: this.page.locator('td', { hasText: /^Total$/ }),
    }).nth(rowIndex);
  }

  async getEquipmentRoleName(rowIndex: number): Promise<string> {
    return (await this.getEquipmentRow(rowIndex).locator('td').first().textContent()) ?? '';
  }

  async getEquipmentRatePerDay(rowIndex: number): Promise<string> {
    return (await this.getEquipmentRow(rowIndex).locator('td').nth(1).textContent()) ?? '';
  }

  async getEquipmentForDayText(rowIndex: number): Promise<string> {
    return (await this.getEquipmentRow(rowIndex).locator('td').nth(2).textContent()) ?? '';
  }

  async getEquipmentCellText(rowIndex: number, colIndex: number): Promise<string> {
    return (await this.getEquipmentRow(rowIndex).locator('td').nth(colIndex).textContent()) ?? '';
  }

  // ── Queries

  async getManpowerRowCount(): Promise<number> {
    return await this.manpowerTableRows.count();
  }

  async getEquipmentRowCount(): Promise<number> {
    return await this.equipmentTableRows.count();
  }

  async getSupervisorOptions(): Promise<string[]> {
    const options = await this.supervisorSelect.locator('option').all();
    return Promise.all(options.map(o => o.textContent().then(t => t?.trim() ?? '')));
  }

  async isManpowerDataVisible(): Promise<boolean> {
    return await this.manpowerTable.isVisible();
  }

  async isEquipmentDataVisible(): Promise<boolean> {
    return await this.equipmentTable.isVisible();
  }

  async isManpowerEmptyStateVisible(): Promise<boolean> {
    return await this.manpowerEmptyState.isVisible();
  }

  async isEquipmentEmptyStateVisible(): Promise<boolean> {
    return await this.equipmentEmptyState.isVisible();
  }

  async getManpowerCellText(rowIndex: number, colIndex: number): Promise<string> {
    return (await this.manpowerTable.locator('tbody tr').nth(rowIndex).locator('td').nth(colIndex).textContent()) ?? '';
  }

  // ── Verifications

  async verifyCapacityUtilTabActive(): Promise<void> {
    await this.verifyElementVisible(this.capacityUtilTab);
  }

  async verifyCapacityUtilElements(): Promise<void> {
    await this.verifyElementVisible(this.capacityUtilHeading);
    await this.verifyElementVisible(this.exportCsvButton);
    await this.verifyElementVisible(this.recordDailyOutputLink);
    await this.verifyElementVisible(this.fromDateInput);
    await this.verifyElementVisible(this.toDateInput);
    await this.verifyElementVisible(this.groupBySelect);
    await this.verifyElementVisible(this.normTypeSelect);
    await this.verifyElementVisible(this.supervisorSelect);
    await this.verifyElementVisible(this.compareButton);
    await this.verifyElementVisible(this.colorBandLegend);
  }
}
