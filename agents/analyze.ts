#!/usr/bin/env node
/**
 * My Agent — manual test case generator.
 *
 * Usage:
 *   Page analysis:
 *     npm run agent:analyze -- --page Users
 *     npm run agent:analyze -- --page Users --export csv
 *     npm run agent:analyze -- --page Users --headless
 *
 *   Integration analysis:
 *     npm run agent:analyze -- --integration --pages "DPR,DBS" --flow "DPR data flows to DBS calculations"
 *     npm run agent:analyze -- --integration --pages "DPR,DBS" --flow "..." --dependencies "..." --output "Results visible in DBS tabs"
 *
 *   List available pages:
 *     npm run agent:analyze -- --list
 */

import { parseArgs }       from 'util';
import dotenv              from 'dotenv';
import path                from 'path';
import { BrowserManager }  from './lib/browser';
import { PageAnalyzer }    from './lib/page-analyzer';
import { ChangeDetector }  from './lib/change-detector';
import { ClaudeClient }    from './lib/claude-client';
import { TestCaseManager } from './lib/test-case-manager';
import { CsvExporter }     from './exporters/csv';
import { navigationMap, allPageNames } from './lib/navigation-map';

dotenv.config({ path: path.resolve(process.cwd(), 'env/.env.local') });

// ── CLI args ──────────────────────────────────────────────────────────────────

const { values } = parseArgs({
  args: process.argv.slice(2),
  options: {
    page:         { type: 'string'  },
    integration:  { type: 'boolean' },
    pages:        { type: 'string'  },
    flow:         { type: 'string'  },
    dependencies: { type: 'string'  },
    output:       { type: 'string'  },
    export:       { type: 'string'  }, // 'csv'
    headless:     { type: 'boolean' },
    list:         { type: 'boolean' },
  },
  allowPositionals: true,
});

// ── entry point ───────────────────────────────────────────────────────────────

async function main(): Promise<void> {
  if (values.list) {
    printAvailablePages();
    return;
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    console.error('\nANTHROPIC_API_KEY is not set.');
    console.error('Add it to env/.env.local:  ANTHROPIC_API_KEY=sk-ant-...\n');
    process.exit(1);
  }

  if (values.integration) {
    if (!values.pages) {
      console.error('--pages is required for integration analysis  (e.g., --pages "DPR,DBS")');
      process.exit(1);
    }
    const pages = values.pages.split(',').map(p => p.trim());
    await runIntegration(pages, values.flow, values.dependencies, values.output);
    return;
  }

  if (values.page) {
    await runPageAnalysis(values.page, values.headless ?? false);
    return;
  }

  printUsage();
}

// ── page analysis ─────────────────────────────────────────────────────────────

async function runPageAnalysis(pageName: string, headless: boolean): Promise<void> {
  const config = navigationMap[pageName];
  if (!config) {
    console.error(`\nUnknown page: "${pageName}"`);
    printAvailablePages();
    process.exit(1);
  }

  console.log(`\nAnalysing page: ${config.displayName} [${config.module}]`);
  console.log(`URL: ${process.env.BASE_URL ?? 'https://demo.unitysphere.site:4001'}${config.url}`);

  const browser = new BrowserManager(headless);
  try {
    console.log('\n[1/5] Launching browser and logging in...');
    await browser.launch();
    await browser.login();

    console.log('[2/5] Navigating to page...');
    const liveUrl = await browser.navigateTo(config.url);

    console.log('[3/5] Capturing page structure...');
    const analyzer = new PageAnalyzer(browser.page);
    const snapshot = await analyzer.capture();

    console.log('[4/5] Detecting changes from baseline...');
    const detector = new ChangeDetector(pageName);
    const changes  = detector.detect(snapshot);
    console.log(`      ${changes.summary}`);

    console.log('[5/5] Generating test cases with Claude AI...');
    const claude     = new ClaudeClient();
    const testCases  = await claude.generatePageTestCases(pageName, config.module, snapshot, changes);

    const manager = new TestCaseManager();
    manager.savePageTestCases(pageName, config.module, testCases, liveUrl);
    detector.saveBaseline(snapshot);

    if (values.export === 'csv') {
      const csvPath = `Manual-Test-Cases/${config.module}/${pageName}.csv`;
      CsvExporter.export(testCases, csvPath);
    }

    printResult(pageName, config.module, testCases.length, values.export === 'csv');
  } finally {
    await browser.close();
  }
}

// ── integration analysis ──────────────────────────────────────────────────────

async function runIntegration(
  pages:        string[],
  flow?:        string,
  dependencies?: string,
  outputLoc?:   string,
): Promise<void> {
  console.log(`\nAnalysing integration: ${pages.join(' ↔ ')}`);

  const claude    = new ClaudeClient();
  const testCases = await claude.generateIntegrationTestCases(
    pages,
    flow         ?? 'Data flows between the specified modules.',
    dependencies ?? '',
    outputLoc    ?? '',
  );

  const name    = pages.join('-');
  const manager = new TestCaseManager();
  manager.saveIntegrationTestCases(name, pages, flow ?? '', testCases);

  if (values.export === 'csv') {
    CsvExporter.export(testCases, `Manual-Test-Cases/Integration/${name}.csv`);
  }

  console.log(`\nDone! ${testCases.length} integration test cases generated.`);
  console.log(`File: Manual-Test-Cases/Integration/${name}.md`);
}

// ── display helpers ───────────────────────────────────────────────────────────

function printAvailablePages(): void {
  const byModule: Record<string, string[]> = {};
  for (const [key, cfg] of Object.entries(navigationMap)) {
    (byModule[cfg.module] ??= []).push(key);
  }
  console.log('\nAvailable pages (use exact key with --page):');
  for (const [mod, pages] of Object.entries(byModule)) {
    console.log(`\n  ${mod}`);
    pages.forEach(p => console.log(`    --page ${p}`));
  }
}

function printUsage(): void {
  console.log(`
Usage:
  npm run agent:analyze -- --page <PageName>            Analyse a page and generate test cases
  npm run agent:analyze -- --page <PageName> --export csv   Also export to CSV
  npm run agent:analyze -- --page <PageName> --headless     Run browser headless
  npm run agent:analyze -- --list                           List all available page names

  npm run agent:analyze -- --integration \\
    --pages "PageA,PageB" \\
    --flow  "Data created in PageA flows into PageB calculations" \\
    --dependencies "PageA CRUD affects PageB totals" \\
    --output "Results visible on PageB dashboard tab"

Examples:
  npm run agent:analyze -- --page Users
  npm run agent:analyze -- --page Users --export csv --headless
  npm run agent:analyze -- --integration --pages "DPR,DBS" --flow "DPR manpower/equipment entries flow into DBS cost calculations"
`);
}

function printResult(pageName: string, module: string, count: number, csvExported: boolean): void {
  console.log(`
Done!
  ${count} test cases generated for ${pageName}
  Markdown: Manual-Test-Cases/${module}/${pageName}.md${csvExported ? `\n  CSV:      Manual-Test-Cases/${module}/${pageName}.csv` : ''}
  Baseline: Manual-Test-Cases/_baselines/${pageName}.json
`);
}

main().catch(err => {
  console.error('\nError:', err.message ?? err);
  process.exit(1);
});
