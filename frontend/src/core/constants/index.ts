export const APP_NAME = 'DataFlow';

export const ROUTES = {
  HOME: '/',
  NOT_FOUND: '*',
} as const;

export const API_ENDPOINTS = {
  EXTERNAL: '/external',
  INTERNAL: '/internal',
} as const;

export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  USER_PREFERENCES: 'user_preferences',
} as const;
