// src/steps/homeSteps.ts
import { Given, Then } from '@cucumber/cucumber';
import { chromium, Browser, Page } from 'playwright';
import { HomePage } from '../pages/HomePage';
let browser: Browser;
let page: Page;
let homePage: HomePage;

Given('I am on the home page', async function () {
  browser = await chromium.launch();
  page = await browser.newPage();
  homePage = new HomePage(page);
  await homePage.navigate();
});

Then('I should see the title {string}', async function (expectedTitle: string) {
  const title = await homePage.getTitle();
  if (title !== expectedTitle) throw new Error(`Expected ${expectedTitle}, got ${title}`);
  await browser.close();
});