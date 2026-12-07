import { describe, expect, it } from 'vitest'
import { getAppStatus } from '@/application/use-cases/getAppStatus'

describe('getAppStatus', () => {
  it('reports the foundation stage without claiming the learning engine exists', () => {
    expect(getAppStatus()).toEqual({
      productName: 'Deutsch Academy',
      implementationStage: 'foundation',
      learningEngineAvailable: false,
    })
  })
})
