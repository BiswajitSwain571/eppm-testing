import fs   from 'fs';
import path from 'path';
import { PageSnapshot } from './page-analyzer';

export interface Change {
  type:        'added' | 'removed' | 'changed';
  category:    string;
  description: string;
}

export interface ChangeReport {
  hasChanges:  boolean;
  isFirstRun:  boolean;
  changes:     Change[];
  summary:     string;
}

const BASELINES_DIR = path.resolve('Manual-Test-Cases/_baselines');

export class ChangeDetector {
  private baselinePath: string;

  constructor(pageName: string) {
    this.baselinePath = path.join(BASELINES_DIR, `${pageName}.json`);
    fs.mkdirSync(BASELINES_DIR, { recursive: true });
  }

  detect(current: PageSnapshot): ChangeReport {
    if (!fs.existsSync(this.baselinePath)) {
      return { hasChanges: false, isFirstRun: true, changes: [], summary: 'First analysis — no baseline to compare.' };
    }

    const baseline: PageSnapshot = JSON.parse(fs.readFileSync(this.baselinePath, 'utf-8'));
    const changes: Change[]      = [];

    // Buttons
    const baseButtons = new Set(baseline.buttons.map(b => b.text));
    const currButtons = new Set(current.buttons.map(b => b.text));
    for (const t of currButtons) if (!baseButtons.has(t)) changes.push({ type: 'added',   category: 'Button', description: `"${t}" button added` });
    for (const t of baseButtons) if (!currButtons.has(t)) changes.push({ type: 'removed', category: 'Button', description: `"${t}" button removed` });

    // Table columns
    const maxTables = Math.max(baseline.tables.length, current.tables.length);
    for (let i = 0; i < maxTables; i++) {
      const b = baseline.tables[i];
      const c = current.tables[i];
      if (b && c) {
        c.columns.filter(col => !b.columns.includes(col)).forEach(col =>
          changes.push({ type: 'added',   category: 'Table Column', description: `Column "${col}" added` }));
        b.columns.filter(col => !c.columns.includes(col)).forEach(col =>
          changes.push({ type: 'removed', category: 'Table Column', description: `Column "${col}" removed` }));
      } else if (c && !b) {
        changes.push({ type: 'added',   category: 'Table', description: `New table: [${c.columns.join(', ')}]` });
      } else if (b && !c) {
        changes.push({ type: 'removed', category: 'Table', description: `Table removed: [${b.columns.join(', ')}]` });
      }
    }

    // Tabs
    const baseTabs = new Set(baseline.tabs.map(t => t.text));
    const currTabs = new Set(current.tabs.map(t => t.text));
    for (const t of currTabs) if (!baseTabs.has(t)) changes.push({ type: 'added',   category: 'Tab', description: `"${t}" tab added` });
    for (const t of baseTabs) if (!currTabs.has(t)) changes.push({ type: 'removed', category: 'Tab', description: `"${t}" tab removed` });

    // Inputs
    const baseInputLabels = new Set(baseline.inputs.map(i => i.label ?? i.placeholder ?? i.type));
    const currInputLabels = new Set(current.inputs.map(i => i.label ?? i.placeholder ?? i.type));
    for (const l of currInputLabels) if (!baseInputLabels.has(l)) changes.push({ type: 'added',   category: 'Input', description: `Input field "${l}" added` });
    for (const l of baseInputLabels) if (!currInputLabels.has(l)) changes.push({ type: 'removed', category: 'Input', description: `Input field "${l}" removed` });

    // Feature flags
    if (current.hasExport && !baseline.hasExport) changes.push({ type: 'added',   category: 'Feature', description: 'Export functionality added' });
    if (!current.hasExport && baseline.hasExport) changes.push({ type: 'removed', category: 'Feature', description: 'Export functionality removed' });
    if (current.hasImport && !baseline.hasImport) changes.push({ type: 'added',   category: 'Feature', description: 'Import functionality added' });
    if (!current.hasImport && baseline.hasImport) changes.push({ type: 'removed', category: 'Feature', description: 'Import functionality removed' });

    const summary = changes.length === 0
      ? 'No changes detected since last analysis.'
      : `${changes.length} change(s) detected: ${changes.map(c => c.description).join('; ')}`;

    return { hasChanges: changes.length > 0, isFirstRun: false, changes, summary };
  }

  saveBaseline(snapshot: PageSnapshot): void {
    fs.writeFileSync(this.baselinePath, JSON.stringify(snapshot, null, 2), 'utf-8');
  }
}
