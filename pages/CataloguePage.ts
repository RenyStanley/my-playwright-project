import { Page, Locator } from '@playwright/test';

export class CataloguePage {
    readonly page: Page;

    // Locators stored as properties — defined once, used anywhere in this class
    readonly genreList: Locator;
    readonly bookTitles: Locator;
    readonly nextButton: Locator;

    constructor(page: Page) {
        this.page = page;
        // Locators are assigned in the constructor so they're ready immediately
        this.genreList = page.locator('.side_categories ul li');
        this.bookTitles = page.locator('article.product_pod h3 a');
        this.nextButton = page.getByRole('link', { name: 'next' });
    }

    async goto() {
        await this.page.goto('http://books.toscrape.com');
    }

    async clickGenre(genreName: string) {
        await this.genreList.getByText(genreName, { exact: false }).click();
        await this.page.waitForLoadState('networkidle');
    }

    async getBookCount(): Promise<number> {
        return await this.bookTitles.count();
    }

    async clickFirstBook(): Promise<string> {
        const title = await this.bookTitles.first().getAttribute('title') ?? '';
        await this.bookTitles.first().click();
        return title;
    }

    async goToNextPage() {
        await this.nextButton.click();
    }

    async isNextButtonVisible(): Promise<boolean> {
        return await this.nextButton.isVisible();
    }
}