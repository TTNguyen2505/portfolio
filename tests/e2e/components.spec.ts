import AxeBuilder from '@axe-core/playwright'
import {expect, test} from '@playwright/test'

test('component library is reachable, responsive, and accessible', async ({page}) => {
    await page.goto('/components')

    await expect(page.getByRole('heading', {name: 'Component library', level: 1})).toBeVisible()
    await expect(page.getByRole('button', {name: 'Send an email'})).toBeVisible()
    await expect(page.getByRole('link', {name: /Back to home/})).toHaveAttribute('href', '/')

    for (const width of [320, 390, 768, 1280, 1920]) {
        await page.setViewportSize({width, height: 900})
        const main = page.getByRole('main')
        await expect(main).toHaveCSS('width', `${Math.min(width, 1200)}px`)
        await expect(main.locator('header')).toHaveCSS('max-width', '672px')
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    }

    for (const colorScheme of ['light', 'dark'] as const) {
        await page.emulateMedia({colorScheme})
        const {violations} = await new AxeBuilder({page}).analyze()
        expect(violations).toEqual([])
    }
})

test('base elements preserve type, borders and icon treatments from the sketches', async ({page}) => {
    await page.goto('/components')
    const header = page.locator('main header')
    const eyebrow = header.getByText('Osmo Editorial · Base UI')
    await expect(eyebrow).toHaveCSS('border-top-style', 'dashed')
    await expect(eyebrow).toHaveCSS('font-family', /JetBrains[ _]Mono/i)
    await expect(page.getByText('Featured', {exact: true})).toHaveCSS('font-size', '13px')
    const tag = page.getByText('C++20', {exact: true})
    await expect(tag).toHaveCSS('font-size', '12px')
    await expect(tag).toHaveCSS('font-family', /JetBrains[ _]Mono/i)

    const vertical = page.getByRole('separator').and(page.locator('[aria-orientation="vertical"]'))
    await expect(vertical).toHaveCSS('width', '1px')
    expect(await vertical.evaluate((el) => el.clientHeight)).toBeGreaterThan(0)
    await expect(page.getByRole('separator').first()).toHaveCSS('border-top-style', 'dashed')
    await expect(page.getByRole('separator').last()).toHaveCSS('border-top-style', 'solid')

    const link = header.getByRole('link', {name: 'Explore components'})
    const button = page.getByRole('button', {name: 'Liên hệ với mình'})
    for (const control of [link, button]) {
        await expect(control).toHaveCSS('font-size', '14px')
        await expect(control.locator('svg')).toHaveAttribute('aria-hidden', 'true')
        await expect(control.locator('svg')).toHaveCSS('border-radius', '9999px')
    }
    await expect(page.getByRole('link', {name: 'View source code'})).toHaveCSS('border-radius', '12px')
    await link.press('Enter')
    await expect(page).toHaveURL(/#buttons$/)
    await page.getByRole('link', {name: 'Back to top'}).press('Enter')
    await expect(page).toHaveURL(/#top$/)
})

test('action labels, focus order and popover controls work with the keyboard in EN and VI', async ({page}) => {
    await page.setViewportSize({width: 320, height: 800})
    await page.goto('/components')
    await expect(page.getByRole('button', {name: 'View CV'})).toBeDisabled()
    await page.getByRole('button', {name: 'Contact me'}).focus()
    await page.keyboard.press('Tab')
    const email = page.getByRole('button', {name: 'Send an email'})
    await expect(email).toBeFocused()
    await expect(email).toHaveCSS('outline-style', 'solid')
    await page.keyboard.press('Shift+Tab')
    await expect(page.getByRole('button', {name: 'Contact me'})).toBeFocused()

    for (const [lang, action, close] of [
        ['en', 'Contact me', 'Close'],
        ['vi', 'Liên hệ với mình', 'Đóng']
    ]) {
        const trigger = page.getByRole('button', {name: action})
        await trigger.press('Space')
        const dialog = page.getByRole('dialog')
        await expect(dialog).toHaveAttribute('lang', lang)
        await expect(dialog.getByRole('link')).toHaveAttribute('href', /^mailto:/)
        await page.keyboard.press('Tab')
        await expect(dialog.getByRole('button', {name: close})).toBeFocused()
        await page.keyboard.press('Escape')
        await expect(dialog).toBeHidden()
        await expect(trigger).toBeFocused()
    }
})

test('CTA honors nested themes, local Vietnamese leading and reduced motion', async ({page}) => {
    await page.goto('/components')
    const cta = page.getByRole('link', {name: 'Explore components'})
    const main = page.getByRole('main')
    await page.emulateMedia({colorScheme: 'light', reducedMotion: 'no-preference'})
    await expect(cta).toHaveCSS('background-color', 'rgb(31, 30, 28)')
    await expect(cta).toHaveCSS('transition-duration', '0.12s')
    await main.evaluate((el) => (el.dataset.theme = 'dark'))
    await expect(cta).toHaveCSS('background-color', 'rgb(244, 244, 244)')
    await expect(cta).toHaveCSS('color', 'rgb(31, 30, 28)')
    await main.locator('header').evaluate((el) => (el.dataset.theme = 'light'))
    await expect(cta).toHaveCSS('background-color', 'rgb(31, 30, 28)')
    const viHeading = page.getByRole('heading', {name: 'Một chút về mình và cách làm việc'})
    await expect(viHeading).toHaveCSS('line-height', '51.2px')

    await page.emulateMedia({reducedMotion: 'reduce'})
    for (const control of [cta, page.getByRole('button', {name: 'Send an email'})]) {
        await expect(control).toHaveCSS('transition-duration', '0s')
        await control.hover()
        await page.mouse.down()
        await expect(control).toHaveCSS('scale', 'none')
        await page.mouse.up()
    }
})
