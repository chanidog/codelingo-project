import { drizzle } from 'drizzle-orm/node-postgres'

import { serverEnv } from '#/env/server-env'

import * as authSchema from './auth-schema.ts'
import * as appSchema from './schema.ts'

export const db = drizzle(serverEnv.DATABASE_URL, {
  schema: { ...appSchema, ...authSchema },
})
