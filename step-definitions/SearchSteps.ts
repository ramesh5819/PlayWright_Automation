import { Given, When, Then } from '@cucumber/cucumber';
import { chromium, Browser, Page } from 'playwright';
import assert from 'assert';

let browser: Browser;
let page: Page;

Given('I am on the BBC Sport homepage', async function () {
  browser = await chromium.launch();
  page = await browser.newPage();
  await page.goto('https://www.bbc.com/sport');
});

When('I search for {string}', async function (searchTerm: string) {
  // Click the search icon (adjust selector if needed)
  await page.click('button[data-testid="search-button"]');
  // Type the search term and submit
  await page.fill('input[type="search"]', searchTerm);
  await page.press('input[type="search"]', 'Enter');
  // Wait for results to load
  await page.waitForSelector('[data-testid="search-results"]');
});

Then('at least 4 relevant results should be displayed', async function () {
  // Adjust selector to match search result items
  const results = await page.$$('[data-testid="search-results"] article');
  assert(results.length >= 4, `Expected at least 4 results, but got ${results.length}`);
  await browser.close();
});