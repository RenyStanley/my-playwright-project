import { test, expect } from '@playwright/test';

test('can interact with iframe input field', async ({ page }) => {

  // Simpler way to load local file — no path import needed
  await page.goto('file:///C:/my-playwright-project/test-iframe.html');

  // Assert the main page heading is visible
  await expect(page.getByRole('heading', { name: 'Main Page' })).toBeVisible();

  // Step inside the iframe
  const iframe = page.frameLocator('#my-iframe');

  // Assert heading inside iframe is visible
  await expect(iframe.getByRole('heading', { name: 'Inside the iframe' })).toBeVisible();

  // Fill in the input inside the iframe
  await iframe.getByPlaceholder('Enter your name').fill('Playwright Student');

  // Click the button inside the iframe
  await iframe.getByRole('button', { name: 'Submit' }).click();

  // Assert the result appeared inside the iframe
  await expect(iframe.locator('#result'))
    .toHaveText('Hello Playwright Student!');
});