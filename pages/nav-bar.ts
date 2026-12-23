import { Locator, Page } from '@playwright/test'

type Category = 'hand-tools' | 'power-tools' | 'other' | 'special-tools' | 'rentals'
type Language = 'de' | 'el' | 'en' | 'es' | 'fr' | 'nl' | 'tr'

export class NavBar {
    private readonly root: Locator

    readonly homeLink: Locator
    readonly categoriesDropdown: Locator
    readonly contactLink: Locator
    readonly signInLink: Locator
    readonly registerLink: Locator
    readonly userMenuDropdown: Locator
    readonly myAccountLink: Locator
    readonly myFavoritesLink: Locator
    readonly myProfileLink: Locator
    readonly myInvoicesLink: Locator
    readonly myMessagesLink: Locator
    readonly signOutLink: Locator
    readonly cartLink: Locator
    readonly cartQuantityBadge: Locator
    readonly languageDropdown: Locator

    constructor(page: Page) {
        this.root = page.locator('app-header')

        this.homeLink = this.root.locator('[data-test="nav-home"]')
        this.categoriesDropdown = this.root.locator('[data-test="nav-categories"]')
        this.contactLink = this.root.locator('[data-test="nav-contact"]')
        this.signInLink = this.root.locator('[data-test="nav-sign-in"]')
        this.registerLink = this.root.locator('[data-test="nav-register"]')
        this.userMenuDropdown = this.root.locator('[data-test="nav-menu"]')
        this.myAccountLink = this.root.locator('[data-test="nav-my-account"]')
        this.myFavoritesLink = this.root.locator('[data-test="nav-my-favorites"]')
        this.myProfileLink = this.root.locator('[data-test="nav-my-profile"]')
        this.myInvoicesLink = this.root.locator('[data-test="nav-my-invoices"]')
        this.myMessagesLink = this.root.locator('[data-test="nav-my-messages"]')
        this.signOutLink = this.root.locator('[data-test="nav-sign-out"]')
        this.cartLink = this.root.locator('[data-test="nav-cart"]')
        this.cartQuantityBadge = this.root.locator('[data-test="cart-quantity"]')
        this.languageDropdown = this.root.locator('[data-test="language-select"]')
    }

    async openCategory(category: Category) {
        await this.categoriesDropdown.click()
        await this.root.locator(`[data-test="nav-${category}"]`).click()
    }

    async selectLanguage(language: Language) {
        await this.languageDropdown.click()
        await this.root.locator(`[data-test="lang-${language}"]`).click()
    }

    async openMyMessages() {
        await this.userMenuDropdown.click()
        await this.myMessagesLink.click()
    }

    async signOut() {
        await this.userMenuDropdown.click()
        await this.signOutLink.click()
    }
}
