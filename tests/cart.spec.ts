import { test, expect } from '@playwright/test'
import { HomePage } from '../pages/home-page'
import { ProductPage } from '../pages/product-page'
import { CartPage } from '../pages/cart-page'

test.describe('Shopping Cart', () => {
    let productName: string
    let productPrice: string

    test.beforeEach(async ({ page }) => {
        const homePage = new HomePage(page)
        const productPage = new ProductPage(page)
        await homePage.goto()
        productName = (await homePage.productNames.first().textContent())!.trim()
        await homePage.productCards.first().click()
        productPrice = (await productPage.unitPrice.textContent())!.trim()
        await productPage.addToCartButton.click()
    })

    test('product is added to cart', async ({ page }) => {
        const homePage = new HomePage(page)
        const cartPage = new CartPage(page)

        await expect(homePage.navBar.cartQuantityBadge).toHaveText('1')
        await homePage.navBar.cartLink.click()

        await expect(cartPage.cartRow(productName)).toBeVisible()
        await expect(cartPage.quantityInput(productName)).toHaveValue('1')
        await expect(cartPage.unitPrice(productName)).toHaveText(`$${productPrice}`)
        await expect(cartPage.cartTotal).toBeVisible()
        await expect(cartPage.proceedButton).toBeEnabled()
    })

    test('quantity can be updated and totals recalculate', async ({ page }) => {
        const homePage = new HomePage(page)
        const cartPage = new CartPage(page)

        await homePage.navBar.cartLink.click()
        const expectedTotal = `$${(parseFloat(productPrice) * 3).toFixed(2)}`

        await cartPage.quantityInput(productName).fill('3')
        await cartPage.quantityInput(productName).press('Tab')

        await expect(async () => {
            await expect(cartPage.linePrice(productName)).toHaveText(expectedTotal)
            await expect(cartPage.cartTotal).toHaveText(expectedTotal)
            await expect(homePage.navBar.cartQuantityBadge).toHaveText('3')
        }).toPass()
    })

    test('product can be removed from cart', async ({ page }) => {
        const homePage = new HomePage(page)
        const cartPage = new CartPage(page)

        await homePage.navBar.cartLink.click()
        await cartPage.removeItem(productName)

        await expect(cartPage.cartRows).toHaveCount(0)
    })
})
