import { Locator, Page } from '@playwright/test'

export class MessageDetailPage {
    readonly page: Page
    private readonly root: Locator

    readonly messageHeader: Locator
    readonly messageText: Locator
    readonly replyTexts: Locator
    readonly replyInput: Locator
    readonly replyButton: Locator
    readonly backLink: Locator

    constructor(page: Page) {
        this.page = page
        this.root = page.locator('app-message-detail')

        this.messageHeader = this.root.locator('.card.bg-secondary .card-header')
        this.messageText = this.root.locator('.card.bg-secondary .card-text')
        this.replyTexts = this.root.locator('.card.bg-light .card-text')
        this.replyInput = this.root.locator('[data-test="message"]')
        this.replyButton = this.root.locator('[data-test="reply-submit"]')
        this.backLink = this.root.locator('[data-test="back"]')
    }

    async reply(text: string) {
        await this.replyInput.fill(text)
        await this.replyButton.click()
    }
}
