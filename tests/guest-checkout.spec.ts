import { test, expect } from '@playwright/test'
import { HomePage } from '../pages/home-page'
import { ProductPage } from '../pages/product-page'
import { CartPage } from '../pages/cart-page'
import { CheckoutPage } from '../pages/checkout-page'

test.describe('Guest Checkout', () => {
    test('guest can complete checkout without an account', { tag: '@smoke' }, async ({ page }) => {
        const homePage = new HomePage(page)
        const productPage = new ProductPage(page)
        const cartPage = new CartPage(page)
        const checkoutPage = new CheckoutPage(page)
        const guestEmail = `guest-${Date.now()}@example.com`

        await test.step('Add product to cart', async () => {
            await homePage.goto()
            await homePage.productCards.first().click()
            await productPage.addToCartButton.click()
            await expect(homePage.navBar.cartQuantityBadge).toHaveText('1')
        })

        await test.step('Review cart', async () => {
            await homePage.navBar.cartLink.click()
            await expect(cartPage.cartRows.first()).toBeVisible()
            await cartPage.proceedButton.click()
        })

        await test.step('Continue as guest', async () => {
            await checkoutPage.continueAsGuest({
                email: guestEmail,
                firstName: 'Guest',
                lastName: 'Tester'
            })
            await expect(checkoutPage.guestSummary).toContainText(`Continuing as guest: Guest Tester (${guestEmail})`)
            await checkoutPage.proceedGuestButton.click()
        })

        await test.step('Fill billing address', async () => {
            await expect(checkoutPage.addressHeading).toBeVisible()
            await checkoutPage.fillBillingAddress({
                country: 'United States of America (the)',
                postalCode: '10001',
                houseNumber: '42',
                street: 'Test street 98',
                city: 'Vienna',
                state: 'New York'
            })
            await checkoutPage.proceedToPaymentButton.click()
        })

        await test.step('Pay by credit card', async () => {
            await checkoutPage.payWithCreditCard({
                number: '1111-1111-1111-1111',
                expirationDate: '12/2030',
                cvv: '123',
                holderName: 'Guest Tester'
            })
            await expect(checkoutPage.paymentSuccessMessage).toHaveText('Payment was successful')
            await checkoutPage.finishButton.click()
        })

        await test.step('Order confirmation shows invoice number', async () => {
            await expect(checkoutPage.orderConfirmation).toContainText('Thanks for your order')
            await expect(checkoutPage.invoiceNumber).toHaveText(/^INV-\d+$/)
        })
    })
})
