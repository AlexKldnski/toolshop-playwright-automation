import { Locator, Page } from '@playwright/test'

type PaymentMethod = 'bank-transfer' | 'cash-on-delivery' | 'credit-card' | 'buy-now-pay-later' | 'gift-card'

interface BillingAddress {
    country: string
    postalCode: string
    houseNumber: string
    street: string
    city: string
    state: string
}

interface CreditCard {
    number: string
    expirationDate: string
    cvv: string
    holderName: string
}

interface GuestDetails {
    email: string
    firstName: string
    lastName: string
}

export class CheckoutPage {
    readonly page: Page
    private readonly root: Locator

    readonly signedInMessage: Locator
    readonly proceedToAddressButton: Locator
    readonly guestTab: Locator
    readonly guestEmailInput: Locator
    readonly guestFirstNameInput: Locator
    readonly guestLastNameInput: Locator
    readonly guestSubmitButton: Locator
    readonly guestSummary: Locator
    readonly proceedGuestButton: Locator
    readonly addressHeading: Locator
    readonly countrySelect: Locator
    readonly postalCodeInput: Locator
    readonly houseNumberInput: Locator
    readonly streetInput: Locator
    readonly cityInput: Locator
    readonly stateInput: Locator
    readonly proceedToPaymentButton: Locator
    readonly paymentMethodSelect: Locator
    readonly creditCardNumberInput: Locator
    readonly expirationDateInput: Locator
    readonly cvvInput: Locator
    readonly cardHolderNameInput: Locator
    readonly paymentSuccessMessage: Locator
    readonly paymentErrorMessage: Locator
    readonly finishButton: Locator
    readonly orderConfirmation: Locator
    readonly invoiceNumber: Locator

    constructor(page: Page) {
        this.page = page
        this.root = page.locator('app-checkout')

        this.signedInMessage = this.root.locator('p', { hasText: 'already logged in' })
        this.proceedToAddressButton = this.root.locator('[data-test="proceed-2"]')
        this.guestTab = this.root.getByRole('tab', { name: 'Continue as Guest' })
        this.guestEmailInput = this.root.locator('[data-test="guest-email"]')
        this.guestFirstNameInput = this.root.locator('[data-test="guest-first-name"]')
        this.guestLastNameInput = this.root.locator('[data-test="guest-last-name"]')
        this.guestSubmitButton = this.root.locator('[data-test="guest-submit"]')
        this.guestSummary = this.root.locator('p', { hasText: 'Continuing as guest' })
        this.proceedGuestButton = this.root.locator('[data-test="proceed-2-guest"]')
        this.addressHeading = this.root.getByRole('heading', { name: 'Billing Address' })
        this.countrySelect = this.root.locator('[data-test="country"]')
        this.postalCodeInput = this.root.locator('[data-test="postal_code"]')
        this.houseNumberInput = this.root.locator('[data-test="house_number"]')
        this.streetInput = this.root.locator('[data-test="street"]')
        this.cityInput = this.root.locator('[data-test="city"]')
        this.stateInput = this.root.locator('[data-test="state"]')
        this.proceedToPaymentButton = this.root.locator('[data-test="proceed-3"]')
        this.paymentMethodSelect = this.root.locator('[data-test="payment-method"]')
        this.creditCardNumberInput = this.root.locator('[data-test="credit_card_number"]')
        this.expirationDateInput = this.root.locator('[data-test="expiration_date"]')
        this.cvvInput = this.root.locator('[data-test="cvv"]')
        this.cardHolderNameInput = this.root.locator('[data-test="card_holder_name"]')
        this.paymentSuccessMessage = this.root.locator('[data-test="payment-success-message"]')
        this.paymentErrorMessage = this.root.locator('[data-test="payment-error-message"]')
        this.finishButton = this.root.locator('[data-test="finish"]')
        this.orderConfirmation = page.locator('#order-confirmation')
        this.invoiceNumber = this.orderConfirmation.locator('span')
    }

    async continueAsGuest(guest: GuestDetails) {
        await this.guestTab.click()
        await this.guestEmailInput.fill(guest.email)
        await this.guestFirstNameInput.fill(guest.firstName)
        await this.guestLastNameInput.fill(guest.lastName)
        await this.guestSubmitButton.click()
    }

    async fillBillingAddress(address: BillingAddress) {
        await this.countrySelect.selectOption({ label: address.country })
        await this.postalCodeInput.fill(address.postalCode)
        await this.houseNumberInput.fill(address.houseNumber)
        await this.streetInput.fill(address.street)
        await this.cityInput.fill(address.city)
        await this.stateInput.fill(address.state)
    }

    async payWithCreditCard(card: CreditCard) {
        await this.paymentMethodSelect.selectOption('credit-card')
        await this.creditCardNumberInput.fill(card.number)
        await this.expirationDateInput.fill(card.expirationDate)
        await this.cvvInput.fill(card.cvv)
        await this.cardHolderNameInput.fill(card.holderName)
        await this.finishButton.click()
    }
}
