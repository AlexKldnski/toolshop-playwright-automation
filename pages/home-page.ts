import { Locator, Page } from '@playwright/test'
import { NavBar } from './nav-bar'

export class HomePage {
    readonly page: Page
    readonly navBar: NavBar

    readonly pageTitle: Locator
    readonly filtersPanel: Locator
    readonly parentCategoryFilters: Locator
    readonly productNames: Locator
    readonly searchInput: Locator
    readonly searchSubmitButton: Locator

    constructor(page: Page) {
        this.page = page
        this.navBar = new NavBar(page)

        this.pageTitle = page.locator('[data-test="page-title"]')
        this.filtersPanel = page.locator('#filters')
        this.parentCategoryFilters = this.filtersPanel.locator('input[data-test^="category-"]:not(ul *)')
        this.productNames = page.locator('[data-test="product-name"]')
        this.searchInput = page.locator('[data-test="search-query"]')
        this.searchSubmitButton = page.locator('[data-test="search-submit"]')
    }

    categoryFilter(name: string) {
        return this.filtersPanel.getByLabel(name, { exact: true })
    }

    async search(query: string) {
        await this.searchInput.fill(query)
        await this.searchSubmitButton.click()
    }

    async goto() {
        await this.page.goto('/')
        await this.productNames.first().waitFor()
    }
}
