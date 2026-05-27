/**
 * Update the Status and Last Updated columns in Test-Tracker/test-tracker.xlsx.
 *
 * Usage:
 *   # Single TC (manual TC ID — globally unique)
 *   npx tsx scripts/update-status.ts --tc LGN-POS-001 --status Pass
 *
 *   # Multiple TCs
 *   npx tsx scripts/update-status.ts --tc LGN-POS-001,LGN-POS-002 --status Fail
 *
 *   # All TCs in a sheet
 *   npx tsx scripts/update-status.ts --sheet Login --all --status Pass
 *
 * Options:
 *   --tc      TC ID(s), comma-separated  (e.g. LGN-POS-001 or PRJ-OVR-POS-001)
 *   --sheet   Sheet name to target       (e.g. Login, Projects)
 *   --status  Pass | Fail | Pending
 *   --all     Update every data row in the targeted sheet(s)
 */

import ExcelJS from 'exceljs';
import * as fs from 'fs';
import * as path from 'path';

// ── Constants ─────────────────────────────────────────────────────────────────

const OUTPUT_PATH    = path.join(process.cwd(), 'Test-Tracker', 'test-tracker.xlsx');
const VALID_STATUSES = ['Pass', 'Fail', 'Pending'] as const;
type Status          = (typeof VALID_STATUSES)[number];

const PASS_FILL:  ExcelJS.Fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFD6F5D6' } };
const FAIL_FILL:  ExcelJS.Fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFD6D6' } };
const CLEAR_FILL: ExcelJS.Fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFFFFF' } };

// ── Arg parser ────────────────────────────────────────────────────────────────

function parseArgs(): { tcs: string[]; sheet: string; status: Status; all: boolean } {
  const args = process.argv.slice(2);
  const get  = (flag: string) => { const i = args.indexOf(flag); return i !== -1 ? args[i + 1] ?? '' : ''; };

  const tcRaw  = get('--tc');
  const sheet  = get('--sheet');
  const status = get('--status') as Status;
  const all    = args.includes('--all');

  if (!status || !VALID_STATUSES.includes(status)) {
    console.error(`Error: --status must be one of: ${VALID_STATUSES.join(', ')}`);
    process.exit(1);
  }
  if (!all && !tcRaw) {
    console.error('Error: provide --tc TC_ID (comma-separated) or use --all');
    process.exit(1);
  }

  return { tcs: tcRaw ? tcRaw.split(',').map(s => s.trim()).filter(Boolean) : [], sheet, status, all };
}

// ── Timestamp ─────────────────────────────────────────────────────────────────

function now(): string {
  const d   = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

// ── Column index finder ───────────────────────────────────────────────────────

function colIndex(ws: ExcelJS.Worksheet, name: string): number {
  let idx = -1;
  ws.getRow(1).eachCell((cell, i) => {
    if (String(cell.value ?? '').trim().toLowerCase() === name.toLowerCase()) idx = i;
  });
  return idx;
}

// ── Main ──────────────────────────────────────────────────────────────────────

async function main(): Promise<void> {
  if (!fs.existsSync(OUTPUT_PATH)) {
    console.error(`Tracker not found: ${OUTPUT_PATH}\nRun: npm run excel:sync  first.`);
    process.exit(1);
  }

  const { tcs, sheet: targetSheet, status, all } = parseArgs();
  const wb        = new ExcelJS.Workbook();
  await wb.xlsx.readFile(OUTPUT_PATH);

  const timestamp = now();
  let   updated   = 0;
  const notFound  = all ? [] : [...tcs];

  for (const ws of wb.worksheets) {
    if (ws.name === 'Summary') continue;
    if (targetSheet && ws.name.toLowerCase() !== targetSheet.toLowerCase()) continue;

    // Find column positions dynamically from the header row
    const tcIdCol  = colIndex(ws, 'Test Case ID');
    const statusCol = colIndex(ws, 'Status');
    const tsCol     = colIndex(ws, 'Last Updated');

    if (tcIdCol === -1 || statusCol === -1) continue; // sheet not yet synced

    ws.eachRow((row, rIdx) => {
      if (rIdx === 1) return;

      const tcId = String(row.getCell(tcIdCol).value ?? '').trim();
      if (!tcId) return;

      // Match: --all takes everything; otherwise check TC list
      if (!all && !tcs.some(t => t.toLowerCase() === tcId.toLowerCase())) return;

      // Update Status
      const statusCell      = row.getCell(statusCol);
      statusCell.value      = status;
      statusCell.alignment  = { horizontal: 'center' };
      statusCell.fill       = status === 'Pass' ? PASS_FILL : status === 'Fail' ? FAIL_FILL : CLEAR_FILL;

      // Update Last Updated
      if (tsCol !== -1) {
        row.getCell(tsCol).value     = timestamp;
        row.getCell(tsCol).alignment = { horizontal: 'center' };
      }

      // Remove from not-found list
      const fi = notFound.findIndex(t => t.toLowerCase() === tcId.toLowerCase());
      if (fi !== -1) notFound.splice(fi, 1);

      updated++;
      console.log(`  ✓  ${ws.name} › ${tcId}  →  ${status}`);
    });
  }

  if (updated === 0) {
    const hint = all ? `--all${targetSheet ? ` on sheet "${targetSheet}"` : ''}` : `--tc "${tcs.join(',')}"`;
    console.warn(`No rows matched: ${hint}`);
    process.exit(1);
  }

  if (notFound.length > 0) {
    console.warn(`\nWarning: TC IDs not found: ${notFound.join(', ')}`);
  }

  await wb.xlsx.writeFile(OUTPUT_PATH);
  console.log(`\nUpdated ${updated} row(s)  →  "${status}"  at ${timestamp}`);
}

main().catch(err => { console.error(err); process.exit(1); });
