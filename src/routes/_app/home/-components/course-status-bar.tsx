import { useQuery } from '@tanstack/react-query'
import { Link, useHydrated } from '@tanstack/react-router'
import { SquareDashedPlus } from 'lucide-react'
import { cn } from 'cn'

import { Button } from '#/components/ui/button.tsx'
import { Skeleton } from '#/components/ui/skeleton.tsx'
import { defaultLearningStats } from '#/lib/learning-stats.ts'
import { activeCourseQueryOptions } from '#/lib/course/queries.ts'

export function CourseStatusBar() {
  const hydrated = useHydrated()
  const activeCourse = useQuery({
    ...activeCourseQueryOptions,
    enabled: hydrated,
  })

  if (!hydrated || activeCourse.isPending) {
    return (
      <div
        aria-label="Loading course status"
        aria-busy="true"
        className="ml-auto flex w-64 max-w-full items-center justify-between gap-1"
      >
        <Skeleton className="size-8 rounded-md" />
        <Skeleton className="h-8 w-12" />
        <Skeleton className="h-8 w-12" />
        <Skeleton className="h-8 w-12" />
      </div>
    )
  }

  if (activeCourse.isError) return null

  const course = activeCourse.data

  return (
    <div
      role="group"
      aria-label="Course status"
      className="ml-auto flex w-64 max-w-full items-center justify-between gap-1"
    >
      {course ? (
        <Button
          variant="ghost"
          size="icon-sm"
          render={<Link to="/home/course-info" />}
          nativeButton={false}
          aria-label="Course information"
        >
          <img
            src={course.logo ?? '/book-open.svg'}
            alt=""
            width={32}
            height={32}
            className="size-8 object-contain"
          />
        </Button>
      ) : (
        <Button
          variant="ghost"
          size="icon-sm"
          render={<Link to="/home/courses" />}
          nativeButton={false}
          aria-label="Choose a course"
        >
          <SquareDashedPlus className="size-5" />
        </Button>
      )}

      <StatButton
        icon="/fire.svg"
        value={defaultLearningStats.streak}
        label={`Streak: ${defaultLearningStats.streak} days`}
        className="text-yellow hover:text-yellow"
      />
      <StatButton
        icon="/premium.svg"
        value={defaultLearningStats.points}
        label={`Points: ${defaultLearningStats.points}`}
        className="text-sky hover:text-sky"
      />
      <StatButton
        icon="/heart.svg"
        value={defaultLearningStats.health}
        label={`Health: ${defaultLearningStats.health} out of ${defaultLearningStats.maxHealth}`}
        className="text-maroon hover:text-maroon"
      />
    </div>
  )
}

function StatButton({
  icon,
  value,
  label,
  className,
}: {
  icon: string
  value: number
  label: string
  className?: string
}) {
  return (
    <Button
      type="button"
      size="sm"
      variant="ghost"
      aria-label={label}
      className={cn('px-2', className)}
    >
      <img src={icon} alt="" width={20} height={20} className="size-5" />
      <span>{value}</span>
    </Button>
  )
}
