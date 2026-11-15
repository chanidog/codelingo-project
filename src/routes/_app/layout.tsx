import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'
import { createIsomorphicFn } from '@tanstack/react-start'
import { getCookie } from '@tanstack/react-start/server'

import { Separator } from '#/components/ui/separator.tsx'
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from '#/components/ui/sidebar.tsx'
import { authClient } from '#/lib/auth-client.ts'
import { getSession } from '#/lib/session.functions.ts'
import { useAppSession } from '#/hooks/use-app-session'

import { AppSidebar } from './-components/app-sidebar.tsx'

const getSidebarOpen = createIsomorphicFn()
  .server(() => getCookie('sidebar_state') !== 'false')
  .client(() => !document.cookie.includes('sidebar_state=false'))

export const Route = createFileRoute('/_app')({
  beforeLoad: async () => {
    const serverSession = await getSession()

    if (!serverSession) {
      throw redirect({ to: '/sign-in' })
    }

    return { serverSession, sidebarOpen: getSidebarOpen() }
  },
  component: RouteComponent,
})

function RouteComponent() {
  const { serverSession, sidebarOpen } = Route.useRouteContext()

  authClient.hydrateSession(serverSession)

  const session = useAppSession(serverSession)

  if (!session) {
    return null
  }

  return (
    <SidebarProvider defaultOpen={sidebarOpen}>
      <AppSidebar
        user={{
          name: session.user.name,
          email: session.user.email,
        }}
      />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 px-4 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
          <SidebarTrigger className="-ml-1" />
          <Separator
            orientation="vertical"
            className="mr-2 data-vertical:h-4 data-vertical:self-auto"
          />
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
