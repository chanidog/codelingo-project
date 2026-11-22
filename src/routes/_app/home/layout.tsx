import { useQuery } from '@tanstack/react-query'
import {
  createFileRoute,
  Navigate,
  Outlet,
  useHydrated,
} from '@tanstack/react-router'

import { activeCourseQueryOptions } from '#/lib/course/queries.ts'

export const Route = createFileRoute('/_app/home')({
  component: HomeLayout,
})

function HomeLayout() {
  const hydrated = useHydrated()
  const activeCourse = useQuery({
    ...activeCourseQueryOptions,
    enabled: hydrated,
  })

  if (hydrated && activeCourse.isSuccess && !activeCourse.data) {
    return <Navigate to="/home/courses" replace />
  }

  return <Outlet />
}
