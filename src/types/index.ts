export type LearningSection = 'overview' | 'academy' | 'lab' | 'components' | 'projects'

export type LearningModule = {
  id: string
  title: string
  description: string
  order: number
  progress: number
  status: 'planned' | 'in-progress' | 'completed'
}

export type ElectricalComponentKind =
  | 'resistor'
  | 'led'
  | 'battery'
  | 'capacitor'
  | 'switch'
  | 'wire'
