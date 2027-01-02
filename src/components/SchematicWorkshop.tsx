import { useState } from 'react'
import { Battery, Lightbulb, Plus, RotateCcw, ToggleLeft, Cable } from 'lucide-react'

type Part = 'battery' | 'resistor' | 'led' | 'switch'
const symbols: Record<Part,string> = { battery:'Batterie', resistor:'Widerstand', led:'LED', switch:'Schalter' }

export default function SchematicWorkshop() {
  const [parts,setParts] = useState<Part[]>(['battery','resistor','led','switch'])
  const [closed,setClosed] = useState(true)
  const [task,setTask] = useState(false)
  const [checked,setChecked] = useState(false)
  const add=(part:Part)=>setParts(old=>old.includes(part)?old:[...old,part])
  const valid=parts.includes('battery')&&parts.includes('resistor')&&parts.includes('led')&&parts.includes('switch')
  return <section className="schematic-workshop">
    <div className="schematic-heading"><div><span className="eyebrow">INTERAKTIVE WERKSTATT</span><h2>Schaltplan selbst zeichnen</h2><p>Bauteile auswählen, den Stromkreis lesen und verstehen, wie ein Schaltplan zum echten Aufbau passt.</p></div><span className="schematic-level">MODUL 01 · ÜBUNG</span></div>
    <div className="schematic-layout">
      <aside className="schematic-toolbox"><h3>Bauteile</h3><p>Wähle die Bauteile für deinen Stromkreis aus.</p>
        <button type="button" onClick={()=>add('battery')}><Battery/> Batterie <small>Spannungsquelle</small></button>
        <button type="button" onClick={()=>add('resistor')}><Plus/> Widerstand <small>Begrenzt den Strom</small></button>
        <button type="button" onClick={()=>add('led')}><Lightbulb/> LED <small>Leuchtet bei Stromfluss</small></button>
        <button type="button" onClick={()=>add('switch')}><ToggleLeft/> Schalter <small>Öffnet oder schließt</small></button>
        <button type="button" className="schematic-reset" onClick={()=>{setParts(['battery','resistor','led','switch']);setClosed(true);setChecked(false)}}><RotateCcw size={16}/> Zurücksetzen</button>
      </aside>
      <div className="schematic-canvas-area"><div className="schematic-canvas-title"><b>Dein Schaltplan</b><span>Vereinfachte Übungsdarstellung</span></div>
        <svg className="schematic-svg" viewBox="0 0 760 340" role="img" aria-label="Schaltplan mit Batterie, Widerstand, LED und Schalter">
          <path d="M105 95 H250 M340 95 H655 V250 H105 V95" fill="none" stroke="#43536a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M105 95 H250 M340 95 H655 V250 H105" fill="none" stroke={closed?'#2e9b72':'#a0a9b7'} strokeWidth="3" strokeLinecap="round"/>
          <g transform="translate(105 250)"><path d="M0 -34 V34 M22 -18 V18" stroke="#3159a8" strokeWidth="7" strokeLinecap="round"/><text x="-5" y="58" fontSize="18" fill="#3159a8">+ Batterie −</text></g>
          <g transform="translate(250 95)"><rect x="0" y="-18" width="90" height="36" rx="4" fill="#fff" stroke="#3159a8" strokeWidth="3"/><path d="M12 -12 V12 M25 -12 V12 M38 -12 V12" stroke="#d3a13a" strokeWidth="4"/><text x="45" y="-31" textAnchor="middle" fontSize="18" fill="#263e72">R</text></g>
          <g transform="translate(500 250)"><path d="M-25 0 H-8 M8 0 H25" stroke="#43536a" strokeWidth="4"/><path d={closed?'M-8 0 L8 0':'M-8 0 L8 -22'} stroke="#3159a8" strokeWidth="4" strokeLinecap="round"/><text x="0" y="40" textAnchor="middle" fontSize="18" fill="#263e72">Schalter</text></g>
          <g transform="translate(655 95)"><path d="M0 0 V40 M-20 40 L20 40 M-20 40 L0 70 M20 40 L0 70" fill="none" stroke="#d39a2e" strokeWidth="3"/><path d="M-18 10 L-35 -7 M-9 10 L-26 -7" stroke="#d39a2e" strokeWidth="2"/><text x="-2" y="94" textAnchor="middle" fontSize="18" fill="#263e72">LED</text></g>
          {!closed&&<text x="380" y="190" textAnchor="middle" fontSize="19" fill="#b45309">Stromkreis offen</text>}
        </svg>
        <div className="schematic-status"><span className={closed?'is-closed':''}/><b>{closed?'Stromkreis geschlossen':'Stromkreis unterbrochen'}</b><button type="button" onClick={()=>{setClosed(v=>!v);setChecked(false)}}>{closed?'Schalter öffnen':'Schalter schließen'}</button></div>
      </div>
    </div>
    <div className="schematic-parts-summary"><b>Bauteile in deiner Zeichnung</b>{parts.map(part=><span key={part}>{symbols[part]}</span>)}</div>
    <div className="schematic-task"><div><span className="eyebrow">DEINE ÜBUNG</span><h3>Warum leuchtet die LED?</h3><p>Schließe den Schalter. Was passiert, wenn du den Stromkreis öffnest?</p></div><button type="button" onClick={()=>setTask(v=>!v)}>{task?'Hinweis schließen':'Hinweis anzeigen'}</button>{task&&<p className="schematic-hint">Nur bei geschlossenem Stromkreis gibt es einen vollständigen leitenden Weg. Der Widerstand begrenzt den Strom durch die LED. In dieser vereinfachten Skizze sind die Bauteile schematisch dargestellt.</p>}</div>
    <div className="schematic-check"><label><input type="checkbox" checked={checked} onChange={e=>setChecked(e.target.checked)}/> Ich kann Batterie, Widerstand, LED und Schalter im Schaltplan erkennen.</label>{checked&&<strong>Sehr gut – Lernziel abgehakt.</strong>}</div>
  </section>
}
