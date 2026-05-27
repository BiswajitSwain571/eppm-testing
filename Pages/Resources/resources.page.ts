import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class ResourcesPage extends BasePage {
  // ── Page header ──────────────────────────────────────────────────────────
  readonly pageHeading: Locator;
  readonly pageSubtitle: Locator;

  // ── Actions ───────────────────────────────────────────────────────────────
  // New Resource is an <a> link (not a button) in the live app
  readonly newResourceLink: Locator;
  readonly deleteAllButton: Locator;

  // ── Filter tabs ───────────────────────────────────────────────────────────
  readonly allFilterButton: Locator;
  readonly manpowerFilterButton: Locator;
  readonly equipmentFilterButton: Locator;
  readonly materialFilterButton: Locator;

  // ── Search ────────────────────────────────────────────────────────────────
  readonly searchInput: Locator;

  // ── Table ─────────────────────────────────────────────────────────────────
  readonly table: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;

  // ── Empty state ───────────────────────────────────────────────────────────
  readonly emptyStateHeading: Locator;

  // ── Breadcrumb ────────────────────────────────────────────────────────────
  readonly breadcrumbHome: Locator;

  // ── New Resource wizard — Step 1 (type selection) ─────────────────────────
  readonly laborTypeCard: Locator;
  readonly equipmentTypeCard: Locator;
  readonly materialTypeCard: Locator;
  readonly continueButton: Locator;

  // ── New Resource wizard — Step 2 (details form) ───────────────────────────
  readonly resourceCodeInput: Locator;
  readonly resourceNameInput: Locator;
  readonly resourceRoleSelect: Locator;
  readonly resourceDefaultRateInput: Locator;
  readonly resourceUnitInput: Locator;
  readonly resourceAvailabilityInput: Locator;
  readonly resourceDescriptionInput: Locator;
  readonly saveResourceButton: Locator;
  readonly backButton: Locator;

  constructor(page: Page) {
    super(page);

    this.pageHeading = page.locator('h1');
    this.pageSubtitle = page.locator('h1 + p, h1 ~ p').first();

    this.newResourceLink = page.locator('a[href="/resources/new"]');
    this.deleteAllButton = page.locator('button', { hasText: 'Delete All' });

    this.allFilterButton = page.getByRole('button', { name: /^All/ });
    this.manpowerFilterButton = page.getByRole('button', { name: /^Manpower/ });
    this.equipmentFilterButton = page.getByRole('button', { name: /^Equipment/ });
    this.materialFilterButton = page.getByRole('button', { name: /^Material/ });

    this.searchInput = page.locator('input[placeholder="Search..."]');

    this.table = page.locator('table');
    this.tableHeaders = page.locator('table thead th');
    this.tableRows = page.locator('table tbody tr');

    this.emptyStateHeading = page.locator('h3', { hasText: 'No resources yet' });

    this.breadcrumbHome = page.locator('nav[aria-label="Breadcrumbs"] a[href="/"]');

    // Step 1 — type cards are clickable cards containing the type label
    this.laborTypeCard = page.locator('[data-type="LABOR"], button:has-text("Labor"), div[role="button"]:has-text("Labor")');
    this.equipmentTypeCard = page.locator('[data-type="EQUIPMENT"], button:has-text("Equipment"), div[role="button"]:has-text("Equipment")');
    this.materialTypeCard = page.locator('[data-type="MATERIAL"], button:has-text("Material"), div[role="button"]:has-text("Material")');
    this.continueButton = page.locator('button', { hasText: 'Continue' });

    // Wizard inline form fields (visible after selecting a type)
    this.resourceCodeInput = page.getByRole('textbox', { name: /-001$/ });
    this.resourceNameInput = page.getByPlaceholder('e.g. Rajesh Kumar');
    this.resourceRoleSelect = page.getByRole('button', { name: 'Pick a role' });
    this.resourceDefaultRateInput = page.getByRole('spinbutton').first();
    this.resourceUnitInput = page.getByPlaceholder('Hour, Day, Cum, MT, Bags…');
    this.resourceAvailabilityInput = page.getByRole('spinbutton').last();
    this.resourceDescriptionInput = page.locator('textarea').first();
    this.saveResourceButton = page.getByRole('button', { name: 'Save' });
    this.backButton = page.getByRole('button', { name: 'Cancel' });
  }

  async navigateToResources(): Promise<void> {
    await this.goto('/resources');
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async navigateToNewResource(): Promise<void> {
    await this.goto('/resources/new');
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
    await this.verifyText(this.pageHeading, 'Resources');
  }

  async verifyPageSubtitle(): Promise<void> {
    await this.verifyElementVisible(this.pageSubtitle);
    await this.verifyText(this.pageSubtitle, 'Manpower, equipment and material resources used across projects');
  }

  async verifyNewResourceLinkVisible(): Promise<void> {
    await this.verifyElementVisible(this.newResourceLink);
  }

  async verifyFilterButtonsVisible(): Promise<void> {
    await this.verifyElementVisible(this.allFilterButton);
    await this.verifyElementVisible(this.manpowerFilterButton);
    await this.verifyElementVisible(this.equipmentFilterButton);
    await this.verifyElementVisible(this.materialFilterButton);
  }

  async verifySearchInputVisible(): Promise<void> {
    await this.verifyElementVisible(this.searchInput);
  }

  async verifyTableVisible(): Promise<void> {
    await this.verifyElementVisible(this.table);
  }

  async verifyTableHeaders(): Promise<void> {
    const expected = ['Code', 'Name', 'Type', 'Role', 'Rate Master', 'Unit', 'Rate', 'Status', 'Actions'];
    for (const header of expected) {
      await this.verifyElementVisible(this.tableHeaders.filter({ hasText: header }));
    }
  }

  async verifyAllPageElements(): Promise<void> {
    await this.verifyPageHeading();
    await this.verifyPageSubtitle();
    await this.verifyNewResourceLinkVisible();
    await this.verifyFilterButtonsVisible();
    await this.verifyTableVisible();
    await this.verifyTableHeaders();
  }

  async getRowCount(): Promise<number> {
    return await this.tableRows.count();
  }

  async clickFilterButton(filter: 'All' | 'Manpower' | 'Equipment' | 'Material'): Promise<void> {
    const buttonMap = {
      All: this.allFilterButton,
      Manpower: this.manpowerFilterButton,
      Equipment: this.equipmentFilterButton,
      Material: this.materialFilterButton,
    };
    await this.click(buttonMap[filter]);
    await this.page.waitForTimeout(500);
  }

  async searchResource(term: string): Promise<void> {
    await this.fill(this.searchInput, term);
    await this.page.waitForTimeout(500);
  }

  async clickNewResource(): Promise<void> {
    await this.click(this.newResourceLink);
    await this.page.waitForLoadState('load', { timeout: 15000 });
  }

  async selectResourceType(type: 'Labor' | 'Equipment' | 'Material'): Promise<void> {
    const cardMap = {
      Labor: this.laborTypeCard,
      Equipment: this.equipmentTypeCard,
      Material: this.materialTypeCard,
    };
    await this.click(cardMap[type]);
    await this.page.waitForTimeout(300);
  }

  async clickContinue(): Promise<void> {
    await this.click(this.continueButton);
    await this.page.waitForTimeout(500);
  }

  async cancelResource(): Promise<void> {
    await this.page.getByRole('button', { name: 'Cancel' }).click();
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async fillResourceDetails(data: {
    code: string;
    name: string;
    role?: string;
    defaultRate?: number;
    unit?: string;
    availability?: number;
    description?: string;
  }): Promise<void> {
    await this.fill(this.resourceCodeInput, data.code);
    await this.fill(this.resourceNameInput, data.name);
    if (data.role) {
      await this.resourceRoleSelect.selectOption({ label: data.role });
    }
    if (data.defaultRate !== undefined) {
      await this.resourceDefaultRateInput.clear();
      await this.fill(this.resourceDefaultRateInput, String(data.defaultRate));
    }
    if (data.unit) {
      await this.fill(this.resourceUnitInput, data.unit);
    }
    if (data.availability !== undefined) {
      await this.resourceAvailabilityInput.clear();
      await this.fill(this.resourceAvailabilityInput, String(data.availability));
    }
    if (data.description) {
      await this.fill(this.resourceDescriptionInput, data.description);
    }
  }

  async saveResource(): Promise<void> {
    await this.click(this.saveResourceButton);
    await this.page.waitForLoadState('load', { timeout: 15000 });
  }

  async createResource(
    type: 'Labor' | 'Equipment' | 'Material',
    data: {
      code: string;
      name: string;
      role?: string;
      defaultRate?: number;
      unit?: string;
      availability?: number;
      description?: string;
    },
  ): Promise<void> {
    await this.clickNewResource();
    await this.selectResourceType(type);
    await this.fillResourceDetails(data);
    await this.saveResource();
  }

  async getResourceRowByCode(code: string): Promise<Locator> {
    return this.tableRows.filter({ hasText: code });
  }

  async verifyResourceInTable(code: string): Promise<void> {
    await this.verifyElementVisible(this.tableRows.filter({ hasText: code }));
  }

  async clickViewForResource(code: string): Promise<void> {
    const row = this.tableRows.filter({ hasText: code });
    await this.click(row.locator('a[href^="/resources/"]'));
    await this.page.waitForLoadState('load', { timeout: 15000 });
  }

  async clickDeleteForResource(code: string): Promise<void> {
    const row = this.tableRows.filter({ hasText: code });
    await this.click(row.locator('button[aria-label*="delete"], button[aria-label*="Delete"]').first());
  }

  async verifyEmptyState(): Promise<void> {
    await this.verifyElementVisible(this.emptyStateHeading);
  }
}
