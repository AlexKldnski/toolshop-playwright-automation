import { Locator, Page } from '@playwright/test'

export class LoginPage {
    readonly page: Page
    private readonly root: Locator

    readonly heading: Locator
    readonly googleSignInButton: Locator
    readonly loginForm: Locator
    readonly emailInput: Locator
    readonly passwordInput: Locator
    readonly passwordVisibilityToggle: Locator
    readonly loginButton: Locator
    readonly registerLink: Locator
    readonly forgotPasswordLink: Locator
    readonly loginError: Locator
    readonly emailError: Locator

    constructor(page: Page) {
        this.page = page
        this.root = page.locator('app-login')

        this.heading = this.root.locator('h3')
        this.googleSignInButton = this.root.getByRole('button', { name: 'Sign in with Google' })
        this.loginForm = this.root.locator('[data-test="login-form"]')
        this.emailInput = this.root.locator('[data-test="email"]')
        this.passwordInput = this.root.locator('[data-test="password"]')
        this.passwordVisibilityToggle = this.root.locator('app-password-input button')
        this.loginButton = this.root.locator('[data-test="login-submit"]')
        this.registerLink = this.root.locator('[data-test="register-link"]')
        this.forgotPasswordLink = this.root.locator('[data-test="forgot-password-link"]')
        this.loginError = this.root.locator('[data-test="login-error"]')
        this.emailError = this.root.locator('[data-test="email-error"]')
    }

    async goto() {
        await this.page.goto('/auth/login')
    }

    async login(email: string, password: string) {
        await this.emailInput.fill(email)
        await this.passwordInput.fill(password)
        await this.loginButton.click()
    }
}
