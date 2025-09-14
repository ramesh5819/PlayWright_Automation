import { Page } from 'playwright';

export class SearchPage {
  constructor(private page: Page) {}

  async navigate() {
    await this.page.goto('https://www.bbc.com/sport');
  }

  async search(term: string) {
    await this.page.click('button[data-testid="search-button"]'); // Adjust selector if needed
    await this.page.fill('input[type="search"]', term);
    await this.page.press('input[type="search"]', 'Enter');
    await this.page.waitForSelector('[data-testid="search-results"]');
  }

  async getResultsCount(): Promise<number> {
    const results = await this.page.$$('[data-testid="search-results"] article'); // Adjust selector if needed
    return results.length;
  }
}