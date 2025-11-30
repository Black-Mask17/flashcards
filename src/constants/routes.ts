export const ROUTES = {
  HOME: '/',
  STUDY: '/study',
  STUDY_CATEGORY: (category: string) => `/study/${category}`,
  QUIZ: '/quiz',
  QUIZ_CATEGORY: (category: string) => `/quiz/${category}`,
  STATS: '/stats',
} as const

