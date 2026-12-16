import { test, expect } from '@playwright/test'
import { HomePage } from '../pages/home-page'
import { ProductPage } from '../pages/product-page'

test.describe('Product Details', () => {
    test('user can open a product from the catalog', async ({ page }) => {
        const homePage = new HomePage(page)
        const productPage = new ProductPage(page)
        let tileName: string
        let tilePrice: string

        await test.step('Open first product tile', async () => {
            await homePage.goto()
            tileName = (await homePage.productNames.first().textContent())!.trim()
            tilePrice = (await homePage.productPrices.first().textContent())!.trim()
            await homePage.productCards.first().click()
            await expect(page).toHaveURL(/\/product\//)
        })

        await test.step('Product details are displayed', async () => {
            await expect(productPage.productName).toHaveText(tileName, { timeout: 15000 })
            await expect(productPage.unitPrice).toHaveText(tilePrice.replace('$', ''))
            await expect(productPage.description).not.toBeEmpty()
            await expect(productPage.quantityInput).toHaveValue('1')
            await expect(productPage.addToCartButton).toBeVisible()
            await expect(productPage.addToFavoritesButton).toBeVisible()
        })
    })
})
