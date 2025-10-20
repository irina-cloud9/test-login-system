import { Page, Locator, expect } from '@playwright/test';

export class BlocksElements {
  private readonly page: Page;
  readonly blockElementBox: Locator;

  constructor(page: Page) {
    this.page = page;
    this.blockElementBox = page.locator('.show span');
  }

  readonly locators = {
    blocksElements: {
      textBox: '//*[@id="item-0"]',
      checkBox: '//*[@id="item-1"]',
      radioButton: '//*[@id="item-2"]',
      webTables: '//*[@id="item-3"]',
      buttons: '//*[@id="item-4"]',
      links: '//*[@id="item-5"]',
      brokerLinksImages: '//*[@id="item-6"]',
      uploadAndDownload: '//*[@id="item-7"]',
      dynamicProperties: '//*[@id="item-8"]',
    },
  };

  //Получение названия боксов в разделе Elements
  async getBoxTextsWithWait(): Promise<string[]> {
    await expect(this.blockElementBox).toHaveCount(9);
    const textBoxElement = await this.blockElementBox.allTextContents();
    return textBoxElement.map((text) => text.trim());
  }

  //Кликнуть на кнопку "Text Box"
  async clickTextBox() {
    await this.page.click(this.locators.blocksElements.textBox);
  }
}
