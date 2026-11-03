import { neon } from '@neondatabase/serverless'
import { drizzle } from 'drizzle-orm/neon-http'

import { serverEnv } from '#/env/server-env'

import { authRelations } from './schema/auth'

const sql = neon(serverEnv.DATABASE_URL)

export const db = drizzle({
  client: sql,
  relations: { ...authRelations },
})
