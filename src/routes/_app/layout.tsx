import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'
import { getSession } from '#/lib/session.functions.ts'

export const Route = createFileRoute('/_app')({
  beforeLoad: async () => {
    const session = await getSession()

    if (!session) {
      throw redirect({ to: '/sign-in' })
    }

    return { session }
  },
  component: RouteComponent,
})

function RouteComponent() {
  return <Outlet />
}
