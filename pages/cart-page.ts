import { Locator, Page } from '@playwright/test'

export class CartPage {
    readonly page: Page
    private readonly root: Locator

    readonly cartRows: Locator
    readonly cartTotal: Locator
    readonly proceedButton: Locator
    readonly continueShoppingLink: Locator

    constructor(page: Page) {
        this.page = page
        this.root = page.locator('app-checkout')

        this.cartRows = this.root.locator('tbody tr')
        this.cartTotal = this.root.locator('[data-test="cart-total"]')
        this.proceedButton = this.root.locator('[data-test="proceed-1"]')
        this.continueShoppingLink = this.root.locator('[data-test="continue-shopping"]')
    }

    cartRow(productTitle: string) {
        return this.root.locator('tbody tr', { hasText: productTitle })
    }

    quantityInput(productTitle: string) {
        return this.cartRow(productTitle).locator('[data-test="product-quantity"]')
    }

    unitPrice(productTitle: string) {
        return this.cartRow(productTitle).locator('[data-test="product-price"]')
    }

    linePrice(productTitle: string) {
        return this.cartRow(productTitle).locator('[data-test="line-price"]')
    }

    async removeItem(productTitle: string) {
        await this.cartRow(productTitle).locator('a.btn-danger').click()
    }

    async goto() {
        await this.page.goto('/checkout')
    }
}
