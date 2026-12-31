import { useMemo, useState } from 'react'
import { Battery, Cable, Cpu, Lightbulb, Plus, RotateCw, Trash2, Zap, Radio, ToggleLeft, Gauge, CircuitBoard } from 'lucide-react'

type Kind = 'battery' | 'led' | 'resistor' | 'capacitor' | 'switch' | 'xiao' | 'sensor'
type Part = { id: number; kind: Kind; x: number; y: number; rotation: number; value: string }
type Wire = { id: number; from: number; to: number }

const catalog: { kind: Kind; name: string; detail: string; value: string; icon: typeof Battery }[] = [
  { kind: 'battery', name: 'Batterie', detail: 'Spannungsquelle', value: '5 V', icon: Battery },
  { kind: 'led', name: 'LED', detail: 'Lichtdiode', value: 'Rot · 2 V', icon: Lightbulb },
  { kind: 'resistor', name: 'Widerstand', detail: 'Strombegrenzung', value: '330 Ω', icon: Zap },
  { kind: 'capacitor', name: 'Kondensator', detail: 'Ladung speichern', value: '100 µF', icon: Gauge },
  { kind: 'switch', name: 'Schalter', detail: 'Stromkreis öffnen', value: 'Offen', icon: ToggleLeft },
  { kind: 'xiao', name: 'XIAO nRF52840', detail: 'Mikrocontroller', value: '3,3 V GPIO', icon: Cpu },
  { kind: 'sensor', name: 'Sensor', detail: 'Sensoreingang', value: 'Analog', icon: Radio },
]

const labels: Record<Kind, string> = { battery: 'BAT', led: 'LED', resistor: '330 Ω', capacitor: '100 µF', switch: 'SW', xiao: 'XIAO', sensor: 'SENSOR' }

export default function Sandbox() {
  const [parts, setParts] = useState<Part[]>([
    { id: 1, kind: 'battery', x: 90, y: 100, rotation: 0, value: '5 V' },
    { id: 2, kind: 'resistor', x: 300, y: 100, rotation: 0, value: '330 Ω' },
    { id: 3, kind: 'led', x: 510, y: 100, rotation: 0, value: 'Rot · 2 V' },
  ])
  const [wires, setWires] = useState<Wire[]>([])
  const [selected, setSelected] = useState<number | null>(null)
  const [wireStart, setWireStart] = useState<number | null>(null)
  const [nextId, setNextId] = useState(4)
  const [tool, setTool] = useState<'select' | 'wire'>('select')
  const [drag, setDrag] = useState<{ id: number; dx: number; dy: number } | null>(null)

  const selectedPart = parts.find(part => part.id === selected)
  const placed = useMemo(() => parts.length, [parts])
  function addPart(kind: Kind) {
    const item = catalog.find(entry => entry.kind === kind)!
    setParts(previous => [...previous, { id: nextId, kind, x: 75 + ((nextId - 1) % 4) * 145, y: 85 + (Math.floor((nextId - 1) / 4) % 3) * 115, rotation: 0, value: item.value }])
    setSelected(nextId); setNextId(value => value + 1)
  }
  function movePart(id: number, x: number, y: number) {
    setParts(previous => previous.map(part => part.id === id ? { ...part, x: Math.max(35, Math.min(780, x)), y: Math.max(45, Math.min(390, y)) } : part))
  }
  function pointerDown(event: React.PointerEvent<HTMLButtonElement>, part: Part) {
    if (tool === 'wire') return
    const rect = event.currentTarget.closest('.sandbox-board')!.getBoundingClientRect()
    setSelected(part.id)
    setDrag({ id: part.id, dx: event.clientX - rect.left - part.x, dy: event.clientY - rect.top - part.y })
    event.currentTarget.setPointerCapture(event.pointerId)
  }
  function pointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!drag) return
    const rect = event.currentTarget.getBoundingClientRect()
    movePart(drag.id, event.clientX - rect.left - drag.dx, event.clientY - rect.top - drag.dy)
  }
  function pinClick(id: number) {
    if (wireStart === null) setWireStart(id)
    else if (wireStart !== id) {
      setWires(previous => [...previous, { id: Date.now(), from: wireStart, to: id }])
      setWireStart(null)
    } else setWireStart(null)
  }
  function deleteSelected() {
    if (selected === null) return
    setParts(previous => previous.filter(part => part.id !== selected))
    setWires(previous => previous.filter(wire => wire.from !== selected && wire.to !== selected))
    setSelected(null)
  }

  return <section className="sandbox">
    <div className="sandbox-topline"><div><div className="eyebrow">FREIE ELEKTRONIK-WERKSTATT</div><h2>Deine Sandbox</h2><p>Platziere Bauteile frei auf der Arbeitsfläche und verbinde ihre Anschlüsse.</p></div><div className="sandbox-actions"><button type="button" className={tool === 'select' ? 'active' : ''} onClick={() => { setTool('select'); setWireStart(null) }}> <CircuitBoard size={15}/> Auswählen</button><button type="button" className={tool === 'wire' ? 'active' : ''} onClick={() => { setTool('wire'); setWireStart(null) }}><Cable size={15}/> Kabel ziehen</button><button type="button" onClick={() => { setParts([]); setWires([]); setSelected(null); setWireStart(null) }}><Trash2 size={15}/> Leeren</button></div></div>
    <div className="sandbox-layout">
      <aside className="sandbox-library"><div className="sandbox-section-label">BAUTEILBIBLIOTHEK</div>{catalog.map(item => { const Icon = item.icon; return <button type="button" className="sandbox-library-item" key={item.kind} onClick={() => addPart(item.kind)}><span><Icon size={17}/></span><span><b>{item.name}</b><small>{item.detail}</small></span><Plus size={14}/></button> })}<p>Weitere Bauteile und Modelle werden schrittweise ergänzt.</p></aside>
      <div className="sandbox-workarea">
        <div className="sandbox-canvas-toolbar"><span>ARBEITSFLÄCHE · {placed} BAUTEILE · {wires.length} KABEL</span><span>{tool === 'wire' ? (wireStart === null ? 'Ersten Anschluss auswählen' : 'Zweiten Anschluss auswählen') : 'Bauteile ziehen und ablegen'}</span></div>
        <div className="sandbox-board" onPointerMove={pointerMove} onPointerUp={() => setDrag(null)} onPointerLeave={() => setDrag(null)}>
          <div className="sandbox-grid"/>
          <svg className="sandbox-wires" viewBox="0 0 850 460" preserveAspectRatio="none" aria-label="Verbindungen">
            {wires.map(wire => { const a = parts.find(part => part.id === wire.from); const b = parts.find(part => part.id === wire.to); return a && b ? <path key={wire.id} d={`M ${a.x + 42} ${a.y + 32} C ${a.x + 90} ${a.y + 32}, ${b.x - 20} ${b.y + 32}, ${b.x + 42} ${b.y + 32}`} fill="none" stroke="#dc6868" strokeWidth="4" strokeLinecap="round"/> : null })}
          </svg>
          {parts.map(part => <div key={part.id} className={selected === part.id ? 'sandbox-part selected' : 'sandbox-part'} style={{ left: part.x, top: part.y, transform: `rotate(${part.rotation}deg)` }}>
            <button type="button" className={`sandbox-part-body ${part.kind}`} onPointerDown={event => pointerDown(event, part)} onClick={() => { if (tool === 'wire') pinClick(part.id); else setSelected(part.id) }} aria-label={`${labels[part.kind]} auswählen`}>
              {part.kind === 'battery' ? <Battery size={25}/> : part.kind === 'led' ? <Lightbulb size={25}/> : part.kind === 'xiao' ? <Cpu size={25}/> : part.kind === 'sensor' ? <Radio size={25}/> : part.kind === 'switch' ? <ToggleLeft size={25}/> : part.kind === 'capacitor' ? <Gauge size={25}/> : <Zap size={25}/>}
              <b>{labels[part.kind]}</b>
            </button>
            <div className="sandbox-pins"><button type="button" aria-label={`Anschluss links von ${labels[part.kind]}`} className={wireStart === part.id ? 'pin active' : 'pin'} onClick={() => pinClick(part.id)}/><button type="button" aria-label={`Anschluss rechts von ${labels[part.kind]}`} className="pin" onClick={() => pinClick(part.id)}/></div>
          </div>)}
          {parts.length === 0 && <div className="sandbox-empty"><CircuitBoard size={35}/><b>Deine Werkbank ist leer</b><span>Wähle links ein Bauteil aus, um loszulegen.</span></div>}
        </div>
        <div className="sandbox-footnote">Hinweis: Dies ist zunächst ein interaktiver Schaltungseditor. Eine elektrische Simulation mit berechneten Netzen und Messwerten folgt als eigener Entwicklungsschritt.</div>
      </div>
      <aside className="sandbox-inspector"><div className="sandbox-section-label">EIGENSCHAFTEN</div>{selectedPart ? <><div className="sandbox-inspector-name"><b>{catalog.find(item => item.kind === selectedPart.kind)?.name}</b><small>Bauteil #{selectedPart.id}</small></div><label>Bezeichnung / Wert<input value={selectedPart.value} onChange={event => setParts(previous => previous.map(part => part.id === selectedPart.id ? { ...part, value: event.target.value } : part))}/></label><button type="button" onClick={() => setParts(previous => previous.map(part => part.id === selectedPart.id ? { ...part, rotation: part.rotation + 90 } : part))}><RotateCw size={15}/> 90° drehen</button><button type="button" className="danger" onClick={deleteSelected}><Trash2 size={15}/> Bauteil entfernen</button></> : <p>Wähle ein Bauteil auf der Werkbank aus, um seine Eigenschaften zu bearbeiten.</p>}</aside>
    </div>
  </section>
}
