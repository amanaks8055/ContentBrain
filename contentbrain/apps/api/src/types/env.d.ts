declare namespace NodeJS {
  interface ProcessEnv {
    DATABASE_URL: string
    JWT_SECRET: string
    STRIPE_SECRET_KEY?: string
    STRIPE_WEBHOOK_SECRET?: string
    FRONTEND_URL: string
    OPENAI_API_KEY?: string
    OPENAI_MODEL?: string
    META_APP_ID?: string
    META_APP_SECRET?: string
    META_ACCESS_TOKEN?: string
    INSTAGRAM_BUSINESS_ACCOUNT_ID?: string
    GOOGLE_SERVICE_ACCOUNT_EMAIL?: string
    GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY?: string
    GOOGLE_DRIVE_FOLDER_ID?: string
  }
}