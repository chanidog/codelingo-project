import { useState, useTransition } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import {
  createFileRoute,
  useNavigate,
  useHydrated,
} from '@tanstack/react-router'
import { UsersRound } from 'lucide-react'

import { Button } from '#/components/ui/button.tsx'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '#/components/ui/empty.tsx'
import { Skeleton } from '#/components/ui/skeleton.tsx'
import type { CourseCatalogEntry } from '#/lib/course/metadata.ts'
import {
  activeCourseQueryOptions,
  courseCatalogQueryOptions,
  installAndActivateCourse,
} from '#/lib/course/queries.ts'

import { CourseCard } from './-components/course-card.tsx'

export const Route = createFileRoute('/_app/home_/courses')({
  component: CoursesPage,
})

const communityCourses: Array<CourseCatalogEntry> = []

function CoursesPage() {
  const hydrated = useHydrated()
  const queryClient = useQueryClient()
  const navigate = useNavigate({ from: '/home/courses' })
  const [isPending, startTransition] = useTransition()
  const [selectingCourse, setSelectingCourse] =
    useState<CourseCatalogEntry | null>(null)
  const [selectionError, setSelectionError] = useState<string | null>(null)

  const catalog = useQuery({
    ...courseCatalogQueryOptions,
    enabled: hydrated,
  })
  const activeCourse = useQuery({
    ...activeCourseQueryOptions,
    enabled: hydrated,
  })

  function selectCourse(course: CourseCatalogEntry) {
    setSelectingCourse(course)
    setSelectionError(null)

    startTransition(async () => {
      try {
        const storedCourse = await installAndActivateCourse(course)

        queryClient.setQueryData(
          activeCourseQueryOptions.queryKey,
          storedCourse,
        )
        await navigate({ to: '/home' })
      } catch {
        setSelectionError('We couldn’t select this course. Please try again.')
      } finally {
        setSelectingCourse(null)
      }
    })
  }

  if (!hydrated || catalog.isPending || activeCourse.isPending) {
    return <CoursesLoading />
  }

  if (catalog.isError) {
    return (
      <section className="flex w-full max-w-5xl flex-col gap-4">
        <h1 className="text-3xl font-extrabold tracking-tight">Courses</h1>
        <p role="alert" className="text-destructive">
          We couldn’t load the course catalog.
        </p>
        <div>
          <Button
            variant="outline"
            onClick={() =>
              queryClient.invalidateQueries({
                queryKey: courseCatalogQueryOptions.queryKey,
              })
            }
          >
            Try again
          </Button>
        </div>
      </section>
    )
  }

  return (
    <section className="flex w-full max-w-5xl flex-col gap-10">
      <header>
        <h1 className="text-3xl font-extrabold tracking-tight">Courses</h1>
      </header>

      {activeCourse.isError ? (
        <p role="alert" className="text-destructive text-sm">
          We couldn’t check which course is active. You can still choose a
          course.
        </p>
      ) : null}

      {selectionError ? (
        <p role="alert" className="text-destructive text-sm">
          {selectionError}
        </p>
      ) : null}
      {selectingCourse ? (
        <p className="sr-only" role="status" aria-live="polite">
          Adding {selectingCourse.title}…
        </p>
      ) : null}

      <section
        aria-labelledby="official-courses-heading"
        className="flex flex-col gap-4"
      >
        <h2 id="official-courses-heading" className="text-xl font-extrabold">
          Official
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {catalog.data.officialCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              isActive={activeCourse.data?.id === course.id}
              isDisabled={isPending}
              isLoading={selectingCourse?.id === course.id}
              onSelect={() => selectCourse(course)}
            />
          ))}
        </div>
      </section>

      <section
        aria-labelledby="community-courses-heading"
        className="flex flex-col gap-4"
      >
        <h2 id="community-courses-heading" className="text-xl font-extrabold">
          Community
        </h2>
        {communityCourses.length ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {communityCourses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                isActive={activeCourse.data?.id === course.id}
                isDisabled={isPending}
                isLoading={selectingCourse?.id === course.id}
                onSelect={() => selectCourse(course)}
              />
            ))}
          </div>
        ) : (
          <Empty className="border-border bg-muted/30 min-h-56 rounded-xl border border-dashed">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <UsersRound aria-hidden="true" />
              </EmptyMedia>
              <EmptyTitle>No community courses yet</EmptyTitle>
              <EmptyDescription>
                Community courses will appear here.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
      </section>
    </section>
  )
}

function CoursesLoading() {
  return (
    <section
      aria-label="Loading courses"
      aria-busy="true"
      className="flex w-full max-w-5xl flex-col gap-8"
    >
      <Skeleton className="h-10 w-48" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2].map((card) => (
          <Skeleton key={card} className="h-72 rounded-xl" />
        ))}
      </div>
    </section>
  )
}
