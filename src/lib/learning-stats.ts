export type LearningStats = Readonly<{
  streak: number
  points: number
  health: number
  maxHealth: number
}>

export const defaultLearningStats: LearningStats = Object.freeze({
  streak: 0,
  points: 0,
  health: 5,
  maxHealth: 5,
})
