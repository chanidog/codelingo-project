export type LessonOffset = -2 | -1 | 0 | 1 | 2

type LessonDirection = -1 | 1

function buildPath(
  direction: LessonDirection,
  lessonCount: number,
): {
  offsets: Array<LessonOffset>
  nextDirection: LessonDirection
} {
  if (lessonCount <= 0) {
    return { offsets: [], nextDirection: direction }
  }

  const offsets: Array<LessonOffset> = [0]
  let position: LessonOffset = 0
  let nextDirection = direction

  for (let lessonIndex = 1; lessonIndex < lessonCount; lessonIndex += 1) {
    position = (position + nextDirection) as LessonOffset
    offsets.push(position)

    if (position === -2 && nextDirection === -1) {
      nextDirection = 1
    } else if (position === 2 && nextDirection === 1) {
      nextDirection = -1
    }
  }

  return { offsets, nextDirection }
}

export function buildUnitLessonPaths(
  lessonCounts: ReadonlyArray<number>,
): Array<Array<LessonOffset>> {
  const paths: Array<Array<LessonOffset>> = []
  let direction: LessonDirection = -1

  for (const lessonCount of lessonCounts) {
    const path = buildPath(direction, lessonCount)
    paths.push(path.offsets)
    direction = path.nextDirection
  }

  return paths
}
