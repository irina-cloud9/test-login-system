import { Page, Locator, expect } from '@playwright/test';
import Chance from 'chance';

export class TextBox {
  private readonly page: Page;
  private chance: Chance.Chance;

  constructor(page: Page) {
    this.page = page;
    this.chance = new Chance();
  }

  readonly locators = {
    textBoxElements: {
      fullName: '#userName-wrapper .mr-sm-2',
      email: '#userEmail-wrapper .mr-sm-2',
      currentAddress: '#currentAddress-wrapper #currentAddress',
      permanentAddress: '#permanentAddress-wrapper #permanentAddress',
      buttonSubmit: '#submit',
    },
    results: {
      output: '#output #output',
      name: '#output #name',
      email: '#output #email',
      currentAddress: '#output #currentAddress',
      permanentAddress: '#output #permanentAddress',
    },
  };

  //Автоматическое заполнение поля 'Full Name' случайным именем
  async fillFullName(fullName: string = this.chance.name()): Promise<string> {
    await this.page.locator(this.locators.textBoxElements.fullName).fill(fullName);
    return fullName;
  }

  //Автоматическое заполнение поля 'Email' случайным Email
  async fillEmail(email: string = this.chance.email({ domain: 'example.com' })): Promise<string> {
    await this.page.locator(this.locators.textBoxElements.email).fill(email);
    return email;
  }

  //Автоматическое заполнение поля 'Current Address'
  async fillCurrentAddress(address: string = this.chance.address()): Promise<string> {
    await this.page.locator(this.locators.textBoxElements.currentAddress).fill(address);
    return address;
  }

  //Автоматическое заполнение поля 'Permanent Address'
  async fillPermanentAddress(address: string = this.chance.address()): Promise<string> {
    await this.page.locator(this.locators.textBoxElements.permanentAddress).fill(address);
    return address;
  }

  //Нажать на кнопку 'Submit'
  async clickSubmit() {
    await this.page.locator(this.locators.textBoxElements.buttonSubmit).click();
  }

  //Получение введенных результатов в поля блока Text Box
  async getAllResults(): Promise<{
    name: string;
    email: string;
    currentAddress: string;
    permanentAddress: string;
  }> {
    return {
      name: await this.getNameResult(),
      email: await this.getEmailResult(),
      currentAddress: await this.getCurrentAddressResult(),
      permanentAddress: await this.getPermanentAddressResult(),
    };
  }

  // Методы для получения результатов
  async getNameResult(): Promise<string> {
    return (await this.page.locator(this.locators.results.name).textContent()) || '';
  }

  async getEmailResult(): Promise<string> {
    return (await this.page.locator(this.locators.results.email).textContent()) || '';
  }

  async getCurrentAddressResult(): Promise<string> {
    return (await this.page.locator(this.locators.results.currentAddress).textContent()) || '';
  }

  async getPermanentAddressResult(): Promise<string> {
    return (await this.page.locator(this.locators.results.permanentAddress).textContent()) || '';
  }
}
