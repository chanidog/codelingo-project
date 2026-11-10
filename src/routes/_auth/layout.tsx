import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'
import { getSession } from '#/lib/session.functions.ts'

export const Route = createFileRoute('/_auth')({
  beforeLoad: async () => {
    const session = await getSession()

    if (session) {
      throw redirect({ to: '/home' })
    }
  },
  component: RouteComponent,
})

// TODO: add other auth routes
function RouteComponent() {
  return (
    <div className="bg-background flex min-h-screen flex-col items-center justify-center p-8">
      <div className="w-full max-w-md space-y-6">
        <Outlet />
      </div>
    </div>
  )
}
