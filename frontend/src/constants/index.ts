// Browser API requests use the Next.js same-origin /api rewrite.
export const API_BASE_URL = '';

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
