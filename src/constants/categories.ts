import { Category } from '../data/flashcards'

export const CATEGORY_LABELS: Record<Category, string> = {
  animals: 'Animals',
  food: 'Food',
  verbs: 'Verbs',
} as const

export const isValidCategory = (category: string | undefined): category is Category => {
  return category !== undefined && ['animals', 'food', 'verbs'].includes(category)
}

