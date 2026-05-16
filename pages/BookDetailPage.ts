import { Page, Locator } from '@playwright/test';

export class BookDetailPage {
    readonly page: Page;
    readonly title: Locator;
    readonly price: Locator;
    readonly addToBasketButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.title = page.locator('.product_main h1');
        this.price = page.locator('.price_color').first();
        this.addToBasketButton = page.getByRole('button', { name: 'Add to basket' });
    }

    async getTitle(): Promise<string> {
        return await this.title.innerText();
    }

    async getPrice(): Promise<string> {
        return await this.price.innerText();
    }

    async addToBasket() {
        await this.addToBasketButton.click();
    }
}