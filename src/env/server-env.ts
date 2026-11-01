import { createEnv } from '@t3-oss/env-core'
import { z } from 'zod'

/*
 * Server-side environment variables. Never import this file from client code:
 * these values are only available in `process.env` on the server.
 */
export const serverEnv = createEnv({
  server: {
    DATABASE_URL: z.url(),
    SERVER_URL: z.url().optional(),
    BETTER_AUTH_URL: z.url().optional(),
    BETTER_AUTH_SECRET: z.string().min(1).optional(),
  },

  runtimeEnv: process.env,

  emptyStringAsUndefined: true,
})
