import { test, expect } from '@playwright/test'
import { HomePage } from '../pages/home-page'
import { ContactPage } from '../pages/contact-page'

test.describe('Contact', () => {
    test('guest can submit the contact form', { tag: '@smoke' }, async ({ page }) => {
        const homePage = new HomePage(page)
        const contactPage = new ContactPage(page)

        await test.step('Open contact page', async () => {
            await homePage.goto()
            await homePage.navBar.contactLink.click()
            await expect(page).toHaveURL(/\/contact/)
            await expect(contactPage.heading).toBeVisible()
        })

        await test.step('Fill and send the form', async () => {
            await contactPage.sendMessage({
                firstName: 'Guest',
                lastName: 'Tester',
                email: `guest-${Date.now()}@example.com`,
                subject: 'Customer service',
                message: 'This is a test message submitted through the contact form by an automated test.'
            })
        })

        await test.step('Success message is shown', async () => {
            await expect(contactPage.successAlert).toHaveText('Thanks for your message! We will contact you shortly.')
        })
    })
})
