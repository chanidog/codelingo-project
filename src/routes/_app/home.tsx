import { Button } from '#/components/ui/button.tsx'
import { authClient } from '#/lib/auth-client.ts'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/home')({
  component: HomePage,
})

function HomePage() {
  const { session } = Route.useRouteContext()

  return (
    <div className="flex min-h-screen flex-col p-8">
      <h1 className="text-2xl font-bold">Welcome, {session.user.name}</h1>
      <p className="text-muted-foreground mt-2">
        You are signed in as {session.user.email}.
      </p>
      <Button onClick={() => authClient.signOut()}>Signout</Button>
    </div>
  )
}
