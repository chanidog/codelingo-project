import { authClient } from '#/lib/auth-client'

type AppSession = typeof authClient.$Infer.Session | null

export function useAppSession(initialSession: AppSession) {
  const { data, isPending, isRefetching } = authClient.useSession()

  if (isPending && !isRefetching && initialSession) {
    return initialSession
  }

  return data ?? initialSession
}
