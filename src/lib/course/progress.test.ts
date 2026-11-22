import { describe, expect, it } from 'vite-plus/test'

import { getCourseCompletion, getLessonStates } from './progress.ts'

const course = {
  units: [
    { lessons: [{ id: 'a' }, { id: 'b' }, { id: 'c' }] },
    { lessons: [{ id: 'd' }, { id: 'e' }] },
  ],
}

function states(completedLessonIds: ReadonlySet<string>) {
  return Object.fromEntries(getLessonStates(course, completedLessonIds))
}

describe('getLessonStates', () => {
  it('unlocks only the first lesson when there is no progress', () => {
    expect(states(new Set())).toEqual({
      a: 'unlocked',
      b: 'locked',
      c: 'locked',
      d: 'locked',
      e: 'locked',
    })
  })

  it('unlocks the first incomplete lesson after the completed prefix', () => {
    expect(states(new Set(['a', 'b']))).toEqual({
      a: 'completed',
      b: 'completed',
      c: 'unlocked',
      d: 'locked',
      e: 'locked',
    })
  })

  it('keeps completed lessons after a gap marked as completed', () => {
    expect(states(new Set(['a', 'd']))).toEqual({
      a: 'completed',
      b: 'unlocked',
      c: 'locked',
      d: 'completed',
      e: 'locked',
    })
  })

  it('marks every lesson completed when all have progress', () => {
    expect(states(new Set(['a', 'b', 'c', 'd', 'e']))).toEqual({
      a: 'completed',
      b: 'completed',
      c: 'completed',
      d: 'completed',
      e: 'completed',
    })
  })
})

describe('getCourseCompletion', () => {
  it('returns zero when there is no progress', () => {
    expect(getCourseCompletion(course, new Set())).toBe(0)
  })

  it('calculates completion across every unit', () => {
    expect(getCourseCompletion(course, new Set(['a', 'c', 'd']))).toBe(0.6)
  })

  it('ignores completed ids that are not in the course', () => {
    expect(getCourseCompletion(course, new Set(['a', 'missing']))).toBe(0.2)
  })

  it('returns one when every lesson is completed', () => {
    expect(
      getCourseCompletion(course, new Set(['a', 'b', 'c', 'd', 'e'])),
    ).toBe(1)
  })
})
