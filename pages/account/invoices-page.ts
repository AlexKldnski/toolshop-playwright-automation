import { Locator, Page } from '@playwright/test'

export class InvoicesPage {
    readonly page: Page

    readonly pageTitle: Locator
    readonly invoiceRows: Locator
    readonly invoiceNumbers: Locator

    constructor(page: Page) {
        this.page = page

        this.pageTitle = page.locator('[data-test="page-title"]')
        this.invoiceRows = page.locator('tbody tr')
        this.invoiceNumbers = this.invoiceRows.locator('td:first-child')
    }

    async goto() {
        await this.page.goto('/account/invoices')
    }
}
