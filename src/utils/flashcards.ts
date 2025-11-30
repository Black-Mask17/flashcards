import { Flashcard, Category } from '../data/flashcards'

export const getFlashcardsByCategory = (
  flashcards: Flashcard[],
  category: Category
): Flashcard[] => {
  return flashcards.filter((card) => card.category === category)
}

export const getCategoryCardCount = (
  flashcards: Flashcard[],
  category: Category
): number => {
  return getFlashcardsByCategory(flashcards, category).length
}

