import { useState } from 'react'
import { CircuitBoard, Cuboid } from 'lucide-react'
import VirtualLab from './VirtualLab'
import CircuitSimulator from './CircuitSimulator'

type LabMode = '3d' | 'circuit'

export default function LabHub() {
  const [mode, setMode] = useState<LabMode>('3d')

  return (
    <div className="lab-hub">
      <div className="lab-mode-switch" role="tablist" aria-label="Labor auswählen">
        <button
          id="lab-tab-3d"
          type="button"
          role="tab"
          aria-selected={mode === '3d'}
          aria-controls="lab-panel-3d"
          className={mode === '3d' ? 'active' : ''}
          onClick={() => setMode('3d')}
        >
          <Cuboid size={16} /> 3D-Werkbank
        </button>
        <button
          id="lab-tab-circuit"
          type="button"
          role="tab"
          aria-selected={mode === 'circuit'}
          aria-controls="lab-panel-circuit"
          className={mode === 'circuit' ? 'active' : ''}
          onClick={() => setMode('circuit')}
        >
          <CircuitBoard size={16} /> Schaltungssimulator
        </button>
      </div>

      {mode === '3d' ? (
        <div id="lab-panel-3d" role="tabpanel" aria-labelledby="lab-tab-3d">
          <VirtualLab />
        </div>
      ) : (
        <div id="lab-panel-circuit" role="tabpanel" aria-labelledby="lab-tab-circuit">
          <CircuitSimulator />
        </div>
      )}
    </div>
  )
}
