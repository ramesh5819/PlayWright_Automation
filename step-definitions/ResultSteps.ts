// src/step-definitions/results.steps.ts
import { Given, Then } from '@cucumber/cucumber';
import { chromium, Browser, Page } from 'playwright';
import { ResultsPage } from '../pages/ResultsPage';
import assert from 'assert';

let browser: Browser;
let page: Page;
let resultsPage: ResultsPage;

Given('I am on the BBC Sport F1 results page for the 2023 Las Vegas Grand Prix', async function () {
  browser = await chromium.launch();
  page = await browser.newPage();
  resultsPage = new ResultsPage(page);
  await resultsPage.navigate();
});

Then('the top 3 finishers should be:', async function (dataTable) {
  const expected = dataTable.hashes();
  try {
    const actual = await resultsPage.getTopFinishers();
    assert.deepStrictEqual(actual, expected);
  } finally {
    await browser.close();
    process.exit(0); // Force exit after tests
  }
});