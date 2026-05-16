import { test, expect } from '@playwright/test';
test('tracks which API calls are made', async ({ page }) => {

  // Listen to responses as they happen
  page.on('response', response => {
    console.log(response.status(), response.url());
  });

  await page.goto('http://books.toscrape.com');

  // Run your assertions as normal
  await expect(page.getByRole('article')).toHaveCount(20);
});