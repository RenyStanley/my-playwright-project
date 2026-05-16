import {test, expect} from '@playwright/test';
test('bookshop page has correct title', async ({page}) => {
    await page.goto('http://books.toscrape.com');
    await expect(page).toHaveTitle('All products | Books to Scrape - Sandbox');

});

test('can see books on the homepage', async ({page}) => {
    await page.goto('http://books.toscrape.com');
    await expect(page.getByRole('article')).toHaveCount(20);
});

test('can click on a book', async ({page}) => {
    await page.goto('http://books.toscrape.com');
    await page.getByRole('link', { name: 'A Light in the Attic' }).click();
    await expect(page.getByRole('heading', { name: 'A Light in the Attic' })).toBeVisible();
});

test('first book title is visible', async ({ page }) => {
  await page.goto('http://books.toscrape.com');
  // Find by text — unique enough on this page
  await expect(page.getByText(/A Light in the/i)).toBeVisible();
});

test('navigate to Mystery category', async ({ page }) => {
  await page.goto('http://books.toscrape.com');
  // Find a link by its name
  await page.getByRole('link', { name: 'Mystery' }).click();
  await expect(page.getByRole('heading', { name: 'Mystery' })).toBeVisible();
});

test('first book uses css locator', async ({ page }) => {
  await page.goto('http://books.toscrape.com');
  // CSS locator — targets the product_pod class
  const firstBook = page.locator('.product_pod').first();
  await expect(firstBook).toBeVisible();
});

test('page fully loads before counting books', async ({ page }) => {
  await page.goto('http://books.toscrape.com');
  await page.getByRole('link', { name: 'Mystery' }).click();
});

test('navigate to category and wait for new page', async ({ page }) => {
  await page.goto('http://books.toscrape.com');
  await page.getByRole('link', { name: 'Mystery' }).click();
  await page.waitForURL('**/mystery/**');
  await expect(page.getByRole('heading', { name: 'Mystery' })).toBeVisible();
});

test('clicking a book waits for detail page', async ({ page }) => {
  await page.goto('http://books.toscrape.com');
  await page.getByRole('link', { name: 'A Light in the Attic' }).click();

  // Playwright auto-waits — no manual wait needed here
  await expect(page.getByRole('heading', { name: 'A Light in the Attic' })).toBeVisible();
});