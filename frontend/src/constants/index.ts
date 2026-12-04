// Browser requests use the same-origin Next.js /api rewrite. Server-side
// rendering and build-time data fetches still need the backend origin.
const configuredApiUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, '');
export const API_BASE_URL = typeof window !== 'undefined'
  ? ''
  : configuredApiUrl || 'http://localhost:5002';

// ============================================================
// AUTHKEYS
// ============================================================
export const ACCESS_TOKEN_KEY = 'vaultledger_access_token';

// ============================================================
// PAGINATION
// ============================================================
export const DEFAULT_PAGE_SIZE = 10;

// ============================================================
// TAX CATEGORIES
// ============================================================
export const STANDARD_CATEGORIES = [
  'Meals & Entertainment',
  'Office Supplies',
  'Travel',
  'Software & Subscriptions',
  'Rent & Utilities',
  'Marketing & Advertising',
  'Professional Services',
  'Insurance',
  'Taxes & Licenses',
  'Other'
] as const;
