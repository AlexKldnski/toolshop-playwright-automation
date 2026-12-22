import { randomUUID } from 'node:crypto'
import { test, expect } from '@playwright/test'
import { HomePage } from '../pages/home-page'
import { LoginPage } from '../pages/login-page'

test.describe('Authentication Tests', () => {
    test.beforeEach(async ({ page }) => {
        await new HomePage(page).goto()
    })

    test('page has title', async ({ page }) => {
        // Expect a title "to contain" a substring.
        await expect(page).toHaveTitle("Practice Software Testing - Toolshop - v5.0")
    })

    test('user can sign in', async ({ page }) => {
        const homePage = new HomePage(page)
        const loginPage = new LoginPage(page)

        await test.step('Open sign in page', async () => {
            await homePage.navBar.signInLink.click()
            await expect(loginPage.heading).toHaveText("Login")
        })

        await test.step('Submit credentials', async () => {
            await loginPage.login('customer@practicesoftwaretesting.com', 'welcome01')
        })

        await test.step('Lands on account page', async () => {
            await expect(page).toHaveURL(/\/account/)
            await expect(homePage.navBar.userMenuDropdown).toContainText('Jane Doe')
        })
    })

    test('user cannot sign in with invalid credentials', async ({ page }) => {
        const homePage = new HomePage(page)
        const loginPage = new LoginPage(page)
        const unregisteredEmail = `unregistered-${randomUUID()}@example.com`

        await homePage.navBar.signInLink.click()
        await loginPage.login(unregisteredEmail, 'welcome02')

        await expect(loginPage.loginError).toContainText('Invalid email or password')
    })

    test('user sees validation error for malformed email', async ({ page }) => {
        const homePage = new HomePage(page)
        const loginPage = new LoginPage(page)

        await homePage.navBar.signInLink.click()
        await loginPage.login('not-an-email', 'welcome01')

        await expect(loginPage.emailError).toContainText('Email format is invalid')
    })
})
