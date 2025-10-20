// import { test, expect } from '@playwright/test';
import { MainPage } from '../pages/MainPage';
import { BlocksElements } from '../pages/BlocksElementsPage';
import { test, expect } from '../fixtures/fixtures';

test('Переход на страницу Elemtnts', async ({ mainPage, page }) => {
  const blocksElements = new BlocksElements(page);
  await mainPage.clickElement();
  await expect(page).toHaveURL('https://demoqa.com/elements');
});

test('Проверка названия боксов в разделе Elements', async ({ mainPage, page }) => {
  const blocksElements = new BlocksElements(page);
  await mainPage.clickElement();

  const expectedTextsBox = [
    'Text Box',
    'Check Box',
    'Radio Button',
    'Web Tables',
    'Buttons',
    'Links',
    'Broken Links - Images',
    'Upload and Download',
    'Dynamic Properties',
  ];

  // Используем метод с ожиданием количества блоков
  const actualTextsBox = await blocksElements.getBoxTextsWithWait();

  console.log('Ожидаемые тексты:', expectedTextsBox);
  console.log('Фактические тексты:', actualTextsBox);

  // Проверки
  expect(actualTextsBox).toHaveLength(9);
  expect(actualTextsBox).toEqual(expectedTextsBox);
});
