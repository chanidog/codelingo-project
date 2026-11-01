import { neon } from '@neondatabase/serverless'

import { serverEnv } from '#/env/server-env'

let client: ReturnType<typeof neon> | undefined

export function getClient() {
  client ??= neon(serverEnv.DATABASE_URL)
  return client
}
