import './src/env/load-env.ts'
import { defineConfig } from 'drizzle-kit'

import { serverEnv } from './src/env/server-env.ts'

export default defineConfig({
  out: './drizzle',
  schema: './src/db/schema',
  dialect: 'postgresql',
  dbCredentials: {
    url: serverEnv.DATABASE_URL,
  },
})
