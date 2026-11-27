import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'
import { createIsomorphicFn } from '@tanstack/react-start'
import { getCookie } from '@tanstack/react-start/server'

import { ScrollArea } from '#/components/ui/scroll-area.tsx'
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
import { CourseStatusBar } from './home/-components/course-status-bar.tsx'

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
    <SidebarProvider defaultOpen={sidebarOpen} className="h-svh min-h-0">
      <AppSidebar
        user={{
          name: session.user.name,
          email: session.user.email,
        }}
      />
      <SidebarInset className="min-h-0 overflow-hidden">
        <header className="bg-background flex h-12 shrink-0 items-center gap-2 px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator
            orientation="vertical"
            className="mr-2 data-vertical:h-4 data-vertical:self-auto"
          />
          <CourseStatusBar />
        </header>
        <ScrollArea className="min-h-0 flex-1">
          <div className="@container flex min-h-full flex-col gap-4 p-4 pt-0">
            <Outlet />
          </div>
        </ScrollArea>
      </SidebarInset>
    </SidebarProvider>
  )
}
