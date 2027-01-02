import { useState } from 'react'
import { CircuitBoard, Cuboid, Boxes, Code2 } from 'lucide-react'
import Sandbox from './Sandbox'
import VirtualLab from './VirtualLab'
import CircuitSimulator from './CircuitSimulator'
import CodeLab from './CodeLab'

type LabMode = 'circuit' | 'sandbox' | '3d' | 'code'

export default function LabHub() {
  const [mode, setMode] = useState<LabMode>('circuit')

  return (
    <div className="lab-hub">
      <div className="lab-classroom-intro"><strong>So arbeitest du im Labor</strong><p>Starte mit dem geführten Experiment. Verändere immer nur einen Wert und beobachte, was passiert. Danach kannst du Bauteile frei aufbauen oder erste Programme kennenlernen.</p></div>
      <div className="lab-mode-switch" role="tablist" aria-label="Labor auswählen">
        <button id="lab-tab-circuit" type="button" role="tab" aria-selected={mode === 'circuit'} aria-controls="lab-panel-circuit" className={mode === 'circuit' ? 'active' : ''} onClick={() => setMode('circuit')}><CircuitBoard size={16}/> Schaltungssimulator</button>
        <button id="lab-tab-sandbox" type="button" role="tab" aria-selected={mode === 'sandbox'} aria-controls="lab-panel-sandbox" className={mode === 'sandbox' ? 'active' : ''} onClick={() => setMode('sandbox')}><Boxes size={16}/> Freie Sandbox</button>
        <button id="lab-tab-3d" type="button" role="tab" aria-selected={mode === '3d'} aria-controls="lab-panel-3d" className={mode === '3d' ? 'active' : ''} onClick={() => setMode('3d')}><Cuboid size={16}/> 3D-Werkbank</button>
        <button id="lab-tab-code" type="button" role="tab" aria-selected={mode === 'code'} aria-controls="lab-panel-code" className={mode === 'code' ? 'active' : ''} onClick={() => setMode('code')}><Code2 size={16}/> Code-Labor</button>
      </div>
      {mode === 'sandbox' ? (
        <div id="lab-panel-sandbox" role="tabpanel" aria-labelledby="lab-tab-sandbox"><Sandbox /></div>
      ) : mode === '3d' ? (
        <div id="lab-panel-3d" role="tabpanel" aria-labelledby="lab-tab-3d"><VirtualLab /></div>
      ) : mode === 'code' ? (
        <div id="lab-panel-code" role="tabpanel" aria-labelledby="lab-tab-code"><CodeLab /></div>
      ) : (
        <div id="lab-panel-circuit" role="tabpanel" aria-labelledby="lab-tab-circuit"><CircuitSimulator /></div>
      )}
    </div>
  )
}
