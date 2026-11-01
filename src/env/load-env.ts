import { config } from 'dotenv'

/*
 * Loads .env files into `process.env` for tooling that runs outside Vite,
 * such as drizzle-kit. Must be imported before any module that reads env vars.
 */
config({ path: ['.env.local', '.env'] })
