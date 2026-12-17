import { test, expect } from '@playwright/test'
import { HomePage } from '../pages/home-page'
import { LoginPage } from '../pages/login-page'
import { ProductPage } from '../pages/product-page'
import { CartPage } from '../pages/cart-page'
import { CheckoutPage } from '../pages/checkout-page'
import { InvoicesPage } from '../pages/account/invoices-page'

test.describe('Checkout', () => {
    test('customer can complete checkout and see the invoice under My Account', { tag: '@smoke' }, async ({ page }) => {
        const homePage = new HomePage(page)
        const loginPage = new LoginPage(page)
        const productPage = new ProductPage(page)
        const cartPage = new CartPage(page)
        const checkoutPage = new CheckoutPage(page)
        const invoicesPage = new InvoicesPage(page)

        await test.step('Sign in', async () => {
            await loginPage.goto()
            await loginPage.login('customer@practicesoftwaretesting.com', 'welcome01')
            await expect(page).toHaveURL(/\/account/)
        })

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

        await test.step('Confirm signed-in customer', async () => {
            await expect(checkoutPage.signedInMessage).toContainText('already logged in')
            await checkoutPage.proceedToAddressButton.click()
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
                holderName: 'Jane Doe'
            })
            await expect(checkoutPage.paymentSuccessMessage).toHaveText('Payment was successful')
            await checkoutPage.finishButton.click()
        })

        let invoiceNumber: string

        await test.step('Order confirmation shows invoice number', async () => {
            await expect(checkoutPage.orderConfirmation).toContainText('Thanks for your order')
            await expect(checkoutPage.invoiceNumber).toHaveText(/^INV-\d+$/)
            invoiceNumber = (await checkoutPage.invoiceNumber.textContent())!.trim()
        })

        await test.step('Invoice is listed first under My Account - Invoices', async () => {
            await homePage.navBar.userMenuDropdown.click()
            await homePage.navBar.myInvoicesLink.click()
            await expect(invoicesPage.pageTitle).toHaveText('Invoices')
            await expect(invoicesPage.invoiceNumbers.first()).toHaveText(invoiceNumber)
        })
    })
})
