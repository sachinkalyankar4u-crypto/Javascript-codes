import { test } from '@playwright/test';

test('Open Amazon links in new tab and take screenshot', async ({ page, context }) => {

  // 1️⃣ Open Amazon
  await page.goto('https://www.amazon.in');
  await page.waitForLoadState('domcontentloaded');

  // 2️⃣ Find all visible links
  //await page.hover('a:visible'); 
  const links = page.locator('a:visible');
  const count = await links.count();

  console.log('Total links found:', count);

  // 3️⃣ Loop through links
  for (let i = 0; i < count; i++) {

    const link = links.nth(i);

    // Get href (skip empty links)
    const href = await link.getAttribute('href');
    if (!href) continue;

    // 4️⃣ Open link in new tab
    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      link.click({ button: 'middle' }) // open in new tab
    ]);

    // 5️⃣ Wait for page to load
    await newPage.waitForLoadState('domcontentloaded');

    // 6️⃣ Take screenshot
    await newPage.screenshot({
      path: `screenshots/link-${i + 1}.png`,
      fullPage: true
    });

    console.log(`Screenshot taken for link ${i + 1}`);

    // 7️⃣ Close tab
    await newPage.close();
  }
});