import { CheckIcon } from 'lucide-react'

import { Spinner } from '#/components/ui/spinner.tsx'
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from '#/components/ui/card.tsx'
import type { CourseCatalogEntry } from '#/lib/course/metadata.ts'
import { cn } from 'cn'

export function CourseCard({
  course,
  isActive,
  isDisabled,
  isLoading,
  onSelect,
}: {
  course: CourseCatalogEntry
  isActive: boolean
  isDisabled: boolean
  isLoading: boolean
  onSelect: () => void
}) {
  return (
    <Card
      aria-busy={isLoading}
      className={cn(
        'relative gap-0 overflow-hidden rounded-xl border-2 border-b-4 py-0 shadow-none transition-colors',
        isActive ? 'border-primary' : 'border-border hover:border-primary/60',
        isDisabled && !isLoading && 'opacity-70',
      )}
    >
      <CardHeader className="min-h-20 px-5 py-5 pr-14">
        <CardTitle className="text-lg leading-tight font-extrabold">
          {course.title}
        </CardTitle>
        {isActive || isLoading ? (
          <CardAction className="pointer-events-none absolute top-4 right-4">
            <span
              className={cn(
                'flex size-8 items-center justify-center rounded-full',
                isLoading
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground',
              )}
            >
              {isLoading ? (
                <Spinner aria-hidden="true" />
              ) : (
                <CheckIcon aria-hidden="true" />
              )}
            </span>
          </CardAction>
        ) : null}
      </CardHeader>
      <CardContent className="flex min-h-48 items-center justify-center px-5 pt-0 pb-6">
        <img
          src={course.logo ?? '/book-open.svg'}
          alt=""
          width={128}
          height={128}
          loading="lazy"
          className="size-32 object-contain"
        />
      </CardContent>
      <button
        type="button"
        aria-label={
          isLoading
            ? `Adding ${course.title}`
            : isActive
              ? `${course.title}, current course`
              : `Select ${course.title}`
        }
        aria-pressed={isActive}
        onClick={onSelect}
        disabled={isDisabled}
        className="focus-visible:ring-ring/60 absolute inset-0 z-10 rounded-xl bg-transparent outline-none focus-visible:ring-4 disabled:pointer-events-none disabled:cursor-wait"
      />
    </Card>
  )
}
