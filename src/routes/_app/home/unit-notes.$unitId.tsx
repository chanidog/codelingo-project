import {
  createFileRoute,
  Navigate,
  useLoaderData,
} from '@tanstack/react-router'

import { Skeleton } from '#/components/ui/skeleton.tsx'

import { CoursePage } from './-components/course-page.tsx'
import { CourseMarkdown } from './-components/course-markdown.tsx'

export const Route = createFileRoute('/_app/home/unit-notes/$unitId')({
  pendingComponent: UnitNotesLoading,
  component: UnitNotesPage,
})

function UnitNotesPage() {
  const { unitId } = Route.useParams()
  const result = useLoaderData({ from: '/_app/home' })

  if (result.status !== 'ready') return null

  const course = result.course
  const unit = course.units.find((item) => item.id === unitId)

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
        courseId={course.id}
        revision={course.revision}
        path={unit.notesPath}
        label={`notes for ${unit.title}`}
      />
    </CoursePage>
  )
}

function UnitNotesLoading() {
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
