import{test,chromium} from '@playwright/test'

test('Login to Rokomari', async ({ page }) => {

  // Maximize window
  await page.setViewportSize({ width: 1920, height: 1080 });

  // Open site
  await page.goto('https://www.rokomari.com/');
  await page.waitForTimeout(4000);

  // Click "Sign In"
  await page.click("//a[normalize-space()='Sign In']");
  await page.waitForTimeout(2000);

  // Enter Email / Phone
  await page.fill("//input[@placeholder='Email or phone']", "sabito7186@decodewp.com");

  // Click Next
  await page.click("//button[@id='js--btn-next']");

  // Wait for OTP manual entry
  await page.waitForTimeout(30000);

  // Hover on profile name
  await page.hover("//span[normalize-space()='Hello,sab****com']");
  await page.waitForTimeout(1000);

  // Click "My Profile"
  await page.click("//a[normalize-space()='My Profile']");
  await page.waitForTimeout(2000);

  // Click Points
  await page.click("//span[@class='points__text']");
  await page.waitForTimeout(1000);

  // Navigate to Points page
  await page.goto("https://www.rokomari.com/my-section/point");
  await page.waitForTimeout(1000);

  // Navigate to Profile page
  await page.goto("https://www.rokomari.com/my-section/profile");
});