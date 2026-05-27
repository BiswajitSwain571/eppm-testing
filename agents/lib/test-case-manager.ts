import fs   from 'fs';
import path from 'path';
import { TestCase } from './claude-client';

const TC_BASE = 'Manual-Test-Cases';

export class TestCaseManager {
  // ── page test cases ───────────────────────────────────────────────────────

  savePageTestCases(pageName: string, module: string, testCases: TestCase[], url: string): void {
    const dir      = path.join(TC_BASE, module);
    fs.mkdirSync(dir, { recursive: true });
    const filePath = path.join(dir, `${pageName}.md`);
    fs.writeFileSync(filePath, renderPageMarkdown(pageName, module, testCases, url), 'utf-8');
    console.log(`  Saved: ${filePath}`);
  }

  // ── integration test cases ────────────────────────────────────────────────

  saveIntegrationTestCases(name: string, pages: string[], flow: string, testCases: TestCase[]): void {
    const dir      = path.join(TC_BASE, 'Integration');
    fs.mkdirSync(dir, { recursive: true });
    const filePath = path.join(dir, `${name}.md`);
    fs.writeFileSync(filePath, renderIntegrationMarkdown(name, pages, flow, testCases), 'utf-8');
    console.log(`  Saved: ${filePath}`);
  }
}

// ── render helpers ─────────────────────────────────────────────────────────

function renderPageMarkdown(pageName: string, module: string, tcs: TestCase[], url: string): string {
  const date   = new Date().toISOString().split('T')[0];
  const counts = countByType(tcs);

  const lines: string[] = [
    `# ${pageName} — Manual Test Cases`,
    '',
    `| | |`,
    `|---|---|`,
    `| **Module** | ${module} |`,
    `| **Page** | ${pageName} |`,
    `| **URL** | \`${url}\` |`,
    `| **Last Updated** | ${date} |`,
    `| **Total** | ${tcs.length} test cases |`,
    '',
    '## Coverage Summary',
    '',
    '| Type | Count |',
    '|---|---|',
    `| Positive    | ${counts.Positive}    |`,
    `| Negative    | ${counts.Negative}    |`,
    `| Validation  | ${counts.Validation}  |`,
    `| Edge Case   | ${counts['Edge Case']}|`,
    `| UI          | ${counts.UI}          |`,
    `| Functional  | ${counts.Functional}  |`,
    '',
    '---',
    '',
  ];

  for (const tc of tcs) {
    lines.push(
      `## ${tc.id}: ${tc.title}`,
      '',
      `| | |`,
      `|---|---|`,
      `| **Type** | ${tc.type} |`,
      `| **Priority** | ${tc.priority} |`,
      '',
    );

    if (tc.preconditions.length) {
      lines.push('**Preconditions:**');
      tc.preconditions.forEach(p => lines.push(`- ${p}`));
      lines.push('');
    }

    lines.push('**Test Steps:**');
    tc.steps.forEach(s => lines.push(s));
    lines.push('');
    lines.push('**Expected Result:**');
    lines.push(tc.expectedResult);
    lines.push('', '---', '');
  }

  return lines.join('\n');
}

function renderIntegrationMarkdown(name: string, pages: string[], flow: string, tcs: TestCase[]): string {
  const date   = new Date().toISOString().split('T')[0];
  const counts = countByType(tcs);

  const lines: string[] = [
    `# Integration Test Cases — ${name}`,
    '',
    `| | |`,
    `|---|---|`,
    `| **Modules** | ${pages.join(' ↔ ')} |`,
    `| **Last Updated** | ${date} |`,
    `| **Total** | ${tcs.length} test cases |`,
    '',
    '## Data Flow',
    '',
    flow,
    '',
    '## Coverage Summary',
    '',
    '| Type | Count |',
    '|---|---|',
    `| Positive    | ${counts.Positive}    |`,
    `| Negative    | ${counts.Negative}    |`,
    `| Validation  | ${counts.Validation}  |`,
    `| Edge Case   | ${counts['Edge Case']}|`,
    `| UI          | ${counts.UI}          |`,
    `| Functional  | ${counts.Functional}  |`,
    '',
    '---',
    '',
  ];

  for (const tc of tcs) {
    lines.push(
      `## ${tc.id}: ${tc.title}`,
      '',
      `| | |`,
      `|---|---|`,
      `| **Type** | ${tc.type} |`,
      `| **Priority** | ${tc.priority} |`,
      '',
    );

    if (tc.preconditions.length) {
      lines.push('**Preconditions:**');
      tc.preconditions.forEach(p => lines.push(`- ${p}`));
      lines.push('');
    }

    lines.push('**Test Steps:**');
    tc.steps.forEach(s => lines.push(s));
    lines.push('');
    lines.push('**Expected Result:**');
    lines.push(tc.expectedResult);
    lines.push('', '---', '');
  }

  return lines.join('\n');
}

function countByType(tcs: TestCase[]) {
  const zero = { Positive: 0, Negative: 0, Validation: 0, 'Edge Case': 0, UI: 0, Functional: 0 } as Record<string, number>;
  return tcs.reduce((acc, tc) => { acc[tc.type] = (acc[tc.type] ?? 0) + 1; return acc; }, zero);
}
