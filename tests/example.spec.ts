import { test, expect } from '@playwright/test';

test('Project CLARA complete navigation journey', async ({ page }) => {
  await page.goto('/');

  await test.step('Projects navigation', async () => {
    await page
      .getByRole('button', {
        name: 'Projects',
        exact: true,
      })
      .click();

    await expect(page).toHaveURL(/\/projects$/);

    await expect(page.getByRole('heading', { name: /Game Vault/i })).toBeVisible();
  });

  await test.step('Resume navigation', async () => {
    await page.locator('.resume-button').click();

    await expect(page).toHaveURL(/\/resume$/);

    await expect(
      page.getByRole('heading', {
        name: 'Professional Profile',
      }),
    ).toBeVisible();
  });
  await page.locator('.orbital-button.resume-button').click();

  await test.step('Contact navigation', async () => {
    await page
      .getByRole('button', {
        name: 'Contact Me',
        exact: true,
      })
      .click();

    await expect(page.getByRole('heading', { name: 'Contact Details' })).toBeVisible();
  });

  await test.step('Return to Home', async () => {
    await page
      .getByRole('button', {
        name: 'Home',
        exact: true,
      })
      .click();

    await expect(page).toHaveURL('http://localhost:4200/');
  });
});
