import { expect, test } from '@playwright/test';

test.describe('Debashis Modak Portfolio E2E', () => {
  test('renders home page, navigation, theme toggle, filters, and zero console errors', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' && !msg.text().includes('api.github.com')) {
        errors.push(msg.text());
      }
    });

    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Debashis');

    // Profile image loaded
    const portrait = page.getByAltText(/Portrait of Debashis Modak/i);
    await expect(portrait).toBeVisible();
    const naturalWidth = await portrait.evaluate((img: HTMLImageElement) => img.naturalWidth);
    expect(naturalWidth).toBeGreaterThan(0);

    // Direct experience anchor
    await page.goto('/#experience');
    await expect(page.locator('#experience')).toBeVisible();
    await expect(page.locator('#experience')).toContainText('366Pi Technologies');

    // Theme switching & persistence
    const themeBtn = page.getByRole('button', { name: /Switch theme/i });
    await themeBtn.click();
    await expect(page.locator('html')).toHaveClass(/dark/);
    await page.reload();
    await expect(page.locator('html')).toHaveClass(/dark/);

    // Skills & project filtering
    await page.getByRole('button', { name: 'AI & LLM' }).click();
    await expect(page.getByText('MedGemma')).toBeVisible();

    await page.getByRole('button', { name: 'Java' }).click();
    await expect(page.getByText('Airline Management System')).toBeVisible();

    // Case study navigation
    await page.getByRole('button', { name: 'All' }).click();
    await page.locator('a[href="/projects/medai-vision-assistant"]').first().click();
    await expect(page).toHaveURL(/\/projects\/medai-vision-assistant/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('MedAI Vision Assistant');

    // Contact form validation
    await page.goto('/#contact');
    await page.getByRole('button', { name: /Send Message/i }).click();
    await expect(page.getByText(/Please enter your full name/i)).toBeVisible();

    expect(errors).toEqual([]);
  });

  test('has no horizontal overflow at 390x844 mobile and 1440x900 desktop', async ({ page }) => {
    // Desktop screenshot
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    const desktopOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(desktopOverflow).toBe(false);
    await page.screenshot({ path: 'docs/screenshots/desktop-hero-1440.png' });

    await page.locator('#experience').scrollIntoViewIfNeeded();
    await page.screenshot({ path: 'docs/screenshots/desktop-experience-1440.png' });

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    const mobileOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(mobileOverflow).toBe(false);
    await page.screenshot({ path: 'docs/screenshots/mobile-hero-390.png' });

    // Mobile menu button works
    const menuBtn = page.getByRole('button', { name: /Open navigation menu/i });
    await expect(menuBtn).toBeVisible();
    await menuBtn.click();
    await expect(page.getByRole('navigation', { name: /Mobile navigation/i })).toBeVisible();
  });
});
