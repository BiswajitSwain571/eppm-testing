import Anthropic from '@anthropic-ai/sdk';
import { PageSnapshot } from './page-analyzer';
import { ChangeReport } from './change-detector';

export interface TestCase {
  id:             string;
  title:          string;
  type:           'Positive' | 'Negative' | 'Validation' | 'Edge Case' | 'UI' | 'Functional';
  priority:       'High' | 'Medium' | 'Low';
  preconditions:  string[];
  steps:          string[];
  expectedResult: string;
}

// Cached system prompt — reused across calls to reduce token cost
const SYSTEM_PROMPT = `You are an expert QA engineer specialising in manual test case generation for enterprise project management (EPPM) software.

Analyse the provided page structure and generate comprehensive, actionable manual test cases.

## Test types to always cover
- **Positive** — happy path, valid inputs, expected workflows
- **Negative** — invalid inputs, error states, unauthorised actions
- **Validation** — field validation, required fields, format checks, boundary values
- **Edge Case** — empty states, special characters, max-length, concurrent actions
- **UI** — element visibility, layout, labels, placeholder text, tooltips
- **Functional** — business logic, CRUD operations, filters, search, pagination, export

## Priority guidelines
- **High** — core CRUD, data integrity, authentication-related actions
- **Medium** — filters, search, pagination, exports, secondary workflows
- **Low** — UI aesthetics, optional features, low-frequency edge cases

## Output — ONLY a raw JSON array, no markdown fences, no explanation:
[
  {
    "id": "TC-{PAGECODE}-001",
    "title": "Concise test case title",
    "type": "Positive",
    "priority": "High",
    "preconditions": ["User is logged in with Admin role"],
    "steps": ["1. Navigate to the page", "2. Perform action", "3. Observe result"],
    "expectedResult": "Specific, verifiable outcome"
  }
]`;

export class ClaudeClient {
  private client: Anthropic;

  constructor() {
    if (!process.env.ANTHROPIC_API_KEY) {
      throw new Error('ANTHROPIC_API_KEY is not set. Add it to env/.env.local');
    }
    this.client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  }

  async generatePageTestCases(
    pageName:  string,
    module:    string,
    snapshot:  PageSnapshot,
    changes:   ChangeReport,
  ): Promise<TestCase[]> {
    const pageCode = toPageCode(pageName);
    const prompt   = buildPagePrompt(pageName, module, snapshot, changes, pageCode);

    const response = await this.client.messages.create({
      model:      'claude-sonnet-4-6',
      max_tokens: 8000,
      system: [{ type: 'text', text: SYSTEM_PROMPT, cache_control: { type: 'ephemeral' } }],
      messages:   [{ role: 'user', content: prompt }],
    });

    return parseTestCases(response);
  }

  async generateIntegrationTestCases(
    pages:          string[],
    flow:           string,
    dependencies:   string,
    outputLocation: string,
  ): Promise<TestCase[]> {
    const pagesLabel = pages.join(' ↔ ');
    const idPrefix   = `TC-INT-${pages.map(toPageCode).join('_')}`;

    const prompt = `Generate integration test cases for the following interconnected modules.

## Modules
${pagesLabel}

## Data Flow / Dependencies
${flow}

## Module Relationships
${dependencies || 'Data created in one module flows into and affects the other modules listed above.'}

## Expected Output Location
${outputLocation || 'Results should be visible in all interconnected modules.'}

## Requirements
Generate 20–30 integration test cases (ID prefix: ${idPrefix}-###) covering:
- End-to-end data flow validation
- CRUD operations impact across modules
- Calculation accuracy and data integrity
- Role/permission validation across modules
- Error propagation and rollback scenarios
- Boundary conditions in data flow
- Cross-module dependency validation
- Negative scenarios (invalid data, missing dependencies)`;

    const response = await this.client.messages.create({
      model:      'claude-sonnet-4-6',
      max_tokens: 8000,
      system: [{ type: 'text', text: SYSTEM_PROMPT, cache_control: { type: 'ephemeral' } }],
      messages:   [{ role: 'user', content: prompt }],
    });

    return parseTestCases(response);
  }
}

// ── helpers ──────────────────────────────────────────────────────────────────

function toPageCode(name: string): string {
  return name
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .toUpperCase()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

function buildPagePrompt(
  pageName: string,
  module:   string,
  snap:     PageSnapshot,
  changes:  ChangeReport,
  pageCode: string,
): string {
  const parts: string[] = [];

  parts.push(`## Page: ${pageName}`);
  parts.push(`**Module:** ${module}  **URL:** ${snap.url}  **Title:** ${snap.title}`);

  if (snap.headings.length)
    parts.push(`\n### Headings / Sections\n${snap.headings.map(h => `- ${h}`).join('\n')}`);

  if (snap.buttons.length)
    parts.push(`\n### Buttons\n${snap.buttons.map(b => `- "${b.text}"${b.disabled ? ' (disabled)' : ''}`).join('\n')}`);

  if (snap.inputs.length)
    parts.push(`\n### Input Fields\n${snap.inputs.map(i => {
      const parts2: string[] = [`type:${i.type}`];
      if (i.label)       parts2.push(`label:"${i.label}"`);
      if (i.placeholder) parts2.push(`placeholder:"${i.placeholder}"`);
      if (i.required)    parts2.push('required');
      return `- ${parts2.join('  ')}`;
    }).join('\n')}`);

  if (snap.selects.length)
    parts.push(`\n### Dropdowns\n${snap.selects.map(s =>
      `- ${s.label ?? 'Unnamed'}: [${s.options.slice(0, 8).join(', ')}${s.options.length > 8 ? ', …' : ''}]`
    ).join('\n')}`);

  if (snap.tables.length)
    parts.push(`\n### Tables\n${snap.tables.map((t, i) =>
      `- Table ${i + 1}: columns [${t.columns.join(', ')}]${t.hasActions ? ' + action buttons' : ''}`
    ).join('\n')}`);

  if (snap.tabs.length)
    parts.push(`\n### Tabs\n${snap.tabs.map(t => `- "${t.text}"${t.active ? ' (active)' : ''}`).join('\n')}`);

  const feats: string[] = [];
  if (snap.hasSearch)      feats.push('Search');
  if (snap.hasPagination)  feats.push('Pagination');
  if (snap.hasExport)      feats.push('Export');
  if (snap.hasImport)      feats.push('Import');
  if (snap.hasFilters)     feats.push('Filters');
  if (snap.hasBulkActions) feats.push('Bulk Actions');
  if (feats.length) parts.push(`\n### Detected Features\n${feats.map(f => `- ${f}`).join('\n')}`);

  if (changes.isFirstRun) {
    parts.push('\n### Change Status\nFirst analysis — generate a comprehensive baseline test suite.');
  } else if (changes.hasChanges) {
    parts.push(`\n### Changes Since Last Analysis\n${changes.changes.map(c =>
      `- [${c.type.toUpperCase()}] ${c.category}: ${c.description}`).join('\n')}\n\nPrioritise new test cases for changed elements.`);
  } else {
    parts.push('\n### Change Status\nNo structural changes detected. Refresh and validate existing coverage.');
  }

  parts.push(`\n### Output Requirements
- IDs start at TC-${pageCode}-001
- Generate 20–25 test cases
- Cover ALL 6 types: Positive, Negative, Validation, Edge Case, UI, Functional
- Be specific to the actual elements listed above — avoid generic placeholders`);

  return parts.join('\n');
}

function parseTestCases(response: Anthropic.Message): TestCase[] {
  const block = response.content[0];
  if (block.type !== 'text') throw new Error('Unexpected response type from Claude');

  // Strip any markdown fences the model might add despite instructions
  const raw = block.text.replace(/```(?:json)?/g, '').trim();

  try {
    return JSON.parse(raw) as TestCase[];
  } catch {
    const match = raw.match(/\[[\s\S]*\]/);
    if (match) return JSON.parse(match[0]) as TestCase[];
    throw new Error(`Could not parse Claude response as JSON.\n\nRaw:\n${raw.slice(0, 500)}`);
  }
}
