import{test,chromium} from '@playwright/test'
test('Cancel Order - Rokomari', async ({ page }) => {

  // Maximize browser window
  await page.setViewportSize({ width: 1920, height: 1080 });

  // Go to Rokomari
  await page.goto('https://www.rokomari.com/');
  await page.waitForTimeout(1000);

  // Click on Cart icon
  await page.click(
    "//a[@class='navigation_cartContainer__9oZWv']//*[@class='cursor-pointer']"
  );

  // Select checkbox
  await page.click("//label[@class='custom-control-label']");

  // Click trash icon
  await page.click("//img[@alt='trash']");

  // Confirm delete
  await page.click("//button[contains(text(),'হ্যাঁ')]");

  await page.waitForTimeout(1000);
});