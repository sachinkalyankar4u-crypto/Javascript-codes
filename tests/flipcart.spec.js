import { test } from '@playwright/test';

test('Open links in new tab and take screenshot', async ({page }) => {

  // 1. Open Flipkart
  await page.goto('https://www.flipkart.com');
  //await page.waitForLoadState('domcontentloaded');
   await page.click('span:has-text("✕")'); // Close login popup
  // 2. Wait for links
  await page.waitForSelector('a[href^="/"]');

  // 3. Get all links
  const links = await page.$$('a[href^="/"]');
  console.log('Total links found:', links.length);

  // 4. Open first 3 links
  for (let i = 0; i < 3; i++) {

    let url = await links[i].getAttribute('href');
         console.log(url)
           url = 'https://www.flipkart.com' + url ;
    // Open new tab
     const context= await page.context()
    const newTab = await context.newPage();
 
    
      await newTab.goto(url, { timeout: 15000 });

      // Take screenshot
      await newTab.screenshot({
        path: `screenshots/screenshot_${i + 1}.png`
      });

      console.log(`Screenshot taken for: ${url}`);

   await newTab.close();
  }

    // Close tab
    
  }
);
