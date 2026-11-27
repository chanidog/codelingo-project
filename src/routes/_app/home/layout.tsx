import { createFileRoute, Link, Navigate, Outlet } from '@tanstack/react-router'

import { Button } from '#/components/ui/button.tsx'
import { loadActiveCourseResult } from '#/lib/course/queries.ts'

export const Route = createFileRoute('/_app/home')({
  ssr: false,
  loader: () => loadActiveCourseResult(),
  component: HomeLayout,
})

function HomeLayout() {
  const result = Route.useLoaderData()

  if (result.status === 'empty') {
    return <Navigate to="/home/courses" replace />
  }

  if (result.status === 'error') {
    return (
      <section className="mx-auto flex w-full max-w-xl flex-col gap-4">
        <h1 className="text-3xl font-extrabold tracking-tight">Course</h1>
        <p role="alert" className="text-destructive">
          {result.message}
        </p>
        <div>
          <Button
            variant="outline"
            render={<Link to="/home/courses" />}
            nativeButton={false}
          >
            Browse courses
          </Button>
        </div>
      </section>
    )
  }

  return <Outlet />
}
