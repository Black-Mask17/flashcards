import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test('should display welcome message and navigation buttons', async ({ page }) => {
    await page.goto('/');

    // Check for main heading
    await expect(page.getByRole('heading', { name: 'Spanish Flashcards' })).toBeVisible();

    // Check for welcome message
    await expect(
      page.getByText('Welcome! Choose a mode to start learning Spanish vocabulary.')
    ).toBeVisible();

    // Check for all navigation buttons
    await expect(page.getByRole('link', { name: /📚 Study Mode/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /✏️ Quiz Mode/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /📊 Stats Page/i })).toBeVisible();
  });

  test('should navigate to Study Mode when Study Mode button is clicked', async ({ page }) => {
    await page.goto('/');

    // Click Study Mode button
    await page.getByRole('link', { name: /📚 Study Mode/i }).click();

    // Verify navigation to study page
    await expect(page).toHaveURL('/study');
    await expect(page.getByRole('heading', { name: 'Study Mode' })).toBeVisible();
  });

  test('should navigate to Quiz Mode when Quiz Mode button is clicked', async ({ page }) => {
    await page.goto('/');

    // Click Quiz Mode button
    await page.getByRole('link', { name: /✏️ Quiz Mode/i }).click();

    // Verify navigation to quiz page
    await expect(page).toHaveURL('/quiz');
    await expect(page.getByRole('heading', { name: 'Quiz Mode' })).toBeVisible();
  });

  test('should navigate to Stats Page when Stats Page button is clicked', async ({ page }) => {
    await page.goto('/');

    // Click Stats Page button
    await page.getByRole('link', { name: /📊 Stats Page/i }).click();

    // Verify navigation to stats page
    await expect(page).toHaveURL('/stats');
    await expect(page.getByRole('heading', { name: 'Statistics' })).toBeVisible();
  });
});

