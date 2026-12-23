import { randomUUID } from 'node:crypto'
import { test, expect } from '@playwright/test'
import { HomePage } from '../pages/home-page'
import { LoginPage } from '../pages/login-page'
import { AccountRegistrationPage } from '../pages/account-registration-page'
import { ContactPage } from '../pages/contact-page'
import { MessagesPage } from '../pages/account/messages-page'
import { MessageDetailPage } from '../pages/account/message-detail-page'

test.describe('My Messages', () => {
    // A new account per test guarantees an empty inbox and keeps the shared demo account out of it.
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page)
        const registrationPage = new AccountRegistrationPage(page)
        const email = `test-${randomUUID()}@example.com`
        const password = 'Welc@me@T00lsSh0p'

        await test.step('Register and sign in as a new customer', async () => {
            await registrationPage.goto()
            await registrationPage.register({
                firstName: 'John',
                lastName: 'Doe',
                dob: '1990-01-15',
                country: 'US',
                postalCode: '90210',
                houseNumber: '42',
                street: 'Main Street',
                city: 'Beverly Hills',
                state: 'California',
                phone: '5551234567',
                email,
                password
            })
            await expect(page).toHaveURL(/\/auth\/login/)
            await loginPage.login(email, password)
            await expect(page).toHaveURL(/\/account/)
        })
    })

    test('new customer has no messages', async ({ page }) => {
        const homePage = new HomePage(page)
        const messagesPage = new MessagesPage(page)

        await homePage.navBar.openMyMessages()

        await expect(messagesPage.pageTitle).toHaveText('Messages')
        await expect(messagesPage.emptyState).toBeVisible()
        await expect(messagesPage.messageRows).toHaveCount(0)
    })

    test('customer can see a submitted message', async ({ page }) => {
        const homePage = new HomePage(page)
        const contactPage = new ContactPage(page)
        const messagesPage = new MessagesPage(page)
        const messageDetailPage = new MessageDetailPage(page)
        const message = 'My cordless drill stopped working, please tell me how to claim the warranty.'

        await test.step('Send a message through the contact form', async () => {
            await homePage.navBar.contactLink.click()
            await expect(contactPage.signedInGreeting).toContainText('Hello John Doe')
            await contactPage.sendMessageAsCustomer({ subject: 'Warranty', message })
            await expect(contactPage.successAlert).toHaveText('Thanks for your message! We will contact you shortly.')
        })

        await test.step('Message is listed as new', async () => {
            await homePage.navBar.openMyMessages()
            await expect(messagesPage.messageRows).toHaveCount(1)
            await expect(messagesPage.messageRows).toContainText('warranty')
            await expect(messagesPage.messageRows).toContainText('My cordless drill stopped working')
            await expect(messagesPage.messageRows).toContainText('NEW')
        })

        await test.step('Message details show the full text', async () => {
            await messagesPage.openMessage(messagesPage.messageRows.first())
            await expect(messageDetailPage.messageHeader).toContainText('John Doe | Subject: warranty')
            await expect(messageDetailPage.messageText).toHaveText(message)
            await expect(messageDetailPage.replyTexts).toHaveCount(0)
        })
    })

    test('customer can reply to a message', async ({ page }) => {
        const homePage = new HomePage(page)
        const contactPage = new ContactPage(page)
        const messagesPage = new MessagesPage(page)
        const messageDetailPage = new MessageDetailPage(page)
        const message = 'I would like to return the pliers I ordered, please send me the instructions.'
        const reply = 'The pliers are unused and still in the original packaging.'

        await test.step('Send a message and open it', async () => {
            await homePage.navBar.contactLink.click()
            await contactPage.sendMessageAsCustomer({ subject: 'Return', message })
            await expect(contactPage.successAlert).toBeVisible()
            await homePage.navBar.openMyMessages()
            await messagesPage.openMessage(messagesPage.messageRows.first())
            await expect(messageDetailPage.messageText).toHaveText(message)
        })

        await test.step('Reply is added to the message', async () => {
            await messageDetailPage.reply(reply)
            await expect(messageDetailPage.replyTexts).toHaveText([reply])
            await expect(messageDetailPage.messageHeader).toContainText('IN_PROGRESS')
        })

        await test.step('Message is listed as in progress', async () => {
            await messageDetailPage.backLink.click()
            await expect(messagesPage.messageRows).toHaveCount(1)
            await expect(messagesPage.messageRows).toContainText('IN_PROGRESS')
        })
    })
})
