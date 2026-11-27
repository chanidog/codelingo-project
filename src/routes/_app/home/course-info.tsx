import { createFileRoute, useLoaderData } from '@tanstack/react-router'

import { Skeleton } from '#/components/ui/skeleton.tsx'

import { CoursePage } from './-components/course-page.tsx'
import { CourseMarkdown } from './-components/course-markdown.tsx'

export const Route = createFileRoute('/_app/home/course-info')({
  pendingComponent: CourseInfoLoading,
  component: CourseInfoPage,
})

function CourseInfoPage() {
  const result = useLoaderData({ from: '/_app/home' })

  if (result.status !== 'ready') return null

  const course = result.course

  if (!course.courseInfoPath) {
    return (
      <CoursePage>
        <div className="flex min-h-48 items-center justify-center">
          <p className="text-muted-foreground">
            Course information will appear here.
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
        path={course.courseInfoPath}
        label="course information"
      />
    </CoursePage>
  )
}

function CourseInfoLoading() {
  return (
    <CoursePage>
      <div
        aria-label="Loading course information"
        aria-busy="true"
        className="flex min-h-48 items-center justify-center"
      >
        <Skeleton className="h-5 w-48" />
      </div>
    </CoursePage>
  )
}
