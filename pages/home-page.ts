import { Locator, Page } from '@playwright/test'
import { NavBar } from './nav-bar'

type SortOption = 'name,asc' | 'name,desc' | 'price,asc' | 'price,desc' | 'co2_rating,asc' | 'co2_rating,desc'

export class HomePage {
    readonly page: Page
    readonly navBar: NavBar

    readonly pageTitle: Locator
    readonly filtersPanel: Locator
    readonly parentCategoryFilters: Locator
    readonly productCards: Locator
    readonly productNames: Locator
    readonly productPrices: Locator
    readonly co2RatingLetters: Locator
    readonly searchInput: Locator
    readonly searchSubmitButton: Locator
    readonly sortSelect: Locator
    readonly ecoFriendlyFilter: Locator
    readonly paginationPrev: Locator
    readonly paginationNext: Locator
    readonly activePageItem: Locator

    constructor(page: Page) {
        this.page = page
        this.navBar = new NavBar(page)

        this.pageTitle = page.locator('[data-test="page-title"]')
        this.filtersPanel = page.locator('#filters')
        this.parentCategoryFilters = this.filtersPanel.locator('input[data-test^="category-"]:not(ul *)')
        this.productCards = page.locator('a[data-test^="product-"]')
        this.productNames = page.locator('[data-test="product-name"]')
        this.productPrices = page.locator('[data-test="product-price"]')
        this.co2RatingLetters = page.locator('[data-test="co2-rating-badge"] .co2-letter.active')
        this.searchInput = page.locator('[data-test="search-query"]')
        this.searchSubmitButton = page.locator('[data-test="search-submit"]')
        this.sortSelect = page.locator('[data-test="sort"]')
        this.ecoFriendlyFilter = page.locator('[data-test="eco-friendly-filter"]')
        this.paginationPrev = page.locator('[data-test="pagination-prev"]')
        this.paginationNext = page.locator('[data-test="pagination-next"]')
        this.activePageItem = page.locator('app-pagination .page-item.active')
    }

    categoryFilter(name: string) {
        return this.filtersPanel.getByLabel(name, { exact: true })
    }

    brandFilter(name: string) {
        return this.filtersPanel.getByLabel(name, { exact: true })
    }

    async goToPage(pageNumber: number) {
        await this.page.locator(`app-pagination button[aria-label="Page-${pageNumber}"]`).click()
    }

    async sortBy(option: SortOption) {
        await this.sortSelect.selectOption(option)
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
