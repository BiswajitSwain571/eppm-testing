#!/usr/bin/env node
/**
 * excel-agent.ts  —  Excel Test Tracker Agent
 *
 * Automatically scans spec files, extracts TC steps, and keeps
 * Test-Tracker/test-tracker.xlsx up to date — sheets AND Summary.
 *
 * Usage:
 *   npm run excel:agent                                   Sync every spec file
 *   npm run excel:agent -- --spec resource-roles          Sync one spec
 *   npm run excel:agent -- --status Pass                  Sync all + mark all Pass
 *   npm run excel:agent -- --spec resource-roles --status Pass
 *   npm run excel:agent -- --sheet "Resource Roles" --status Pass   Status-only (no sync)
 *   npm run excel:agent -- --list                         List discoverable specs
 *
 * How it works:
 *   1. Finds every *.spec.ts under tests/
 *   2. Extracts  test.step('TC###: description', …)  lines
 *   3. Creates / updates the matching sheet in the workbook
 *      — preserves existing Status / Last Updated values
 *      — applies Pass / Fail / Pending colour coding
 *   4. Rebuilds the Summary sheet with live totals
 */

import ExcelJS from 'exceljs';
import * as fs   from 'fs';
import * as path from 'path';

// ── Paths ─────────────────────────────────────────────────────────────────────

const TRACKER_PATH = path.join(process.cwd(), 'Test-Tracker', 'test-tracker.xlsx');
const TESTS_DIR    = path.join(process.cwd(), 'tests');

// ── Colours ───────────────────────────────────────────────────────────────────

const HEADER_FILL:   ExcelJS.Fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF2D6A9F' } };
const PASS_FILL:     ExcelJS.Fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFD6F5D6' } };
const FAIL_FILL:     ExcelJS.Fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFD6D6' } };
const ZEBRA_FILL:    ExcelJS.Fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF5F5F5' } };
const CLEAR_FILL:    ExcelJS.Fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFFFFF' } };
const TOTAL_FILL:    ExcelJS.Fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFE8F0FE' } };

// Summary-specific palette
const DARK_BLUE_FILL: ExcelJS.Fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1A3C5E' } };
const MED_BLUE_FILL:  ExcelJS.Fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF3A84C8' } };
const GREEN_KPI_FILL: ExcelJS.Fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF27AE60' } };
const RED_KPI_FILL:   ExcelJS.Fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFE74C3C' } };
const AMBER_FILL:     ExcelJS.Fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF39C12' } };
const AMBER_LIGHT:    ExcelJS.Fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFF3CD' } };
const SECTION_FILL:   ExcelJS.Fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1A4E79' } };

const HEADER_FONT = { bold: true, color: { argb: 'FFFFFFFF' }, size: 11 };

const VALID_STATUSES = ['Pass', 'Fail', 'Pending'] as const;
type Status = (typeof VALID_STATUSES)[number];

// ── Types ─────────────────────────────────────────────────────────────────────

interface TcRow {
  tcId:        string;   // e.g. "TC001"
  description: string;
  steps:       string;
  expected:    string;
  type:        string;
  priority:    string;
}

interface SheetStat {
  name:         string;
  total:        number;
  automated:    number;
  notAutomated: number;
  pass:         number;
  fail:         number;
  pending:      number;
}

interface ParsedSpec {
  sheetName: string;
  prefix:    string;
  tcs:       TcRow[];
  filePath:  string;
}

// ── CLI arg parser ────────────────────────────────────────────────────────────

function parseArgs() {
  const args   = process.argv.slice(2);
  const get    = (flag: string) => { const i = args.indexOf(flag); return i !== -1 ? args[i + 1] ?? '' : ''; };
  const has    = (flag: string) => args.includes(flag);

  const specFilter = get('--spec');
  const statusArg  = get('--status') as Status | '';
  const sheetOnly  = get('--sheet');
  const listMode   = has('--list');

  if (statusArg && !VALID_STATUSES.includes(statusArg as Status)) {
    console.error(`Error: --status must be one of: ${VALID_STATUSES.join(', ')}`);
    process.exit(1);
  }

  return { specFilter, status: statusArg as Status | '', sheetOnly, listMode };
}

// ── Spec discovery ────────────────────────────────────────────────────────────

function findSpecFiles(filterName?: string): string[] {
  const results: string[] = [];

  function scan(dir: string): void {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        scan(full);
      } else if (entry.name.endsWith('.spec.ts')) {
        if (!filterName || entry.name === `${filterName}.spec.ts`) {
          results.push(full);
        }
      }
    }
  }

  scan(TESTS_DIR);
  return results;
}

// ── Naming helpers ────────────────────────────────────────────────────────────

function specToSheetName(filePath: string, describeLabel?: string): string {
  if (describeLabel) {
    // "Resources — Resource Roles" → "Resource Roles"
    const parts = describeLabel.split(/\s+[—–-]+\s+/);
    const label = parts.length > 1 ? parts[parts.length - 1].trim() : describeLabel.trim();
    if (label.length > 0 && label.length <= 31) return label; // Excel max sheet name = 31 chars
  }
  // Fallback: derive from filename
  return path.basename(filePath, '.spec.ts')
    .split('-')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function specToPrefix(filePath: string): string {
  // resource-roles → RES-ROLE  |  resource-types → RES-TYPE  |  settings → SET
  const name  = path.basename(filePath, '.spec.ts');
  const parts = name.split('-');
  return parts.map((p, i) =>
    i === 0 ? p.slice(0, 3).toUpperCase() : p.slice(0, 4).toUpperCase()
  ).join('-');
}

// ── Step & expected result generator ─────────────────────────────────────────

function cap(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function generateSteps(desc: string): { steps: string; expected: string } {
  const d = desc.toLowerCase();

  if (d.includes('navigate') && d.includes('url')) {
    const m = desc.match(/navigate to (.+?) page/i) ?? desc.match(/navigate to (.+)/i);
    const page = m ? m[1].replace(/ and verify.*/i, '').trim() : 'the page';
    return {
      steps:    `1. Log in to the application\n2. Navigate to ${page} page`,
      expected: `${cap(page)} page loads and URL matches the expected pattern`,
    };
  }

  if (d.startsWith('navigate')) {
    const m = desc.match(/navigate to (.+?)(?:\s+and|$)/i);
    const page = m ? m[1].trim() : 'the page';
    return {
      steps:    `1. Log in to the application\n2. Navigate to ${page}`,
      expected: `${cap(page)} page loads successfully`,
    };
  }

  if (d.includes('heading')) {
    const m = desc.match(/["']([^"']+)["']/);
    const text = m ? m[1] : 'the expected heading';
    return {
      steps:    `1. Navigate to the page\n2. Inspect the page heading`,
      expected: `Heading "${text}" is visible`,
    };
  }

  if (d.includes('column header') || d.includes('table header')) {
    return {
      steps:    `1. Navigate to the page\n2. Check each column header in the table`,
      expected: `All expected column headers are visible in the table`,
    };
  }

  if (d.includes('table') && d.includes('row')) {
    return {
      steps:    `1. Navigate to the page\n2. Count rows in the data table`,
      expected: `Table contains at least one data row`,
    };
  }

  if (d.includes('locked') || d.includes('system row')) {
    return {
      steps:    `1. Navigate to the page\n2. Locate system-defined rows\n3. Check for Locked badge and absence of Edit/Delete buttons`,
      expected: `System rows display a Locked badge and have no Edit or Delete actions`,
    };
  }

  if (d.includes('filter') && (d.includes('tab') || d.includes('table'))) {
    return {
      steps:    `1. Navigate to the page\n2. Click each filter tab\n3. Observe table results\n4. Click All tab`,
      expected: `Each tab filters rows correctly; All tab restores the full list`,
    };
  }

  if (d.includes('search') && d.includes('clear')) {
    return {
      steps:    `1. Navigate to the page\n2. Enter a search term\n3. Verify filtered results\n4. Clear the search field`,
      expected: `Search filters matching rows; clearing restores the full list`,
    };
  }

  if (d.includes('all') && d.includes('element')) {
    return {
      steps:    `1. Navigate to the page\n2. Check heading, buttons, filters, search, table and breadcrumbs`,
      expected: `All UI elements are present and visible`,
    };
  }

  if (d.includes('cancel')) {
    const m = desc.match(/open (?:the )?(.+?) (?:form|dialog)/i);
    const item = m ? m[1] : 'form / dialog';
    return {
      steps:    `1. Navigate to the page\n2. Click the Add / New button\n3. Click Cancel`,
      expected: `${cap(item)} closes without saving any data`,
    };
  }

  if ((d.startsWith('add') || d.includes('add a new')) && d.includes('verify')) {
    const m = desc.match(/add (?:a new |an )?(.+?) (?:and verify|role|type)/i);
    const item = m ? m[1] : 'record';
    return {
      steps:    `1. Navigate to the page\n2. Click Add / New button\n3. Fill in Code, Name and required fields\n4. Submit the form`,
      expected: `New ${item} appears in the data table`,
    };
  }

  if (d.includes('edit') && d.includes('verify')) {
    const m = desc.match(/edit (?:the )?(.+?) (?:name|and)/i);
    const item = m ? m[1] : 'record';
    return {
      steps:    `1. Navigate to the page\n2. Click Edit on the ${item}\n3. Update the required field(s)\n4. Save changes`,
      expected: `Updated ${item} reflects the new value in the table`,
    };
  }

  if (d.includes('configure')) {
    const m = desc.match(/for (.+?) (?:role|—)/i);
    const target = m ? m[1] : 'the record';
    return {
      steps:    `1. Navigate to the page\n2. Click Configure rates for ${target}\n3. Click Add Rate / Add Variant\n4. Fill required fields\n5. Submit`,
      expected: `Rate or variant row appears in the configure rates table`,
    };
  }

  // Generic fallback
  return {
    steps:    `1. ${cap(desc)}`,
    expected: `Action completes successfully`,
  };
}

// ── Spec parser ───────────────────────────────────────────────────────────────

function parseSpec(filePath: string): ParsedSpec {
  const src = fs.readFileSync(filePath, 'utf-8');

  // Extract test.describe label
  const dm = src.match(/test\.describe\s*\(\s*['"`]([^'"`]+)['"`]/);
  const sheetName = specToSheetName(filePath, dm?.[1]);
  const prefix    = specToPrefix(filePath);

  // Extract test.step('TC###: description', ...) — handles both `await` and bare calls
  const stepRe = /test\.step\s*\(\s*['"`](TC\d+):\s*([^'"`]+)['"`]/g;
  const tcs: TcRow[] = [];
  let m: RegExpExecArray | null;

  while ((m = stepRe.exec(src)) !== null) {
    const description = m[2].trim();
    const { steps, expected } = generateSteps(description);
    tcs.push({ tcId: m[1].trim(), description, steps, expected, type: 'Positive', priority: 'High' });
  }

  return { sheetName, prefix, tcs, filePath };
}

// ── Timestamp ────────────────────────────────────────────────────────────────

function timestamp(): string {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
}

// ── Read existing sheet status ────────────────────────────────────────────────

function readExistingStatus(ws: ExcelJS.Worksheet): Map<string, { status: string; lastUpdated: string }> {
  const map = new Map<string, { status: string; lastUpdated: string }>();

  let tcCol = -1, stCol = -1, tsCol = -1;
  ws.getRow(1).eachCell((cell, i) => {
    const v = String(cell.value ?? '').trim().toLowerCase();
    if (v === 'test case id')  tcCol = i;
    if (v === 'status')        stCol = i;
    if (v === 'last updated')  tsCol = i;
  });

  if (tcCol === -1) return map;

  ws.eachRow((row, rIdx) => {
    if (rIdx === 1) return;
    const id = String(row.getCell(tcCol).value ?? '').trim();
    if (!id) return;
    const status      = stCol !== -1 ? String(row.getCell(stCol).value ?? '').trim() : '';
    const lastUpdated = tsCol !== -1 ? String(row.getCell(tsCol).value ?? '').trim() : '';
    if (id) map.set(id, { status, lastUpdated });
  });

  return map;
}

// ── Sheet builder ────────────────────────────────────────────────────────────

function buildModuleSheet(
  wb:             ExcelJS.Workbook,
  sheetName:      string,
  prefix:         string,
  tcs:            TcRow[],
  statusOverride: Status | '',
): SheetStat {
  // Preserve existing Status / Last Updated before rebuilding
  const existingWs   = wb.getWorksheet(sheetName);
  const existingData = existingWs ? readExistingStatus(existingWs) : new Map<string, { status: string; lastUpdated: string }>();

  if (existingWs) wb.removeWorksheet(existingWs.id);
  const ws = wb.addWorksheet(sheetName);

  ws.columns = [
    { key: 'num',      width: 6  },
    { key: 'id',       width: 20 },
    { key: 'desc',     width: 50 },
    { key: 'steps',    width: 48 },
    { key: 'expected', width: 48 },
    { key: 'type',     width: 12 },
    { key: 'pri',      width: 10 },
    { key: 'stat',     width: 12 },
    { key: 'auto',     width: 15 },
    { key: 'ts',       width: 22 },
  ];

  const HEADERS = ['#', 'Test Case ID', 'Test Case Description', 'Test Steps', 'Expected Result', 'Type', 'Priority', 'Status', 'In Automation', 'Last Updated'];
  const hRow    = ws.addRow(HEADERS);
  hRow.height   = 22;
  hRow.eachCell(cell => {
    cell.fill      = HEADER_FILL;
    cell.font      = HEADER_FONT;
    cell.alignment = { horizontal: 'center', vertical: 'middle' };
    cell.border    = { bottom: { style: 'thin', color: { argb: 'FFCCCCCC' } } };
  });
  ws.views = [{ state: 'frozen', ySplit: 1 }];

  const ts = timestamp();
  let pass = 0, fail = 0, pending = 0;

  tcs.forEach((tc, idx) => {
    const fullId = `${prefix}-${String(idx + 1).padStart(3, '0')}`;

    const saved = existingData.get(fullId) ?? existingData.get(tc.tcId);

    let status:      string;
    let lastUpdated: string;

    if (statusOverride) {
      status      = statusOverride;
      lastUpdated = ts;
    } else {
      status      = saved?.status      || 'Pending';
      lastUpdated = saved?.lastUpdated || '';
    }

    const row = ws.addRow([idx + 1, fullId, tc.description, tc.steps, tc.expected, tc.type, tc.priority, status, 'YES', lastUpdated]);
    row.height = 48;
    // Wrap text for description, steps and expected result
    [3, 4, 5].forEach(c => row.getCell(c).alignment = { wrapText: true, vertical: 'top' });
    // Centre status, in-automation, last-updated
    [8, 9, 10].forEach(c => row.getCell(c).alignment = { horizontal: 'center', vertical: 'top' });

    const statusCell = row.getCell(8);
    if      (status === 'Pass') { statusCell.fill = PASS_FILL; pass++;   }
    else if (status === 'Fail') { statusCell.fill = FAIL_FILL; fail++;   }
    else                        {                              pending++; }

    // Zebra rows (skip the wrapped-text columns)
    if (idx % 2 === 1) {
      [1, 2, 6, 7, 9, 10].forEach(c => row.getCell(c).fill = ZEBRA_FILL);
    }
  });

  console.log(`    Sheet "${sheetName}" → ${tcs.length} TCs  (Pass:${pass} Fail:${fail} Pending:${pending})`);

  return {
    name: sheetName,
    total: tcs.length,
    automated: tcs.length,
    notAutomated: 0,
    pass, fail, pending,
  };
}

// ── Summary sheet (visual dashboard) ─────────────────────────────────────────
// ws must be pre-created BEFORE module sheets so it is the first workbook tab.

function buildSummarySheet(ws: ExcelJS.Worksheet, stats: SheetStat[]): void {
  // Clear any existing content
  ws.spliceRows(1, ws.rowCount + 1);

  ws.columns = [
    { key: 'a', width: 26 }, // Module
    { key: 'b', width: 11 }, // Total
    { key: 'c', width: 13 }, // Automated
    { key: 'd', width: 13 }, // Not Auto
    { key: 'e', width: 11 }, // Pass
    { key: 'f', width: 10 }, // Fail
    { key: 'g', width: 12 }, // Pending
    { key: 'h', width: 12 }, // Pass %
    { key: 'i', width: 22 }, // Status
  ];

  const totals = stats.reduce(
    (acc, s) => ({
      total:        acc.total        + s.total,
      automated:    acc.automated    + s.automated,
      notAutomated: acc.notAutomated + s.notAutomated,
      pass:         acc.pass         + s.pass,
      fail:         acc.fail         + s.fail,
      pending:      acc.pending      + s.pending,
    }),
    { total: 0, automated: 0, notAutomated: 0, pass: 0, fail: 0, pending: 0 },
  );

  const overallPct = totals.total > 0 ? Math.round((totals.pass / totals.total) * 100) : 0;

  const cell = (addr: string) => ws.getCell(addr);
  const row  = (r: number)    => ws.getRow(r);

  // ── Row 1 — Title banner ────────────────────────────────────────────────────
  ws.mergeCells('A1:I1');
  cell('A1').value     = '📊  TEST EXECUTION DASHBOARD';
  cell('A1').font      = { bold: true, size: 15, color: { argb: 'FFFFFFFF' } };
  cell('A1').fill      = DARK_BLUE_FILL;
  cell('A1').alignment = { horizontal: 'center', vertical: 'middle' };
  row(1).height        = 38;

  // ── Row 2 — Generation date ─────────────────────────────────────────────────
  ws.mergeCells('A2:I2');
  cell('A2').value     = `Generated: ${timestamp()}`;
  cell('A2').font      = { size: 9, italic: true, color: { argb: 'FFFFFFFF' } };
  cell('A2').fill      = MED_BLUE_FILL;
  cell('A2').alignment = { horizontal: 'center', vertical: 'middle' };
  row(2).height        = 16;

  // ── Row 3 — Spacer ──────────────────────────────────────────────────────────
  row(3).height = 10;

  // ── Rows 4-6 — KPI Cards (Total | Pass | Fail | Pending) ───────────────────
  const KPI_CARDS = [
    { label: 'TOTAL TCs', value: totals.total,   sub: `${totals.automated} automated`, fill: HEADER_FILL  },
    { label: 'PASS',      value: totals.pass,    sub: `${Math.round((totals.pass    / Math.max(totals.total,1))*100)}% of total`, fill: GREEN_KPI_FILL },
    { label: 'FAIL',      value: totals.fail,    sub: `${Math.round((totals.fail    / Math.max(totals.total,1))*100)}% of total`, fill: RED_KPI_FILL   },
    { label: 'PENDING',   value: totals.pending, sub: `${Math.round((totals.pending / Math.max(totals.total,1))*100)}% of total`, fill: AMBER_FILL     },
  ];
  const KPI_RANGES = [['A','B'], ['C','D'], ['E','F'], ['G','H']] as const;

  KPI_CARDS.forEach(({ label, value, sub, fill }, i) => {
    const [c1, c2] = KPI_RANGES[i];
    const WHITE = { argb: 'FFFFFFFF' };
    ws.mergeCells(`${c1}4:${c2}4`);
    cell(`${c1}4`).value     = label;
    cell(`${c1}4`).font      = { bold: true, size: 10, color: WHITE };
    cell(`${c1}4`).fill      = fill;
    cell(`${c1}4`).alignment = { horizontal: 'center', vertical: 'middle' };

    ws.mergeCells(`${c1}5:${c2}5`);
    cell(`${c1}5`).value     = value;
    cell(`${c1}5`).font      = { bold: true, size: 24, color: WHITE };
    cell(`${c1}5`).fill      = fill;
    cell(`${c1}5`).alignment = { horizontal: 'center', vertical: 'middle' };

    ws.mergeCells(`${c1}6:${c2}6`);
    cell(`${c1}6`).value     = sub;
    cell(`${c1}6`).font      = { size: 9, color: WHITE };
    cell(`${c1}6`).fill      = fill;
    cell(`${c1}6`).alignment = { horizontal: 'center', vertical: 'middle' };
  });
  row(4).height = 20; row(5).height = 44; row(6).height = 16;

  // ── Row 7 — Spacer ──────────────────────────────────────────────────────────
  row(7).height = 8;

  // ── Row 8 — Overall pass-rate bar ───────────────────────────────────────────
  ws.mergeCells('A8:C8');
  cell('A8').value     = `Overall Pass Rate: ${overallPct}%`;
  cell('A8').font      = { bold: true, size: 11 };
  cell('A8').alignment = { vertical: 'middle' };

  // Visual bar using Unicode blocks (20 chars wide)
  const BAR_W  = 20;
  const filled = Math.round((overallPct / 100) * BAR_W);
  const bar    = '█'.repeat(filled) + '░'.repeat(BAR_W - filled);
  ws.mergeCells('D8:I8');
  cell('D8').value = bar + `  ${overallPct}%`;
  cell('D8').font  = {
    size: 12,
    color: { argb: overallPct >= 80 ? 'FF27AE60' : overallPct >= 50 ? 'FFF39C12' : 'FFE74C3C' },
  };
  cell('D8').alignment = { vertical: 'middle' };
  row(8).height = 24;

  // ── Row 9 — Spacer ──────────────────────────────────────────────────────────
  row(9).height = 6;

  // ── Row 10 — Section header ─────────────────────────────────────────────────
  ws.mergeCells('A10:I10');
  cell('A10').value     = 'MODULE BREAKDOWN';
  cell('A10').font      = { bold: true, size: 11, color: { argb: 'FFFFFFFF' } };
  cell('A10').fill      = SECTION_FILL;
  cell('A10').alignment = { horizontal: 'center', vertical: 'middle' };
  row(10).height = 20;

  // ── Row 11 — Table headers ──────────────────────────────────────────────────
  const HEADERS = ['Module / Page', 'Total', 'Automated', 'Not Auto', 'Pass', 'Fail', 'Pending', 'Pass %', 'Status'];
  const hRow    = ws.getRow(11);
  HEADERS.forEach((h, i) => {
    const c = hRow.getCell(i + 1);
    c.value     = h;
    c.fill      = HEADER_FILL;
    c.font      = HEADER_FONT;
    c.alignment = { horizontal: i === 0 ? 'left' : 'center', vertical: 'middle' };
    c.border    = { bottom: { style: 'thin', color: { argb: 'FFCCCCCC' } } };
  });
  hRow.height = 20;
  ws.views = [{ state: 'frozen', ySplit: 11 }];

  // ── Rows 12+ — Data rows ────────────────────────────────────────────────────
  stats.forEach((s, idx) => {
    const pct = s.total > 0 ? Math.round((s.pass / s.total) * 100) : 0;

    let statusText: string;
    let statusFill: ExcelJS.Fill;
    if (s.fail > 0)        { statusText = '❌  Has Failures'; statusFill = FAIL_FILL;  }
    else if (pct === 100)  { statusText = '✅  Complete';     statusFill = PASS_FILL;  }
    else if (s.pass > 0)   { statusText = '⚠️   In Progress'; statusFill = AMBER_LIGHT;}
    else                   { statusText = '⏳  Not Started';  statusFill = ZEBRA_FILL; }

    const dr = ws.getRow(12 + idx);
    const vals = [s.name, s.total, s.automated, s.notAutomated, s.pass, s.fail, s.pending, `${pct}%`, statusText];
    vals.forEach((v, ci) => {
      const c = dr.getCell(ci + 1);
      c.value     = v;
      c.alignment = { horizontal: ci === 0 ? 'left' : 'center', vertical: 'middle' };
      c.border    = { bottom: { style: 'hair', color: { argb: 'FFDDDDDD' } } };
    });

    // Zebra banding on non-metric columns
    if (idx % 2 === 1) [1, 2, 3, 4, 7].forEach(ci => { dr.getCell(ci).fill = ZEBRA_FILL; });

    // Metric colour coding
    if (s.pass    > 0) dr.getCell(5).fill = PASS_FILL;
    if (s.fail    > 0) dr.getCell(6).fill = FAIL_FILL;
    if (s.pending > 0 && s.fail === 0 && s.pass === 0) dr.getCell(7).fill = AMBER_LIGHT;
    dr.getCell(9).fill = statusFill;
    dr.getCell(9).font = { size: 10 };
    dr.height = 20;
  });

  // ── Total row ────────────────────────────────────────────────────────────────
  const tRowIdx = 12 + stats.length;
  const tr      = ws.getRow(tRowIdx);
  const tVals   = ['TOTAL', totals.total, totals.automated, totals.notAutomated, totals.pass, totals.fail, totals.pending, `${overallPct}%`, ''];
  tVals.forEach((v, ci) => {
    const c = tr.getCell(ci + 1);
    c.value     = v;
    c.font      = { bold: true, size: 11 };
    c.fill      = TOTAL_FILL;
    c.alignment = { horizontal: ci === 0 ? 'left' : 'center', vertical: 'middle' };
    c.border    = { top: { style: 'thin', color: { argb: 'FF2D6A9F' } }, bottom: { style: 'thin', color: { argb: 'FF2D6A9F' } } };
  });
  if (totals.pass > 0) tr.getCell(5).fill = PASS_FILL;
  if (totals.fail > 0) tr.getCell(6).fill = FAIL_FILL;
  tr.height = 22;
}

// ── Sheet reorder helper ──────────────────────────────────────────────────────
// ExcelJS has no public reorder API; we splice the internal 1-based sparse array.

function ensureSummaryIsFirst(wb: ExcelJS.Workbook): void {
  // ExcelJS uses `orderNo` (0-based) to determine the tab order when writing XLSX.
  // Set Summary's orderNo to -1 so it sorts before all others (min is effectively 0
  // after re-normalisation below), then re-number everything sequentially.
  const all    = wb.worksheets;           // already sorted by current orderNo
  const sumIdx = all.findIndex(ws => ws.name === 'Summary');
  if (sumIdx === -1) return;

  // Desired order: Summary first, then the rest in their current sequence
  const desired = [all[sumIdx], ...all.filter((_, i) => i !== sumIdx)];
  desired.forEach((ws, i) => { (ws as any).orderNo = i; });
}

// ── Status-only mode (no spec re-parse) ──────────────────────────────────────

function updateSheetStatus(ws: ExcelJS.Worksheet, status: Status): number {
  let tcCol = -1, stCol = -1, tsCol = -1;
  ws.getRow(1).eachCell((cell, i) => {
    const v = String(cell.value ?? '').trim().toLowerCase();
    if (v === 'test case id') tcCol = i;
    if (v === 'status')       stCol = i;
    if (v === 'last updated') tsCol = i;
  });

  if (stCol === -1) return 0;

  const ts  = timestamp();
  let count = 0;

  ws.eachRow((row, rIdx) => {
    if (rIdx === 1) return;
    const id = tcCol !== -1 ? String(row.getCell(tcCol).value ?? '').trim() : '';
    if (!id) return;

    const cell   = row.getCell(stCol);
    cell.value   = status;
    cell.fill    = status === 'Pass' ? PASS_FILL : status === 'Fail' ? FAIL_FILL : CLEAR_FILL;
    cell.alignment = { horizontal: 'center' };

    if (tsCol !== -1) {
      row.getCell(tsCol).value     = ts;
      row.getCell(tsCol).alignment = { horizontal: 'center' };
    }

    console.log(`  ✓  ${ws.name} › ${id}  →  ${status}`);
    count++;
  });

  return count;
}

// ── Main ──────────────────────────────────────────────────────────────────────

async function main(): Promise<void> {
  const { specFilter, status, sheetOnly, listMode } = parseArgs();

  // ── List mode ────────────────────────────────────────────────────────────────
  if (listMode) {
    const files = findSpecFiles();
    console.log(`\nDiscovered ${files.length} spec file(s):\n`);
    files.forEach(f => {
      const parsed = parseSpec(f);
      const rel    = path.relative(TESTS_DIR, f);
      console.log(`  ${rel.padEnd(55)} → sheet: "${parsed.sheetName}"  prefix: ${parsed.prefix}  TCs: ${parsed.tcs.length}`);
    });
    return;
  }

  // ── Load workbook ────────────────────────────────────────────────────────────
  const wb = new ExcelJS.Workbook();
  if (fs.existsSync(TRACKER_PATH)) {
    await wb.xlsx.readFile(TRACKER_PATH);
  }

  // Pre-create Summary as the very first sheet so it always appears as tab 1.
  // Module sheets added later will follow it in tab order.
  const oldSum = wb.getWorksheet('Summary');
  if (oldSum) wb.removeWorksheet(oldSum.id);
  const summaryWs = wb.addWorksheet('Summary');

  // ── Status-only mode (--sheet "Name" --status Pass) ──────────────────────────
  if (sheetOnly && status) {
    const ws = wb.getWorksheet(sheetOnly);
    if (!ws) {
      console.error(`Sheet "${sheetOnly}" not found in tracker.`);
      process.exit(1);
    }
    const count = updateSheetStatus(ws, status);
    await wb.xlsx.writeFile(TRACKER_PATH);
    console.log(`\n✅  Updated ${count} rows in "${sheetOnly}" → ${status}`);
    return;
  }

  // ── Sync mode ────────────────────────────────────────────────────────────────
  const specFiles = findSpecFiles(specFilter || undefined);

  if (specFiles.length === 0) {
    console.error(`No spec files found${specFilter ? ` matching "${specFilter}.spec.ts"` : ''}.`);
    process.exit(1);
  }

  console.log(`\n📋  Excel Agent — syncing ${specFiles.length} spec file(s)${status ? `  (status override: ${status})` : ''}\n`);

  const stats: SheetStat[] = [];

  for (const filePath of specFiles) {
    const parsed = parseSpec(filePath);
    const rel    = path.relative(TESTS_DIR, filePath);

    if (parsed.tcs.length === 0) {
      console.log(`  [SKIP] ${rel} — no TC### steps found`);
      continue;
    }

    console.log(`  [SYNC] ${rel}`);
    const stat = buildModuleSheet(wb, parsed.sheetName, parsed.prefix, parsed.tcs, status);
    stats.push(stat);
  }

  if (stats.length === 0) {
    console.log('\nNothing to update.');
    return;
  }

  // ── Rebuild Summary ──────────────────────────────────────────────────────────
  // Collect stats for sheets NOT being synced this run, so Summary stays complete
  const syncedNames = new Set(stats.map(s => s.name));
  for (const ws of wb.worksheets) {
    if (ws.name === 'Summary' || syncedNames.has(ws.name)) continue;

    let tcCol = -1, stCol = -1, autoCol = -1;
    ws.getRow(1).eachCell((cell, i) => {
      const v = String(cell.value ?? '').trim().toLowerCase();
      if (v === 'test case id')   tcCol   = i;
      if (v === 'status')         stCol   = i;
      if (v === 'in automation')  autoCol = i;
    });

    if (tcCol === -1) continue;

    let total = 0, automated = 0, notAutomated = 0, pass = 0, fail = 0, pending = 0;
    ws.eachRow((row, rIdx) => {
      if (rIdx === 1) return;
      const id = String(row.getCell(tcCol).value ?? '').trim();
      if (!id) return;
      total++;
      const inAuto = autoCol !== -1 ? String(row.getCell(autoCol).value ?? '').trim().toUpperCase() : '';
      if (inAuto === 'YES') automated++; else notAutomated++;
      const st = stCol !== -1 ? String(row.getCell(stCol).value ?? '').trim() : '';
      if (st === 'Pass') pass++; else if (st === 'Fail') fail++; else pending++;
    });

    stats.push({ name: ws.name, total, automated, notAutomated, pass, fail, pending });
  }

  // Sort: put synced sheets first, rest alphabetically
  stats.sort((a, b) => {
    const aS = syncedNames.has(a.name) ? 0 : 1;
    const bS = syncedNames.has(b.name) ? 0 : 1;
    return aS !== bS ? aS - bS : a.name.localeCompare(b.name);
  });

  console.log('\n📊  Rebuilding Summary sheet...');
  buildSummarySheet(summaryWs, stats);

  // ── Save (Summary always tab 1) ──────────────────────────────────────────────
  ensureSummaryIsFirst(wb);
  fs.mkdirSync(path.dirname(TRACKER_PATH), { recursive: true });
  await wb.xlsx.writeFile(TRACKER_PATH);

  const totalTCs  = stats.reduce((s, r) => s + r.total,  0);
  const totalPass = stats.reduce((s, r) => s + r.pass,   0);
  const totalFail = stats.reduce((s, r) => s + r.fail,   0);

  console.log('\n────────────────────────────────────────────────');
  console.log(`✅  Tracker saved: ${TRACKER_PATH}`);
  console.log(`   Sheets synced : ${[...syncedNames].join(', ')}`);
  console.log(`   Grand total   : ${totalTCs} TCs  Pass:${totalPass}  Fail:${totalFail}  Pending:${totalTCs-totalPass-totalFail}`);
  console.log('────────────────────────────────────────────────\n');
}

main().catch(err => { console.error('\n❌ Error:', err.message); process.exit(1); });
