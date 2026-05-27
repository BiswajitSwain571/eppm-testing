import fs   from 'fs';
import path from 'path';
import { TestCase } from '../lib/claude-client';

const HEADERS = ['ID', 'Title', 'Type', 'Priority', 'Preconditions', 'Steps', 'Expected Result'];

export class CsvExporter {
  static export(testCases: TestCase[], outputPath: string): void {
    const rows = testCases.map(tc => [
      tc.id,
      tc.title,
      tc.type,
      tc.priority,
      tc.preconditions.join(' | '),
      tc.steps.join(' | '),
      tc.expectedResult,
    ].map(cell => `"${String(cell).replace(/"/g, '""')}"`));

    const csv = [HEADERS.join(','), ...rows.map(r => r.join(','))].join('\n');
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, csv, 'utf-8');
    console.log(`  CSV exported: ${outputPath}`);
  }
}
