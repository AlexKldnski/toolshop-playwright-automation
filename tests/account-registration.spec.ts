import { test, expect } from '@playwright/test'
import { HomePage } from '../pages/home-page'
import { LoginPage } from '../pages/login-page'
import { AccountRegistrationPage } from '../pages/account-registration-page'

test.describe('Account Registration', () => {
    test('user can register an account', async ({ page }) => {
        const homePage = new HomePage(page)
        const loginPage = new LoginPage(page)
        const registrationPage = new AccountRegistrationPage(page)
        const email = `test-${Date.now()}@example.com`

        await test.step('Open registration page', async () => {
            await homePage.goto()
            await homePage.navBar.signInLink.click()
            await loginPage.registerLink.click()
            await expect(registrationPage.heading).toHaveText('Customer registration')
        })

        await test.step('Submit registration form', async () => {
            await registrationPage.register({
                firstName: 'John',
                lastName: 'Doe',
                dob: '1990-01-15',
                country: 'US',
                postalCode: '90210',
                houseNumber: '42',
                street: 'Main Street',
                city: 'Beverly Hills',
                state: 'California',
                phone: '5551234567',
                email,
                password: 'Welc@me@T00lsSh0p',
            })
        })

        await test.step('Lands on login page', async () => {
            await expect(page).toHaveURL(/\/auth\/login/)
            await expect(loginPage.heading).toHaveText('Login')
        })
    })

    test('shows required field errors on empty submit', async ({ page }) => {
        const registrationPage = new AccountRegistrationPage(page)

        await registrationPage.goto()
        await registrationPage.registerButton.click()

        const expectedErrors = [
            { field: 'first-name', message: 'First name is required' },
            { field: 'last-name', message: 'Last name is required' },
            { field: 'dob', message: 'Date of Birth is required' },
            { field: 'country', message: 'Country is required' },
            { field: 'postal_code', message: 'Postcode is required' },
            { field: 'house_number', message: 'House number is required' },
            { field: 'street', message: 'Street is required' },
            { field: 'city', message: 'City is required' },
            { field: 'state', message: 'State is required' },
            { field: 'phone', message: 'Phone is required' },
            { field: 'email', message: 'Email is required' },
            { field: 'password', message: 'Password is required' },
        ] as const

        for (const { field, message } of expectedErrors) {
            await expect(registrationPage.fieldError(field)).toContainText(message)
        }
    })
})
