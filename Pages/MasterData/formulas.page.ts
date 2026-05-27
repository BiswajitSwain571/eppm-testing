import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class FormulasPage extends BasePage {
  // ── Page header ──────────────────────────────────────────────────────
  readonly pageHeading: Locator;

  // ── Category filter tabs ─────────────────────────────────────────────
  readonly allTab: Locator;
  readonly evmTab: Locator;
  readonly costTab: Locator;
  readonly schedulingTab: Locator;
  readonly resourceTab: Locator;
  readonly reportingTab: Locator;
  readonly portfolioTab: Locator;
  readonly baselineTab: Locator;
  readonly predictionTab: Locator;
  readonly boqTab: Locator;
  readonly generalTab: Locator;

  // ── Search ───────────────────────────────────────────────────────────
  readonly searchInput: Locator;

  // ── Formula table ────────────────────────────────────────────────────
  readonly table: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;
  readonly rowCountText: Locator;

  // ── Add Formula button ───────────────────────────────────────────────
  readonly addFormulaButton: Locator;

  // ── Add Formula form (inline card) ───────────────────────────────────
  readonly addFormulaForm: Locator;
  readonly addFormHeading: Locator;
  readonly addCodeInput: Locator;
  readonly addNameInput: Locator;
  readonly addCategorySelect: Locator;
  readonly addOutputTypeSelect: Locator;
  readonly addScaleInput: Locator;
  readonly addSortOrderInput: Locator;
  readonly addExpressionTextarea: Locator;
  readonly addDescriptionInput: Locator;
  readonly addModuleSourceInput: Locator;
  readonly addInputVariablesTextarea: Locator;
  readonly createButton: Locator;
  readonly addCancelButton: Locator;

  // ── Edit Formula form (inline card) ──────────────────────────────────
  readonly editFormulaForm: Locator;
  readonly editFormHeading: Locator;
  readonly editCodeInput: Locator;
  readonly editNameInput: Locator;
  readonly editCategorySelect: Locator;
  readonly editOutputTypeSelect: Locator;
  readonly editScaleInput: Locator;
  readonly editSortOrderInput: Locator;
  readonly editExpressionTextarea: Locator;
  readonly editDescriptionInput: Locator;
  readonly editModuleSourceInput: Locator;
  readonly editInputVariablesTextarea: Locator;
  readonly saveChangesButton: Locator;
  readonly editCancelButton: Locator;

  // ── Test panel (▶ Run button opens this) ─────────────────────────────
  readonly testPanel: Locator;
  readonly testPanelHeading: Locator;
  readonly testVariableInputs: Locator;
  readonly evaluateButton: Locator;
  readonly testPanelCollapseButton: Locator;

  // ── Overrides panel (≡ button opens this) ───────────────────────────
  readonly overridesPanel: Locator;
  readonly overridesPanelHeading: Locator;
  readonly overridesProjectSelect: Locator;
  readonly overridesExpressionTextarea: Locator;
  readonly overridesReasonInput: Locator;
  readonly addOverrideButton: Locator;
  readonly noOverridesText: Locator;
  readonly overridesPanelCollapseButton: Locator;

  // ── Toast / notification ─────────────────────────────────────────────
  readonly successToast: Locator;
  readonly errorToast: Locator;

  constructor(page: Page) {
    super(page);

    this.pageHeading = page.locator('h1');

    // ── Category filter tabs ───────────────────────────────────────────
    this.allTab        = page.locator('button', { hasText: /^ALL$/i });
    this.evmTab        = page.locator('button', { hasText: /^EVM$/i });
    this.costTab       = page.locator('button', { hasText: /^COST$/i });
    this.schedulingTab = page.locator('button', { hasText: /^SCHEDULING$/i });
    this.resourceTab   = page.locator('button', { hasText: /^RESOURCE$/i });
    this.reportingTab  = page.locator('button', { hasText: /^REPORTING$/i });
    this.portfolioTab  = page.locator('button', { hasText: /^PORTFOLIO$/i });
    this.baselineTab   = page.locator('button', { hasText: /^BASELINE$/i });
    this.predictionTab = page.locator('button', { hasText: /^PREDICTION$/i });
    this.boqTab        = page.locator('button', { hasText: /^BOQ$/i });
    this.generalTab    = page.locator('button', { hasText: /^GENERAL$/i });

    // ── Search ─────────────────────────────────────────────────────────
    this.searchInput = page.locator('input[placeholder*="Search"]');

    // ── Formula table ──────────────────────────────────────────────────
    this.table       = page.locator('table');
    this.tableHeaders = page.locator('table thead th');
    this.tableRows   = page.locator('table tbody tr');
    this.rowCountText = page.locator('span, p, div').filter({ hasText: /^\d+ rows?$/i }).first();

    // ── Add Formula button ─────────────────────────────────────────────
    this.addFormulaButton = page.locator('button', { hasText: /Add Formula|New Formula/i });

    // ── Add Formula form ───────────────────────────────────────────────
    this.addFormulaForm = page
      .locator('div, form, section')
      .filter({ has: page.locator('h2:has-text("New Formula"), h3:has-text("New Formula")') })
      .filter({ has: page.locator('button:has-text("Create")') })
      .first();

    this.addFormHeading = this.addFormulaForm.locator(
      'h2:has-text("New Formula"), h3:has-text("New Formula")',
    );
    this.addCodeInput = this.addFormulaForm.locator(
      'label:has-text("Code") + input, label:has-text("Code") ~ input',
    );
    this.addNameInput = this.addFormulaForm.locator(
      'label:has-text("Name") + input, label:has-text("Name") ~ input',
    );
    this.addCategorySelect = this.addFormulaForm.locator(
      'label:has-text("Category") ~ select, label:has-text("Category") + select',
    );
    this.addOutputTypeSelect = this.addFormulaForm.locator(
      'label:has-text("Output Type") ~ select, label:has-text("Output Type") + select',
    );
    this.addScaleInput = this.addFormulaForm.locator(
      'label:has-text("Scale") + input, label:has-text("Scale") ~ input',
    );
    this.addSortOrderInput = this.addFormulaForm.locator(
      'label:has-text("Sort Order") + input, label:has-text("Sort Order") ~ input',
    );
    this.addExpressionTextarea = this.addFormulaForm.locator(
      'label:has-text("Expression") ~ textarea, label:has-text("Expression") + textarea',
    );
    this.addDescriptionInput = this.addFormulaForm.locator(
      'label:has-text("Description") + input, label:has-text("Description") ~ input',
    );
    this.addModuleSourceInput = this.addFormulaForm.locator(
      'label:has-text("Module Source") + input, label:has-text("Module Source") ~ input',
    );
    this.addInputVariablesTextarea = this.addFormulaForm.locator(
      'label:has-text("Input Variables") ~ textarea, label:has-text("Input Variables") + textarea',
    );
    this.createButton   = this.addFormulaForm.locator('button', { hasText: 'Create' });
    this.addCancelButton = this.addFormulaForm.locator('button', { hasText: 'Cancel' });

    // ── Edit Formula form ──────────────────────────────────────────────
    this.editFormulaForm = page
      .locator('div, form, section')
      .filter({ has: page.locator('h2:has-text("Edit Formula"), h3:has-text("Edit Formula")') })
      .filter({ has: page.locator('button:has-text("Save Changes")') })
      .first();

    this.editFormHeading = this.editFormulaForm.locator(
      'h2:has-text("Edit Formula"), h3:has-text("Edit Formula")',
    );
    this.editCodeInput = this.editFormulaForm.locator(
      'label:has-text("Code") + input, label:has-text("Code") ~ input',
    );
    this.editNameInput = this.editFormulaForm.locator(
      'label:has-text("Name") + input, label:has-text("Name") ~ input',
    );
    this.editCategorySelect = this.editFormulaForm.locator(
      'label:has-text("Category") ~ select, label:has-text("Category") + select',
    );
    this.editOutputTypeSelect = this.editFormulaForm.locator(
      'label:has-text("Output Type") ~ select, label:has-text("Output Type") + select',
    );
    this.editScaleInput = this.editFormulaForm.locator(
      'label:has-text("Scale") + input, label:has-text("Scale") ~ input',
    );
    this.editSortOrderInput = this.editFormulaForm.locator(
      'label:has-text("Sort Order") + input, label:has-text("Sort Order") ~ input',
    );
    this.editExpressionTextarea = this.editFormulaForm.locator(
      'label:has-text("Expression") ~ textarea, label:has-text("Expression") + textarea',
    );
    this.editDescriptionInput = this.editFormulaForm.locator(
      'label:has-text("Description") + input, label:has-text("Description") ~ input',
    );
    this.editModuleSourceInput = this.editFormulaForm.locator(
      'label:has-text("Module Source") + input, label:has-text("Module Source") ~ input',
    );
    this.editInputVariablesTextarea = this.editFormulaForm.locator(
      'label:has-text("Input Variables") ~ textarea, label:has-text("Input Variables") + textarea',
    );
    this.saveChangesButton = this.editFormulaForm.locator('button', { hasText: 'Save Changes' });
    this.editCancelButton  = this.editFormulaForm.locator('button', { hasText: 'Cancel' });

    // ── Test panel ─────────────────────────────────────────────────────
    this.testPanel = page
      .locator('div, section')
      .filter({ has: page.locator('button:has-text("Evaluate")') })
      .first();
    this.testPanelHeading        = this.testPanel.locator('h2, h3, span').filter({ hasText: /^Test:/ });
    this.testVariableInputs      = this.testPanel.locator('input');
    this.evaluateButton          = this.testPanel.locator('button', { hasText: 'Evaluate' });
    this.testPanelCollapseButton = this.testPanel.locator('button[aria-label*="collapse"], button:has(svg[class*="chevron"])');

    // ── Overrides panel ────────────────────────────────────────────────
    this.overridesPanel = page
      .locator('div, section')
      .filter({ has: page.locator('button:has-text("Add Override")') })
      .first();
    this.overridesPanelHeading        = this.overridesPanel.locator('h2, h3, span').filter({ hasText: /^Overrides for/ });
    this.overridesProjectSelect       = this.overridesPanel.locator('select');
    this.overridesExpressionTextarea  = this.overridesPanel.locator(
      'label:has-text("Override Expression") ~ textarea, label:has-text("Override Expression") + textarea',
    );
    this.overridesReasonInput         = this.overridesPanel.locator(
      'label:has-text("Reason") + input, label:has-text("Reason") ~ input, input[placeholder*="override"]',
    );
    this.addOverrideButton            = this.overridesPanel.locator('button', { hasText: /Add Override/i });
    this.noOverridesText              = this.overridesPanel.locator('text=No overrides for this formula yet');
    this.overridesPanelCollapseButton = this.overridesPanel.locator('button:has(svg[class*="chevron"])');

    // ── Toast / notification ───────────────────────────────────────────
    this.successToast = page
      .locator('[role="status"], [role="alert"], .toast, .notification')
      .filter({ hasText: /success/i });
    this.errorToast = page
      .locator('[role="status"], [role="alert"], .toast, .notification')
      .filter({ hasText: /error|fail/i });
  }

  // ── Navigation ────────────────────────────────────────────────────────

  async navigateToFormulas(): Promise<void> {
    await this.goto('/admin/formulas');
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  // ── Page-level ────────────────────────────────────────────────────────

  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
    await this.verifyText(this.pageHeading, 'Formulas');
  }

  // ── Category filter tabs ──────────────────────────────────────────────

  async verifyAllCategoryTabsVisible(): Promise<void> {
    for (const tab of [
      this.allTab, this.evmTab, this.costTab, this.schedulingTab, this.resourceTab,
      this.reportingTab, this.portfolioTab, this.baselineTab, this.predictionTab,
      this.boqTab, this.generalTab,
    ]) {
      await this.verifyElementVisible(tab);
    }
  }

  async clickAllTab(): Promise<void> {
    await this.click(this.allTab);
    await this.page.waitForLoadState('domcontentloaded');
  }

  async clickEvmTab(): Promise<void> {
    await this.click(this.evmTab);
    await this.page.waitForLoadState('domcontentloaded');
  }

  async clickCostTab(): Promise<void> {
    await this.click(this.costTab);
    await this.page.waitForLoadState('domcontentloaded');
  }

  async clickSchedulingTab(): Promise<void> {
    await this.click(this.schedulingTab);
    await this.page.waitForLoadState('domcontentloaded');
  }

  async clickResourceTab(): Promise<void> {
    await this.click(this.resourceTab);
    await this.page.waitForLoadState('domcontentloaded');
  }

  async clickReportingTab(): Promise<void> {
    await this.click(this.reportingTab);
    await this.page.waitForLoadState('domcontentloaded');
  }

  async clickPortfolioTab(): Promise<void> {
    await this.click(this.portfolioTab);
    await this.page.waitForLoadState('domcontentloaded');
  }

  async clickBaselineTab(): Promise<void> {
    await this.click(this.baselineTab);
    await this.page.waitForLoadState('domcontentloaded');
  }

  async clickPredictionTab(): Promise<void> {
    await this.click(this.predictionTab);
    await this.page.waitForLoadState('domcontentloaded');
  }

  async clickBoqTab(): Promise<void> {
    await this.click(this.boqTab);
    await this.page.waitForLoadState('domcontentloaded');
  }

  async clickGeneralTab(): Promise<void> {
    await this.click(this.generalTab);
    await this.page.waitForLoadState('domcontentloaded');
  }

  async clickCategoryTab(tabName: string): Promise<void> {
    const tab = this.page.locator('button', { hasText: new RegExp(`^${tabName}$`, 'i') });
    await this.click(tab);
    await this.page.waitForLoadState('domcontentloaded');
  }

  // ── Search ────────────────────────────────────────────────────────────

  async verifySearchInputVisible(): Promise<void> {
    await this.verifyElementVisible(this.searchInput);
  }

  async searchFormula(query: string): Promise<void> {
    await this.fill(this.searchInput, query);
    await this.page.waitForTimeout(400);
  }

  async clearSearch(): Promise<void> {
    await this.searchInput.clear();
    await this.page.waitForTimeout(300);
  }

  // ── Formula table ─────────────────────────────────────────────────────

  async verifyTableVisible(): Promise<void> {
    await this.verifyElementVisible(this.table);
  }

  async verifyTableHeaders(expectedHeaders: string[]): Promise<void> {
    for (const header of expectedHeaders) {
      await this.verifyElementVisible(this.tableHeaders.filter({ hasText: header }));
    }
  }

  async getRowCount(): Promise<number> {
    return this.tableRows.count();
  }

  async verifyRowCountTextVisible(): Promise<void> {
    await this.verifyElementVisible(this.rowCountText);
  }

  /** Returns the row locator for a given 0-based index. */
  getRow(rowIndex: number): Locator {
    return this.tableRows.nth(rowIndex);
  }

  /** Returns the row locator that contains the given formula code. */
  getRowByCode(code: string): Locator {
    return this.tableRows.filter({ hasText: code }).first();
  }

  // ── Row action buttons ────────────────────────────────────────────────
  // Each row has 3 icon buttons at the far right in this order:
  //   0 → ▶  Run / Test
  //   1 → ≡  Overrides
  //   2 → ✎  Edit

  getRowRunButton(rowIndex: number): Locator {
    return this.tableRows.nth(rowIndex).locator('button').nth(0);
  }

  getRowOverridesButton(rowIndex: number): Locator {
    return this.tableRows.nth(rowIndex).locator('button').nth(1);
  }

  getRowEditButton(rowIndex: number): Locator {
    return this.tableRows.nth(rowIndex).locator('button').nth(2);
  }

  getRunButtonForCode(code: string): Locator {
    return this.getRowByCode(code).locator('button').nth(0);
  }

  getOverridesButtonForCode(code: string): Locator {
    return this.getRowByCode(code).locator('button').nth(1);
  }

  getEditButtonForCode(code: string): Locator {
    return this.getRowByCode(code).locator('button').nth(2);
  }

  async clickRowRunButton(rowIndex: number): Promise<void> {
    await this.click(this.getRowRunButton(rowIndex));
    await this.page.waitForTimeout(400);
  }

  async clickRowOverridesButton(rowIndex: number): Promise<void> {
    await this.click(this.getRowOverridesButton(rowIndex));
    await this.page.waitForTimeout(400);
  }

  async clickRowEditButton(rowIndex: number): Promise<void> {
    await this.click(this.getRowEditButton(rowIndex));
    await this.page.waitForTimeout(400);
  }

  async clickRunButtonForCode(code: string): Promise<void> {
    await this.click(this.getRunButtonForCode(code));
    await this.page.waitForTimeout(400);
  }

  async clickOverridesButtonForCode(code: string): Promise<void> {
    await this.click(this.getOverridesButtonForCode(code));
    await this.page.waitForTimeout(400);
  }

  async clickEditButtonForCode(code: string): Promise<void> {
    await this.click(this.getEditButtonForCode(code));
    await this.page.waitForTimeout(400);
  }

  // ── Add Formula form ──────────────────────────────────────────────────

  async verifyAddFormulaButtonVisible(): Promise<void> {
    await this.verifyElementVisible(this.addFormulaButton);
  }

  async clickAddFormula(): Promise<void> {
    await this.click(this.addFormulaButton);
    await this.page.waitForTimeout(400);
  }

  async verifyAddFormulaFormOpen(): Promise<void> {
    await this.verifyElementVisible(this.addFormulaForm);
    await this.verifyElementVisible(this.addFormHeading);
  }

  async verifyAddFormulaFormClosed(): Promise<void> {
    const { expect } = await import('@playwright/test');
    await expect(this.addFormulaForm).not.toBeVisible();
  }

  async verifyAddFormRequiredFields(): Promise<void> {
    await this.verifyElementVisible(this.addCodeInput);
    await this.verifyElementVisible(this.addNameInput);
    await this.verifyElementVisible(this.addCategorySelect);
    await this.verifyElementVisible(this.addOutputTypeSelect);
    await this.verifyElementVisible(this.addExpressionTextarea);
  }

  async verifyAddFormOptionalFields(): Promise<void> {
    await this.verifyElementVisible(this.addScaleInput);
    await this.verifyElementVisible(this.addSortOrderInput);
    await this.verifyElementVisible(this.addDescriptionInput);
    await this.verifyElementVisible(this.addModuleSourceInput);
    await this.verifyElementVisible(this.addInputVariablesTextarea);
  }

  async verifyAddFormAllFields(): Promise<void> {
    await this.verifyAddFormRequiredFields();
    await this.verifyAddFormOptionalFields();
  }

  async verifyAddFormButtons(): Promise<void> {
    await this.verifyElementVisible(this.createButton);
    await this.verifyElementVisible(this.addCancelButton);
  }

  async verifyAddFormRequiredAttributes(): Promise<void> {
    const { expect } = await import('@playwright/test');
    await expect(this.addCodeInput).toHaveAttribute('required', '');
    await expect(this.addNameInput).toHaveAttribute('required', '');
    await expect(this.addExpressionTextarea).toHaveAttribute('required', '');
  }

  async verifyScaleDefault(expected: string): Promise<void> {
    const { expect } = await import('@playwright/test');
    await expect(this.addScaleInput).toHaveValue(expected);
  }

  async verifyExpressionPlaceholder(): Promise<void> {
    const { expect } = await import('@playwright/test');
    await expect(this.addExpressionTextarea).toHaveAttribute('placeholder', /IF\(\$AC/i);
  }

  async verifyInputVariablesPlaceholder(): Promise<void> {
    const { expect } = await import('@playwright/test');
    await expect(this.addInputVariablesTextarea).toHaveAttribute('placeholder', /BigDecimal/i);
  }

  async verifyCategoryOptions(expectedOptions: string[]): Promise<void> {
    const { expect } = await import('@playwright/test');
    const options = await this.addCategorySelect.locator('option').allTextContents();
    for (const opt of expectedOptions) {
      expect(options.some((o) => o.trim().toLowerCase() === opt.toLowerCase())).toBeTruthy();
    }
  }

  async verifyOutputTypeOptions(expectedOptions: string[]): Promise<void> {
    const { expect } = await import('@playwright/test');
    const options = await this.addOutputTypeSelect.locator('option').allTextContents();
    for (const opt of expectedOptions) {
      expect(options.some((o) => o.trim().toLowerCase() === opt.toLowerCase())).toBeTruthy();
    }
  }

  async fillAddFormulaForm(data: {
    code: string;
    name: string;
    category?: string;
    outputType?: string;
    scale?: string;
    sortOrder?: string;
    expression: string;
    description?: string;
    moduleSource?: string;
    inputVariables?: string;
  }): Promise<void> {
    await this.fill(this.addCodeInput, data.code);
    await this.fill(this.addNameInput, data.name);
    if (data.category)    await this.addCategorySelect.selectOption({ label: data.category });
    if (data.outputType)  await this.addOutputTypeSelect.selectOption({ label: data.outputType });
    if (data.scale !== undefined) {
      await this.addScaleInput.clear();
      await this.fill(this.addScaleInput, data.scale);
    }
    if (data.sortOrder)   await this.fill(this.addSortOrderInput, data.sortOrder);
    await this.fill(this.addExpressionTextarea, data.expression);
    if (data.description)     await this.fill(this.addDescriptionInput, data.description);
    if (data.moduleSource)    await this.fill(this.addModuleSourceInput, data.moduleSource);
    if (data.inputVariables) {
      await this.addInputVariablesTextarea.clear();
      await this.fill(this.addInputVariablesTextarea, data.inputVariables);
    }
  }

  async submitAddFormulaForm(): Promise<void> {
    await this.click(this.createButton);
    await this.page.waitForTimeout(800);
  }

  async cancelAddFormulaForm(): Promise<void> {
    await this.click(this.addCancelButton);
    await this.page.waitForTimeout(300);
  }

  async verifyCreateSuccess(): Promise<void> {
    await this.verifyElementVisible(this.successToast);
  }

  // ── Test panel (▶ Run) ────────────────────────────────────────────────

  async verifyTestPanelOpen(formulaCode: string): Promise<void> {
    await this.verifyElementVisible(this.testPanel);
    await this.verifyText(this.testPanelHeading, `Test: ${formulaCode}`);
  }

  async verifyTestPanelClosed(): Promise<void> {
    const { expect } = await import('@playwright/test');
    await expect(this.testPanel).not.toBeVisible();
  }

  async verifyTestVariableInputsVisible(): Promise<void> {
    const { expect } = await import('@playwright/test');
    const count = await this.testVariableInputs.count();
    expect(count).toBeGreaterThan(0);
  }

  async verifyEvaluateButtonVisible(): Promise<void> {
    await this.verifyElementVisible(this.evaluateButton);
  }

  /** Fill a specific variable input by its label name, e.g. "$EV". */
  async fillTestVariable(variableName: string, value: string): Promise<void> {
    const input = this.testPanel.locator(
      `label:has-text("${variableName}") + input, label:has-text("${variableName}") ~ input`,
    );
    await input.clear();
    await this.fill(input, value);
  }

  async clickEvaluate(): Promise<void> {
    await this.click(this.evaluateButton);
    await this.page.waitForTimeout(600);
  }

  async collapseTestPanel(): Promise<void> {
    await this.click(this.testPanelCollapseButton);
    await this.page.waitForTimeout(300);
  }

  // ── Overrides panel (≡ Overrides) ─────────────────────────────────────

  async verifyOverridesPanelOpen(formulaCode: string): Promise<void> {
    await this.verifyElementVisible(this.overridesPanel);
    await this.verifyText(this.overridesPanelHeading, `Overrides for ${formulaCode}`);
  }

  async verifyOverridesPanelClosed(): Promise<void> {
    const { expect } = await import('@playwright/test');
    await expect(this.overridesPanel).not.toBeVisible();
  }

  async verifyOverridesPanelFields(): Promise<void> {
    await this.verifyElementVisible(this.overridesProjectSelect);
    await this.verifyElementVisible(this.overridesExpressionTextarea);
    await this.verifyElementVisible(this.overridesReasonInput);
    await this.verifyElementVisible(this.addOverrideButton);
  }

  async verifyNoOverridesMessage(): Promise<void> {
    await this.verifyElementVisible(this.noOverridesText);
  }

  async verifyOverridesExpressionPrefilled(expression: string): Promise<void> {
    const { expect } = await import('@playwright/test');
    await expect(this.overridesExpressionTextarea).toHaveValue(expression);
  }

  async selectOverridesProject(project: string): Promise<void> {
    await this.overridesProjectSelect.selectOption({ label: project });
  }

  async fillOverrideExpression(expression: string): Promise<void> {
    await this.overridesExpressionTextarea.clear();
    await this.fill(this.overridesExpressionTextarea, expression);
  }

  async fillOverrideReason(reason: string): Promise<void> {
    await this.fill(this.overridesReasonInput, reason);
  }

  async clickAddOverride(): Promise<void> {
    await this.click(this.addOverrideButton);
    await this.page.waitForTimeout(600);
  }

  async collapseOverridesPanel(): Promise<void> {
    await this.click(this.overridesPanelCollapseButton);
    await this.page.waitForTimeout(300);
  }

  // ── Edit Formula form (✎ Edit) ─────────────────────────────────────────

  async verifyEditFormulaFormOpen(): Promise<void> {
    await this.verifyElementVisible(this.editFormulaForm);
    await this.verifyElementVisible(this.editFormHeading);
  }

  async verifyEditFormulaFormClosed(): Promise<void> {
    const { expect } = await import('@playwright/test');
    await expect(this.editFormulaForm).not.toBeVisible();
  }

  async verifyEditFormFields(): Promise<void> {
    await this.verifyElementVisible(this.editCodeInput);
    await this.verifyElementVisible(this.editNameInput);
    await this.verifyElementVisible(this.editCategorySelect);
    await this.verifyElementVisible(this.editOutputTypeSelect);
    await this.verifyElementVisible(this.editScaleInput);
    await this.verifyElementVisible(this.editSortOrderInput);
    await this.verifyElementVisible(this.editExpressionTextarea);
    await this.verifyElementVisible(this.editDescriptionInput);
    await this.verifyElementVisible(this.editModuleSourceInput);
    await this.verifyElementVisible(this.editInputVariablesTextarea);
  }

  async verifyEditFormButtons(): Promise<void> {
    await this.verifyElementVisible(this.saveChangesButton);
    await this.verifyElementVisible(this.editCancelButton);
  }

  /** Asserts that a field in the edit form is pre-filled with an expected value. */
  async verifyEditFieldValue(field: 'code' | 'name' | 'expression' | 'description' | 'moduleSource' | 'scale' | 'sortOrder', expected: string): Promise<void> {
    const { expect } = await import('@playwright/test');
    const locatorMap = {
      code:         this.editCodeInput,
      name:         this.editNameInput,
      expression:   this.editExpressionTextarea,
      description:  this.editDescriptionInput,
      moduleSource: this.editModuleSourceInput,
      scale:        this.editScaleInput,
      sortOrder:    this.editSortOrderInput,
    };
    await expect(locatorMap[field]).toHaveValue(expected);
  }

  async updateEditFormulaForm(data: {
    name?: string;
    category?: string;
    outputType?: string;
    scale?: string;
    sortOrder?: string;
    expression?: string;
    description?: string;
    moduleSource?: string;
    inputVariables?: string;
  }): Promise<void> {
    if (data.name) {
      await this.editNameInput.clear();
      await this.fill(this.editNameInput, data.name);
    }
    if (data.category)   await this.editCategorySelect.selectOption({ label: data.category });
    if (data.outputType) await this.editOutputTypeSelect.selectOption({ label: data.outputType });
    if (data.scale !== undefined) {
      await this.editScaleInput.clear();
      await this.fill(this.editScaleInput, data.scale);
    }
    if (data.sortOrder) {
      await this.editSortOrderInput.clear();
      await this.fill(this.editSortOrderInput, data.sortOrder);
    }
    if (data.expression) {
      await this.editExpressionTextarea.clear();
      await this.fill(this.editExpressionTextarea, data.expression);
    }
    if (data.description) {
      await this.editDescriptionInput.clear();
      await this.fill(this.editDescriptionInput, data.description);
    }
    if (data.moduleSource) {
      await this.editModuleSourceInput.clear();
      await this.fill(this.editModuleSourceInput, data.moduleSource);
    }
    if (data.inputVariables) {
      await this.editInputVariablesTextarea.clear();
      await this.fill(this.editInputVariablesTextarea, data.inputVariables);
    }
  }

  async saveFormulaChanges(): Promise<void> {
    await this.click(this.saveChangesButton);
    await this.page.waitForTimeout(800);
  }

  async cancelEditFormula(): Promise<void> {
    await this.click(this.editCancelButton);
    await this.page.waitForTimeout(300);
  }

  async verifySaveChangesSuccess(): Promise<void> {
    await this.verifyElementVisible(this.successToast);
  }

  // ── Composite helpers ─────────────────────────────────────────────────

  async verifyAllPageElements(): Promise<void> {
    await this.verifyPageHeading();
    await this.verifyAllCategoryTabsVisible();
    await this.verifySearchInputVisible();
    await this.verifyAddFormulaButtonVisible();
    await this.verifyTableVisible();
  }
}
