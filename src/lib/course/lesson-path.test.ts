import { describe, expect, it } from 'vite-plus/test'

import { buildUnitLessonPaths } from './lesson-path.ts'

describe('buildUnitLessonPaths', () => {
  it('carries the last movement direction into the next unit', () => {
    expect(buildUnitLessonPaths([5, 6, 3, 5])).toEqual([
      [0, -1, -2, -1, 0],
      [0, 1, 2, 1, 0, -1],
      [0, -1, -2],
      [0, 1, 2, 1, 0],
    ])
  })

  it('preserves direction across a one-lesson unit', () => {
    expect(buildUnitLessonPaths([5, 1, 2])).toEqual([
      [0, -1, -2, -1, 0],
      [0],
      [0, 1],
    ])
  })

  it('reflects at both edges and carries the reflected direction forward', () => {
    expect(buildUnitLessonPaths([9, 2])).toEqual([
      [0, -1, -2, -1, 0, 1, 2, 1, 0],
      [0, -1],
    ])
  })
})
