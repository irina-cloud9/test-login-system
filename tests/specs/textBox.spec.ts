import { TextBox } from '../pages/TextBox';
import { test, expect } from '../fixtures/fixtures';
import { BlocksElements } from '../pages/BlocksElements';

test('Заполнение формы "Text Box"', async ({ mainPage, page }) => {
  const textBox = new TextBox(page);
  const blocksElements = new BlocksElements(page);

  await mainPage.clickElement();
  await blocksElements.clickTextBox();

  const enteredData = {
    fullName: await textBox.fillFullName(),
    email: await textBox.fillEmail(),
    currentAddress: await textBox.fillCurrentAddress(),
    permanentAddress: await textBox.fillPermanentAddress(),
  };
});

test('Проверка соответствия введенных данных и результатов формы', async ({ mainPage, page }) => {
  const textBox = new TextBox(page);
  const blocksElements = new BlocksElements(page);

  await mainPage.clickElement();
  await blocksElements.clickTextBox();

  const enteredData = {
    fullName: await textBox.fillFullName(),
    email: await textBox.fillEmail(),
    currentAddress: await textBox.fillCurrentAddress(),
    permanentAddress: await textBox.fillPermanentAddress(),
  };

  console.log('Введенные данные:', enteredData);

  await textBox.clickSubmit();

  const results = await textBox.getAllResults();

  console.log('Полученные результаты:', results);

  // Используем trim() для удаления лишних пробелов
  expect(results.name.trim()).toBe(`Name:${enteredData.fullName}`);
  expect(results.email.trim()).toBe(`Email:${enteredData.email}`);
  expect(results.currentAddress.trim()).toBe(`Current Address :${enteredData.currentAddress}`);
  expect(results.permanentAddress.trim()).toBe(
    `Permananet Address :${enteredData.permanentAddress}`,
  );
});
