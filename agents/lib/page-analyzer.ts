import { Page } from 'playwright';

export interface ButtonInfo   { text: string; disabled?: boolean }
export interface InputInfo    { label?: string; type: string; placeholder?: string; required?: boolean }
export interface SelectInfo   { label?: string; options: string[] }
export interface TableInfo    { columns: string[]; hasActions: boolean; hasPagination: boolean }
export interface TabInfo      { text: string; active: boolean }
export interface ModalInfo    { title: string; buttons: string[] }

export interface PageSnapshot {
  url:            string;
  title:          string;
  headings:       string[];
  capturedAt:     string;
  buttons:        ButtonInfo[];
  inputs:         InputInfo[];
  selects:        SelectInfo[];
  tables:         TableInfo[];
  tabs:           TabInfo[];
  modals:         ModalInfo[];
  hasSearch:      boolean;
  hasPagination:  boolean;
  hasExport:      boolean;
  hasImport:      boolean;
  hasFilters:     boolean;
  hasBulkActions: boolean;
}

export class PageAnalyzer {
  constructor(private page: Page) {}

  async capture(): Promise<PageSnapshot> {
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(1500);

    const [title, headings, buttons, inputs, selects, tables, tabs, modals] = await Promise.all([
      this.getTitle(),
      this.getHeadings(),
      this.getButtons(),
      this.getInputs(),
      this.getSelects(),
      this.getTables(),
      this.getTabs(),
      this.getModals(),
    ]);

    const btnTexts = buttons.map(b => b.text.toLowerCase());

    return {
      url:            this.page.url(),
      title,
      headings,
      capturedAt:     new Date().toISOString(),
      buttons,
      inputs,
      selects,
      tables,
      tabs,
      modals,
      hasSearch:      inputs.some(i => i.placeholder?.toLowerCase().includes('search') || i.type === 'search')
                        || btnTexts.some(t => t.includes('search')),
      hasPagination:  await this.detectPagination(),
      hasExport:      btnTexts.some(t => t.includes('export')),
      hasImport:      btnTexts.some(t => t.includes('import')),
      hasFilters:     selects.length > 0 || btnTexts.some(t => t.includes('filter')),
      hasBulkActions: btnTexts.some(t => t.includes('delete') || t.includes('deactivate') || t.includes('activate')),
    };
  }

  private async getTitle(): Promise<string> {
    const h1 = await this.page.locator('h1').first().textContent().catch(() => '');
    return (h1 || await this.page.title()).trim();
  }

  private async getHeadings(): Promise<string[]> {
    const texts = await this.page.locator('h1, h2, h3').allTextContents();
    return [...new Set(texts.map(t => t.trim()).filter(t => t.length > 0 && t.length < 120))];
  }

  private async getButtons(): Promise<ButtonInfo[]> {
    const els = await this.page.locator('button:visible, [role="button"]:visible').all();
    const seen = new Set<string>();
    const result: ButtonInfo[] = [];

    for (const el of els) {
      const text = (await el.textContent())?.trim() ?? '';
      if (!text || text.length > 60 || seen.has(text)) continue;
      seen.add(text);
      result.push({ text, disabled: await el.isDisabled() });
    }
    return result;
  }

  private async getInputs(): Promise<InputInfo[]> {
    const els = await this.page.locator('input:visible, textarea:visible').all();
    const result: InputInfo[] = [];

    for (const el of els) {
      const type = (await el.getAttribute('type')) ?? 'text';
      if (['hidden', 'submit', 'button', 'checkbox', 'radio'].includes(type)) continue;

      const placeholder = (await el.getAttribute('placeholder')) ?? undefined;
      const required    = (await el.getAttribute('required')) !== null;
      const id          = await el.getAttribute('id');
      let label: string | undefined;

      if (id) {
        label = (await this.page.locator(`label[for="${id}"]`).textContent().catch(() => ''))?.trim() || undefined;
      }
      if (!label) {
        label = (await el.getAttribute('aria-label')) ?? undefined;
      }

      result.push({ label, type, placeholder, required });
    }
    return result;
  }

  private async getSelects(): Promise<SelectInfo[]> {
    const els = await this.page.locator('select:visible').all();
    const result: SelectInfo[] = [];

    for (const el of els) {
      const optionTexts = await el.locator('option').allTextContents();
      const options     = optionTexts.map(o => o.trim()).filter(o => o.length > 0);
      const id          = await el.getAttribute('id');
      let label: string | undefined;
      if (id) {
        label = (await this.page.locator(`label[for="${id}"]`).textContent().catch(() => ''))?.trim() || undefined;
      }
      result.push({ label, options });
    }
    return result;
  }

  private async getTables(): Promise<TableInfo[]> {
    const tables = await this.page.locator('table:visible').all();
    const result: TableInfo[] = [];

    for (const table of tables) {
      const headerTexts = await table.locator('th').allTextContents();
      const columns     = headerTexts.map(h => h.trim()).filter(h => h.length > 0);
      const hasActions  = columns.some(c => /action|edit|delete/i.test(c))
                            || (await table.locator('button:visible').count()) > 0;
      result.push({ columns, hasActions, hasPagination: false });
    }
    return result;
  }

  private async getTabs(): Promise<TabInfo[]> {
    const els = await this.page.locator('[role="tab"]:visible').all();
    const result: TabInfo[] = [];

    for (const el of els) {
      const text   = (await el.textContent())?.trim() ?? '';
      const active = (await el.getAttribute('aria-selected')) === 'true'
                      || ((await el.getAttribute('class')) ?? '').includes('active');
      if (text) result.push({ text, active });
    }
    return result;
  }

  private async getModals(): Promise<ModalInfo[]> {
    const dialogs = await this.page.locator('[role="dialog"]:visible, [aria-modal="true"]:visible').all();
    const result: ModalInfo[] = [];

    for (const dialog of dialogs) {
      const title   = (await dialog.locator('h1, h2, h3, [class*="title"]').first().textContent().catch(() => ''))?.trim() ?? '';
      const btnTexts = await dialog.locator('button').allTextContents();
      const buttons  = btnTexts.map(t => t.trim()).filter(t => t.length > 0);
      result.push({ title, buttons });
    }
    return result;
  }

  private async detectPagination(): Promise<boolean> {
    const count = await this.page.locator(
      '[aria-label*="pagination" i], .pagination, button:has-text("Next"), button:has-text("Previous")'
    ).count();
    return count > 0;
  }
}
