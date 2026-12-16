import { Locator, Page } from '@playwright/test'

export class ProductPage {
    readonly page: Page
    private readonly root: Locator

    readonly productName: Locator
    readonly unitPrice: Locator
    readonly description: Locator
    readonly specs: Locator
    readonly quantityInput: Locator
    readonly increaseQuantityButton: Locator
    readonly decreaseQuantityButton: Locator
    readonly addToCartButton: Locator
    readonly addToFavoritesButton: Locator
    readonly addToCompareButton: Locator

    constructor(page: Page) {
        this.page = page
        this.root = page.locator('app-detail')

        this.productName = this.root.locator('[data-test="product-name"]')
        this.unitPrice = this.root.locator('[data-test="unit-price"]')
        this.description = this.root.locator('[data-test="product-description"]')
        this.specs = this.root.locator('[data-test="product-specs"]')
        this.quantityInput = this.root.locator('[data-test="quantity"]')
        this.increaseQuantityButton = this.root.locator('[data-test="increase-quantity"]')
        this.decreaseQuantityButton = this.root.locator('[data-test="decrease-quantity"]')
        this.addToCartButton = this.root.locator('[data-test="add-to-cart"]')
        this.addToFavoritesButton = this.root.locator('[data-test="add-to-favorites"]')
        this.addToCompareButton = this.root.locator('[data-test="add-to-compare"]')
    }

    async setQuantity(quantity: number) {
        const current = Number(await this.quantityInput.inputValue())
        const step = Math.sign(quantity - current)
        const button = step > 0 ? this.increaseQuantityButton : this.decreaseQuantityButton
        for (let i = current; i !== quantity; i += step) {
            await button.click()
        }
    }
}
