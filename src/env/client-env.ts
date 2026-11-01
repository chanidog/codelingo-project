import { createEnv } from '@t3-oss/env-core'
import { z } from 'zod'

/*
 * Client-side environment variables. Only variables prefixed with `VITE_`
 * are exposed to the client bundle by Vite.
 */
export const clientEnv = createEnv({
  clientPrefix: 'VITE_',

  client: {
    VITE_APP_TITLE: z.string().min(1).optional(),
  },

  runtimeEnv: import.meta.env,

  emptyStringAsUndefined: true,
})
