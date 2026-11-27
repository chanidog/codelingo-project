import { useState } from 'react'
import type { ReactNode } from 'react'
import { createFileRoute, Link, useLoaderData } from '@tanstack/react-router'
import {
  ArrowLeftIcon,
  BookOpenIcon,
  CheckIcon,
  FileTextIcon,
  StarIcon,
} from 'lucide-react'

import { Badge } from '#/components/ui/badge.tsx'
import { Button } from '#/components/ui/button.tsx'
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '#/components/ui/card.tsx'
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '#/components/ui/popover.tsx'
import { Skeleton } from '#/components/ui/skeleton.tsx'
import { buildUnitLessonPaths } from '#/lib/course/lesson-path.ts'
import type { LessonOffset } from '#/lib/course/lesson-path.ts'
import { getCourseCompletion, getLessonStates } from '#/lib/course/progress.ts'

export const Route = createFileRoute('/_app/home/')({
  pendingComponent: CourseOverviewLoading,
  component: HomePage,
})

function HomePage() {
  const [openLessonId, setOpenLessonId] = useState<string | null>(null)
  const activeCourse = useLoaderData({ from: '/_app/home' })

  if (activeCourse.status !== 'ready') return null

  const course = activeCourse.course
  const unitLessonPaths = buildUnitLessonPaths(
    course.units.map((unit) => unit.lessons.length),
  )
  const lessonStates = getLessonStates(course, completedLessonIds)
  const courseProgress = getCourseCompletion(course, completedLessonIds)

  return (
    <CourseHomeShell>
      <section className="mx-auto flex w-full flex-col gap-8 md:max-w-lg">
        <header className="bg-background border-border sticky top-0 z-30 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 border-b py-2">
          <Button
            variant="ghost"
            render={<Link to="/home/courses" />}
            nativeButton={false}
            aria-label="Back to courses"
            className="justify-self-start"
          >
            <ArrowLeftIcon />
            <span className="hidden sm:inline">Courses</span>
          </Button>
          <h1 className="text-muted-foreground max-w-[40vw] truncate text-center font-bold tracking-tight lg:max-w-lg">
            {course.title}
          </h1>
          <Button
            variant="default"
            render={<Link to="/home/course-info" />}
            nativeButton={false}
            aria-label="About course"
            className="justify-self-end"
          >
            <BookOpenIcon />
            <span className="hidden sm:inline">About course</span>
          </Button>
        </header>

        <div className="flex flex-col gap-8">
          {course.units.map((unit, unitIndex) => (
            <section
              key={unit.id}
              aria-labelledby={`unit-${unit.id}-title`}
              className="flex flex-col gap-3"
            >
              <Card className="bg-secondary text-secondary-foreground gap-0 overflow-hidden border-2 border-[oklch(from_var(--secondary)_calc(l_-_0.16)_c_h)] py-0 shadow-none ring-0">
                <CardHeader className="gap-0 px-5 py-4">
                  <div className="flex items-center justify-between gap-0">
                    <p className="text-xl leading-tight font-extrabold">
                      Unit {unitIndex + 1}
                    </p>
                    <Button
                      variant="secondary"
                      render={
                        <Link
                          to="/home/unit-notes/$unitId"
                          params={{ unitId: unit.id }}
                        />
                      }
                      nativeButton={false}
                      aria-label={`Unit notes for ${unit.title}`}
                      className="shrink-0 border-2 active:border-b-2"
                    >
                      <FileTextIcon />
                      <span className="hidden sm:inline">Unit notes</span>
                    </Button>
                  </div>
                  <CardTitle
                    id={`unit-${unit.id}-title`}
                    className="text-secondary-foreground text-base leading-normal font-normal"
                  >
                    {unit.title}
                  </CardTitle>
                </CardHeader>
              </Card>

              <ol
                aria-label={`Lessons in ${unit.title}`}
                className="flex flex-col items-center gap-3 py-2"
              >
                {unit.lessons.map((lesson, lessonIndex) => {
                  const lessonState = lessonStates.get(lesson.id) ?? 'locked'
                  const isCompleted = lessonState === 'completed'
                  const isUnlocked = lessonState === 'unlocked'
                  const isLocked = lessonState === 'locked'
                  const lessonLabel = `Lesson ${lessonIndex + 1}: ${lesson.title}`

                  return (
                    <li
                      key={lesson.id}
                      className={
                        lessonOffsetClasses[
                          unitLessonPaths[unitIndex]?.[lessonIndex] ?? 0
                        ]
                      }
                    >
                      <div
                        className={`relative flex items-center justify-center ${isUnlocked ? 'size-[88px]' : 'size-14'}`}
                      >
                        {isUnlocked ? (
                          <div
                            aria-hidden="true"
                            className={`border-border bg-background text-secondary after:border-border after:bg-background pointer-events-none absolute bottom-[calc(100%_-_16px)] left-1/2 z-20 mb-2 inline-flex w-fit -translate-x-1/2 items-center gap-1.5 rounded border-2 px-3 py-1.5 text-xs font-semibold whitespace-nowrap uppercase transition-opacity after:absolute after:bottom-[-6.5px] after:left-1/2 after:size-2.5 after:-translate-x-1/2 after:rotate-45 after:border-r-2 after:border-b-2 motion-safe:animate-bounce ${openLessonId === lesson.id ? 'opacity-50' : 'opacity-100'}`}
                          >
                            START
                          </div>
                        ) : null}
                        {isUnlocked ? (
                          <LessonProgressRing progress={courseProgress} />
                        ) : null}
                        <Popover
                          open={openLessonId === lesson.id}
                          onOpenChange={(open) => {
                            setOpenLessonId(open ? lesson.id : null)
                          }}
                        >
                          <PopoverTrigger
                            render={
                              <Button
                                type="button"
                                variant={isLocked ? 'locked' : 'secondary'}
                                size="icon-lg"
                                aria-label={`${lessonLabel}${isCompleted ? ' (completed)' : isLocked ? ' (locked)' : ''}`}
                                className="relative z-10 size-14 rounded-full p-0"
                              />
                            }
                          >
                            {isCompleted ? (
                              <CheckIcon className="size-6" />
                            ) : (
                              <StarIcon
                                className="size-6"
                                fill="currentColor"
                              />
                            )}
                          </PopoverTrigger>
                          <PopoverContent
                            className="w-56 gap-3"
                            sideOffset={isUnlocked ? 16 : 4}
                          >
                            <PopoverHeader className="gap-1">
                              <PopoverTitle className="flex items-center gap-2 text-lg font-semibold">
                                Lesson {lessonIndex + 1}
                                {isLocked ? (
                                  <Badge variant="locked">Locked</Badge>
                                ) : null}
                              </PopoverTitle>
                              <PopoverDescription className="text-foreground text-base">
                                {lesson.title}
                              </PopoverDescription>
                            </PopoverHeader>
                            {isUnlocked ? (
                              <p className="text-muted-foreground text-sm">
                                Quiz 1 of {lesson.quizzes.length}
                              </p>
                            ) : null}
                            {isLocked ? (
                              <p className="text-muted-foreground text-sm">
                                Finish the previous lesson to unlock this one.
                              </p>
                            ) : null}
                            <Button
                              type="button"
                              variant={isLocked ? 'locked' : 'primary'}
                              className="w-full"
                            >
                              Start quiz
                            </Button>
                          </PopoverContent>
                        </Popover>
                      </div>
                    </li>
                  )
                })}
              </ol>
            </section>
          ))}
        </div>
      </section>
    </CourseHomeShell>
  )
}

function CourseHomeShell({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)_0rem] gap-0 motion-safe:transition-[grid-template-columns,gap] motion-safe:duration-300 motion-safe:ease-out @min-[50rem]:grid-cols-[minmax(0,1fr)_16rem] @min-[50rem]:gap-8">
      {children}
      <div
        data-slot="course-sidebar-viewport"
        className="sticky top-0 h-[calc(100svh-3rem)] self-start overflow-hidden"
      >
        <aside
          aria-label="Course sidebar"
          data-slot="course-sidebar"
          className="text-sidebar-foreground pointer-events-none h-full w-64 translate-x-full motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out @min-[50rem]:pointer-events-auto @min-[50rem]:translate-x-0"
        >
          <Card size="sm" className="my-4">
            <CardHeader>
              <CardTitle>Placeholder</CardTitle>
              <CardDescription>Future sidebar content.</CardDescription>
            </CardHeader>
          </Card>
        </aside>
      </div>
    </div>
  )
}

function LessonProgressRing({ progress }: { progress: number }) {
  const percentage = Math.round(progress * 100)

  return (
    <svg
      viewBox="0 0 88 88"
      role="progressbar"
      aria-label="Course progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percentage}
      className="pointer-events-none absolute inset-0 size-full -rotate-90"
    >
      <circle
        cx="44"
        cy="44"
        r="37"
        fill="none"
        strokeWidth="6"
        className="stroke-border"
      />
      {progress > 0 ? (
        <circle
          cx="44"
          cy="44"
          r="37"
          fill="none"
          strokeWidth="6"
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray={100}
          strokeDashoffset={100 - progress * 100}
          className="stroke-secondary transition-[stroke-dashoffset] duration-300"
        />
      ) : null}
    </svg>
  )
}

const completedLessonIds: ReadonlySet<string> = new Set()

const lessonOffsetClasses: Record<LessonOffset, string> = {
  [-2]: '-translate-x-10',
  [-1]: '-translate-x-5',
  0: 'translate-x-0',
  1: 'translate-x-5',
  2: 'translate-x-10',
}

function CourseOverviewLoading() {
  const unitLessonPaths = buildUnitLessonPaths([5])

  return (
    <CourseHomeShell>
      <section
        aria-label="Loading your course"
        aria-busy="true"
        className="mx-auto flex w-full flex-col gap-8 md:max-w-lg"
      >
        <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2">
          <Skeleton className="h-9 w-24" />
          <Skeleton className="h-9 w-40" />
          <Skeleton className="size-9 justify-self-end" />
        </div>
        <div className="flex flex-col gap-8">
          {unitLessonPaths.map((lessonPath, unit) => (
            <div key={unit} className="flex flex-col gap-3">
              <Skeleton className="h-24 rounded-xl" />
              <div className="flex flex-col items-center gap-3 py-2">
                {lessonPath.map((offset, lesson) => (
                  <Skeleton
                    key={lesson}
                    className={`size-14 rounded-full ${lessonOffsetClasses[offset]}`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </CourseHomeShell>
  )
}
