export const PRICES = {
  creator: process.env.STRIPE_PRICE_CREATOR || '',
  pro: process.env.STRIPE_PRICE_PRO || '',
  max: process.env.STRIPE_PRICE_MAX || ''
} as const