const { chromium } = require('@playwright/test');
(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ ignoreHTTPSErrors: true });
  const page = await context.newPage();

  await page.goto('https://demo.unitysphere.site:4001/');
  await page.waitForLoadState('load', { timeout: 20000 });
  await page.locator('input[name="username"]').fill('admin');
  await page.locator('input[name="password"]').fill('admin123');
  await page.locator('button[type="submit"]').click();
  await page.waitForLoadState('load', { timeout: 20000 });
  await page.waitForTimeout(2000);

  await page.goto('https://demo.unitysphere.site:4001/admin/users');
  await page.waitForLoadState('load', { timeout: 20000 });
  await page.waitForTimeout(2000);

  console.log('URL:', page.url());

  // H1 and subtitle
  const h1 = await page.locator('h1').first().textContent().catch(() => '');
  const subtitle = await page.locator('h1 + p, h1 ~ p').first().textContent().catch(() => '');
  console.log('H1:', h1.trim());
  console.log('Subtitle:', subtitle.trim());

  // All visible buttons (unique text)
  const allBtns = await page.locator('button:visible').allTextContents();
  const uniqueBtns = [...new Set(allBtns.map(b => b.trim()).filter(Boolean))];
  console.log('\nAll buttons:', JSON.stringify(uniqueBtns));

  // All inputs
  const inputs = await page.locator('input:visible').evaluateAll(els =>
    els.map(el => ({ type: el.type, placeholder: el.placeholder, name: el.name, id: el.id }))
  );
  console.log('\nInputs:', JSON.stringify(inputs));

  // All selects
  const selects = await page.locator('select:visible').evaluateAll(els =>
    els.map(el => ({ name: el.name, id: el.id, options: Array.from(el.options).map(o => o.text) }))
  );
  console.log('\nSelects:', JSON.stringify(selects));

  // Table headers
  const thTexts = await page.locator('table thead th').allTextContents();
  console.log('\nTable headers:', JSON.stringify(thTexts.map(t => t.trim()).filter(Boolean)));

  // Table row count
  const rowCount = await page.locator('table tbody tr').count();
  console.log('Table row count:', rowCount);

  // Pagination
  const paginationText = await page.locator('text=/\\d+/').allTextContents().catch(() => []);
  const pageInfo = await page.locator('[aria-label*="page" i], [class*="pagination" i]').allTextContents().catch(() => []);
  console.log('\nPage info elements:', JSON.stringify(pageInfo.map(t => t.trim()).filter(Boolean).slice(0, 10)));

  // Badges / status chips
  const badges = await page.locator('[class*="badge" i], [class*="chip" i], [class*="tag" i], [class*="status" i]').allTextContents().catch(() => []);
  console.log('\nBadges/status:', JSON.stringify([...new Set(badges.map(b => b.trim()).filter(Boolean))].slice(0, 20)));

  // Links
  const links = await page.locator('main a:visible').evaluateAll(els =>
    els.map(el => ({ text: el.textContent?.trim(), href: el.getAttribute('href') })).filter(l => l.text)
  ).catch(() => []);
  console.log('\nLinks:', JSON.stringify(links.slice(0, 20)));

  // Full main HTML (trimmed)
  const mainHtml = await page.locator('main').innerHTML().catch(() => '');
  console.log('\n--- MAIN HTML START ---');
  console.log(mainHtml.substring(0, 8000));
  console.log('--- MAIN HTML END ---');

  await browser.close();
})();
