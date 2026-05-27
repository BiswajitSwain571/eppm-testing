/**
 * excel-sync.ts
 *
 * Takes UnitySphere_Test_Cases.xlsx (the manual test-case file) and produces
 * Test-Tracker/test-tracker.xlsx — an identical copy with three columns added
 * to every page sheet:
 *
 *   In Automation  → YES | NO  (matched by description against spec files)
 *   Status         → Pass | Fail | Pending
 *   Last Updated   → timestamp (set by update-status.ts)
 *
 * Re-running preserves existing Status / Last Updated values.
 */

import ExcelJS from 'exceljs';
import * as fs from 'fs';
import * as path from 'path';

// ── Paths ─────────────────────────────────────────────────────────────────────

const TRACKER_DIR  = path.join(process.cwd(), 'Test-Tracker');
const MANUAL_PATH  = path.join(TRACKER_DIR, 'UnitySphere_Test_Cases.xlsx');
const OUTPUT_PATH  = path.join(TRACKER_DIR, 'test-tracker.xlsx');
const TESTS_DIR    = path.join(process.cwd(), 'tests');

// ── Page → Spec file mapping ──────────────────────────────────────────────────

const PAGE_MAP: Record<string, string[]> = {
  'Login': ['Login/login.spec.ts'],
  'Dashboard': [
    'Plan/dashboard.spec.ts',
    'Plan/dashboards.spec.ts',
    'Plan/programme-dashboard.spec.ts',
    'Navigation/side-nav.spec.ts',
  ],
  'User Management': ['Admin/users.spec.ts', 'Admin/user-access.spec.ts'],
  'Roles & Permissions': ['Admin/profiles.spec.ts'],
  'My Profile': [],
  'Settings': ['Admin/settings.spec.ts'],
  'Reports': ['Control/reports.spec.ts', 'Control/analytics.spec.ts'],
  'Notifications': [],
  'Audit Logs': [],
  'Organisation': ['Admin/organisations.spec.ts'],
  'Projects': [
    'Plan/projects.spec.ts',
    'Plan/project-overview.spec.ts',
    'Plan/project-wbs.spec.ts',
    'Plan/project-activities.spec.ts',
    'Plan/project-resources.spec.ts',
    'Plan/project-gantt.spec.ts',
    'Plan/project-network.spec.ts',
    'Plan/project-baselines.spec.ts',
    'Plan/project-costs.spec.ts',
    'Plan/project-evm.spec.ts',
    'Plan/project-dpr.spec.ts',
    'Plan/project-boq.spec.ts',
    'Plan/project-risks.spec.ts',
    'Plan/project-contracts.spec.ts',
    'Plan/project-documents.spec.ts',
    'Plan/project-general-expenses.spec.ts',
    'Plan/project-cost-accounts.spec.ts',
    'Plan/project-daily-outputs.spec.ts',
    'Plan/project-period-performance.spec.ts',
    'Plan/project-gis.spec.ts',
    'Plan/project-master-data.spec.ts',
    'Plan/project-capacity-util.spec.ts',
    'Plan/project-overview-wbs-activities.spec.ts',
    'Plan/eps.spec.ts',
    'Plan/portfolios.spec.ts',
  ],
  'Tasks': [],
};

// ── Colours ───────────────────────────────────────────────────────────────────

const HEADER_FILL: ExcelJS.Fill  = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF2D6A9F' } };
const PASS_FILL: ExcelJS.Fill    = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFD6F5D6' } };
const FAIL_FILL: ExcelJS.Fill    = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFD6D6' } };
const MISSING_FILL: ExcelJS.Fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFF3CD' } }; // yellow — not automated

// ── Description matcher ───────────────────────────────────────────────────────

const STOP_WORDS = new Set([
  'should', 'the', 'a', 'an', 'to', 'with', 'and', 'or', 'in', 'on', 'at',
  'for', 'of', 'is', 'are', 'be', 'as', 'by', 'that', 'this', 'from', 'have',
  'has', 'not', 'can', 'its', 'when', 'after', 'before', 'all', 'any',
]);

function tokenise(s: string): string[] {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length > 2 && !STOP_WORDS.has(w));
}

function descriptionsMatch(manual: string, auto: string): boolean {
  const manSet  = new Set(tokenise(manual));
  const overlap = tokenise(auto).filter(t => manSet.has(t)).length;
  return overlap >= 2;
}

// ── Automation TC reader ──────────────────────────────────────────────────────

function loadAutoDescriptions(specPaths: string[]): string[] {
  const descriptions: string[] = [];
  for (const relPath of specPaths) {
    const absPath = path.join(TESTS_DIR, relPath);
    if (!fs.existsSync(absPath)) continue;
    const src = fs.readFileSync(absPath, 'utf-8');
    const re  = /test\s*\(\s*['"`]TC[\w-]+:\s*(.+?)['"`]/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(src)) !== null) descriptions.push(m[1].trim());
  }
  return descriptions;
}

// ── Existing tracker reader (preserves Status / Last Updated) ─────────────────

interface SavedStatus { status: string; lastUpdated: string }

async function loadExistingStatus(): Promise<Map<string, SavedStatus>> {
  const map = new Map<string, SavedStatus>();
  if (!fs.existsSync(OUTPUT_PATH)) return map;

  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile(OUTPUT_PATH);

  for (const ws of wb.worksheets) {
    if (ws.name === 'Summary') continue;

    // Find status / last-updated column indices from header
    const hdr      = ws.getRow(1);
    let statusCol   = -1;
    let tsCol       = -1;
    let tcIdCol     = -1;

    hdr.eachCell((cell, idx) => {
      const v = String(cell.value ?? '').trim().toLowerCase();
      if (v === 'status')        statusCol = idx;
      if (v === 'last updated')  tsCol     = idx;
      if (v === 'test case id')  tcIdCol   = idx;
    });

    if (statusCol === -1 || tcIdCol === -1) continue;

    ws.eachRow((row, rIdx) => {
      if (rIdx === 1) return;
      const tcId  = String(row.getCell(tcIdCol).value  ?? '').trim();
      const st    = String(row.getCell(statusCol).value ?? '').trim();
      const ts    = tsCol !== -1 ? String(row.getCell(tsCol).value ?? '').trim() : '';
      if (tcId && st) map.set(`${ws.name}::${tcId}`, { status: st, lastUpdated: ts });
    });
  }

  console.log(`  Restored ${map.size} existing status values.`);
  return map;
}

// ── Helpers to detect/add columns ────────────────────────────────────────────

function headerIndex(ws: ExcelJS.Worksheet, name: string): number {
  let idx = -1;
  ws.getRow(1).eachCell((cell, colIdx) => {
    if (String(cell.value ?? '').trim().toLowerCase() === name.toLowerCase()) idx = colIdx;
  });
  return idx;
}

function lastHeaderCol(ws: ExcelJS.Worksheet): number {
  let last = 0;
  ws.getRow(1).eachCell((_, colIdx) => { if (colIdx > last) last = colIdx; });
  return last;
}

function ensureColumn(ws: ExcelJS.Worksheet, name: string, width: number): number {
  let idx = headerIndex(ws, name);
  if (idx !== -1) return idx;

  idx = lastHeaderCol(ws) + 1;
  const cell = ws.getRow(1).getCell(idx);
  cell.value = name;
  cell.font  = { bold: true, color: { argb: 'FFFFFFFF' }, size: 11 };
  cell.fill  = HEADER_FILL;
  cell.alignment = { vertical: 'middle', horizontal: 'center' };
  ws.getColumn(idx).width = width;
  return idx;
}

// ── Manual TC ID detector ─────────────────────────────────────────────────────

function isValidManualId(val: string): boolean {
  return /^[A-Z]{2,5}-[A-Z0-9-]+-\d{3}$/.test(val.trim());
}

function descriptionColIndex(ws: ExcelJS.Worksheet): number {
  // "Test Case Description" or column 3 in most sheets, column 4 in Projects
  const byHeader = headerIndex(ws, 'Test Case Description');
  return byHeader !== -1 ? byHeader : 3;
}

function tcIdColIndex(ws: ExcelJS.Worksheet): number {
  const byHeader = headerIndex(ws, 'Test Case ID');
  return byHeader !== -1 ? byHeader : 2;
}

// ── Summary sheet ─────────────────────────────────────────────────────────────

interface SheetStat {
  page: string; total: number; automated: number; notAutomated: number;
  pass: number; fail: number; pending: number;
}

function buildSummarySheet(wb: ExcelJS.Workbook, stats: SheetStat[]): void {
  let ws = wb.getWorksheet('Summary');
  if (!ws) ws = wb.addWorksheet('Summary');

  // Clear and rebuild
  ws.spliceRows(1, ws.rowCount + 1);

  ws.columns = [
    { header: 'Page',           key: 'page',         width: 24 },
    { header: 'Total TCs',      key: 'total',         width: 12 },
    { header: 'Automated',      key: 'automated',     width: 13 },
    { header: 'Not Automated',  key: 'notAutomated',  width: 16 },
    { header: 'Pass',           key: 'pass',          width: 8  },
    { header: 'Fail',           key: 'fail',          width: 8  },
    { header: 'Pending',        key: 'pending',       width: 10 },
  ];

  const hdr = ws.getRow(1);
  hdr.font      = { bold: true, color: { argb: 'FFFFFFFF' }, size: 11 };
  hdr.fill      = HEADER_FILL;
  hdr.height    = 20;
  hdr.alignment = { vertical: 'middle', horizontal: 'center' };
  ws.views      = [{ state: 'frozen', ySplit: 1 }];

  for (const s of stats) {
    const row = ws.addRow(s);
    row.alignment = { vertical: 'middle' };
    if (s.notAutomated > 0) row.getCell('notAutomated').fill = MISSING_FILL;
    if (s.pass > 0)         row.getCell('pass').fill         = PASS_FILL;
    if (s.fail > 0)         row.getCell('fail').fill         = FAIL_FILL;
  }

  // Totals
  const totals = stats.reduce(
    (acc, s) => ({
      page: 'TOTAL', total: acc.total + s.total,
      automated: acc.automated + s.automated,
      notAutomated: acc.notAutomated + s.notAutomated,
      pass: acc.pass + s.pass, fail: acc.fail + s.fail, pending: acc.pending + s.pending,
    }),
    { page: 'TOTAL', total: 0, automated: 0, notAutomated: 0, pass: 0, fail: 0, pending: 0 },
  );
  ws.addRow(totals).font = { bold: true };
}

// ── Main ──────────────────────────────────────────────────────────────────────

async function main(): Promise<void> {
  if (!fs.existsSync(MANUAL_PATH)) {
    console.error(`Manual Excel not found: ${MANUAL_PATH}`);
    process.exit(1);
  }

  console.log('Reading existing status values...');
  const savedStatus = await loadExistingStatus();

  console.log(`\nReading manual Excel: ${MANUAL_PATH}`);
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile(MANUAL_PATH);

  const stats: SheetStat[] = [];

  for (const ws of wb.worksheets) {
    if (ws.name === 'Summary') continue;

    const specPaths      = PAGE_MAP[ws.name] ?? [];
    const autoDescs      = loadAutoDescriptions(specPaths);
    const hasAnyAuto     = autoDescs.length > 0;

    // Ensure our three extra columns exist (adds to header if missing)
    const inAutoCol    = ensureColumn(ws, 'In Automation', 16);
    const statusCol    = ensureColumn(ws, 'Status',        12);
    const tsCol        = ensureColumn(ws, 'Last Updated',  22);

    const tcIdCol  = tcIdColIndex(ws);
    const descCol  = descriptionColIndex(ws);

    let total = 0, automated = 0, notAutomated = 0, pass = 0, fail = 0, pending = 0;

    ws.eachRow((row, rIdx) => {
      if (rIdx === 1) return; // header

      const tcId = String(row.getCell(tcIdCol).value ?? '').trim();
      if (!isValidManualId(tcId)) return; // skip section headers / empty rows

      const desc       = String(row.getCell(descCol).value ?? '').trim();
      const savedKey   = `${ws.name}::${tcId}`;
      const saved      = savedStatus.get(savedKey);

      // Determine In Automation
      let inAuto = 'NO';
      if (hasAnyAuto) {
        inAuto = autoDescs.some(ad => descriptionsMatch(desc, ad)) ? 'YES' : 'NO';
      }

      // Status: prefer saved → fallback to Pending
      const status      = saved?.status      ?? 'Pending';
      const lastUpdated = saved?.lastUpdated ?? '';

      // Write cells
      const inAutoCell = row.getCell(inAutoCol);
      const statusCell = row.getCell(statusCol);
      const tsCell     = row.getCell(tsCol);

      inAutoCell.value = inAuto;
      inAutoCell.alignment = { horizontal: 'center' };

      // Only write status if not already set (preserve user edits in the file)
      if (!saved) {
        statusCell.value = status;
        statusCell.alignment = { horizontal: 'center' };
        tsCell.value     = lastUpdated;
      } else {
        statusCell.value = status;
        tsCell.value     = lastUpdated;
      }

      // Row colouring
      if (status === 'Pass') {
        row.getCell(statusCol).fill = PASS_FILL;
      } else if (status === 'Fail') {
        row.getCell(statusCol).fill = FAIL_FILL;
      }
      if (inAuto === 'NO') {
        inAutoCell.fill = MISSING_FILL;
      }

      // Stats
      total++;
      if (inAuto === 'YES') automated++; else notAutomated++;
      if (status === 'Pass')    pass++;
      else if (status === 'Fail') fail++;
      else pending++;
    });

    stats.push({ page: ws.name, total, automated, notAutomated, pass, fail, pending });
    console.log(`  [${ws.name}]  total=${total}  automated=${automated}  not-automated=${notAutomated}`);
  }

  // Rebuild / update Summary sheet
  buildSummarySheet(wb, stats);

  // Save output
  if (!fs.existsSync(TRACKER_DIR)) fs.mkdirSync(TRACKER_DIR, { recursive: true });
  await wb.xlsx.writeFile(OUTPUT_PATH);

  const totalTCs   = stats.reduce((s, p) => s + p.total,        0);
  const totalAuto  = stats.reduce((s, p) => s + p.automated,    0);
  const totalGap   = stats.reduce((s, p) => s + p.notAutomated, 0);

  console.log('\n── Summary ──────────────────────────────────────────────');
  console.log(`Total manual TCs     : ${totalTCs}`);
  console.log(`Covered by automation: ${totalAuto}`);
  console.log(`Not automated yet    : ${totalGap}  ← flagged in yellow`);
  console.log(`\nSaved: ${OUTPUT_PATH}`);
}

main().catch(err => { console.error(err); process.exit(1); });
