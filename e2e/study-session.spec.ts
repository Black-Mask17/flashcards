import { test, expect } from '@playwright/test';

test.describe('Study Session', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to a study session
    await page.goto('/study/animals');
  });

  test('should display category name and progress', async ({ page }) => {
    // Check for category heading
    await expect(page.getByRole('heading', { name: 'Animals' })).toBeVisible();

    // Check for progress indicator (e.g., "Card 1 of 4")
    await expect(page.getByText(/Card \d+ of \d+/)).toBeVisible();
  });

  test('should display Spanish word on flashcard front', async ({ page }) => {
    // The flashcard should show Spanish text
    // We'll look for text that appears in the flashcard (Spanish words from animals category)
    const flashcard = page.locator('.flashcard');
    await expect(flashcard).toBeVisible();

    // Check that hint text is visible (indicates front side)
    await expect(page.getByText('Click to reveal translation')).toBeVisible();
  });

  test('should flip card to show English translation when clicked', async ({ page }) => {
    // Click on the flashcard to flip it
    const flashcard = page.locator('.flashcard');
    await flashcard.click();

    // Wait for flip animation and check that answer buttons appear
    await expect(page.getByRole('button', { name: /✅ Right/i })).toBeVisible({ timeout: 2000 });
    await expect(page.getByRole('button', { name: /❌ Wrong/i })).toBeVisible();

    // The hint text should no longer be visible after flip
    await expect(page.getByText('Click to reveal translation')).not.toBeVisible();
  });

  test('should show answer buttons only after flipping', async ({ page }) => {
    // Initially, answer buttons should not be visible
    await expect(page.getByRole('button', { name: /✅ Right/i })).not.toBeVisible();
    await expect(page.getByRole('button', { name: /❌ Wrong/i })).not.toBeVisible();

    // Flip the card
    await page.locator('.flashcard').click();

    // Now answer buttons should be visible
    await expect(page.getByRole('button', { name: /✅ Right/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /❌ Wrong/i })).toBeVisible();
  });

  test('should advance to next card when Right button is clicked', async ({ page }) => {
    // Flip the card
    await page.locator('.flashcard').click();

    // Wait for buttons to appear
    await expect(page.getByRole('button', { name: /✅ Right/i })).toBeVisible();

    // Get initial progress text
    const initialProgress = await page.getByText(/Card \d+ of \d+/).textContent();
    const initialCardNumber = parseInt(initialProgress!.match(/Card (\d+)/)?.[1] || '0');

    // Click Right button
    await page.getByRole('button', { name: /✅ Right/i }).click();

    // Wait for next card to load
    await page.waitForTimeout(500);

    // Check that progress has advanced
    const newProgress = await page.getByText(/Card \d+ of \d+/).textContent();
    const newCardNumber = parseInt(newProgress!.match(/Card (\d+)/)?.[1] || '0');

    expect(newCardNumber).toBe(initialCardNumber + 1);

    // Card should be reset (hint should be visible again)
    await expect(page.getByText('Click to reveal translation')).toBeVisible();
  });

  test('should advance to next card when Wrong button is clicked', async ({ page }) => {
    // Flip the card
    await page.locator('.flashcard').click();

    // Wait for buttons to appear
    await expect(page.getByRole('button', { name: /❌ Wrong/i })).toBeVisible();

    // Get initial progress text
    const initialProgress = await page.getByText(/Card \d+ of \d+/).textContent();
    const initialCardNumber = parseInt(initialProgress!.match(/Card (\d+)/)?.[1] || '0');

    // Click Wrong button
    await page.getByRole('button', { name: /❌ Wrong/i }).click();

    // Wait for next card to load
    await page.waitForTimeout(500);

    // Check that progress has advanced
    const newProgress = await page.getByText(/Card \d+ of \d+/).textContent();
    const newCardNumber = parseInt(newProgress!.match(/Card (\d+)/)?.[1] || '0');

    expect(newCardNumber).toBe(initialCardNumber + 1);

    // Card should be reset (hint should be visible again)
    await expect(page.getByText('Click to reveal translation')).toBeVisible();
  });

  test('should complete study session and show completion screen', async ({ page }) => {
    // Navigate to a category with known number of cards (animals has 4 cards)
    await page.goto('/study/animals');

    // Progress through all cards
    // We'll click through all cards quickly
    for (let i = 0; i < 4; i++) {
      // Flip card
      await page.locator('.flashcard').click();
      
      // Wait for buttons
      await expect(page.getByRole('button', { name: /✅ Right/i })).toBeVisible({ timeout: 2000 });
      
      // Click Right to advance
      await page.getByRole('button', { name: /✅ Right/i }).click();
      
      // Wait a bit for next card
      await page.waitForTimeout(300);
    }

    // After all cards, should see completion screen
    await expect(page.getByRole('heading', { name: /Study Complete! 🎉/i })).toBeVisible();
    await expect(page.getByText(/You've reviewed all \d+ cards/)).toBeVisible();
  });

  test('should track incorrect answers and display count on completion', async ({ page }) => {
    await page.goto('/study/animals');

    // Mark first card as wrong
    await page.locator('.flashcard').click();
    await expect(page.getByRole('button', { name: /❌ Wrong/i })).toBeVisible();
    await page.getByRole('button', { name: /❌ Wrong/i }).click();
    await page.waitForTimeout(300);

    // Mark second card as wrong
    await page.locator('.flashcard').click();
    await expect(page.getByRole('button', { name: /❌ Wrong/i })).toBeVisible();
    await page.getByRole('button', { name: /❌ Wrong/i }).click();
    await page.waitForTimeout(300);

    // Mark remaining cards as right to complete session
    for (let i = 0; i < 2; i++) {
      await page.locator('.flashcard').click();
      await expect(page.getByRole('button', { name: /✅ Right/i })).toBeVisible();
      await page.getByRole('button', { name: /✅ Right/i }).click();
      await page.waitForTimeout(300);
    }

    // Check completion screen shows incorrect count
    await expect(page.getByRole('heading', { name: /Study Complete! 🎉/i })).toBeVisible();
    await expect(page.getByText(/You got 2 card\(s\) wrong/)).toBeVisible();
  });

  test('should have back button that navigates to category selection', async ({ page }) => {
    const backButton = page.getByRole('link', { name: /← Back to Categories/i });
    await expect(backButton).toBeVisible();

    await backButton.click();
    await expect(page).toHaveURL('/study');
  });
});

