import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class ProjectDprPage extends BasePage {
  // ── Header
  readonly projectName: Locator;
  readonly projectCode: Locator;
  readonly openDashboardsButton: Locator;

  // ── Breadcrumbs
  readonly breadcrumbProjects: Locator;
  readonly breadcrumbDpr: Locator;

  // ── Tab navigation (sub-nav label — not a button on this page)
  readonly dprTab: Locator;

  // ── Tip banner
  readonly tipBanner: Locator;

  // ── Page header & controls
  readonly dprHeading: Locator;
  readonly addDprButton: Locator;
  readonly fromDateInput: Locator;
  readonly toDateInput: Locator;
  readonly refreshButton: Locator;

  // ── Empty state
  readonly emptyStateMessage: Locator;

  // ── DPR card list
  readonly dprCards: Locator;
  readonly activityButtons: Locator;

  // ── DPR card actions (visible when card is expanded)
  readonly editWorkFrontButton: Locator;
  readonly deleteWorkFrontButton: Locator;

  // ── Add DPR dialog
  readonly addDprDialog: Locator;
  readonly dialogHeading: Locator;
  readonly dialogCloseButton: Locator;
  readonly voiceFillButton: Locator;
  readonly supervisorSearchButton: Locator;
  readonly activitySearchButton: Locator;
  readonly activitySearchInput: Locator;
  readonly dprDateInput: Locator;
  readonly shiftSelect: Locator;
  readonly contractorInput: Locator;
  readonly weatherSelect: Locator;
  readonly startTimeInput: Locator;
  readonly endTimeInput: Locator;
  readonly boqItemButton: Locator;
  readonly chainageFromInput: Locator;
  readonly chainageToInput: Locator;
  readonly sideSelect: Locator;
  readonly landmarkInput: Locator;
  readonly workdoneQuantityInput: Locator;
  readonly unitSelect: Locator;
  readonly remarksInput: Locator;

  // ── Dialog sub-tabs
  readonly manpowerTabButton: Locator;
  readonly equipmentTabButton: Locator;
  readonly materialTabButton: Locator;
  readonly subContractorTabButton: Locator;
  readonly issuesTabButton: Locator;

  // ── Sub-tab add buttons
  readonly addManpowerButton: Locator;
  readonly addEquipmentButton: Locator;
  readonly addMaterialButton: Locator;
  readonly addIssueButton: Locator;

  // ── Other dialog areas
  readonly safetyDelayButton: Locator;
  readonly addPhotosButton: Locator;
  readonly summarySection: Locator;
  readonly saveDprButton: Locator;
  readonly cancelDprButton: Locator;

  // ── Aliases (backward compatibility)
  readonly newDprButton: Locator;
  readonly dprTable: Locator;
  readonly dprTableRows: Locator;
  readonly dateFilter: Locator;

  constructor(page: Page) {
    super(page);

    // Header — h1 on this page is "Daily Progress Report", not the project name
    this.projectName          = page.locator('h1').first();
    this.projectCode          = page.locator('h1 + p').first();
    this.openDashboardsButton = page.getByRole('button', { name: 'Open dashboards' });

    // Breadcrumbs (top app-bar navigation)
    this.breadcrumbProjects = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByRole('link', { name: 'Projects' });
    this.breadcrumbDpr      = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByText('DPR');

    // Sub-nav current-page label (generic text, not a button)
    this.dprTab = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByText('DPR');

    // Tip banner
    this.tipBanner = page.locator('div').filter({ hasText: /Tip · Daily Progress Report/ }).first();

    // Page header & controls
    this.dprHeading    = page.getByRole('heading', { name: 'Daily Progress Report', level: 1 });
    this.addDprButton  = page.getByRole('button', { name: 'Add DPR' });
    this.fromDateInput = page.getByText('From').locator('xpath=..').getByRole('textbox');
    this.toDateInput   = page.getByText('To').locator('xpath=..').getByRole('textbox');
    this.refreshButton = page.getByRole('button', { name: 'Refresh' });

    // Empty state
    this.emptyStateMessage = page.locator('p').filter({ hasText: /No daily progress logged in this range/ }).first();

    // DPR card list
    this.dprCards         = page.locator('article');
    this.activityButtons  = page.locator('article').getByRole('button');

    // DPR card actions
    this.editWorkFrontButton   = page.getByRole('button', { name: 'Edit work front' });
    this.deleteWorkFrontButton = page.getByRole('button', { name: 'Delete work front' });

    // Add DPR dialog (scoped to dialog element)
    this.addDprDialog            = page.getByRole('dialog', { name: 'Add DPR' });
    this.dialogHeading           = this.addDprDialog.getByRole('heading', { name: 'Add DPR', level: 2 });
    this.dialogCloseButton       = this.addDprDialog.getByRole('button', { name: 'Close' });
    this.voiceFillButton         = this.addDprDialog.getByRole('button', { name: 'Voice fill' });
    this.supervisorSearchButton  = this.addDprDialog.getByRole('button', { name: 'Search supervisor…' });
    this.activitySearchButton    = this.addDprDialog.getByRole('button', { name: 'Search activity…' });
    this.activitySearchInput     = this.addDprDialog.getByRole('textbox', { name: 'Search activity…' });
    this.dprDateInput            = this.addDprDialog.getByText('Date').locator('xpath=..').getByRole('textbox');
    this.shiftSelect             = this.addDprDialog.getByText('Shift').locator('xpath=..').getByRole('combobox');
    this.contractorInput         = this.addDprDialog.getByRole('textbox', { name: 'Lead contractor' });
    this.weatherSelect           = this.addDprDialog.getByText('Weather').locator('xpath=..').getByRole('combobox');
    this.startTimeInput          = this.addDprDialog.getByText('Start time').locator('xpath=..').getByRole('textbox');
    this.endTimeInput            = this.addDprDialog.getByText('End time').locator('xpath=..').getByRole('textbox');
    // BOQ button label changes depending on whether BOQ items are defined
    this.boqItemButton           = this.addDprDialog.getByRole('button', { name: /BOQ/ });
    this.chainageFromInput       = this.addDprDialog.getByRole('textbox', { name: '145+000' });
    this.chainageToInput         = this.addDprDialog.getByRole('textbox', { name: '145+200' });
    this.sideSelect              = this.addDprDialog.getByText('Side').locator('xpath=..').getByRole('combobox');
    this.landmarkInput           = this.addDprDialog.getByRole('textbox', { name: 'Near Main Road junction' });
    this.workdoneQuantityInput   = this.addDprDialog.getByRole('spinbutton').first();
    this.unitSelect              = this.addDprDialog.getByText('Unit').locator('xpath=..').getByRole('combobox');
    this.remarksInput            = this.addDprDialog.getByText('Remarks').locator('xpath=..').getByRole('textbox');

    // Sub-tabs
    this.manpowerTabButton      = this.addDprDialog.getByRole('button', { name: /Manpower/ });
    this.equipmentTabButton     = this.addDprDialog.getByRole('button', { name: /Equipment/ });
    this.materialTabButton      = this.addDprDialog.getByRole('button', { name: /^Material/ });
    this.subContractorTabButton = this.addDprDialog.getByRole('button', { name: /Sub-Contractor/ });
    this.issuesTabButton        = this.addDprDialog.getByRole('button', { name: /Issues/ });

    // Sub-tab add buttons
    this.addManpowerButton  = this.addDprDialog.getByRole('button', { name: 'Add manpower' });
    this.addEquipmentButton = this.addDprDialog.getByRole('button', { name: 'Add equipment' });
    this.addMaterialButton  = this.addDprDialog.getByRole('button', { name: 'Add material' });
    this.addIssueButton     = this.addDprDialog.getByRole('button', { name: 'Add issue' });

    // Other dialog areas
    this.safetyDelayButton = this.addDprDialog.getByRole('button', { name: 'Safety & Delay' });
    this.addPhotosButton   = this.addDprDialog.getByRole('button', { name: 'Add photos' });
    this.summarySection    = this.addDprDialog.locator('div').filter({ hasText: /Day cost/ }).first();
    this.saveDprButton     = this.addDprDialog.getByRole('button', { name: 'Save DPR' });
    this.cancelDprButton   = this.addDprDialog.getByRole('button', { name: 'Cancel' });

    // Aliases
    this.newDprButton  = this.addDprButton;
    this.dprTable      = page.locator('article').first();
    this.dprTableRows  = page.locator('article button');
    this.dateFilter    = this.fromDateInput;
  }

  // ── Navigation

  async navigateTo(projectId: string): Promise<void> {
    await this.goto(`/projects/${projectId}/dpr`);
    await this.page.waitForLoadState('load', { timeout: 30000 });
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  // ── Dialog open / close

  async clickAddDpr(): Promise<void> {
    await this.addDprButton.dispatchEvent('click');
    await this.addDprDialog.waitFor({ state: 'visible', timeout: 10000 });
  }

  async closeDprDialog(): Promise<void> {
    await this.dialogCloseButton.dispatchEvent('click');
    await this.addDprDialog.waitFor({ state: 'hidden', timeout: 10000 });
  }

  async cancelDprDialog(): Promise<void> {
    await this.cancelDprButton.dispatchEvent('click');
    await this.addDprDialog.waitFor({ state: 'hidden', timeout: 10000 });
  }

  // ── Date range filter

  async setDateRange(from: string, to: string): Promise<void> {
    await this.fromDateInput.fill(from);
    await this.toDateInput.fill(to);
    await this.click(this.refreshButton);
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  // ── Activity selection

  async selectActivity(activityName: string): Promise<void> {
    await this.click(this.activitySearchButton);
    await this.activitySearchInput.fill(activityName);
    await this.page.locator('[data-testid="searchable-select-option"]')
      .filter({ hasText: activityName })
      .first()
      .click();
  }

  // ── Add DPR form actions

  async fillDprForm(data: {
    date?: string;
    shift?: 'Day' | 'Night';
    contractor?: string;
    weather?: 'Clear' | 'Cloudy' | 'Rain' | 'Hot' | 'Cold' | 'Windy';
    startTime?: string;
    endTime?: string;
    chainageFrom?: string;
    chainageTo?: string;
    side?: 'LHS' | 'RHS' | 'Center';
    landmark?: string;
    workdoneQuantity?: number;
    unit?: string;
    remarks?: string;
  }): Promise<void> {
    if (data.date)                     await this.dprDateInput.fill(data.date);
    if (data.shift)                    await this.selectOption(this.shiftSelect, data.shift);
    if (data.contractor)               await this.fill(this.contractorInput, data.contractor);
    if (data.weather)                  await this.selectOption(this.weatherSelect, data.weather);
    if (data.startTime)                await this.fill(this.startTimeInput, data.startTime);
    if (data.endTime)                  await this.fill(this.endTimeInput, data.endTime);
    if (data.chainageFrom)             await this.fill(this.chainageFromInput, data.chainageFrom);
    if (data.chainageTo)               await this.fill(this.chainageToInput, data.chainageTo);
    if (data.side)                     await this.selectOption(this.sideSelect, data.side);
    if (data.landmark)                 await this.fill(this.landmarkInput, data.landmark);
    if (data.workdoneQuantity !== undefined) await this.workdoneQuantityInput.fill(String(data.workdoneQuantity));
    if (data.unit)                     await this.selectOption(this.unitSelect, data.unit);
    if (data.remarks)                  await this.fill(this.remarksInput, data.remarks);
  }

  async saveDpr(): Promise<void> {
    await this.click(this.saveDprButton);
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  // ── Manpower row helpers

  getManpowerRow(rowIndex: number = 0): Locator {
    return this.addDprDialog.locator('table').filter({
      has: this.page.locator('th', { hasText: 'Nos' }),
    }).locator('tbody tr').nth(rowIndex);
  }

  getManpowerRoleButton(rowIndex: number = 0): Locator {
    return this.getManpowerRow(rowIndex).getByRole('button').first();
  }

  getManpowerNosInput(rowIndex: number = 0): Locator {
    return this.getManpowerRow(rowIndex).locator('input[type="number"]').first();
  }

  getManpowerHrsInput(rowIndex: number = 0): Locator {
    return this.getManpowerRow(rowIndex).locator('input[step="0.25"]');
  }

  getManpowerShiftSelect(rowIndex: number = 0): Locator {
    return this.getManpowerRow(rowIndex).getByRole('combobox');
  }

  getManpowerRemoveButton(rowIndex: number = 0): Locator {
    return this.getManpowerRow(rowIndex).getByRole('button', { name: 'Remove row' });
  }

  async addManpowerRow(data: { nos?: number; hrs?: number; shift?: 'Day' | 'Night' } = {}): Promise<void> {
    await this.click(this.addManpowerButton);
    const rowIndex = (await this.addDprDialog.locator('table').locator('tbody tr').count()) - 1;
    if (data.nos !== undefined)  await this.getManpowerNosInput(rowIndex).fill(String(data.nos));
    if (data.hrs !== undefined)  await this.getManpowerHrsInput(rowIndex).fill(String(data.hrs));
    if (data.shift)              await this.selectOption(this.getManpowerShiftSelect(rowIndex), data.shift);
  }

  // ── Equipment row helpers

  getEquipmentRow(rowIndex: number = 0): Locator {
    return this.addDprDialog.locator('table').filter({
      has: this.page.locator('th', { hasText: 'Fleet #' }),
    }).locator('tbody tr').nth(rowIndex);
  }

  getEquipmentPickButton(rowIndex: number = 0): Locator {
    return this.getEquipmentRow(rowIndex).getByRole('button').first();
  }

  getEquipmentFleetInput(rowIndex: number = 0): Locator {
    return this.getEquipmentRow(rowIndex).locator('input[type="text"]');
  }

  getEquipmentOwnershipSelect(rowIndex: number = 0): Locator {
    return this.getEquipmentRow(rowIndex).getByRole('combobox').first();
  }

  getEquipmentNosInput(rowIndex: number = 0): Locator {
    return this.getEquipmentRow(rowIndex).locator('input[min="0"]').first();
  }

  getEquipmentHrsInput(rowIndex: number = 0): Locator {
    return this.getEquipmentRow(rowIndex).locator('input[step="0.25"]');
  }

  getEquipmentShiftSelect(rowIndex: number = 0): Locator {
    return this.getEquipmentRow(rowIndex).getByRole('combobox').last();
  }

  getEquipmentRemoveButton(rowIndex: number = 0): Locator {
    return this.getEquipmentRow(rowIndex).getByRole('button', { name: 'Remove row' });
  }

  async addEquipmentRow(data: { fleetNo?: string; ownership?: string; nos?: number; hrs?: number; shift?: 'Day' | 'Night' } = {}): Promise<void> {
    await this.click(this.addEquipmentButton);
    const rowIndex = (await this.addDprDialog.locator('table').locator('tbody tr').count()) - 1;
    if (data.fleetNo)              await this.getEquipmentFleetInput(rowIndex).fill(data.fleetNo);
    if (data.ownership)            await this.selectOption(this.getEquipmentOwnershipSelect(rowIndex), data.ownership);
    if (data.nos !== undefined)    await this.getEquipmentNosInput(rowIndex).fill(String(data.nos));
    if (data.hrs !== undefined)    await this.getEquipmentHrsInput(rowIndex).fill(String(data.hrs));
    if (data.shift)                await this.selectOption(this.getEquipmentShiftSelect(rowIndex), data.shift);
  }

  // ── Material row helpers

  getMaterialRow(rowIndex: number = 0): Locator {
    return this.addDprDialog.locator('table').filter({
      has: this.page.locator('th', { hasText: 'Qty' }),
    }).locator('tbody tr').nth(rowIndex);
  }

  getMaterialPickButton(rowIndex: number = 0): Locator {
    return this.getMaterialRow(rowIndex).getByRole('button').first();
  }

  getMaterialQtyInput(rowIndex: number = 0): Locator {
    return this.getMaterialRow(rowIndex).locator('input[type="number"]');
  }

  getMaterialRemoveButton(rowIndex: number = 0): Locator {
    return this.getMaterialRow(rowIndex).getByRole('button', { name: 'Remove row' });
  }

  async addMaterialRow(data: { qty?: number } = {}): Promise<void> {
    await this.click(this.addMaterialButton);
    if (data.qty !== undefined) {
      const rowIndex = (await this.addDprDialog.locator('table').locator('tbody tr').count()) - 1;
      await this.getMaterialQtyInput(rowIndex).fill(String(data.qty));
    }
  }

  // ── Issues row helpers

  getIssueRow(rowIndex: number = 0): Locator {
    return this.addDprDialog.locator('table').filter({
      has: this.page.locator('th', { hasText: 'Title' }),
    }).locator('tbody tr').nth(rowIndex);
  }

  getIssueTitleInput(rowIndex: number = 0): Locator {
    return this.getIssueRow(rowIndex).locator('input[placeholder="Short headline…"]');
  }

  getIssueReasonSelect(rowIndex: number = 0): Locator {
    return this.getIssueRow(rowIndex).getByRole('combobox').nth(0);
  }

  getIssueSeveritySelect(rowIndex: number = 0): Locator {
    return this.getIssueRow(rowIndex).getByRole('combobox').nth(1);
  }

  getIssueStatusSelect(rowIndex: number = 0): Locator {
    return this.getIssueRow(rowIndex).getByRole('combobox').nth(2);
  }

  getIssueAssignedToInput(rowIndex: number = 0): Locator {
    return this.getIssueRow(rowIndex).locator('input[placeholder="Type or pick assignee…"]');
  }

  getIssueDescriptionInput(rowIndex: number = 0): Locator {
    return this.getIssueRow(rowIndex).locator('input[placeholder="What happened, why…"]');
  }

  getIssueRemoveButton(rowIndex: number = 0): Locator {
    return this.getIssueRow(rowIndex).getByRole('button', { name: 'Remove row' });
  }

  async addIssueRow(data: {
    title?: string;
    reason?: string;
    severity?: 'Low' | 'Medium' | 'High' | 'Critical';
    status?: 'Open' | 'In progress' | 'Blocked' | 'Resolved' | 'Closed' | 'Cancelled';
    description?: string;
  } = {}): Promise<void> {
    await this.click(this.addIssueButton);
    const rowIndex = (await this.addDprDialog.locator('table').locator('tbody tr').count()) - 1;
    if (data.title)     await this.getIssueTitleInput(rowIndex).fill(data.title);
    if (data.reason)    await this.selectOption(this.getIssueReasonSelect(rowIndex), data.reason);
    if (data.severity)  await this.selectOption(this.getIssueSeveritySelect(rowIndex), data.severity);
    if (data.status)    await this.selectOption(this.getIssueStatusSelect(rowIndex), data.status);
    if (data.description) await this.getIssueDescriptionInput(rowIndex).fill(data.description);
  }

  // ── DPR card edit / delete

  async expandDprCard(cardIndex: number = 0): Promise<void> {
    await this.dprCards.nth(cardIndex).getByRole('button').first().click();
    await this.page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => {});
  }

  async clickEditWorkFront(): Promise<void> {
    await this.click(this.editWorkFrontButton);
    await this.addDprDialog.waitFor({ state: 'visible', timeout: 10000 });
  }

  async clickDeleteWorkFront(): Promise<void> {
    await this.click(this.deleteWorkFrontButton);
    await this.page.waitForLoadState('networkidle', { timeout: 10000 });
  }

  // ── Queries

  async getDprCardCount(): Promise<number> {
    return await this.dprCards.count();
  }

  getDprRowCount(): Promise<number> {
    return this.getDprCardCount();
  }

  async getManpowerRowCount(): Promise<number> {
    return await this.addDprDialog.locator('table').locator('tbody tr').count();
  }

  // ── Verifications

  async verifyDprTabActive(): Promise<void> {
    await this.verifyElementVisible(this.dprTab);
  }

  async verifyDprHeading(): Promise<void> {
    await this.verifyElementVisible(this.dprHeading);
  }

  async verifyDprPageElements(): Promise<void> {
    await this.verifyElementVisible(this.dprHeading);
    await this.verifyElementVisible(this.addDprButton);
    await this.verifyElementVisible(this.fromDateInput);
    await this.verifyElementVisible(this.toDateInput);
    await this.verifyElementVisible(this.refreshButton);
  }

  async verifyAddDprDialogElements(): Promise<void> {
    await this.verifyElementVisible(this.dialogHeading);
    await this.verifyElementVisible(this.supervisorSearchButton);
    await this.verifyElementVisible(this.activitySearchButton);
    await this.verifyElementVisible(this.dprDateInput);
    await this.verifyElementVisible(this.shiftSelect);
    await this.verifyElementVisible(this.weatherSelect);
    await this.verifyElementVisible(this.workdoneQuantityInput);
    await this.verifyElementVisible(this.unitSelect);
    await this.verifyElementVisible(this.manpowerTabButton);
    await this.verifyElementVisible(this.equipmentTabButton);
    await this.verifyElementVisible(this.materialTabButton);
    await this.verifyElementVisible(this.subContractorTabButton);
    await this.verifyElementVisible(this.issuesTabButton);
    await this.verifyElementVisible(this.saveDprButton);
    await this.verifyElementVisible(this.cancelDprButton);
  }
}