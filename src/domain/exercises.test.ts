import { describe, expect, it } from 'vitest'
import { EXERCISES, isPerSide } from './exercises'
import { BAND_LEVELS, EXERCISE_IDS, type ExerciseId } from './types'

describe('exercise catalog', () => {
  it.each(EXERCISE_IDS)('%s has a consistent load ladder', (id) => {
    const exercise = EXERCISES[id]
    const stepIds = exercise.loadSteps.map((step) => step.id)
    expect(new Set(stepIds).size).toBe(stepIds.length)
    expect(stepIds).toContain(exercise.defaultStepId)
    expect(exercise.loadSteps.flatMap((step) => step.bands).every((b) => BAND_LEVELS.includes(b))).toBe(true)
    expect(exercise.repRange.min).toBeLessThan(exercise.repRange.max)
  })

  it.each(EXERCISE_IDS.filter((id) => EXERCISES[id].loadSteps.some((step) => step.bands.length > 0)))(
    '%s explains how to set up the band',
    (id) => {
      expect(EXERCISES[id].startingPosition).toMatch(/лент/i)
    },
  )

  const PREVIOUS_STEP_IDS: Partial<Record<ExerciseId, string[]>> = {
    'band-squat': ['L1', 'L2', 'L3', 'L2+L3'],
    'push-up': ['incline', 'floor', 'decline', 'band-L1', 'band-L2'],
    'seated-band-row': ['L1', 'L2', 'L3', 'L2+L3'],
    'band-romanian-deadlift': ['L1', 'L2', 'L3', 'L2+L3'],
    'band-overhead-press': ['L1', 'L2', 'L3'],
    'band-biceps-curl': ['L1', 'L2', 'L3'],
    'bulgarian-split-squat': ['split-squat', 'bulgarian', 'band-L1', 'band-L2', 'band-L3'],
    'bent-over-band-row': ['L1', 'L2', 'L3', 'L2+L3'],
    'banded-glute-bridge': ['L1', 'L2', 'L3', 'single-leg-L2'],
    'band-overhead-triceps-extension': ['L1', 'L2', 'one-arm-L2', 'one-arm-L3', 'one-arm-L1+L3', 'one-arm-L2+L3'],
  }

  it.each(Object.entries(PREVIOUS_STEP_IDS))('%s keeps the step ids saved by earlier versions', (id, stepIds) => {
    const current = EXERCISES[id as ExerciseId].loadSteps.map((step) => step.id)
    expect(current).toEqual(expect.arrayContaining(stepIds))
  })

  it.each([
    'band-squat',
    'seated-band-row',
    'band-romanian-deadlift',
    'band-biceps-curl',
    'bent-over-band-row',
    'band-overhead-triceps-extension',
  ] as const)('%s adds band pairs with L3 after the single bands', (id) => {
    expect(EXERCISES[id].loadSteps.slice(0, 5).map((step) => step.id)).toEqual(['L1', 'L2', 'L3', 'L1+L3', 'L2+L3'])
  })

  it('adds single-leg squats without bands after the band ladder', () => {
    const steps = EXERCISES['band-squat'].loadSteps
    expect(steps.map((step) => step.id).slice(0, 5)).toEqual(['L1', 'L2', 'L3', 'L1+L3', 'L2+L3'])
    expect(steps.slice(5).every((step) => step.bands.length === 0 && step.perSide === true)).toBe(true)
    expect(EXERCISES['band-squat'].defaultStepId).toBe('L2')
  })

  it('marks exactly the one-arm and single-leg steps of two-sided exercises as per side', () => {
    const perSideSteps = EXERCISE_IDS.filter((id) => !EXERCISES[id].perSide).flatMap((id) =>
      EXERCISES[id].loadSteps.filter((step) => step.perSide).map((step) => `${id}:${step.id}`),
    )
    const arm = (id: string) => ['L2', 'L3', 'L1+L3', 'L2+L3'].map((band) => `${id}:one-arm-${band}`)
    expect(perSideSteps.sort()).toEqual(
      [
        ...['single-leg-chair', 'single-leg-support', 'pistol'].map((step) => `band-squat:${step}`),
        ...['single-leg', 'single-leg-L1', 'single-leg-L2', 'single-leg-L3'].map((step) => `band-romanian-deadlift:${step}`),
        ...arm('seated-band-row'),
        ...arm('bent-over-band-row'),
        ...arm('band-biceps-curl'),
        ...arm('band-overhead-triceps-extension'),
        'band-overhead-press:one-arm-L2',
        'band-overhead-press:one-arm-L3',
        'banded-glute-bridge:single-leg-L2',
      ].sort(),
    )
  })

  it('has no band on the bodyweight single-leg steps', () => {
    const steps = EXERCISES['band-romanian-deadlift'].loadSteps
    expect(steps.find((step) => step.id === 'single-leg')?.bands).toEqual([])
    expect(steps.find((step) => step.id === 'single-leg-L2')?.bands).toEqual(['L2'])
  })

  it('counts reps per side by step, falling back to the exercise', () => {
    expect(isPerSide('band-squat', 'L2')).toBe(false)
    expect(isPerSide('band-squat', 'pistol')).toBe(true)
    expect(isPerSide('bulgarian-split-squat', 'bulgarian')).toBe(true)
    expect(isPerSide('band-squat', 'unknown')).toBe(false)
  })

  it('keeps the two-handed overhead press steps without band pairs', () => {
    expect(EXERCISES['band-overhead-press'].loadSteps.slice(0, 3).map((step) => step.id)).toEqual(['L1', 'L2', 'L3'])
  })

  it.each([
    ['push-up', ['band-L1', 'band-L2', 'band-L3']],
    ['bulgarian-split-squat', ['band-L1', 'band-L2', 'band-L3', 'band-L1+L3', 'band-L2+L3']],
    ['banded-glute-bridge', ['L1', 'L2', 'L3', 'single-leg-L2', 'L1+L3', 'L2+L3']],
    ['band-overhead-triceps-extension', ['L2+L3', 'one-arm-L2', 'one-arm-L3', 'one-arm-L1+L3', 'one-arm-L2+L3']],
    ['band-squat', ['L2+L3', 'single-leg-chair', 'single-leg-support', 'pistol']],
    ['seated-band-row', ['L2+L3', 'one-arm-L2', 'one-arm-L3', 'one-arm-L1+L3', 'one-arm-L2+L3']],
    ['bent-over-band-row', ['L2+L3', 'one-arm-L2', 'one-arm-L3', 'one-arm-L1+L3', 'one-arm-L2+L3']],
    ['band-biceps-curl', ['L2+L3', 'one-arm-L2', 'one-arm-L3', 'one-arm-L1+L3', 'one-arm-L2+L3']],
    ['band-overhead-press', ['L3', 'one-arm-L2', 'one-arm-L3']],
    ['band-romanian-deadlift', ['L2+L3', 'single-leg', 'single-leg-L1', 'single-leg-L2', 'single-leg-L3']],
  ] as const)('%s ends with its heaviest variants', (id, last) => {
    expect(EXERCISES[id].loadSteps.slice(-last.length).map((step) => step.id)).toEqual(last)
  })

  it.each(EXERCISE_IDS.filter((id) => EXERCISES[id].loadSteps.some((step) => step.bands.length > 1)))(
    '%s explains how to stack two bands',
    (id) => {
      expect(EXERCISES[id].tips.some((tip) => /Две ленты/.test(tip))).toBe(true)
    },
  )

  it('names the strongest band first in pairs', () => {
    const pairs = EXERCISE_IDS.flatMap((id) => EXERCISES[id].loadSteps.filter((step) => step.bands.length === 2))
    expect(pairs.map((step) => step.label.match(/L\d\+L\d/)?.[0])).toEqual(pairs.map((step) => `${step.bands[0]}+${step.bands[1]}`))
    expect(pairs.every((step) => step.bands[0] === 'L3')).toBe(true)
  })

  it('never stacks more than two bands', () => {
    const counts = EXERCISE_IDS.flatMap((id) => EXERCISES[id].loadSteps.map((step) => step.bands.length))
    expect(Math.max(...counts)).toBe(2)
  })
})
