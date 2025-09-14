// src/pages/ResultsPage.ts
import { Page } from 'playwright';

export class ResultsPage {
  constructor(private page: Page) {}

  async navigate() {
    await this.page.goto('https://www.bbc.com/sport/formula1/results');
  }

  async getTopFinishers(): Promise<{ Position: string, Driver: string }[]> {
    const table = await this.page.$('table[aria-label="Race result"]');
    if (!table) throw new Error('Race result table not found');
    const rows = await table.$$('tbody tr');
    const finishers: { Position: string; Driver: string }[] = [];
    for (let i = 0; i < 3 && i < rows.length; i++) {
      const cells = await rows[i].$$('td');
      // Position is usually the first cell
      const position = (await cells[0].innerText()).trim();
      // Driver name is usually the second cell, but may contain extra info
      // Try to get only the text node (not child spans, etc.)
      let driver = await cells[1].innerText();
      // Remove team/country codes if present (keep only the first word(s))
      driver = driver.split('\n')[0].replace(/[^a-zA-Z\s]/g, '').trim();
      finishers.push({
        Position: position,
        Driver: driver
      });
    }
    return finishers;
  }
}

// generate-html-report.js
const reporter = require('cucumber-html-reporter');
reporter.generate({
  theme: 'bootstrap',
  jsonFile: 'reports/cucumber_report.json',
  output: 'reports/cucumber_report.html'
});