import { useQuery } from '@tanstack/react-query'
import { createFileRoute, Navigate, useHydrated } from '@tanstack/react-router'

import { Skeleton } from '#/components/ui/skeleton.tsx'
import { activeCourseQueryOptions } from '#/lib/course/queries.ts'

import { CoursePage } from './-components/course-page.tsx'
import { CourseMarkdown } from './-components/course-markdown.tsx'

export const Route = createFileRoute('/_app/home/unit-notes/$unitId')({
  component: UnitNotesPage,
})

function UnitNotesPage() {
  const { unitId } = Route.useParams()
  const hydrated = useHydrated()
  const activeCourse = useQuery({
    ...activeCourseQueryOptions,
    enabled: hydrated,
  })

  if (!hydrated || activeCourse.isPending) {
    return (
      <CoursePage>
        <div
          aria-label="Loading unit notes"
          aria-busy="true"
          className="flex min-h-48 items-center justify-center"
        >
          <Skeleton className="h-5 w-48" />
        </div>
      </CoursePage>
    )
  }

  if (activeCourse.isError) {
    return (
      <CoursePage>
        <p role="alert" className="text-destructive">
          We couldn’t read your active course from this browser.
        </p>
      </CoursePage>
    )
  }

  if (!activeCourse.data) return null

  const unit = activeCourse.data.units.find((item) => item.id === unitId)

  if (!unit) {
    return <Navigate to="/home" replace />
  }

  if (!unit.notesPath) {
    return (
      <CoursePage>
        <div className="flex min-h-48 items-center justify-center">
          <p className="text-muted-foreground">
            Notes for {unit.title} will appear here.
          </p>
        </div>
      </CoursePage>
    )
  }

  return (
    <CoursePage>
      <CourseMarkdown
        courseId={activeCourse.data.id}
        revision={activeCourse.data.revision}
        path={unit.notesPath}
        label={`notes for ${unit.title}`}
      />
    </CoursePage>
  )
}
