import { test, expect } from '@playwright/test'
import { HomePage } from '../pages/home-page'

test.describe('Product Filters', () => {
    test('user can filter products by subcategory', async ({ page }) => {
        const homePage = new HomePage(page)

        await test.step('Open Power Tools category', async () => {
            await homePage.goto()
            await homePage.navBar.openCategory('power-tools')
            await expect(homePage.pageTitle).toHaveText('Category: Power Tools')
            await expect(homePage.parentCategoryFilters).toHaveCount(1)
            await expect(homePage.categoryFilter('Power Tools')).toBeVisible()
        })

        await test.step('Select Drill filter', async () => {
            await homePage.categoryFilter('Drill').check()
        })

        await test.step('All products are drills', async () => {
            await expect(async () => {
                const names = await homePage.productNames.allTextContents()
                expect(names.length).toBeGreaterThan(0)
                for (const name of names) {
                    expect(name.trim()).toContain('Drill')
                }
            }).toPass()
        })
    })

    test('user can search for products', async ({ page }) => {
        const homePage = new HomePage(page)

        await test.step('Search for pliers', async () => {
            await homePage.goto()
            await homePage.search('pliers')
        })

        await test.step('All products are pliers', async () => {
            await expect(async () => {
                const names = await homePage.productNames.allTextContents()
                expect(names.length).toBeGreaterThan(0)
                for (const name of names) {
                    expect(name.trim()).toContain('Pliers')
                }
            }).toPass()
        })
    })
})
