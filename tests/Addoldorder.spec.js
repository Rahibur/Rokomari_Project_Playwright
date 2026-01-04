import{test,chromium} from '@playwright/test'
test('Add Old Order - Rokomari', async ({ page }) => {

  // Maximize window
  await page.setViewportSize({ width: 1920, height: 1080 });

  // Go to Rokomari
  await page.goto('https://www.rokomari.com/');
  await page.waitForTimeout(2000);

  // Click on "বই"
  await page.click("//a[@href='/book?ref=nm']");
  await page.waitForTimeout(2000);

  // Hover on "লেখক"
  await page.hover("//a[@id='js--authors']");
  await page.waitForTimeout(1000);

  // Click on "হুমায়ূন আহমেদ"
  await page.click("(//a[contains(text(),'হুমায়ূন আহমেদ')])[1]");
  await page.waitForTimeout(2000);

  // Click on "Best Seller"
  const bestSeller = page.locator("div[class='custom-control custom-radio'] label[for='SOLD_COUNT_DESC']");
  console.log("Sorting is Enabled:", await bestSeller.isEnabled());
  await bestSeller.click();
  await page.waitForTimeout(1000);

  // Scroll down
  await page.evaluate(() => window.scrollBy(0, 100));

  // Click on "সমকালীন উপন্যাস"
  await page.click("//label[contains(text(),'সমকালীন উপন্যাস')]");
  await page.waitForTimeout(1000);

  // Click on "অন্যপ্রকাশ"
  const onno = page.locator("//label[contains(text(),'অন্যপ্রকাশ')]");
  await onno.scrollIntoViewIfNeeded();
  await onno.click();
  await page.waitForTimeout(1000);

  // Click on "বাংলা"
  const bangla = page.locator("//label[@for='rok-filter-languageIds-1']");
  await bangla.scrollIntoViewIfNeeded();
  await bangla.click();
  await page.waitForTimeout(1000);

 

  // Hover book"
  await page.evaluate(() => window.scrollBy(0, 50));
  await page.hover("//div[@title='নন্দিত নরকে হুমায়ূন আহমেদ']");
  await page.waitForTimeout(2000);

 // Click "add to Cart"
  await page.click("//a[@class='align-items-center js--add-to-cart js--add-to-cart-desc details-splash-effect-btn-central']");
  await page.waitForTimeout(1000);

// click "View Details
  await page.click("//div[@title='নন্দিত নরকে হুমায়ূন আহমেদ']//a[@class='btn home-details-btn btn-block transparent-background'][normalize-space()='View Details']");
  await page.waitForTimeout(1000);



  // Click "Go to Cart"
  await page.click("//div[@id='js--details-btn-area']//a[@class='add-to-cart-btn-details-page js--goto-cart-btn']");
  await page.waitForTimeout(1000);

  // Click "অর্ডার করতে এগিয়ে যান"
  await page.click("//span[contains(text(),'অর্ডার করতে এগিয়ে যান')]");
  await page.waitForTimeout(1000);

  // Select Shipping Address option
  await page.click("css=body > div:nth-child(7) label:nth-child(2)");

  // Fill Name
  await page.fill("//input[@id='name']", "Rahib Rahman");

  // Fill Phone
  await page.fill("//input[@id='phone']", "01767766776");

  // Select Country
  await page.selectOption("#js--country", { label: "Bangladesh" });
  await page.waitForTimeout(1000);

  // Select City
  await page.selectOption("#js--city", { label: "সিলেট" });
  await page.waitForTimeout(1000);

  // Select Area
  await page.selectOption("#js--area", { label: "ওসমানিনগর" });
  await page.waitForTimeout(1000);

  // Select Zone
  await page.selectOption("#js--zone", { label: "সাদীপুর ইউনিয়ন" });
  await page.waitForTimeout(1000);

  // Address textarea
  await page.fill("//textarea[@id='address']", "Osmani Nagar, Sylhet");
  await page.waitForTimeout(1000);

  // Select "Office"
  await page.click("//label[normalize-space()='Office']");
});