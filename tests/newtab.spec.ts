import { test, expect } from '@playwright/test';

test('can open new tab and interact with it', async ({ page, context }) => {

  await page.goto('file:///C:/my-playwright-project/test-newtab.html');
  await expect(page.getByRole('heading', { name: 'Main Page' })).toBeVisible();

  // Promise.all — listener and click start simultaneously
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.getByRole('link', { name: 'Open Bookshop in new tab' }).click()
  ]);

  await newPage.waitForLoadState();
  await expect(newPage).toHaveURL(/books.toscrape.com/);
  await expect(page.getByRole('heading', { name: 'Main Page' })).toBeVisible();
});