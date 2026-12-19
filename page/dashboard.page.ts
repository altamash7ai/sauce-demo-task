import { type Page, type Locator, expect } from '@playwright/test';

export class DashboardPage {

    readonly page: Page;
    readonly pageheading: Locator;

    constructor (page: Page) {
        this.page = page;
        this.pageheading = this.page.locator('.app-logo');
    }

    // Methods
    async verifyPageHeading (expectedHeading: string) {
        await expect(this.pageheading).toHaveText(expectedHeading);
    }

}