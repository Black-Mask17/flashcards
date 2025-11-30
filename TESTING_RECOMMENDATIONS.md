# Testing Recommendations for Spanish Flashcards App

## Testing Strategy Overview

This document outlines the recommended testing approach for the Spanish Flashcards application.

## Recommended Testing Stack

### Core Testing Tools
- **Vitest** - Fast, Vite-native test runner (replaces Jest for Vite projects)
- **React Testing Library** - Component testing with focus on user behavior
- **@testing-library/user-event** - Simulate user interactions
- **@testing-library/jest-dom** - Additional DOM matchers

### Installation
```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```

## Test Categories

### 1. Component Unit Tests

#### Flashcard Component
**Priority: HIGH**

Test cases:
- ✅ Renders Spanish word on front side by default
- ✅ Shows "Click to reveal translation" hint
- ✅ Flips to show English translation on click
- ✅ Right/Wrong buttons appear only after flipping
- ✅ Right button calls `onAnswer(true)`
- ✅ Wrong button calls `onAnswer(false)`
- ✅ Resets flip state when card prop changes
- ✅ Card has proper styling classes

**Example test structure:**
```typescript
describe('Flashcard', () => {
  it('displays Spanish word by default', () => {
    // Test implementation
  })
  
  it('flips to show English on click', () => {
    // Test implementation
  })
  
  it('shows answer buttons only after flip', () => {
    // Test implementation
  })
})
```

#### StudyPage Component
**Priority: HIGH**

Test cases:
- ✅ Filters flashcards by selected category
- ✅ Displays current card index and total
- ✅ Advances to next card when answer is submitted
- ✅ Tracks incorrect cards in state
- ✅ Shows completion screen after all cards
- ✅ Displays incorrect card count on completion
- ✅ Handles invalid category gracefully

#### CategorySelectionPage Component
**Priority: MEDIUM**

Test cases:
- ✅ Renders all three categories (Animals, Food, Verbs)
- ✅ Links navigate to correct study/quiz routes
- ✅ Shows correct mode label (Study Mode / Quiz Mode)
- ✅ Back button navigates correctly

#### HomePage Component
**Priority: LOW**

Test cases:
- ✅ Renders welcome message
- ✅ All navigation buttons are present
- ✅ Links navigate to correct routes

### 2. Integration Tests (User Flows)

**Priority: HIGH**

#### Complete Study Session Flow
```typescript
describe('Study Session Flow', () => {
  it('allows user to complete a full study session', async () => {
    // 1. Navigate: Home → Study → Category
    // 2. Flip card and mark as right/wrong
    // 3. Progress through all cards
    // 4. Verify completion screen
    // 5. Verify incorrect cards tracked
  })
})
```

#### Quiz Flow (When Implemented)
- Multiple choice quiz completion
- Fill-in-the-blank quiz with case-insensitive matching
- Quiz results display

### 3. Data Validation Tests

**Priority: MEDIUM**

#### Flashcard Data Tests
```typescript
describe('Flashcard Data', () => {
  it('all cards have required fields', () => {
    // Verify: spanish, english, category, quiz
  })
  
  it('all categories are valid', () => {
    // Verify: only 'animals', 'food', 'verbs'
  })
  
  it('quiz options include correct answer', () => {
    // Verify: correct answer is in options array
  })
  
  it('has at least 3 cards per category', () => {
    // Verify: minimum cards per category
  })
})
```

### 4. State Management Tests

**Priority: HIGH**

#### Incorrect Cards Tracking
```typescript
describe('Incorrect Cards Tracking', () => {
  it('tracks cards marked as wrong', () => {
    // Mark cards wrong, verify they're in state
  })
  
  it('does not track cards marked as right', () => {
    // Mark cards right, verify they're not tracked
  })
  
  it('persists incorrect cards through session', () => {
    // Verify state persists during study session
  })
})
```

#### Statistics (When Implemented)
- Accuracy calculation
- Category breakdown
- Total cards studied
- localStorage persistence

### 5. Routing Tests

**Priority: MEDIUM**

```typescript
describe('Routing', () => {
  it('renders HomePage at /', () => {})
  it('renders CategorySelectionPage at /study', () => {})
  it('renders StudyPage at /study/:category', () => {})
  it('handles invalid routes', () => {})
})
```

### 6. Edge Cases

**Priority: MEDIUM**

- Empty category (no cards)
- All cards marked wrong
- Rapid clicking/flipping
- localStorage unavailable (for stats)
- Invalid category in URL
- Browser back/forward navigation

## Test File Structure

```
src/
  components/
    Flashcard.tsx
    __tests__/
      Flashcard.test.tsx
  pages/
    StudyPage.tsx
    __tests__/
      StudyPage.test.tsx
  data/
    flashcards.ts
    __tests__/
      flashcards.test.ts
```

## Running Tests

### Setup in package.json
```json
{
  "scripts": {
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest --coverage"
  }
}
```

## Coverage Goals

- **Components**: 80%+ coverage
- **Critical paths**: 100% coverage (study flow, quiz flow)
- **Data validation**: 100% coverage
- **Edge cases**: Key scenarios covered

## Testing Best Practices

1. **Test user behavior, not implementation**
   - ✅ Test: "User can flip card to see translation"
   - ❌ Test: "isFlipped state is true"

2. **Use data-testid sparingly**
   - Prefer queries by role, label, or text
   - Use test-id only when necessary

3. **Test accessibility**
   - Ensure interactive elements are keyboard accessible
   - Verify ARIA labels where applicable

4. **Mock external dependencies**
   - Mock localStorage for persistence tests
   - Mock router for navigation tests

5. **Keep tests independent**
   - Each test should be able to run in isolation
   - Clean up state between tests

## Priority Order for Implementation

1. **Phase 1**: Flashcard component tests (core functionality)
2. **Phase 2**: StudyPage integration tests (user flow)
3. **Phase 3**: Data validation tests (prevent bugs)
4. **Phase 4**: Quiz component tests (when implemented)
5. **Phase 5**: Statistics and persistence tests (when implemented)

## Example Test Implementation

See `src/components/__tests__/Flashcard.test.tsx` for a complete example test file.

