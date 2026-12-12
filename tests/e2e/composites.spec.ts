import AxeBuilder from '@axe-core/playwright'
import {expect, test} from '@playwright/test'

test('composite showcase is reachable, responsive, and accessible', async ({page}) => {
    await page.goto('/components')
    await page.getByRole('link', {name: /Review composites/}).click()

    await expect(page).toHaveURL(/\/composites$/)
    await expect(page.getByRole('heading', {name: 'Composite components', level: 1})).toBeVisible()
    await expect(page.getByRole('heading', {name: 'Project cards'})).toBeVisible()
    await expect(page.getByRole('heading', {name: 'Media frames'})).toBeVisible()
    await expect(page.getByRole('heading', {name: 'Social links'})).toBeVisible()
    const examples = page.getByRole('complementary', {name: 'Page examples'})
    await expect(examples.getByRole('heading', {name: 'Timeline items'})).toBeVisible()
    await expect(examples.locator('ol > li')).toHaveCount(5)
    await expect(examples.getByRole('heading', {name: 'Profile card'})).toBeVisible()
    await expect(examples.getByText('UTC2 · Công nghệ thông tin')).toBeVisible()
    await expect(examples.getByText('LinkedIn (Sắp cập nhật)')).toBeVisible()

    for (const width of [320, 390, 768, 1024, 1280, 1440, 1920]) {
        await page.setViewportSize({width, height: 900})
        const hasHorizontalOverflow = await page.evaluate(
            () => document.documentElement.scrollWidth > window.innerWidth
        )
        expect(hasHorizontalOverflow).toBe(false)
        const frameOverflow = await page
            .locator('main figure')
            .evaluateAll((frames) => frames.some((frame) => frame.scrollWidth > frame.clientWidth))
        expect(frameOverflow).toBe(false)
    }

    for (const colorScheme of ['light', 'dark'] as const) {
        await page.emulateMedia({colorScheme})
        const {violations} = await new AxeBuilder({page}).analyze()
        expect(violations).toEqual([])
    }
})

test('the parent updates the project preview on keyboard focus and a click anywhere on a card', async ({page}) => {
    await page.setViewportSize({width: 768, height: 900})
    await page.goto('/composites')
    const projects = page.getByRole('region', {name: 'Project cards'})
    const first = projects.getByRole('button', {name: 'WordSprint'})
    const second = projects.getByRole('button', {name: 'BMP24 Processor'})
    const preview = projects.locator('[aria-live="polite"]')
    await expect(first).toHaveAttribute('aria-pressed', 'true')
    await first.focus()
    await page.keyboard.press('Tab')
    await expect(second).toBeFocused()
    await expect(second).toHaveAttribute('aria-pressed', 'true')
    await expect(first).toHaveAttribute('aria-pressed', 'false')
    await expect(second.locator('svg')).toHaveAttribute('aria-hidden', 'true')
    await expect(first.locator('svg')).toHaveCount(0)
    const focusedCard = projects.getByRole('article').filter({has: page.getByRole('button', {name: 'BMP24 Processor'})})
    await expect(focusedCard).toHaveCSS('outline-style', 'solid')
    await expect(preview.getByText('BMP24 Processor · Preview')).toBeVisible()
    await expect(preview.getByRole('link', {name: 'View source code for BMP24 Processor'})).toHaveAttribute(
        'href',
        /\/bmp24-processor$/
    )
    await page.keyboard.press('Shift+Tab')
    await expect(first).toHaveAttribute('aria-pressed', 'true')

    const last = projects.getByRole('article').filter({has: page.getByRole('button', {name: 'Personal Portfolio'})})
    await last.click({position: {x: 12, y: 65}})
    await expect(last.getByRole('button')).toHaveAttribute('aria-pressed', 'true')
    await expect(preview.getByRole('link')).toHaveAttribute('href', 'https://github.com/TTNguyen2505/portfolio')
    await expect(projects.getByRole('button', {pressed: true})).toHaveCount(1)

    await page.setViewportSize({width: 390, height: 844})
    await expect(projects.getByRole('button')).toHaveCount(0)
    await expect(projects.getByRole('figure')).toHaveCount(3)
    await expect(projects.getByRole('link', {name: /View source code for/})).toHaveCount(3)
})

test('social links keep accessible names across layouts and never activate pending destinations', async ({page}) => {
    await page.goto('/composites')
    const hero = page.getByRole('region', {name: 'Media frames'})
    const email = hero.getByRole('link', {name: 'Email'})
    for (const width of [390, 768]) {
        await page.setViewportSize({width, height: 900})
        await expect(email).toHaveAttribute('href', /^mailto:/)
        await expect(email.getByText('Email')).toHaveCSS('position', width < 768 ? 'absolute' : 'static')
        const github = hero.getByRole('link', {name: 'GitHub'})
        await expect(github).toHaveAttribute('target', '_blank')
        await expect(github).toHaveAttribute('rel', /noopener/)
        await expect(hero.getByText('LinkedIn (Soon)')).toHaveCount(1)
        await expect(page.getByRole('link', {name: /linkedin/i})).toHaveCount(0)
        await expect(page.locator('main a:is([href=""], [href="#"])')).toHaveCount(0)
    }
    const samples = page.getByRole('region', {name: 'Social links'}).getByRole('list')
    await expect(samples).toHaveCount(3)
    await expect(samples.nth(1).getByRole('link', {name: 'Email'})).toBeVisible()
    await expect(samples.last().locator('svg')).toHaveCount(0)
    await expect(samples.last().getByText('LinkedIn (Soon)')).toBeVisible()
})

test('composite accents follow the nearest theme and keep keyboard focus visible', async ({page}) => {
    await page.emulateMedia({colorScheme: 'light', reducedMotion: 'reduce'})
    await page.goto('/composites')
    const main = page.getByRole('main')
    const media = page.getByRole('region', {name: 'Media frames'})
    const imageIcon = media.getByText('Avatar · Nathan Tran').locator('svg')
    const email = media.getByRole('link', {name: 'Email'})
    const profile = page.getByRole('region', {name: 'Profile card'})
    const contact = profile.getByRole('link', {name: 'trtrnguyen2505@gmail.com'})
    const violet = 'rgb(94, 50, 245)'
    const lavender = 'rgb(230, 222, 255)'

    // Wait for the interactive preview to hydrate before overriding the server-rendered theme.
    const project = page.getByRole('button', {name: 'BMP24 Processor'})
    await project.click()
    await expect(project).toHaveAttribute('aria-pressed', 'true')
    await expect(email).toHaveCSS('color', violet)
    await main.evaluate((el) => (el.dataset.theme = 'dark'))
    await expect(project.locator('span')).toHaveCSS('background-color', 'rgb(161, 255, 97)')
    await expect(email).toHaveCSS('color', lavender)
    await expect(imageIcon).toHaveCSS('color', lavender)
    await media.evaluate((el) => (el.dataset.theme = 'light'))
    await expect(email).toHaveCSS('color', violet)
    await expect(imageIcon).toHaveCSS('color', violet)
    await expect(contact).toHaveCSS('color', lavender)

    await email.focus()
    await page.keyboard.press('Tab')
    const github = media.getByRole('link', {name: 'GitHub'})
    await expect(github).toBeFocused()
    await expect(github).toHaveCSS('outline-style', 'solid')
    await expect(github).toHaveCSS('transition-duration', '0s')
    await github.hover()
    await expect(github).toHaveCSS('background-color', 'rgb(104, 64, 255)')
    await expect(github).toHaveCSS('color', 'rgb(255, 255, 255)')
})
