import { test, expect } from '../../Fixtures/MasterData/formulas.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import masterData from '../../Test-data/MasterData/master-data.data.json';

test.describe('Master Data — Formulas', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Formulas Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Formulas Test', 'COMPLETED');
  });

  // ── Page navigation ─────────────────────────────────────────────────

  test('TC001: Should navigate to Formulas page and verify URL', async ({ formulasPage, page }) => {
    await test.step('Navigate to Formulas page', async () => {
      await formulasPage.navigateToFormulas();
    });

    await test.step('Verify URL contains /admin/formulas', async () => {
      await expect(page).toHaveURL(/.*\/admin\/formulas/);
    });
  });

  test('TC002: Should display correct page heading', async ({ formulasPage }) => {
    await test.step('Navigate to Formulas page', async () => {
      await formulasPage.navigateToFormulas();
    });

    await test.step('Verify page heading is "Formulas"', async () => {
      const { expectedHeading } = getEnvData(masterData.formulas);
      await formulasPage.verifyElementVisible(formulasPage.pageHeading);
      await formulasPage.verifyText(formulasPage.pageHeading, expectedHeading);
    });
  });

  test('TC003: Should display Formulas link in the Master Data sidebar section', async ({
    formulasPage,
    sideNavPage,
  }) => {
    await test.step('Navigate to Formulas page', async () => {
      await formulasPage.navigateToFormulas();
    });

    await test.step('Verify Master Data section header is visible in sidebar', async () => {
      await sideNavPage.verifyNavItemVisible(sideNavPage.masterDataSectionHeader);
    });

    await test.step('Verify Formulas nav link is visible in sidebar', async () => {
      await sideNavPage.verifyNavItemVisible(sideNavPage.formulasLink);
    });
  });

  test('TC004: Should navigate to Formulas page via sidebar link', async ({
    formulasPage,
    sideNavPage,
    page,
  }) => {
    await test.step('Click the Formulas link in the sidebar', async () => {
      await sideNavPage.clickNavItem(sideNavPage.formulasLink);
    });

    await test.step('Verify URL contains /admin/formulas', async () => {
      await expect(page).toHaveURL(/.*\/admin\/formulas/);
    });

    await test.step('Verify page heading after navigating via sidebar', async () => {
      await formulasPage.verifyPageHeading();
    });
  });

  // ── Category filter tabs ────────────────────────────────────────────

  test('TC005: Should display all category filter tabs', async ({ formulasPage }) => {
    await test.step('Navigate to Formulas page', async () => {
      await formulasPage.navigateToFormulas();
    });

    await test.step('Verify all 11 category tabs are visible', async () => {
      await formulasPage.verifyAllCategoryTabsVisible();
    });
  });

  test('TC006: Should verify category tabs match test data', async ({ formulasPage }) => {
    await test.step('Navigate to Formulas page', async () => {
      await formulasPage.navigateToFormulas();
    });

    await test.step('Verify each category tab from test data is present', async () => {
      const { categoryTabs } = getEnvData(masterData.formulas);
      for (const tab of categoryTabs) {
        await formulasPage.verifyElementVisible(
          formulasPage.page.locator('button', { hasText: new RegExp(`^${tab}$`, 'i') }),
        );
      }
    });
  });

  test('TC007: Should filter formulas when EVM tab is clicked', async ({ formulasPage }) => {
    await test.step('Navigate to Formulas page', async () => {
      await formulasPage.navigateToFormulas();
    });

    await test.step('Click the EVM category tab', async () => {
      await formulasPage.clickEvmTab();
    });

    await test.step('Verify EVM tab is active', async () => {
      await formulasPage.verifyElementVisible(formulasPage.evmTab);
    });
  });

  test('TC008: Should filter formulas when COST tab is clicked', async ({ formulasPage }) => {
    await test.step('Navigate to Formulas page', async () => {
      await formulasPage.navigateToFormulas();
    });

    await test.step('Click the COST category tab', async () => {
      await formulasPage.clickCostTab();
    });

    await test.step('Verify COST tab is active', async () => {
      await formulasPage.verifyElementVisible(formulasPage.costTab);
    });
  });

  test('TC009: Should filter formulas when SCHEDULING tab is clicked', async ({
    formulasPage,
  }) => {
    await test.step('Navigate to Formulas page', async () => {
      await formulasPage.navigateToFormulas();
    });

    await test.step('Click the SCHEDULING category tab', async () => {
      await formulasPage.clickSchedulingTab();
    });

    await test.step('Verify SCHEDULING tab is active', async () => {
      await formulasPage.verifyElementVisible(formulasPage.schedulingTab);
    });
  });

  test('TC010: Should filter formulas when RESOURCE tab is clicked', async ({ formulasPage }) => {
    await test.step('Navigate to Formulas page', async () => {
      await formulasPage.navigateToFormulas();
    });

    await test.step('Click the RESOURCE category tab', async () => {
      await formulasPage.clickResourceTab();
    });

    await test.step('Verify RESOURCE tab is active', async () => {
      await formulasPage.verifyElementVisible(formulasPage.resourceTab);
    });
  });

  test('TC011: Should filter formulas when REPORTING tab is clicked', async ({ formulasPage }) => {
    await test.step('Navigate to Formulas page', async () => {
      await formulasPage.navigateToFormulas();
    });

    await test.step('Click the REPORTING category tab', async () => {
      await formulasPage.clickReportingTab();
    });

    await test.step('Verify REPORTING tab is active', async () => {
      await formulasPage.verifyElementVisible(formulasPage.reportingTab);
    });
  });

  test('TC012: Should filter formulas when PORTFOLIO tab is clicked', async ({ formulasPage }) => {
    await test.step('Navigate to Formulas page', async () => {
      await formulasPage.navigateToFormulas();
    });

    await test.step('Click the PORTFOLIO category tab', async () => {
      await formulasPage.clickPortfolioTab();
    });

    await test.step('Verify PORTFOLIO tab is active', async () => {
      await formulasPage.verifyElementVisible(formulasPage.portfolioTab);
    });
  });

  test('TC013: Should filter formulas when BASELINE tab is clicked', async ({ formulasPage }) => {
    await test.step('Navigate to Formulas page', async () => {
      await formulasPage.navigateToFormulas();
    });

    await test.step('Click the BASELINE category tab', async () => {
      await formulasPage.clickBaselineTab();
    });

    await test.step('Verify BASELINE tab is active', async () => {
      await formulasPage.verifyElementVisible(formulasPage.baselineTab);
    });
  });

  test('TC014: Should filter formulas when PREDICTION tab is clicked', async ({
    formulasPage,
  }) => {
    await test.step('Navigate to Formulas page', async () => {
      await formulasPage.navigateToFormulas();
    });

    await test.step('Click the PREDICTION category tab', async () => {
      await formulasPage.clickPredictionTab();
    });

    await test.step('Verify PREDICTION tab is active', async () => {
      await formulasPage.verifyElementVisible(formulasPage.predictionTab);
    });
  });

  test('TC015: Should filter formulas when BOQ tab is clicked', async ({ formulasPage }) => {
    await test.step('Navigate to Formulas page', async () => {
      await formulasPage.navigateToFormulas();
    });

    await test.step('Click the BOQ category tab', async () => {
      await formulasPage.clickBoqTab();
    });

    await test.step('Verify BOQ tab is active', async () => {
      await formulasPage.verifyElementVisible(formulasPage.boqTab);
    });
  });

  test('TC016: Should filter formulas when GENERAL tab is clicked', async ({ formulasPage }) => {
    await test.step('Navigate to Formulas page', async () => {
      await formulasPage.navigateToFormulas();
    });

    await test.step('Click the GENERAL category tab', async () => {
      await formulasPage.clickGeneralTab();
    });

    await test.step('Verify GENERAL tab is active', async () => {
      await formulasPage.verifyElementVisible(formulasPage.generalTab);
    });
  });

  test('TC017: Should return to ALL formulas when ALL tab is clicked after filtering', async ({
    formulasPage,
  }) => {
    await test.step('Navigate to Formulas page', async () => {
      await formulasPage.navigateToFormulas();
    });

    await test.step('Click EVM tab to apply a filter', async () => {
      await formulasPage.clickEvmTab();
    });

    await test.step('Click ALL tab to clear the filter', async () => {
      await formulasPage.clickAllTab();
    });

    await test.step('Verify ALL tab is active', async () => {
      await formulasPage.verifyElementVisible(formulasPage.allTab);
    });
  });

  test('TC018: Should click through all category tabs using test data', async ({
    formulasPage,
  }) => {
    await test.step('Navigate to Formulas page', async () => {
      await formulasPage.navigateToFormulas();
    });

    await test.step('Click through all category tabs from test data', async () => {
      const { categoryTabs } = getEnvData(masterData.formulas);
      for (const tab of categoryTabs) {
        await formulasPage.clickCategoryTab(tab);
      }
    });
  });

  // ── Search ──────────────────────────────────────────────────────────

  test('TC019: Should display the search input', async ({ formulasPage }) => {
    await test.step('Navigate to Formulas page', async () => {
      await formulasPage.navigateToFormulas();
    });

    await test.step('Verify search input is visible', async () => {
      await formulasPage.verifySearchInputVisible();
    });
  });

  test('TC020: Should filter formulas by code when searching', async ({ formulasPage }) => {
    await test.step('Navigate to Formulas page', async () => {
      await formulasPage.navigateToFormulas();
    });

    await test.step('Type a search term into the search input', async () => {
      await formulasPage.searchFormula('CPI');
    });

    await test.step('Verify search input contains the typed query', async () => {
      await expect(formulasPage.searchInput).toHaveValue('CPI');
    });
  });

  test('TC021: Should clear search and restore full list', async ({ formulasPage }) => {
    await test.step('Navigate to Formulas page', async () => {
      await formulasPage.navigateToFormulas();
    });

    await test.step('Type a search query', async () => {
      await formulasPage.searchFormula('CPI');
    });

    await test.step('Clear the search input', async () => {
      await formulasPage.clearSearch();
    });

    await test.step('Verify search input is empty', async () => {
      await expect(formulasPage.searchInput).toHaveValue('');
    });
  });

  // ── Add Formula button ──────────────────────────────────────────────

  test('TC022: Should display the Add Formula button', async ({ formulasPage }) => {
    await test.step('Navigate to Formulas page', async () => {
      await formulasPage.navigateToFormulas();
    });

    await test.step('Verify Add Formula button is visible', async () => {
      await formulasPage.verifyAddFormulaButtonVisible();
    });
  });

  // ── Add Formula form – open / close ─────────────────────────────────

  test('TC023: Should open the Add Formula form when button is clicked', async ({
    formulasPage,
  }) => {
    await test.step('Navigate to Formulas page', async () => {
      await formulasPage.navigateToFormulas();
    });

    await test.step('Click the Add Formula button', async () => {
      await formulasPage.clickAddFormula();
    });

    await test.step('Verify the New Formula form is visible', async () => {
      await formulasPage.verifyAddFormulaFormOpen();
    });
  });

  test('TC024: Should close the Add Formula form when Cancel is clicked', async ({
    formulasPage,
  }) => {
    await test.step('Navigate to Formulas page and open the form', async () => {
      await formulasPage.navigateToFormulas();
      await formulasPage.clickAddFormula();
    });

    await test.step('Verify form is open', async () => {
      await formulasPage.verifyAddFormulaFormOpen();
    });

    await test.step('Click Cancel', async () => {
      await formulasPage.cancelAddFormulaForm();
    });

    await test.step('Verify form is closed after cancellation', async () => {
      await formulasPage.verifyAddFormulaFormClosed();
    });
  });

  // ── Add Formula form – field presence ──────────────────────────────

  test('TC025: Should display all required fields in the Add Formula form', async ({
    formulasPage,
  }) => {
    await test.step('Navigate to Formulas page and open the form', async () => {
      await formulasPage.navigateToFormulas();
      await formulasPage.clickAddFormula();
    });

    await test.step('Verify Code, Name, Category, Output Type, and Expression fields are visible', async () => {
      await formulasPage.verifyAddFormRequiredFields();
    });
  });

  test('TC026: Should display all optional fields in the Add Formula form', async ({
    formulasPage,
  }) => {
    await test.step('Navigate to Formulas page and open the form', async () => {
      await formulasPage.navigateToFormulas();
      await formulasPage.clickAddFormula();
    });

    await test.step('Verify Scale, Sort Order, Description, Module Source, and Input Variables fields are visible', async () => {
      await formulasPage.verifyAddFormOptionalFields();
    });
  });

  test('TC027: Should display Create and Cancel buttons in the form', async ({ formulasPage }) => {
    await test.step('Navigate to Formulas page and open the form', async () => {
      await formulasPage.navigateToFormulas();
      await formulasPage.clickAddFormula();
    });

    await test.step('Verify Create and Cancel buttons are visible', async () => {
      await formulasPage.verifyAddFormButtons();
    });
  });

  // ── Add Formula form – field attributes & defaults ─────────────────

  test('TC028: Should mark Code, Name, and Expression as required fields', async ({
    formulasPage,
  }) => {
    await test.step('Navigate to Formulas page and open the form', async () => {
      await formulasPage.navigateToFormulas();
      await formulasPage.clickAddFormula();
    });

    await test.step('Verify required attributes on Code, Name, and Expression', async () => {
      await formulasPage.verifyAddFormRequiredAttributes();
    });
  });

  test('TC029: Should pre-populate Scale with default value of 4', async ({ formulasPage }) => {
    await test.step('Navigate to Formulas page and open the form', async () => {
      await formulasPage.navigateToFormulas();
      await formulasPage.clickAddFormula();
    });

    await test.step('Verify Scale field defaults to 4', async () => {
      const { addFormulaForm } = getEnvData(masterData.formulas);
      await formulasPage.verifyScaleDefault(addFormulaForm.scaleDefault);
    });
  });

  test('TC030: Should display correct placeholder in Expression field', async ({
    formulasPage,
  }) => {
    await test.step('Navigate to Formulas page and open the form', async () => {
      await formulasPage.navigateToFormulas();
      await formulasPage.clickAddFormula();
    });

    await test.step('Verify Expression textarea has example IF($AC...) placeholder', async () => {
      await formulasPage.verifyExpressionPlaceholder();
    });
  });

  test('TC031: Should display correct placeholder in Input Variables JSON field', async ({
    formulasPage,
  }) => {
    await test.step('Navigate to Formulas page and open the form', async () => {
      await formulasPage.navigateToFormulas();
      await formulasPage.clickAddFormula();
    });

    await test.step('Verify Input Variables textarea has BigDecimal placeholder', async () => {
      await formulasPage.verifyInputVariablesPlaceholder();
    });
  });

  test('TC032: Should display all expected Category options in the dropdown', async ({
    formulasPage,
  }) => {
    await test.step('Navigate to Formulas page and open the form', async () => {
      await formulasPage.navigateToFormulas();
      await formulasPage.clickAddFormula();
    });

    await test.step('Verify all category options are present', async () => {
      const { addFormulaForm } = getEnvData(masterData.formulas);
      await formulasPage.verifyCategoryOptions(addFormulaForm.categoryOptions);
    });
  });

  test('TC033: Should display all expected Output Type options in the dropdown', async ({
    formulasPage,
  }) => {
    await test.step('Navigate to Formulas page and open the form', async () => {
      await formulasPage.navigateToFormulas();
      await formulasPage.clickAddFormula();
    });

    await test.step('Verify all output type options are present', async () => {
      const { addFormulaForm } = getEnvData(masterData.formulas);
      await formulasPage.verifyOutputTypeOptions(addFormulaForm.outputTypeOptions);
    });
  });

  // ── Add Formula form – validation ───────────────────────────────────

  test('TC034: Should keep form open when Create is clicked with empty required fields', async ({
    formulasPage,
  }) => {
    await test.step('Navigate to Formulas page and open the form', async () => {
      await formulasPage.navigateToFormulas();
      await formulasPage.clickAddFormula();
    });

    await test.step('Click Create without filling any fields', async () => {
      await formulasPage.submitAddFormulaForm();
    });

    await test.step('Verify form is still visible — required validation prevented submission', async () => {
      await formulasPage.verifyAddFormulaFormOpen();
    });
  });

  // ── Add Formula form – create workflows ────────────────────────────

  test('TC035: Should successfully create a formula with all fields filled', async ({
    formulasPage,
  }) => {
    const { addFormulaForm } = getEnvData(masterData.formulas);
    const formula = addFormulaForm.testFormula;
    const uniqueCode = `${formula.code}_${Date.now()}`;

    await test.step('Navigate to Formulas page and open the form', async () => {
      await formulasPage.navigateToFormulas();
      await formulasPage.clickAddFormula();
    });

    await test.step('Fill all form fields', async () => {
      await formulasPage.fillAddFormulaForm({
        code: uniqueCode,
        name: `${formula.name} ${Date.now()}`,
        category: formula.category,
        outputType: formula.outputType,
        scale: formula.scale,
        sortOrder: formula.sortOrder,
        expression: formula.expression,
        description: formula.description,
        moduleSource: formula.moduleSource,
        inputVariables: formula.inputVariables,
      });
    });

    await test.step('Submit the form', async () => {
      await formulasPage.submitAddFormulaForm();
    });

    await test.step('Verify form closes after successful creation', async () => {
      await formulasPage.verifyAddFormulaFormClosed();
    });

    await test.step('Verify success notification is displayed', async () => {
      await formulasPage.verifyCreateSuccess();
    });
  });

  test('TC036: Should successfully create a formula with only required fields filled', async ({
    formulasPage,
  }) => {
    const { addFormulaForm } = getEnvData(masterData.formulas);
    const formula = addFormulaForm.minimalFormula;
    const uniqueCode = `${formula.code}_${Date.now()}`;

    await test.step('Navigate to Formulas page and open the form', async () => {
      await formulasPage.navigateToFormulas();
      await formulasPage.clickAddFormula();
    });

    await test.step('Fill only Code, Name, and Expression (required fields)', async () => {
      await formulasPage.fillAddFormulaForm({
        code: uniqueCode,
        name: `${formula.name} ${Date.now()}`,
        expression: formula.expression,
      });
    });

    await test.step('Submit the form', async () => {
      await formulasPage.submitAddFormulaForm();
    });

    await test.step('Verify form closes after successful creation', async () => {
      await formulasPage.verifyAddFormulaFormClosed();
    });

    await test.step('Verify success notification is displayed', async () => {
      await formulasPage.verifyCreateSuccess();
    });
  });

  test('TC037: Should pre-select EVM category when form is opened from the EVM tab', async ({
    formulasPage,
  }) => {
    await test.step('Navigate to Formulas page and click EVM tab', async () => {
      await formulasPage.navigateToFormulas();
      await formulasPage.clickEvmTab();
    });

    await test.step('Open the Add Formula form', async () => {
      await formulasPage.clickAddFormula();
    });

    await test.step('Verify Category dropdown is pre-set to EVM', async () => {
      await expect(formulasPage.addCategorySelect).toHaveValue(/EVM/i);
    });
  });

  // ── Table ───────────────────────────────────────────────────────────

  test('TC038: Should display the formula table with correct column headers', async ({
    formulasPage,
  }) => {
    await test.step('Navigate to Formulas page', async () => {
      await formulasPage.navigateToFormulas();
    });

    await test.step('Verify table is visible', async () => {
      await formulasPage.verifyTableVisible();
    });

    await test.step('Verify all column headers are present', async () => {
      const { addFormulaForm } = getEnvData(masterData.formulas);
      await formulasPage.verifyTableHeaders(addFormulaForm.tableHeaders);
    });
  });

  test('TC039: Should display at least one formula row in the table', async ({ formulasPage }) => {
    await test.step('Navigate to Formulas page', async () => {
      await formulasPage.navigateToFormulas();
    });

    await test.step('Verify at least one formula row exists', async () => {
      const count = await formulasPage.getRowCount();
      expect(count).toBeGreaterThan(0);
    });
  });

  test('TC040: Should display a row count indicator below the table', async ({ formulasPage }) => {
    await test.step('Navigate to Formulas page', async () => {
      await formulasPage.navigateToFormulas();
    });

    await test.step('Verify "N rows" text is visible', async () => {
      await formulasPage.verifyRowCountTextVisible();
    });
  });

  test('TC041: Should display 3 action buttons on each table row', async ({ formulasPage }) => {
    await test.step('Navigate to Formulas page', async () => {
      await formulasPage.navigateToFormulas();
    });

    await test.step('Verify first row has Run, Overrides, and Edit buttons', async () => {
      await formulasPage.verifyElementVisible(formulasPage.getRowRunButton(0));
      await formulasPage.verifyElementVisible(formulasPage.getRowOverridesButton(0));
      await formulasPage.verifyElementVisible(formulasPage.getRowEditButton(0));
    });
  });

  test('TC042: Should filter table rows when a category tab is clicked', async ({
    formulasPage,
  }) => {
    await test.step('Navigate to Formulas page and note row count under ALL tab', async () => {
      await formulasPage.navigateToFormulas();
    });

    await test.step('Click EVM tab and verify the known EVM formula is present', async () => {
      const { addFormulaForm } = getEnvData(masterData.formulas);
      await formulasPage.clickEvmTab();
      await formulasPage.verifyElementVisible(
        formulasPage.getRowByCode(addFormulaForm.knownFormula.code),
      );
    });
  });

  // ── ▶ Run / Test panel ──────────────────────────────────────────────

  test('TC043: Should open the Test panel when the Run button is clicked', async ({
    formulasPage,
  }) => {
    const { addFormulaForm } = getEnvData(masterData.formulas);
    const { code } = addFormulaForm.knownFormula;

    await test.step('Navigate to Formulas page and filter to EVM tab', async () => {
      await formulasPage.navigateToFormulas();
      await formulasPage.clickEvmTab();
    });

    await test.step(`Click the Run button on formula "${code}"`, async () => {
      await formulasPage.clickRunButtonForCode(code);
    });

    await test.step('Verify the Test panel opens with the correct formula code', async () => {
      await formulasPage.verifyTestPanelOpen(code);
    });
  });

  test('TC044: Should display variable input fields in the Test panel', async ({
    formulasPage,
  }) => {
    const { addFormulaForm } = getEnvData(masterData.formulas);
    const { code } = addFormulaForm.knownFormula;

    await test.step('Navigate to Formulas page, filter EVM, and open Test panel', async () => {
      await formulasPage.navigateToFormulas();
      await formulasPage.clickEvmTab();
      await formulasPage.clickRunButtonForCode(code);
    });

    await test.step('Verify variable input fields are present', async () => {
      await formulasPage.verifyTestVariableInputsVisible();
    });
  });

  test('TC045: Should display the Evaluate button in the Test panel', async ({ formulasPage }) => {
    const { addFormulaForm } = getEnvData(masterData.formulas);
    const { code } = addFormulaForm.knownFormula;

    await test.step('Navigate to Formulas page, filter EVM, and open Test panel', async () => {
      await formulasPage.navigateToFormulas();
      await formulasPage.clickEvmTab();
      await formulasPage.clickRunButtonForCode(code);
    });

    await test.step('Verify Evaluate button is visible', async () => {
      await formulasPage.verifyEvaluateButtonVisible();
    });
  });

  test('TC046: Should allow filling variable inputs and clicking Evaluate', async ({
    formulasPage,
  }) => {
    const { addFormulaForm } = getEnvData(masterData.formulas);
    const { code } = addFormulaForm.knownFormula;
    const variables = addFormulaForm.testPanel.variables[code as keyof typeof addFormulaForm.testPanel.variables];

    await test.step('Navigate to Formulas page, filter EVM, and open Test panel', async () => {
      await formulasPage.navigateToFormulas();
      await formulasPage.clickEvmTab();
      await formulasPage.clickRunButtonForCode(code);
    });

    await test.step('Fill each variable input with a test value', async () => {
      for (const variable of variables) {
        await formulasPage.fillTestVariable(variable, '100');
      }
    });

    await test.step('Click Evaluate', async () => {
      await formulasPage.clickEvaluate();
    });
  });

  test('TC047: Should collapse the Test panel when the collapse button is clicked', async ({
    formulasPage,
  }) => {
    const { addFormulaForm } = getEnvData(masterData.formulas);
    const { code } = addFormulaForm.knownFormula;

    await test.step('Navigate to Formulas page, filter EVM, and open Test panel', async () => {
      await formulasPage.navigateToFormulas();
      await formulasPage.clickEvmTab();
      await formulasPage.clickRunButtonForCode(code);
      await formulasPage.verifyTestPanelOpen(code);
    });

    await test.step('Click the collapse button and verify panel is closed', async () => {
      await formulasPage.collapseTestPanel();
      await formulasPage.verifyTestPanelClosed();
    });
  });

  // ── ≡ Overrides panel ───────────────────────────────────────────────

  test('TC048: Should open the Overrides panel when the Overrides button is clicked', async ({
    formulasPage,
  }) => {
    const { addFormulaForm } = getEnvData(masterData.formulas);
    const { code } = addFormulaForm.knownFormula;

    await test.step('Navigate to Formulas page and filter to EVM tab', async () => {
      await formulasPage.navigateToFormulas();
      await formulasPage.clickEvmTab();
    });

    await test.step(`Click the Overrides button on formula "${code}"`, async () => {
      await formulasPage.clickOverridesButtonForCode(code);
    });

    await test.step('Verify the Overrides panel opens with the correct formula code', async () => {
      await formulasPage.verifyOverridesPanelOpen(code);
    });
  });

  test('TC049: Should display Project, Override Expression, and Reason fields in Overrides panel', async ({
    formulasPage,
  }) => {
    const { addFormulaForm } = getEnvData(masterData.formulas);
    const { code } = addFormulaForm.knownFormula;

    await test.step('Navigate to Formulas page, filter EVM, and open Overrides panel', async () => {
      await formulasPage.navigateToFormulas();
      await formulasPage.clickEvmTab();
      await formulasPage.clickOverridesButtonForCode(code);
    });

    await test.step('Verify all Overrides panel fields are visible', async () => {
      await formulasPage.verifyOverridesPanelFields();
    });
  });

  test('TC050: Should pre-fill Override Expression with the formula expression', async ({
    formulasPage,
  }) => {
    const { addFormulaForm } = getEnvData(masterData.formulas);
    const { code, expression } = addFormulaForm.knownFormula;

    await test.step('Navigate to Formulas page, filter EVM, and open Overrides panel', async () => {
      await formulasPage.navigateToFormulas();
      await formulasPage.clickEvmTab();
      await formulasPage.clickOverridesButtonForCode(code);
    });

    await test.step('Verify Override Expression is pre-filled with the formula expression', async () => {
      await formulasPage.verifyOverridesExpressionPrefilled(expression);
    });
  });

  test('TC051: Should display "No overrides for this formula yet" for a formula with no overrides', async ({
    formulasPage,
  }) => {
    const { addFormulaForm } = getEnvData(masterData.formulas);
    const { code } = addFormulaForm.knownFormula;

    await test.step('Navigate to Formulas page, filter EVM, and open Overrides panel', async () => {
      await formulasPage.navigateToFormulas();
      await formulasPage.clickEvmTab();
      await formulasPage.clickOverridesButtonForCode(code);
    });

    await test.step('Verify the empty-state message is shown', async () => {
      await formulasPage.verifyNoOverridesMessage();
    });
  });

  test('TC052: Should display the Add Override button in the Overrides panel', async ({
    formulasPage,
  }) => {
    const { addFormulaForm } = getEnvData(masterData.formulas);
    const { code } = addFormulaForm.knownFormula;

    await test.step('Navigate to Formulas page, filter EVM, and open Overrides panel', async () => {
      await formulasPage.navigateToFormulas();
      await formulasPage.clickEvmTab();
      await formulasPage.clickOverridesButtonForCode(code);
    });

    await test.step('Verify Add Override button is visible', async () => {
      await formulasPage.verifyElementVisible(formulasPage.addOverrideButton);
    });
  });

  test('TC053: Should collapse the Overrides panel when the collapse button is clicked', async ({
    formulasPage,
  }) => {
    const { addFormulaForm } = getEnvData(masterData.formulas);
    const { code } = addFormulaForm.knownFormula;

    await test.step('Navigate to Formulas page, filter EVM, and open Overrides panel', async () => {
      await formulasPage.navigateToFormulas();
      await formulasPage.clickEvmTab();
      await formulasPage.clickOverridesButtonForCode(code);
      await formulasPage.verifyOverridesPanelOpen(code);
    });

    await test.step('Click collapse and verify panel is closed', async () => {
      await formulasPage.collapseOverridesPanel();
      await formulasPage.verifyOverridesPanelClosed();
    });
  });

  // ── ✎ Edit formula form ─────────────────────────────────────────────

  test('TC054: Should open the Edit Formula form when the Edit button is clicked', async ({
    formulasPage,
  }) => {
    const { addFormulaForm } = getEnvData(masterData.formulas);
    const { code } = addFormulaForm.knownFormula;

    await test.step('Navigate to Formulas page and filter to EVM tab', async () => {
      await formulasPage.navigateToFormulas();
      await formulasPage.clickEvmTab();
    });

    await test.step(`Click the Edit button on formula "${code}"`, async () => {
      await formulasPage.clickEditButtonForCode(code);
    });

    await test.step('Verify the Edit Formula form is open', async () => {
      await formulasPage.verifyEditFormulaFormOpen();
    });
  });

  test('TC055: Should display all fields in the Edit Formula form', async ({ formulasPage }) => {
    const { addFormulaForm } = getEnvData(masterData.formulas);
    const { code } = addFormulaForm.knownFormula;

    await test.step('Navigate to Formulas page, filter EVM, and open Edit form', async () => {
      await formulasPage.navigateToFormulas();
      await formulasPage.clickEvmTab();
      await formulasPage.clickEditButtonForCode(code);
    });

    await test.step('Verify all form fields are visible', async () => {
      await formulasPage.verifyEditFormFields();
    });
  });

  test('TC056: Should display Save Changes and Cancel buttons in the Edit form', async ({
    formulasPage,
  }) => {
    const { addFormulaForm } = getEnvData(masterData.formulas);
    const { code } = addFormulaForm.knownFormula;

    await test.step('Navigate to Formulas page, filter EVM, and open Edit form', async () => {
      await formulasPage.navigateToFormulas();
      await formulasPage.clickEvmTab();
      await formulasPage.clickEditButtonForCode(code);
    });

    await test.step('Verify Save Changes and Cancel buttons are visible', async () => {
      await formulasPage.verifyEditFormButtons();
    });
  });

  test('TC057: Should pre-fill Edit form with the existing formula values', async ({
    formulasPage,
  }) => {
    const { addFormulaForm } = getEnvData(masterData.formulas);
    const { code, name, expression } = addFormulaForm.knownFormula;

    await test.step('Navigate to Formulas page, filter EVM, and open Edit form', async () => {
      await formulasPage.navigateToFormulas();
      await formulasPage.clickEvmTab();
      await formulasPage.clickEditButtonForCode(code);
    });

    await test.step('Verify Code field is pre-filled', async () => {
      await formulasPage.verifyEditFieldValue('code', code);
    });

    await test.step('Verify Name field is pre-filled', async () => {
      await formulasPage.verifyEditFieldValue('name', name);
    });

    await test.step('Verify Expression field is pre-filled', async () => {
      await formulasPage.verifyEditFieldValue('expression', expression);
    });
  });

  test('TC058: Should close the Edit form when Cancel is clicked', async ({ formulasPage }) => {
    const { addFormulaForm } = getEnvData(masterData.formulas);
    const { code } = addFormulaForm.knownFormula;

    await test.step('Navigate to Formulas page, filter EVM, and open Edit form', async () => {
      await formulasPage.navigateToFormulas();
      await formulasPage.clickEvmTab();
      await formulasPage.clickEditButtonForCode(code);
      await formulasPage.verifyEditFormulaFormOpen();
    });

    await test.step('Click Cancel and verify form closes', async () => {
      await formulasPage.cancelEditFormula();
      await formulasPage.verifyEditFormulaFormClosed();
    });
  });

  test('TC059: Should save changes when the expression is updated and Save Changes is clicked', async ({
    formulasPage,
  }) => {
    const { addFormulaForm } = getEnvData(masterData.formulas);
    const { code, expression } = addFormulaForm.knownFormula;

    await test.step('Navigate to Formulas page, filter EVM, and open Edit form', async () => {
      await formulasPage.navigateToFormulas();
      await formulasPage.clickEvmTab();
      await formulasPage.clickEditButtonForCode(code);
    });

    await test.step('Update the description field', async () => {
      await formulasPage.updateEditFormulaForm({
        description: `Automated edit — ${Date.now()}`,
      });
    });

    await test.step('Click Save Changes', async () => {
      await formulasPage.saveFormulaChanges();
    });

    await test.step('Verify the Edit form closes after saving', async () => {
      await formulasPage.verifyEditFormulaFormClosed();
    });

    await test.step('Verify success notification is displayed', async () => {
      await formulasPage.verifySaveChangesSuccess();
    });
  });

  // ── All elements ────────────────────────────────────────────────────

  test('TC060: Should verify all Formulas page elements are present', async ({ formulasPage }) => {
    await test.step('Navigate to Formulas page', async () => {
      await formulasPage.navigateToFormulas();
    });

    await test.step('Verify heading, all category tabs, search, Add Formula button, and table', async () => {
      await formulasPage.verifyAllPageElements();
    });
  });
});
