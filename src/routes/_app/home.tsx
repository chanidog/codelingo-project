import { createFileRoute } from '@tanstack/react-router'

import { useAppSession } from '#/hooks/use-app-session'

export const Route = createFileRoute('/_app/home')({
  component: HomePage,
})

function HomePage() {
  const { serverSession } = Route.useRouteContext()
  const session = useAppSession(serverSession)

  return (
    <>
      <h1 className="text-2xl font-bold">Welcome, {session?.user.name}</h1>
      <p className="text-muted-foreground">
        You are signed in as {session?.user.email}.
      </p>
    </>
  )
}
