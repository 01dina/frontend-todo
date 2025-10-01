// Application constants

export const APP_CONFIG = {
  APP_NAME: 'Todo List App',
  VERSION: '1.0.0',
  API_TIMEOUT: 5000,
} as const;

export const API_ENDPOINTS = {
  TODOS: '/api/todos',
  TODO_BY_ID: (id: string) => `/api/todos/${id}`,
} as const;

export const PRIORITY_OPTIONS = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
] as const;

export const CATEGORY_OPTIONS = [
  { value: 'work', label: 'Work' },
  { value: 'personal', label: 'Personal' },
  { value: 'shopping', label: 'Shopping' },
  { value: 'health', label: 'Health' },
  { value: 'other', label: 'Other' },
] as const;

export const LOCAL_STORAGE_KEYS = {
  TODOS: 'todos',
  THEME: 'theme',
  USER_PREFERENCES: 'userPreferences',
} as const;
