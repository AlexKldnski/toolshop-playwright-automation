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
        await homePage.goto()
        await homePage.search('pliers')
        await expect(async () => {
            const names = await homePage.productNames.allTextContents()
            expect(names.length).toBeGreaterThan(0)
            for (const name of names) {
                expect(name.trim()).toContain('Pliers')
            }
        }).toPass()
    })

    test('user can sort products by price', async ({ page }) => {
        const homePage = new HomePage(page)
        await homePage.goto()
        await homePage.sortBy('price,desc')
        await expect(async () => {
            const prices = (await homePage.productPrices.allTextContents())
                .map(p => parseFloat(p.replace(/[^0-9.]/g, '')))
            expect(prices.length).toBeGreaterThan(0)
            expect(prices).toEqual([...prices].sort((a, b) => b - a))
        }).toPass()
    })

    test('user can paginate through products', async ({ page }) => {
        const homePage = new HomePage(page)
        await homePage.goto()
        const firstPageNames = (await homePage.productNames.allTextContents()).map(n => n.trim())
        await homePage.goToPage(2)

        await expect(async () => {
            await expect(homePage.activePageItem).toHaveText('2')
            const names = (await homePage.productNames.allTextContents()).map(n => n.trim())
            expect(names.length).toBeGreaterThan(0)
            expect(names).not.toEqual(firstPageNames)
        }).toPass()
    })

    test('user can filter by brand', async ({ page }) => {
        const homePage = new HomePage(page)

        await homePage.goto()
        await homePage.brandFilter('MightyCraft Hardware').check()

        await expect(async () => {
            await expect(homePage.productNames.filter({ hasText: 'Drawer Tool Cabinet' })).toHaveCount(1)
            await expect(homePage.productNames.filter({ hasText: 'Thor Hammer' })).toHaveCount(0)
        }).toPass()
    })

    test('user can filter eco-friendly products', async ({ page }) => {
        const homePage = new HomePage(page)

        await homePage.goto()
        await homePage.ecoFriendlyFilter.check()

        await expect(async () => {
            const names = await homePage.productNames.allTextContents()
            expect(names.length).toBeGreaterThan(0)
            const ratings = await homePage.co2RatingLetters.allTextContents()
            expect(ratings.length).toBe(names.length)
            for (const rating of ratings) {
                expect(['A', 'B']).toContain(rating)
            }
        }).toPass()
    })
})
