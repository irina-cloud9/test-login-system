import { test, expect } from '../fixtures/fixtures';

test('Проверка названия блоков', async ({ mainPage }) => {
  // const demoPage = new DemoPage(page);

  const expectedTexts = [
    'Elements',
    'Forms',
    'Alerts, Frame & Windows',
    'Widgets',
    'Interactions',
    'Book Store Application',
  ];

  // Используем метод с ожиданием количества блоков
  const actualTexts = await mainPage.getBlockTextsWithWait();

  console.log('Ожидаемые тексты:', expectedTexts);
  console.log('Фактические тексты:', actualTexts);

  // Проверки
  expect(actualTexts).toHaveLength(6);
  expect(actualTexts).toEqual(expectedTexts);
});

test('Переход на страницу элемента', async ({ mainPage, page }) => {
  await mainPage.clickElement();
  await expect(page).toHaveURL('https://demoqa.com/elements');
});
