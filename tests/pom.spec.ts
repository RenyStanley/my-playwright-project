import { test, expect } from '@playwright/test';
import { CataloguePage } from '../pages/CataloguePage';
import { BookDetailPage } from '../pages/BookDetailPage';

test.describe('Bookshop catalogue — using Page Object Model', () => {

    test('home page loads and shows books', async ({ page }) => {
        const catalogue = new CataloguePage(page);

        await catalogue.goto();

        const count = await catalogue.getBookCount();
        expect(count).toBe(20);
    });

    test('filtering by Mystery genre shows fewer books', async ({ page }) => {
        const catalogue = new CataloguePage(page);

        await catalogue.goto();
        await catalogue.clickGenre('Mystery');
        const count = await catalogue.getBookCount();
        expect(count).toBeGreaterThan(0);
        expect(count).toBeLessThanOrEqual(20);
    });

    test('clicking first book navigates to its detail page', async ({ page }) => {
        const catalogue = new CataloguePage(page);

        await catalogue.goto();
        const title = await catalogue.clickFirstBook();

        await expect(page).toHaveURL(/catalogue/);
        expect(title.length).toBeGreaterThan(0);
    });

    test('next page button is visible on first page', async ({ page }) => {
        const catalogue = new CataloguePage(page);

        await catalogue.goto();

        const hasNext = await catalogue.isNextButtonVisible();
        expect(hasNext).toBe(true);
    });

    test('navigating from catalogue to book detail page works', async ({ page }) => {
    const catalogue = new CataloguePage(page);
    const detail = new BookDetailPage(page);

    await catalogue.goto();
    await catalogue.clickFirstBook();

    const title = await detail.getTitle();
    const price = await detail.getPrice();

    expect(title.length).toBeGreaterThan(0);
    expect(price).toMatch(/£/);
});

});