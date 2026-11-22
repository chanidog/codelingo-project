export type LessonState = 'completed' | 'unlocked' | 'locked'

type CourseOutline = {
  units: Array<{ lessons: Array<{ id: string }> }>
}

export function getLessonStates(
  course: CourseOutline,
  completedLessonIds: ReadonlySet<string>,
): Map<string, LessonState> {
  const states = new Map<string, LessonState>()
  let hasUnlockedLesson = false

  for (const unit of course.units) {
    for (const lesson of unit.lessons) {
      if (completedLessonIds.has(lesson.id)) {
        states.set(lesson.id, 'completed')
      } else if (!hasUnlockedLesson) {
        states.set(lesson.id, 'unlocked')
        hasUnlockedLesson = true
      } else {
        states.set(lesson.id, 'locked')
      }
    }
  }

  return states
}

export function getCourseCompletion(
  course: CourseOutline,
  completedLessonIds: ReadonlySet<string>,
): number {
  const lessons = course.units.flatMap((unit) => unit.lessons)

  if (lessons.length === 0) return 0

  const completedCount = lessons.filter((lesson) =>
    completedLessonIds.has(lesson.id),
  ).length

  return completedCount / lessons.length
}
