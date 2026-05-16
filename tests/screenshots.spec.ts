import { test, expect } from '@playwright/test';
test('takes a screenshot of the homepage', async ({ page }) => {
  await page.goto('http://books.toscrape.com');
  await page.screenshot({ path: 'screenshots/homepage.png', fullPage: true });
  await expect(page.getByRole('heading',
    { name: 'All products' })).toBeVisible();
});

test('takes a screenshot of a single element', async ({ page }) => {
  await page.goto('http://books.toscrape.com');
    await page.getByRole('article').first().screenshot({ path: 'screenshots/first_book.png' });
    await expect(page.getByRole('article').first()).toBeVisible();
});

test('this test fails — screenshot saved automatically', async ({ page }) => {
  await page.goto('http://books.toscrape.com');

  // This will fail — intentionally
  await expect(page.getByRole('heading',
    { name: 'This heading does not exist' })).toBeVisible();
});
