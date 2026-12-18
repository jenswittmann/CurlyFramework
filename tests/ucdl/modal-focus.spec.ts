// Plain Playwright equivalent of modal-focus.yml (UCDL runner is not on npm yet).
import { test, expect } from '@playwright/test';

test('modal traps focus and returns it to the open button', async ({ page }) => {
    await page.goto('https://curlyframe.work/docs/samples.html');

    const sample = page.getByRole('article', { name: 'Sample Modal', exact: true });
    const openBtn = sample.getByRole('button', { name: 'open' });
    const dialog = page.getByRole('dialog');

    await openBtn.focus();
    await expect(openBtn).toHaveAttribute('aria-expanded', 'false');
    await page.keyboard.press('Enter');

    await expect(dialog).toBeVisible();
    // x-trap.inert hides the rest of the page from the accessibility tree, so look the button up by CSS here
    await expect(sample.locator('button[aria-controls="popup"]')).toHaveAttribute('aria-expanded', 'true');
    await expect(dialog.getByRole('link', { name: 'example link' })).toBeFocused();

    await page.keyboard.press('Tab');
    await expect(dialog.getByRole('button', { name: 'close' })).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(dialog.getByRole('link', { name: 'example link' })).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    await expect(dialog.getByRole('button', { name: 'close' })).toBeFocused();

    await page.keyboard.press('Enter');
    await expect(dialog).toBeHidden();
    await expect(openBtn).toBeFocused();
});
