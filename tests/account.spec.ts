import { test, expect } from '@playwright/test'
import { HomePage } from '../pages/home-page'
import { LoginPage } from '../pages/login-page'

test.describe('Account', () => {
    test('user can sign out', async ({ page }) => {
        const homePage = new HomePage(page)
        const loginPage = new LoginPage(page)

        await test.step('Sign in', async () => {
            await loginPage.goto()
            await loginPage.login('customer@practicesoftwaretesting.com', 'welcome01')
            await expect(page).toHaveURL(/\/account/)
            await expect(homePage.navBar.userMenuDropdown).toContainText('Jane Doe')
        })

        await test.step('Sign out', async () => {
            await homePage.navBar.signOut()
            await expect(page).toHaveURL(/\/auth\/login/)
            await expect(homePage.navBar.signInLink).toBeVisible()
            await expect(homePage.navBar.userMenuDropdown).toBeHidden()
        })

        await test.step('Account page is no longer accessible', async () => {
            await page.goto('/account')
            await expect(page).toHaveURL(/\/auth\/login/)
            await expect(loginPage.heading).toHaveText('Login')
        })
    })
})
