import { test, expect } from '@playwright/test';
test('mock API returns our own data instead of real data', async ({ page }) => {

  // Step 1 — set up the intercept BEFORE navigating
  // Any request to a URL containing /todos/1 gets intercepted
  await page.route('**/todos/1', async route => {

    // Step 2 — instead of hitting the real API, return this fake response
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        userId: 1,
        id: 1,
        title: 'Learn Playwright',   // ← our fake title, not "delectus aut autem"
        completed: true              // ← we changed this to true
      })
    });
  });

  // Step 3 — navigate to the page
  // Playwright intercepts the request — real API never gets called
  await page.goto('https://jsonplaceholder.typicode.com/todos/1');

  // Step 4 — assert our MOCKED data appears, not the real API data
  await expect(page.getByText('Learn Playwright')).toBeVisible();
  await expect(page.getByText('true')).toBeVisible();
});