import { Page, Locator, expect } from '@playwright/test';

export class MainPage {
  private readonly page: Page;
  readonly blockTitles: Locator;

  constructor(page: Page) {
    this.page = page;
    this.blockTitles = page.locator('.card-body h5');
  }

  readonly locators = {
    blocks: {
      elements: '//h5[text()="Elements"]',
      forms: '//h5[text()="Forms"]',
      alerts: '//h5[text()="Alerts, Frame & Windows"]',
      widgets: '//h5[text()="Widgets"]',
      interactions: '//h5[text()="Interactions"]',
      bookStoreApplication: '//h5[text()="Book Store Application"]',
    },
  };

  // Открытие страницы проекта
  async open() {
    await this.page.goto('https://demoqa.com/', {
      waitUntil: 'domcontentloaded',
      timeout: 30000,
    });
  }

  // Получение названия блоков и перемещение их в массив - на главной странице
  async getBlockTextsWithWait(): Promise<string[]> {
    // Ждем пока все блоки загрузятся
    await expect(this.blockTitles).toHaveCount(6);

    const texts = await this.blockTitles.allTextContents();
    return texts.map((text) => text.trim());
  }

  ///ELEMENTS

  //Кликнуть на Elements
  async clickElement() {
    await this.page.click(this.locators.blocks.elements);
  }
}
