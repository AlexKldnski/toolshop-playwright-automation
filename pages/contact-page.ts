import { Locator, Page } from '@playwright/test'

type ContactSubject = 'Customer service' | 'Webmaster' | 'Return' | 'Payments' | 'Warranty' | 'Status of my order'

interface CustomerMessage {
    subject: ContactSubject
    message: string
}

interface ContactMessage extends CustomerMessage {
    firstName: string
    lastName: string
    email: string
}

export class ContactPage {
    readonly page: Page
    private readonly root: Locator

    readonly heading: Locator
    readonly signedInGreeting: Locator
    readonly firstNameInput: Locator
    readonly lastNameInput: Locator
    readonly emailInput: Locator
    readonly subjectSelect: Locator
    readonly messageInput: Locator
    readonly attachmentInput: Locator
    readonly sendButton: Locator
    readonly successAlert: Locator

    constructor(page: Page) {
        this.page = page
        this.root = page.locator('app-contact')

        this.heading = this.root.getByRole('heading', { name: 'Contact' })
        this.signedInGreeting = this.root.getByText('please fill out this form to submit your message')
        this.firstNameInput = this.root.locator('[data-test="first-name"]')
        this.lastNameInput = this.root.locator('[data-test="last-name"]')
        this.emailInput = this.root.locator('[data-test="email"]')
        this.subjectSelect = this.root.locator('[data-test="subject"]')
        this.messageInput = this.root.locator('[data-test="message"]')
        this.attachmentInput = this.root.locator('[data-test="attachment"]')
        this.sendButton = this.root.locator('[data-test="contact-submit"]')
        this.successAlert = this.root.getByRole('alert')
    }

    async sendMessage(message: ContactMessage) {
        await this.firstNameInput.fill(message.firstName)
        await this.lastNameInput.fill(message.lastName)
        await this.emailInput.fill(message.email)
        await this.sendMessageAsCustomer(message)
    }

    // Signed-in customers only get the subject and message fields
    async sendMessageAsCustomer(message: CustomerMessage) {
        await this.subjectSelect.selectOption({ label: message.subject })
        await this.messageInput.fill(message.message)
        await this.sendButton.click()
    }

    async goto() {
        await this.page.goto('/contact')
        await this.sendButton.waitFor()
    }
}
