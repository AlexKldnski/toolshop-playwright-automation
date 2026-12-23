import { Locator, Page } from '@playwright/test'

export class MessagesPage {
    readonly page: Page
    private readonly root: Locator

    readonly pageTitle: Locator
    readonly emptyState: Locator
    readonly messageRows: Locator

    constructor(page: Page) {
        this.page = page
        this.root = page.locator('app-messages')

        this.pageTitle = this.root.locator('[data-test="page-title"]')
        this.emptyState = this.root.getByText('There are no messages yet')
        this.messageRows = this.root.locator('tbody tr')
    }

    async openMessage(row: Locator) {
        await row.getByRole('link', { name: 'Details' }).click()
    }
}
