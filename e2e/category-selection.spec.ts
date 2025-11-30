import { test, expect } from '@playwright/test';

test.describe('Category Selection Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/study');
  });

  test('should display Study Mode heading', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Study Mode' })).toBeVisible();
  });

  test('should display all three categories', async ({ page }) => {
    // Check for all category buttons
    await expect(page.getByRole('link', { name: 'Animals' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Food' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Verbs' })).toBeVisible();
  });

  test('should navigate to Animals study session when Animals is clicked', async ({ page }) => {
    await page.getByRole('link', { name: 'Animals' }).click();

    // Verify navigation to study page for animals category
    await expect(page).toHaveURL('/study/animals');
    await expect(page.getByRole('heading', { name: 'Animals' })).toBeVisible();
  });

  test('should navigate to Food study session when Food is clicked', async ({ page }) => {
    await page.getByRole('link', { name: 'Food' }).click();

    // Verify navigation to study page for food category
    await expect(page).toHaveURL('/study/food');
    await expect(page.getByRole('heading', { name: 'Food' })).toBeVisible();
  });

  test('should navigate to Verbs study session when Verbs is clicked', async ({ page }) => {
    await page.getByRole('link', { name: 'Verbs' }).click();

    // Verify navigation to study page for verbs category
    await expect(page).toHaveURL('/study/verbs');
    await expect(page.getByRole('heading', { name: 'Verbs' })).toBeVisible();
  });

  test('should have back button that navigates to home', async ({ page }) => {
    const backButton = page.getByRole('link', { name: /← Back to Home/i });
    await expect(backButton).toBeVisible();

    await backButton.click();
    await expect(page).toHaveURL('/');
  });
});

