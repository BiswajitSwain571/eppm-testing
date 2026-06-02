import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class ProjectBoqPage extends BasePage {
  // ── Header
  readonly projectName: Locator;
  readonly projectCode: Locator;
  readonly openDashboardsButton: Locator;

  // ── Breadcrumbs
  readonly breadcrumbProjects: Locator;
  readonly breadcrumbBoq: Locator;

  // ── Tab navigation
  readonly boqTab: Locator;

  // ── Tip banner
  readonly tipBanner: Locator;

  // ── Page heading & toolbar
  readonly boqHeading: Locator;
  readonly addBoqItemButton: Locator;

  // ── Add BOQ Item inline form
  readonly addFormCancelButtonTop: Locator;
  readonly addFormItemNoInput: Locator;
  readonly addFormDescriptionInput: Locator;
  readonly addFormUnitSelect: Locator;
  readonly addFormBoqQtyInput: Locator;
  readonly addFormBoqRateInput: Locator;
  readonly addFormBudgetedRateInput: Locator;
  readonly addFormQtyExecutedInput: Locator;
  readonly addFormActualRateInput: Locator;
  readonly saveItemButton: Locator;
  readonly addFormCancelButton: Locator;

  // ── Table
  readonly searchInput: Locator;
  readonly boqTable: Locator;
  readonly rowCountLabel: Locator;
  readonly emptyStateMessage: Locator;

  // ── Table column sort buttons
  readonly sortByItemNo: Locator;
  readonly sortByChapter: Locator;
  readonly sortByDescription: Locator;
  readonly sortByUnit: Locator;
  readonly sortByStatus: Locator;
  readonly sortByBoqQty: Locator;
  readonly sortByBoqRate: Locator;
  readonly sortByBoqAmount: Locator;
  readonly sortByBudgetedRate: Locator;
  readonly sortByBudgetedAmt: Locator;
  readonly sortByQtyExecuted: Locator;
  readonly sortByActualRate: Locator;
  readonly sortByActualAmount: Locator;
  readonly sortByPercentComplete: Locator;
  readonly sortByCostVariance: Locator;
  readonly sortByVarPercent: Locator;

  // ── Grand Total footer row
  readonly grandTotalRow: Locator;

  constructor(page: Page) {
    super(page);

    // Header
    this.projectName = page.locator('h1').first();
    this.projectCode = page.locator('h1 + p').first();
    this.openDashboardsButton = page.getByRole('button', { name: 'Open dashboards' });

    // Breadcrumbs
    this.breadcrumbProjects = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByRole('link', { name: 'Projects' });
    this.breadcrumbBoq      = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByText('BOQ');

    // Tab navigation
    this.boqTab = page.getByRole('button', { name: 'BOQ', exact: true });

    // Tip banner
    this.tipBanner = page.locator('div').filter({ hasText: /Tip · Bill of Quantities/ }).first();

    // Page heading & toolbar
    this.boqHeading = page.getByRole('heading', { name: 'Bill of Quantities', level: 1 });
    this.addBoqItemButton = page.getByRole('button', { name: 'Add BOQ Item' });

    // Add BOQ Item inline form
    // The top-level Cancel button (active state) appears when the form is open
    this.addFormCancelButtonTop = page.getByRole('button', { name: 'Cancel' }).first();
    // Form fields — no accessible names; scoped by order within the form
    this.addFormItemNoInput = page.getByRole('textbox').first();
    this.addFormDescriptionInput = page.getByRole('textbox').nth(1);
    this.addFormUnitSelect = page.getByRole('combobox');
    this.addFormBoqQtyInput = page.getByRole('spinbutton').first();
    this.addFormBoqRateInput = page.getByRole('spinbutton').nth(1);
    this.addFormBudgetedRateInput = page.getByRole('spinbutton').nth(2);
    this.addFormQtyExecutedInput = page.getByRole('spinbutton').nth(3);
    this.addFormActualRateInput = page.getByRole('spinbutton').nth(4);
    this.saveItemButton = page.getByRole('button', { name: 'Save Item' });
    this.addFormCancelButton = page.getByRole('button', { name: 'Cancel' }).last();

    // Table
    this.searchInput = page.getByRole('textbox', { name: 'Search...' });
    this.boqTable = page.locator('table');
    this.rowCountLabel = page.locator('div').filter({ hasText: /^\d+ rows?$/ }).last();
    this.emptyStateMessage = page.getByText('No BOQ items yet. Click "Add BOQ Item" to start.');

    // Column sort buttons (inside column headers)
    this.sortByItemNo = page.getByRole('columnheader', { name: 'Item No.' }).getByRole('button');
    this.sortByChapter = page.getByRole('columnheader', { name: 'Chapter' }).getByRole('button');
    this.sortByDescription = page.getByRole('columnheader', { name: 'Description' }).getByRole('button');
    this.sortByUnit = page.getByRole('columnheader', { name: 'Unit' }).getByRole('button');
    this.sortByStatus = page.getByRole('columnheader', { name: 'Status' }).getByRole('button');
    this.sortByBoqQty = page.getByRole('columnheader', { name: 'BOQ Qty' }).getByRole('button');
    this.sortByBoqRate = page.getByRole('columnheader', { name: 'BOQ Rate' }).getByRole('button');
    this.sortByBoqAmount = page.getByRole('columnheader', { name: 'BOQ Amount' }).getByRole('button');
    this.sortByBudgetedRate = page.getByRole('columnheader', { name: 'Budgeted Rate' }).getByRole('button');
    this.sortByBudgetedAmt = page.getByRole('columnheader', { name: 'Budgeted Amt' }).getByRole('button');
    this.sortByQtyExecuted = page.getByRole('columnheader', { name: 'Qty Executed' }).getByRole('button');
    this.sortByActualRate = page.getByRole('columnheader', { name: 'Actual Rate' }).getByRole('button');
    this.sortByActualAmount = page.getByRole('columnheader', { name: 'Actual Amount' }).getByRole('button');
    this.sortByPercentComplete = page.getByRole('columnheader', { name: '% Complete' }).getByRole('button');
    this.sortByCostVariance = page.getByRole('columnheader', { name: 'Cost Variance' }).getByRole('button');
    this.sortByVarPercent = page.getByRole('columnheader', { name: 'Var %' }).getByRole('button');

    // Grand Total footer row
    this.grandTotalRow = page.getByRole('row', { name: /Grand Total/ });
  }

  // ── Navigation

  async navigateTo(projectId: string): Promise<void> {
    await this.goto(`/projects/${projectId}/boq`);
    await this.page.waitForLoadState('load', { timeout: 30000 });
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  // ── Toolbar actions

  async clickAddBoqItem(): Promise<void> {
    await this.click(this.addBoqItemButton);
  }

  // ── Add BOQ Item form actions

  async fillAddBoqItemForm(data: {
    itemNo: string;
    description: string;
    unit?: string;
    boqQty?: number;
    boqRate?: number;
    budgetedRate?: number;
    qtyExecuted?: number;
    actualRate?: number;
  }): Promise<void> {
    await this.fill(this.addFormItemNoInput, data.itemNo);
    await this.fill(this.addFormDescriptionInput, data.description);
    if (data.unit) {
      await this.selectOption(this.addFormUnitSelect, data.unit);
    }
    if (data.boqQty !== undefined) {
      await this.fill(this.addFormBoqQtyInput, String(data.boqQty));
    }
    if (data.boqRate !== undefined) {
      await this.fill(this.addFormBoqRateInput, String(data.boqRate));
    }
    if (data.budgetedRate !== undefined) {
      await this.fill(this.addFormBudgetedRateInput, String(data.budgetedRate));
    }
    if (data.qtyExecuted !== undefined) {
      await this.fill(this.addFormQtyExecutedInput, String(data.qtyExecuted));
    }
    if (data.actualRate !== undefined) {
      await this.fill(this.addFormActualRateInput, String(data.actualRate));
    }
  }

  async submitAddBoqItemForm(): Promise<void> {
    await this.click(this.saveItemButton);
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async cancelAddBoqItemForm(): Promise<void> {
    await this.click(this.addFormCancelButton);
  }

  async addBoqItem(data: {
    itemNo: string;
    description: string;
    unit?: string;
    boqQty?: number;
    boqRate?: number;
    budgetedRate?: number;
    qtyExecuted?: number;
    actualRate?: number;
  }): Promise<void> {
    await this.clickAddBoqItem();
    await this.fillAddBoqItemForm(data);
    await this.submitAddBoqItemForm();
  }

  // ── Inline cell editing (Qty Executed / Actual Rate)

  getQtyExecutedCellButton(rowIndex: number = 0): Locator {
    return this.boqTable.getByRole('row').nth(rowIndex + 1).getByRole('cell').nth(10).getByRole('button');
  }

  getActualRateCellButton(rowIndex: number = 0): Locator {
    return this.boqTable.getByRole('row').nth(rowIndex + 1).getByRole('cell').nth(11).getByRole('button');
  }

  async clickQtyExecutedCell(rowIndex: number = 0): Promise<void> {
    await this.getQtyExecutedCellButton(rowIndex).click();
  }

  async clickActualRateCell(rowIndex: number = 0): Promise<void> {
    await this.getActualRateCellButton(rowIndex).click();
  }

  // ── Search

  async searchBoqItems(query: string): Promise<void> {
    await this.fill(this.searchInput, query);
    await this.page.waitForLoadState('networkidle', { timeout: 10000 });
  }

  async clearSearch(): Promise<void> {
    await this.searchInput.clear();
    await this.page.waitForLoadState('networkidle', { timeout: 10000 });
  }

  // ── Queries

  async getBoqRowCount(): Promise<number> {
    const rows = this.boqTable.getByRole('rowgroup').nth(1).getByRole('row');
    return await rows.count();
  }

  async getRowCellText(rowIndex: number, cellIndex: number): Promise<string> {
    const row = this.boqTable.getByRole('rowgroup').nth(1).getByRole('row').nth(rowIndex);
    return (await row.getByRole('cell').nth(cellIndex).textContent()) ?? '';
  }

  async getGrandTotalBoqAmount(): Promise<string> {
    return (await this.grandTotalRow.getByRole('cell').nth(1).textContent()) ?? '';
  }

  async getGrandTotalBudgetedAmt(): Promise<string> {
    return (await this.grandTotalRow.getByRole('cell').nth(3).textContent()) ?? '';
  }

  // ── Verifications

  async verifyBoqTabActive(): Promise<void> {
    await this.verifyElementVisible(this.boqTab);
  }

  async verifyBoqPageElements(): Promise<void> {
    await this.verifyElementVisible(this.boqHeading);
    await this.verifyElementVisible(this.addBoqItemButton);
    await this.verifyElementVisible(this.searchInput);
    await this.verifyElementVisible(this.boqTable);
  }

  async verifyEmptyState(): Promise<void> {
    await this.verifyElementVisible(this.emptyStateMessage);
  }

  async verifyAddFormVisible(): Promise<void> {
    await this.verifyElementVisible(this.addFormItemNoInput);
    await this.verifyElementVisible(this.addFormDescriptionInput);
    await this.verifyElementVisible(this.addFormUnitSelect);
    await this.verifyElementVisible(this.addFormBoqQtyInput);
    await this.verifyElementVisible(this.addFormBoqRateInput);
    await this.verifyElementVisible(this.addFormBudgetedRateInput);
    await this.verifyElementVisible(this.saveItemButton);
  }

  async verifyTableHeaders(expectedHeaders: string[]): Promise<void> {
    for (const header of expectedHeaders) {
      await this.verifyElementVisible(
        this.page.getByRole('columnheader', { name: header }),
      );
    }
  }

  async verifyRowExists(itemNo: string): Promise<void> {
    await this.verifyElementVisible(
      this.boqTable.getByRole('row', { name: new RegExp(itemNo) })
    );
  }
}
