import { Page } from '@playwright/test'
import { NavBar } from './nav-bar'

export class HomePage {
    readonly page: Page
    readonly navBar: NavBar

    constructor(page: Page) {
        this.page = page
        this.navBar = new NavBar(page)
    }

    async goto() {
        await this.page.goto('/')
    }
}
