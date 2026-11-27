import { describe, expect, it } from 'vite-plus/test'

import { defaultLearningStats } from './learning-stats.ts'

describe('defaultLearningStats', () => {
  it('exposes the hardcoded account-wide defaults', () => {
    expect(defaultLearningStats).toEqual({
      streak: 0,
      points: 0,
      health: 5,
      maxHealth: 5,
    })
  })

  it('is readonly at runtime', () => {
    expect(Object.isFrozen(defaultLearningStats)).toBe(true)
  })
})
