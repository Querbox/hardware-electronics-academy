import { useEffect, useRef, useState } from 'react'
import { awardLearningXP } from './Gamification'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { Battery, Cable, Cpu, Lightbulb, Plus, RotateCw, Trash2, Zap, Radio, ToggleLeft, Gauge, CircuitBoard, Maximize2, Minimize2 } from 'lucide-react'

type Kind = 'battery' | 'led' | 'resistor' | 'capacitor' | 'switch' | 'xiao' | 'sensor'
type Side = 'left' | 'right'
type Part = { id: number; kind: Kind; x: number; y: number; rotation: number; value: string }
type PinRef = { partId: number; side: Side }
type Wire = { id: number; from: PinRef; to: PinRef }
type DragState = { id: number; offsetX: number; offsetY: number }
type PanState = { startX: number; startY: number; originX: number; originY: number }

const BOARD_WIDTH = 850
const BOARD_HEIGHT = 460
const GRID_SIZE = 18

const breadboardColumns = Array.from({ length: 30 }, (_, index) => index + 1)
const breadboardRows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J']

const catalog: { kind: Kind; name: string; detail: string; value: string; icon: typeof Battery }[] = [
  { kind: 'battery', name: 'Batterie', detail: 'Spannungsquelle', value: '5 V', icon: Battery },
  { kind: 'led', name: 'LED', detail: 'Lichtdiode', value: 'Rot · 2 V', icon: Lightbulb },
  { kind: 'resistor', name: 'Widerstand', detail: 'Strombegrenzung', value: '330 Ω', icon: Zap },
  { kind: 'capacitor', name: 'Kondensator', detail: 'Ladung speichern', value: '100 µF', icon: Gauge },
  { kind: 'switch', name: 'Schalter', detail: 'Stromkreis öffnen', value: 'Offen', icon: ToggleLeft },
  { kind: 'xiao', name: 'XIAO nRF52840', detail: 'Mikrocontroller', value: '3,3 V GPIO', icon: Cpu },
  { kind: 'sensor', name: 'Sensor', detail: 'Sensoreingang', value: 'Analog', icon: Radio },
]

function pinKey(pin: PinRef) {
  return `${pin.partId}:${pin.side}`
}

function pinPosition(part: Part, side: Side) {
  const localX = side === 'left' ? 7 : 77
  const localY = 67
  const centerX = 42
  const centerY = 34
  const radians = part.rotation * Math.PI / 180
  const dx = localX - centerX
  const dy = localY - centerY
  return {
    x: part.x + centerX + dx * Math.cos(radians) - dy * Math.sin(radians),
    y: part.y + centerY + dx * Math.sin(radians) + dy * Math.cos(radians),
  }
}

export default function Sandbox() {
  const [parts, setParts] = useState<Part[]>([
    { id: 1, kind: 'battery', x: 90, y: 100, rotation: 0, value: '5 V' },
    { id: 2, kind: 'resistor', x: 300, y: 100, rotation: 0, value: '330 Ω' },
    { id: 3, kind: 'led', x: 510, y: 100, rotation: 0, value: 'Rot · 2 V' },
  ])
  const [wires, setWires] = useState<Wire[]>([])
  const [selected, setSelected] = useState<number | null>(null)
  const [wireStart, setWireStart] = useState<PinRef | null>(null)
  const [selectedHole, setSelectedHole] = useState<string | null>(null)
  const [nextId, setNextId] = useState(4)
  const [tool, setTool] = useState<'select' | 'wire' | 'delete-wire'>('select')
  const [snapToGrid, setSnapToGrid] = useState(true)
  const [nextWireId, setNextWireId] = useState(1)
  const [drag, setDrag] = useState<DragState | null>(null)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [panDrag, setPanDrag] = useState<PanState | null>(null)
  const boardRef = useRef<HTMLDivElement>(null)
  const [boardScale, setBoardScale] = useState({ x: 1, y: 1 })

  useEffect(() => {
    const board = boardRef.current
    if (!board) return
    const updateScale = () => setBoardScale({ x: board.clientWidth / BOARD_WIDTH, y: board.clientHeight / BOARD_HEIGHT })
    updateScale()
    const observer = new ResizeObserver(updateScale)
    observer.observe(board)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isFullscreen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsFullscreen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isFullscreen])

  const selectedPart = parts.find(part => part.id === selected)

  function addPart(kind: Kind) {
    const item = catalog.find(entry => entry.kind === kind)
    if (!item) return
    const id = nextId
    setParts(previous => [...previous, {
      id,
      kind,
      x: 45 + ((id - 1) % 4) * 145,
      y: 55 + (Math.floor((id - 1) / 4) % 3) * 112,
      rotation: 0,
      value: item.value,
    }])
    setSelected(id)
    if (parts.length === 0) awardLearningXP(5, 'experiment', 'sandbox-first-part')
    setNextId(value => value + 1)
  }

  function movePart(id: number, x: number, y: number) {
    const snappedX = snapToGrid ? Math.round(x / GRID_SIZE) * GRID_SIZE : x
    const snappedY = snapToGrid ? Math.round(y / GRID_SIZE) * GRID_SIZE : y
    setParts(previous => previous.map(part => part.id === id
      ? { ...part, x: Math.max(0, Math.min(BOARD_WIDTH - 84, snappedX)), y: Math.max(0, Math.min(BOARD_HEIGHT - 72, snappedY)) }
      : part))
  }

  function pointerDown(event: ReactPointerEvent<HTMLButtonElement>, part: Part) {
    if (tool !== 'select') return
    const board = event.currentTarget.closest('.sandbox-board') as HTMLDivElement | null
    if (!board) return
    const rect = board.getBoundingClientRect()
    setSelected(part.id)
    setDrag({
      id: part.id,
      offsetX: (event.clientX - rect.left - pan.x) / (boardScale.x * zoom) - part.x,
      offsetY: (event.clientY - rect.top - pan.y) / (boardScale.y * zoom) - part.y,
    })
    board.setPointerCapture(event.pointerId)
    event.preventDefault()
  }

  function pointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (!drag) return
    const rect = event.currentTarget.getBoundingClientRect()
    movePart(
      drag.id,
      (event.clientX - rect.left - pan.x) / (boardScale.x * zoom) - drag.offsetX,
      (event.clientY - rect.top - pan.y) / (boardScale.y * zoom) - drag.offsetY,
    )
  }

  function startPan(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget && !(event.target as HTMLElement).classList.contains('sandbox-grid')) return
    if (event.button !== 0) return
    setPanDrag({ startX: event.clientX, startY: event.clientY, originX: pan.x, originY: pan.y })
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function movePan(event: ReactPointerEvent<HTMLDivElement>) {
    if (!panDrag) return
    setPan({ x: panDrag.originX + event.clientX - panDrag.startX, y: panDrag.originY + event.clientY - panDrag.startY })
  }

  function selectBreadboardHole(row: string, column: number) {
    setSelectedHole(`${row}${column}`)
  }

  function holeIsSelected(row: string, column: number) {
    if (!selectedHole) return false
    const selectedRow = selectedHole[0]
    const selectedColumn = Number(selectedHole.slice(1))
    return selectedColumn === column && ((selectedRow <= 'E' && row <= 'E') || (selectedRow >= 'F' && row >= 'F'))
  }

  function connectPin(pin: PinRef) {
    if (!wireStart) {
      setWireStart(pin)
      return
    }
    if (pinKey(wireStart) === pinKey(pin)) {
      setWireStart(null)
      return
    }
    const duplicate = wires.some(wire =>
      (pinKey(wire.from) === pinKey(wireStart) && pinKey(wire.to) === pinKey(pin)) ||
      (pinKey(wire.to) === pinKey(wireStart) && pinKey(wire.from) === pinKey(pin)),
    )
    if (!duplicate) {
      setWires(previous => [...previous, { id: nextWireId, from: wireStart, to: pin }])
      if (wires.length === 0) awardLearningXP(10, 'experiment', 'sandbox-first-wire')
      setNextWireId(value => value + 1)
    }
    setWireStart(null)
  }

  function deleteSelected() {
    if (selected === null) return
    setParts(previous => previous.filter(part => part.id !== selected))
    setWires(previous => previous.filter(wire => wire.from.partId !== selected && wire.to.partId !== selected))
    if (wireStart?.partId === selected) setWireStart(null)
    setSelected(null)
  }

  function clearBoard() {
    setParts([])
    setWires([])
    setSelected(null)
    setWireStart(null)
    setDrag(null)
  }

  function removeWire(id: number) {
    setWires(previous => previous.filter(wire => wire.id !== id))
  }

  return <section className={isFullscreen ? "sandbox sandbox-fullscreen" : "sandbox"}>
    <div className="sandbox-topline">
      <div><div className="eyebrow">FREIE ELEKTRONIK-WERKSTATT</div><h2>Deine Sandbox</h2><p>Platziere Bauteile frei auf der Arbeitsfläche und verbinde konkrete Anschlüsse.</p></div>
      <div className="sandbox-actions">
        <button type="button" className={tool === 'select' ? 'active' : ''} onClick={() => { setTool('select'); setWireStart(null) }}><CircuitBoard size={15}/> Auswählen</button>
        <button type="button" className={tool === 'wire' ? 'active' : ''} onClick={() => { setTool('wire'); setWireStart(null) }}><Cable size={15}/> Kabel ziehen</button>
        <button type="button" className={tool === 'delete-wire' ? 'active' : ''} onClick={() => { setTool('delete-wire'); setWireStart(null) }}><Trash2 size={15}/> Kabel löschen</button>
        <button type="button" className={snapToGrid ? 'active' : ''} aria-pressed={snapToGrid} onClick={() => setSnapToGrid(value => !value)}>Raster {snapToGrid ? 'an' : 'aus'}</button>
        <button type="button" onClick={clearBoard}><Trash2 size={15}/> Leeren</button>
        <button type="button" onClick={() => setZoom(value => Math.max(0.5, Math.round((value - 0.1) * 10) / 10))} title="Herauszoomen">−</button>
        <button type="button" onClick={() => setZoom(value => Math.min(2, Math.round((value + 0.1) * 10) / 10))} title="Hereinzoomen">+</button>
        <button type="button" onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }) }} title="Ansicht zurücksetzen">{Math.round(zoom * 100)}% · Reset</button>
        <button type="button" className="sandbox-expand-button" onClick={() => setIsFullscreen(value => !value)} aria-label={isFullscreen ? "Vollbildansicht schließen" : "Sandbox vergrößern"} title={isFullscreen ? "Vollbild schließen (Esc)" : "Arbeitsfläche vergrößern"}>{isFullscreen ? <Minimize2 size={15}/> : <Maximize2 size={15}/>} {isFullscreen ? "Verkleinern" : "Vollbild"}</button>
      </div>
    </div>

    <div className="sandbox-layout">
      <aside className="sandbox-library">
        <div className="sandbox-section-label">BAUTEILBIBLIOTHEK</div>
        {catalog.map(item => {
          const Icon = item.icon
          return <button type="button" className="sandbox-library-item" key={item.kind} onClick={() => addPart(item.kind)}>
            <span><Icon size={17}/></span><span><b>{item.name}</b><small>{item.detail}</small></span><Plus size={14}/>
          </button>
        })}
        <p>Weitere Bauteile und Modelle werden schrittweise ergänzt.</p>
      </aside>

      <div className="sandbox-workarea">
        <div className="sandbox-canvas-toolbar">
          <span>ARBEITSFLÄCHE · {parts.length} BAUTEILE · {wires.length} KABEL</span>
          <span>{tool === 'wire' ? (wireStart ? 'Jetzt den zweiten Anschluss wählen' : 'Ersten Anschluss auswählen') : tool === 'delete-wire' ? 'Kabel anklicken, um es zu löschen' : `Bauteile ziehen · Raster ${snapToGrid ? '18 px' : 'frei'}`}</span>
        </div>
        <div
          ref={boardRef}
          className="sandbox-board"
          onPointerDown={startPan}
          onPointerMove={event => { pointerMove(event); movePan(event) }}
          onPointerUp={() => { setDrag(null); setPanDrag(null) }}
          onPointerCancel={() => { setDrag(null); setPanDrag(null) }}
          onWheel={event => { if (event.ctrlKey || event.metaKey) { event.preventDefault(); setZoom(value => Math.max(0.5, Math.min(2, value + (event.deltaY < 0 ? 0.1 : -0.1)))) } }}
        >
          <div className="sandbox-stage" style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${boardScale.x * zoom}, ${boardScale.y * zoom})` }}>
          <div className="sandbox-grid"/>
          <div className="sandbox-breadboard" aria-label="Darstellung eines Steckboards mit Stromschienen und Kontaktfeldern">
            <div className="breadboard-rail"><span>+</span>{breadboardColumns.map(column => <button type="button" key={column} className={selectedHole === `+${column}` ? "selected" : ""} aria-label={`Plus-Schiene Kontakt ${column}`} title={`Plus-Schiene ${column}`} onClick={() => setSelectedHole(`+${column}`)}/>)}</div>
            <div className="breadboard-rail negative"><span>−</span>{breadboardColumns.map(column => <button type="button" key={column} className={selectedHole === `-${column}` ? "selected" : ""} aria-label={`Minus-Schiene Kontakt ${column}`} title={`Minus-Schiene ${column}`} onClick={() => setSelectedHole(`-${column}`)}/>)}</div>
            <div className="breadboard-terminal-area">
              <div className="breadboard-hole-bank">{breadboardRows.slice(0, 5).map(row => <div className="breadboard-hole-row" key={row}><b>{row}</b>{breadboardColumns.map(column => <button type="button" key={column} className={holeIsSelected(row, column) ? "selected" : ""} aria-label={`Breadboard Kontakt ${row}${column}`} title={`${row}${column} · verbunden mit ${row <= "E" ? "A–E" : "F–J"}${column}`} onClick={() => selectBreadboardHole(row, column)}/>)}</div>)}</div>
              <div className="breadboard-center-gap"><span>IC-MITTELSTEG</span></div>
              <div className="breadboard-hole-bank">{breadboardRows.slice(5).map(row => <div className="breadboard-hole-row" key={row}><b>{row}</b>{breadboardColumns.map(column => <i key={column} title={`${row}${column}`}/>)}</div>)}</div>
            </div>
            <div className="breadboard-rail"><span>+</span>{breadboardColumns.map(column => <button type="button" key={column} className={selectedHole === `+${column}` ? "selected" : ""} aria-label={`Plus-Schiene Kontakt ${column}`} title={`Plus-Schiene ${column}`} onClick={() => setSelectedHole(`+${column}`)}/>)}</div>
            <div className="breadboard-rail negative"><span>−</span>{breadboardColumns.map(column => <button type="button" key={column} className={selectedHole === `-${column}` ? "selected" : ""} aria-label={`Minus-Schiene Kontakt ${column}`} title={`Minus-Schiene ${column}`} onClick={() => setSelectedHole(`-${column}`)}/>)}</div>
          </div>
          <svg className="sandbox-wires" viewBox={`0 0 ${BOARD_WIDTH} ${BOARD_HEIGHT}`} preserveAspectRatio="none" aria-label="Kabelverbindungen">
            {wires.map(wire => {
              const fromPart = parts.find(part => part.id === wire.from.partId)
              const toPart = parts.find(part => part.id === wire.to.partId)
              if (!fromPart || !toPart) return null
              const from = pinPosition(fromPart, wire.from.side)
              const to = pinPosition(toPart, wire.to.side)
              const curve = Math.max(35, Math.abs(to.x - from.x) * 0.35)
              return <g key={wire.id}>
                <path d={`M ${from.x} ${from.y} C ${from.x + (to.x >= from.x ? curve : -curve)} ${from.y}, ${to.x - (to.x >= from.x ? curve : -curve)} ${to.y}, ${to.x} ${to.y}`} fill="none" stroke="#dc6868" strokeWidth="7" strokeLinecap="round" className={tool === 'delete-wire' ? 'sandbox-wire-hitbox' : undefined} onClick={() => { if (tool === 'delete-wire') removeWire(wire.id) }} style={{ pointerEvents: tool === 'delete-wire' ? 'stroke' : 'none', cursor: tool === 'delete-wire' ? 'pointer' : 'default' }}/>
                <circle cx={from.x} cy={from.y} r="4" fill="#b84f4f"/><circle cx={to.x} cy={to.y} r="4" fill="#b84f4f"/>
              </g>
            })}
            {wireStart && parts.find(part => part.id === wireStart.partId) && (() => {
              const part = parts.find(item => item.id === wireStart.partId)!
              const point = pinPosition(part, wireStart.side)
              return <circle cx={point.x} cy={point.y} r="7" fill="#e3a84e"/>
            })()}
          </svg>

          {parts.map(part => <div key={part.id} className={selected === part.id ? 'sandbox-part selected' : 'sandbox-part'} style={{ left: part.x, top: part.y, transform: `rotate(${part.rotation}deg)` }}>
            <button type="button" className={`sandbox-part-body ${part.kind}`} onPointerDown={event => pointerDown(event, part)} onClick={() => setSelected(part.id)} aria-label={`${catalog.find(item => item.kind === part.kind)?.name ?? 'Bauteil'} auswählen`}>
              {part.kind === 'battery' ? <Battery size={25}/> : part.kind === 'led' ? <Lightbulb size={25}/> : part.kind === 'xiao' ? <Cpu size={25}/> : part.kind === 'sensor' ? <Radio size={25}/> : part.kind === 'switch' ? <ToggleLeft size={25}/> : part.kind === 'capacitor' ? <Gauge size={25}/> : <Zap size={25}/>}
              <b>{part.value}</b>
            </button>
            <div className="sandbox-pins">
              {(['left', 'right'] as Side[]).map(side => <button
                key={side}
                type="button"
                aria-label={`Anschluss ${side === 'left' ? 'links' : 'rechts'} von ${part.value}`}
                className={wireStart && pinKey(wireStart) === pinKey({ partId: part.id, side }) ? 'pin active' : 'pin'}
                onPointerDown={event => event.stopPropagation()}
                onClick={event => { event.stopPropagation(); if (tool === 'wire') connectPin({ partId: part.id, side }); else if (tool === 'select') setSelected(part.id) }}
              />)}
            </div>
          </div>)}

          {parts.length === 0 && <div className="sandbox-empty"><CircuitBoard size={35}/><b>Deine Werkbank ist leer</b><span>Wähle links ein Bauteil aus, um loszulegen.</span></div>}
          </div>
        </div>
        <div className="sandbox-footnote">{selectedHole ? `Ausgewählter Kontakt: ${selectedHole}. ${selectedHole.startsWith("+") || selectedHole.startsWith("-") ? "Die markierte Stromschiene ist als gemeinsamer Kontakt modelliert." : `Alle fünf Löcher ${selectedHole[0] <= "E" ? "A–E" : "F–J"} in Spalte ${selectedHole.slice(1)} sind intern verbunden.`}` : "Klicke ein Breadboard-Loch an, um die intern verbundenen Kontakte hervorzuheben."} Bauteile werden noch frei platziert und sind noch nicht elektrisch mit den Stecklöchern verbunden; Netzberechnung und Simulation folgen später.</div>
      </div>

      <aside className="sandbox-inspector">
        <div className="sandbox-section-label">EIGENSCHAFTEN</div>
        {selectedPart ? <>
          <div className="sandbox-inspector-name"><b>{catalog.find(item => item.kind === selectedPart.kind)?.name}</b><small>Bauteil #{selectedPart.id}</small></div>
          <label>Bezeichnung / Wert<input value={selectedPart.value} onChange={event => setParts(previous => previous.map(part => part.id === selectedPart.id ? { ...part, value: event.target.value } : part))}/></label>
          <button type="button" onClick={() => setParts(previous => previous.map(part => part.id === selectedPart.id ? { ...part, rotation: (part.rotation + 90) % 360 } : part))}><RotateCw size={15}/> 90° drehen</button>
          <button type="button" className="danger" onClick={deleteSelected}><Trash2 size={15}/> Bauteil entfernen</button>
        </> : <p>Wähle ein Bauteil auf der Werkbank aus, um seine Eigenschaften zu bearbeiten.</p>}
      </aside>
    </div>
  </section>
}
