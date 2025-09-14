// src/pages/HomePage.ts
import { Page } from 'playwright';

export class HomePage {
  constructor(private page: Page) {}

  async navigate() {
    await this.page.goto('https://example.com');
  }

  async getTitle() {
    return this.page.title();
  }
}