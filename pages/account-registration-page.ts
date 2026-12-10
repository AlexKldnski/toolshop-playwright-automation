import { Locator, Page } from '@playwright/test'

type RegistrationField =
    | 'first-name' | 'last-name' | 'dob' | 'country' | 'postal_code' | 'house_number'
    | 'street' | 'city' | 'state' | 'phone' | 'email' | 'password'

export interface RegistrationData {
    firstName: string
    lastName: string
    dob: string
    country: string
    postalCode: string
    houseNumber: string
    street: string
    city: string
    state: string
    phone: string
    email: string
    password: string
}

export class AccountRegistrationPage {
    readonly page: Page
    private readonly root: Locator

    readonly heading: Locator
    readonly registerForm: Locator
    readonly firstNameInput: Locator
    readonly lastNameInput: Locator
    readonly dobInput: Locator
    readonly countrySelect: Locator
    readonly postalCodeInput: Locator
    readonly houseNumberInput: Locator
    readonly streetInput: Locator
    readonly cityInput: Locator
    readonly stateInput: Locator
    readonly phoneInput: Locator
    readonly emailInput: Locator
    readonly passwordInput: Locator
    readonly passwordVisibilityToggle: Locator
    readonly registerButton: Locator

    constructor(page: Page) {
        this.page = page
        this.root = page.locator('app-register')

        this.heading = this.root.locator('h3')
        this.registerForm = this.root.locator('[data-test="register-form"]')
        this.firstNameInput = this.root.locator('[data-test="first-name"]')
        this.lastNameInput = this.root.locator('[data-test="last-name"]')
        this.dobInput = this.root.locator('[data-test="dob"]')
        this.countrySelect = this.root.locator('[data-test="country"]')
        this.postalCodeInput = this.root.locator('[data-test="postal_code"]')
        this.houseNumberInput = this.root.locator('[data-test="house_number"]')
        this.streetInput = this.root.locator('[data-test="street"]')
        this.cityInput = this.root.locator('[data-test="city"]')
        this.stateInput = this.root.locator('[data-test="state"]')
        this.phoneInput = this.root.locator('[data-test="phone"]')
        this.emailInput = this.root.locator('[data-test="email"]')
        this.passwordInput = this.root.locator('[data-test="password"]')
        this.passwordVisibilityToggle = this.root.locator('app-password-input button')
        this.registerButton = this.root.locator('[data-test="register-submit"]')
    }

    fieldError(field: RegistrationField) {
        return this.root.locator(`[data-test="${field}-error"]`)
    }

    async goto() {
        await this.page.goto('/auth/register')
    }

    async register(data: RegistrationData) {
        await this.firstNameInput.fill(data.firstName)
        await this.lastNameInput.fill(data.lastName)
        await this.dobInput.fill(data.dob)
        await this.countrySelect.selectOption(data.country)
        await this.postalCodeInput.fill(data.postalCode)
        await this.houseNumberInput.fill(data.houseNumber)
        await this.streetInput.fill(data.street)
        await this.cityInput.fill(data.city)
        await this.stateInput.fill(data.state)
        await this.phoneInput.fill(data.phone)
        await this.emailInput.fill(data.email)
        await this.passwordInput.fill(data.password)
        await this.registerButton.click()
    }
}
