# E2E Tests with Playwright

This directory contains End-to-End (E2E) tests for the Spanish Flashcards application using Playwright.

## Test Coverage

The E2E tests cover the following functionality:

### 1. Home Page Tests (`home-page.spec.ts`)
- ✅ Displays welcome message and navigation buttons
- ✅ Navigation to Study Mode
- ✅ Navigation to Quiz Mode
- ✅ Navigation to Stats Page

### 2. Category Selection Tests (`category-selection.spec.ts`)
- ✅ Displays Study Mode heading
- ✅ Shows all three categories (Animals, Food, Verbs)
- ✅ Navigation to each category's study session
- ✅ Back button functionality

### 3. Study Session Tests (`study-session.spec.ts`)
- ✅ Displays category name and progress
- ✅ Shows Spanish word on flashcard front
- ✅ Flips card to show English translation
- ✅ Answer buttons appear only after flipping
- ✅ Advances to next card when Right button clicked
- ✅ Advances to next card when Wrong button clicked
- ✅ Completes study session and shows completion screen
- ✅ Tracks incorrect answers and displays count
- ✅ Back button navigation

## Running Tests

### Run all E2E tests
```bash
npm run test:e2e
```

### Run tests in UI mode (interactive)
```bash
npm run test:e2e:ui
```

### Run tests in headed mode (see browser)
```bash
npm run test:e2e:headed
```

### Debug tests
```bash
npm run test:e2e:debug
```

### Run specific test file
```bash
npx playwright test e2e/home-page.spec.ts
```

### Run tests in a specific browser
```bash
npx playwright test --project=chromium
```

## Test Configuration

The Playwright configuration is in `playwright.config.ts`. It:
- Automatically starts the dev server before tests
- Uses Chromium browser
- Sets base URL to `http://localhost:5175`
- Generates HTML reports on test completion

## Viewing Test Reports

After running tests, view the HTML report:
```bash
npx playwright show-report
```

## Writing New Tests

When adding new features, add corresponding E2E tests:

1. Create a new test file in the `e2e/` directory
2. Follow the existing test structure
3. Use Playwright's best practices:
   - Use `getByRole`, `getByText`, `getByLabel` for queries
   - Use `expect().toBeVisible()` for assertions
   - Use `waitForTimeout` sparingly (prefer waiting for elements)

## Test Data

Tests use the actual flashcard data from `src/data/flashcards.ts`:
- Animals category: 4 cards
- Food category: 4 cards
- Verbs category: 4 cards

