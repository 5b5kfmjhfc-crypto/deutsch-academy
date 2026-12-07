export type AppStatus = {
  productName: 'Deutsch Academy'
  implementationStage: 'foundation'
  learningEngineAvailable: false
}

export function getAppStatus(): AppStatus {
  return {
    productName: 'Deutsch Academy',
    implementationStage: 'foundation',
    learningEngineAvailable: false,
  }
}
