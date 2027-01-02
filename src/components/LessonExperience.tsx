import { useRef, useState } from 'react'
import { BookOpen, Lightbulb, Play, Radio, Zap } from 'lucide-react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import type { LessonSection } from '../data/academy'
import LessonText from './LessonText'
import LessonVideos from './LessonVideos'

type Props = { sections: readonly LessonSection[] }

function CircuitVisual({ active }: { active: boolean }) {
  return <div className={active ? 'lesson-circuit is-closed' : 'lesson-circuit'}>
    <div className="circuit-node battery-node"><span>+</span><small>Batterie</small></div>
    <div className="circuit-wire top-wire" />
    <div className="circuit-node lamp-node"><span className="lamp-glow">✦</span><small>Verbraucher</small></div>
    <div className="circuit-wire right-wire" />
    <div className="circuit-node switch-node"><span>{active ? '●' : '○'}</span><small>{active ? 'Geschlossen' : 'Offen'}</small></div>
    <div className="circuit-wire bottom-wire" />
    <div className="circuit-node return-node"><span>↩</span><small>Rückleitung</small></div>
    <div className="circuit-wire left-wire" />
    <div className="circuit-caption">{active ? 'Geschlossener Stromkreis – Strom kann fließen.' : 'Unterbrochener Stromkreis – kein geschlossener Weg.'}</div>
  </div>
}

function ResistanceVisual() {
  const [voltage,setVoltage] = useState(6)
  const [resistance,setResistance] = useState(1000)
  const current = voltage / resistance * 1000
  return <div className="concept-visual resistance-visual">
    <p>Der Widerstand ist wie eine Engstelle: Bei gleicher Spannung lässt ein größerer Widerstand weniger Strom fließen.</p>
    <div className="resistor-visual"><span/> <b>R</b> <span/></div>
    <div className="resistance-interaction">
      <label>Spannung <b>{voltage} V</b><input type="range" min="1" max="12" value={voltage} onChange={e=>setVoltage(Number(e.target.value))}/></label>
      <label>Widerstand <b>{resistance} Ω</b><input type="range" min="100" max="2200" step="100" value={resistance} onChange={e=>setResistance(Number(e.target.value))}/></label>
      <div className="resistance-flow" aria-label="Stromfluss wird mit größerem Widerstand geringer"><i style={{width:Math.min(current/60*100,100)+'%'}}/></div>
      <div className="voltage-live"><span>Strom durch den Widerstand</span><strong>{current.toLocaleString('de-DE',{maximumFractionDigits:2})} mA</strong><small>I = U / R = {voltage} V / {resistance} Ω</small></div>
      <p>{resistance >= 1500 ? 'Der Widerstand ist groß – dadurch fließt weniger Strom.' : resistance <= 300 ? 'Der Widerstand ist klein – dadurch fließt mehr Strom.' : 'Verändere den Widerstand und beobachte, wie sich der Strom verändert.'}</p>
    </div>
    <div className="concept-equation">R = U / I</div>
    <p>Merke: Bei gleicher Spannung gilt: Je größer R, desto kleiner I.</p>
  </div>
}

function OhmsLaw() {
  const [voltage, setVoltage] = useState(6)
  const [resistance, setResistance] = useState(1000)
  const current = voltage / resistance * 1000
  return <div className="interactive-demo">
    <div className="demo-heading"><Zap size={17}/> <strong>Experiment: Ohmsches Gesetz</strong></div>
    <p>Ändere Spannung und Widerstand. Beobachte, wie sich die Stromstärke verändert.</p>
    <div className="demo-controls">
      <label>Spannung <b>{voltage} V</b><input aria-label="Spannung" type="range" min="1" max="12" value={voltage} onChange={e => setVoltage(Number(e.target.value))}/></label>
      <label>Widerstand <b>{resistance} Ω</b><input aria-label="Widerstand" type="range" min="100" max="2200" step="100" value={resistance} onChange={e => setResistance(Number(e.target.value))}/></label>
    </div>
    <div className="demo-result"><span>Stromstärke I</span><strong>{current.toFixed(2).replace('.', ',')} mA</strong><small>I = U / R = {voltage} V / {resistance} Ω</small></div>
    <div className="demo-bar"><i style={{ width: Math.min(current / 60 * 100, 100) + '%' }}/></div>
    <div className="demo-observation">{resistance >= 1500 ? 'Mehr Widerstand: weniger Strom.' : voltage >= 9 ? 'Mehr Spannung: mehr Strom.' : 'Probiere aus, wie sich beide Größen gegenseitig beeinflussen.'}</div>
  </div>
}

function ChargeVisual() {
  const [packetsPerSecond, setPacketsPerSecond] = useState(2)
  const [chargePerPacket, setChargePerPacket] = useState(0.5)
  const [showChallenge, setShowChallenge] = useState(false)
  const [challengeAnswer, setChallengeAnswer] = useState<'more' | 'less' | 'same' | null>(null)
  const current = packetsPerSecond * chargePerPacket
  const charge = packetsPerSecond * chargePerPacket
  return <div className="concept-visual charge-flow-visual">
    <div className="charge-flow-legend">
      <span><i className="electron-dot">−</i> Elektronen bewegen sich im Metall</span>
      <span><i className="current-arrow">→</i> Technische Stromrichtung</span>
    </div>
    <div className="charge-wire" aria-label="Vereinfachte Darstellung eines Kabels mit bewegten Elektronen">
      <span className="wire-end">−</span>
      <div className="wire-track">{Array.from({ length: 6 }, (_, i) => <i key={i} style={{ animationDelay: i * 0.22 + 's', animationDuration: Math.max(0.45, 2.4 / packetsPerSecond) + 's' }}>−</i>)}</div>
      <span className="wire-cut"><b>Mess-<br/>stelle</b></span>
      <span className="wire-end">+</span>
    </div>
    <div className="charge-direction-labels"><b>Elektronen: − nach +</b><b>Strompfeil: + nach −</b></div>
    <div className="charge-interaction">
      <div className="charge-control">
        <label htmlFor="charge-packets">Wie viele Ladungspakete pro Sekunde?</label>
        <strong>{packetsPerSecond} Pakete/s</strong>
        <input id="charge-packets" type="range" min="1" max="8" step="1" value={packetsPerSecond} onChange={event => { setPacketsPerSecond(Number(event.target.value)); setChallengeAnswer(null) }}/>
      </div>
      <div className="charge-control">
        <label htmlFor="charge-size">Wie viel Ladung steckt in jedem Paket?</label>
        <strong>{chargePerPacket.toLocaleString('de-DE')} C</strong>
        <input id="charge-size" type="range" min="0.5" max="3" step="0.5" value={chargePerPacket} onChange={event => { setChargePerPacket(Number(event.target.value)); setChallengeAnswer(null) }}/>
      </div>
      <div className="charge-live-result">
        <span>Deine Stromstärke</span>
        <strong>{current.toLocaleString('de-DE',{maximumFractionDigits:2})} A</strong>
        <p>{packetsPerSecond} Pakete × {chargePerPacket.toLocaleString('de-DE')} C = {charge.toLocaleString('de-DE',{maximumFractionDigits:2})} C in einer Sekunde</p>
      </div>
      <div className="charge-discovery">
        <b>Probier es aus:</b> Erhöhe zuerst nur die Anzahl der Pakete. Danach stelle sie zurück und vergrößere nur die Ladung pro Paket. Was fällt dir auf?
        <div className="charge-presets">
          <button type="button" onClick={() => { setPacketsPerSecond(1); setChargePerPacket(1); setChallengeAnswer(null) }}>1 A einstellen</button>
          <button type="button" onClick={() => { setPacketsPerSecond(4); setChargePerPacket(1); setChallengeAnswer(null) }}>4 A einstellen</button>
          <button type="button" onClick={() => { setPacketsPerSecond(2); setChargePerPacket(0.5); setChallengeAnswer(null) }}>Zurücksetzen</button>
        </div>
      </div>
      <div className="charge-check">
        <button type="button" className="charge-check-toggle" onClick={() => { setShowChallenge(!showChallenge); setChallengeAnswer(null) }}>{showChallenge ? 'Mini-Aufgabe schließen' : 'Mini-Aufgabe ausprobieren'}</button>
        {showChallenge && <div className="charge-question">
          <b>Du verdoppelst die Anzahl der Pakete pro Sekunde. Die Ladung pro Paket bleibt gleich. Was passiert mit der Stromstärke?</b>
          <div className="charge-answer-options">
            <button type="button" className={challengeAnswer === 'more' ? 'selected' : ''} onClick={() => setChallengeAnswer('more')}>Sie verdoppelt sich.</button>
            <button type="button" className={challengeAnswer === 'less' ? 'selected' : ''} onClick={() => setChallengeAnswer('less')}>Sie halbiert sich.</button>
            <button type="button" className={challengeAnswer === 'same' ? 'selected' : ''} onClick={() => setChallengeAnswer('same')}>Sie bleibt gleich.</button>
          </div>
          {challengeAnswer && <p className={challengeAnswer === 'more' ? 'charge-correct' : 'charge-incorrect'}>{challengeAnswer === 'more' ? 'Richtig! In derselben Zeit kommt doppelt so viel Ladung vorbei. Deshalb verdoppelt sich die Stromstärke.' : 'Noch nicht. Mehr Ladung pro Sekunde bedeutet eine größere Stromstärke. Wenn die Paketanzahl verdoppelt wird, verdoppelt sich auch die Ladung pro Sekunde.'}</p>}
        </div>}
      </div>
    </div>
    <p>Merke: Stromstärke sagt, wie viel elektrische Ladung in einer Sekunde an einer Stelle vorbeikommt.</p>
  </div>
}


function Voltage3DScene() {
  return <>
    <color attach="background" args={['#f0f5ff']} />
    <ambientLight intensity={1.1} />
    <directionalLight position={[4, 6, 3]} intensity={2} castShadow />
    <mesh position={[-1.45, 0.18, 0]} castShadow receiveShadow><boxGeometry args={[1.45, 0.36, 1.15]}/><meshStandardMaterial color="#5979c9" roughness={0.55}/></mesh>
    <mesh position={[1.45, -0.52, 0]} castShadow receiveShadow><boxGeometry args={[1.45, 0.36, 1.15]}/><meshStandardMaterial color="#67a98e" roughness={0.55}/></mesh>
    <mesh position={[-1.45, 0.42, 0]}><sphereGeometry args={[0.2, 28, 20]}/><meshStandardMaterial color="#f0b84c" metalness={0.12} roughness={0.3}/></mesh>
    <mesh position={[1.45, -0.28, 0]}><sphereGeometry args={[0.2, 28, 20]}/><meshStandardMaterial color="#f0b84c" metalness={0.12} roughness={0.3}/></mesh>
    <mesh position={[0, -0.08, 0]} rotation={[0, 0, -0.22]}><boxGeometry args={[2.05, 0.08, 0.12]}/><meshStandardMaterial color="#9aa8bd"/></mesh>
    <gridHelper args={[5, 10, '#c6d2e5', '#dce5f1']} position={[0, -0.72, 0]} />
    <OrbitControls enablePan={false} minDistance={4} maxDistance={8} maxPolarAngle={Math.PI/2.05}/>
  </>
}

function Voltage3DModel() {
  return <div className="voltage-3d-card">
    <div className="voltage-3d-heading"><b>Spannung als Höhenunterschied</b><span>3D-MODELL · DREHEN MIT DER MAUS</span></div>
    <div className="voltage-3d-canvas"><Canvas shadows camera={{position:[4,3.2,5],fov:42}}><Voltage3DScene/></Canvas></div>
    <div className="voltage-3d-labels"><span><b>Höher</b> mehr Lageenergie</span><span><b>Tiefer</b> weniger Lageenergie</span></div>
    <p>Wie eine Kugel auf einer Rampe einen Höhenunterschied erlebt, beschreibt Spannung einen elektrischen Unterschied zwischen zwei Punkten. Die Kugel ist nur ein Vergleich – Elektronen rollen nicht wie Kugeln durch das Kabel.</p>
  </div>
}
\nfunction VoltageVisual() {
  const [energy, setEnergy] = useState(6)
  const [charge, setCharge] = useState(2)
  const voltage = energy / charge
  return <div className="concept-visual voltage-visual">
    <p>Stell dir vor, jede Ladungsmenge bekommt Energie mit auf den Weg. Spannung sagt, wie viel Energie auf eine Ladungseinheit entfällt.</p>
    <Voltage3DModel/><div className="potential-poles"><div><b>+</b><span>höheres Potenzial</span></div><div className="potential-arrow">U = E / Q</div><div><b>−</b><span>niedrigeres Potenzial</span></div></div>
    <div className="voltage-interaction">
      <label>Energie: <b>{energy} Joule</b><input type="range" min="1" max="12" value={energy} onChange={e=>setEnergy(Number(e.target.value))}/></label>
      <label>Ladungsmenge: <b>{charge} Coulomb</b><input type="range" min="1" max="6" value={charge} onChange={e=>setCharge(Number(e.target.value))}/></label>
      <div className="voltage-live"><span>Dein Ergebnis: Spannung U</span><strong>{voltage.toLocaleString('de-DE',{maximumFractionDigits:2})} V</strong><small>U = E / Q = {energy} J / {charge} C = {voltage.toLocaleString('de-DE',{maximumFractionDigits:2})} J/C</small><p className="voltage-meaning">{energy} Joule Energie entfallen auf {charge} Coulomb Ladung. Das sind {voltage.toLocaleString('de-DE',{maximumFractionDigits:2})} Joule pro Coulomb – also {voltage.toLocaleString('de-DE',{maximumFractionDigits:2})} Volt.</p></div>
    </div>
    <div className="concept-equation">U = E / Q &nbsp; · &nbsp; 1 V = 1 J / C</div>
    <p>Merke: Mehr Energie pro Coulomb bedeutet eine höhere Spannung. Spannung wird immer zwischen zwei Punkten gemessen.</p>
  </div>
}

function WaterVisual() {
  const [pressure,setPressure] = useState(6)
  const [opening,setOpening] = useState(5)
  const flow = pressure * opening / 10
  return <div className="concept-visual water-visual">
    <p>Vergleiche den Stromkreis mit Wasser in einem Rohr. Verändere den Druck und die Größe der Öffnung.</p>
    <div className="water-tanks"><div className="water-tank high"><i style={{height:(pressure*8)+'%'}}/></div><span>→</span><div className="water-pipe"><i style={{height:(opening*10)+'%',opacity:Math.max(.25,opening/10)}}/></div><span>→</span><div className="water-tank low"><i/></div></div>
    <div className="water-interaction">
      <label>Wasserdruck-Unterschied <b>{pressure}/10</b><input type="range" min="1" max="10" value={pressure} onChange={e=>setPressure(Number(e.target.value))}/></label>
      <label>Rohröffnung <b>{opening}/10</b><input type="range" min="1" max="10" value={opening} onChange={e=>setOpening(Number(e.target.value))}/></label>
      <div className="voltage-live"><span>Anschaulicher Durchfluss im Modell</span><strong>{flow.toLocaleString('de-DE',{maximumFractionDigits:1})}</strong><small>Mehr Druck → mehr Durchfluss. Engere Öffnung → weniger Durchfluss.</small></div>
    </div>
    <p>Übertragen auf Elektrizität: Druckunterschied ≈ Spannung, Durchfluss ≈ Stromstärke, Engstelle ≈ Widerstand.</p>
    <small>Wichtig: Das ist nur eine Analogie zum Einstieg. Elektrische Ladung verhält sich nicht in jeder Hinsicht wie Wasser.</small>
  </div>
}


function InterfaceVisual({ index }: { index: number }) {
  const interfaces = [
    { name: 'UART', lines: ['TX ↔ RX', 'RX ↔ TX', 'GND ↔ GND'], detail: 'Zwei Datenleitungen werden gekreuzt verbunden. Beide Geräte müssen dieselbe Baudrate und dieselben Datenparameter verwenden.', use: 'Debug-Konsole, GPS-Modul' },
    { name: 'I²C', lines: ['SDA ↔ SDA', 'SCL ↔ SCL', 'GND ↔ GND'], detail: 'Alle Geräte teilen sich SDA und SCL. Jedes Target wird über seine Adresse angesprochen; Pull-ups sind erforderlich.', use: 'Sensoren, kleine Displays' },
    { name: 'SPI', lines: ['SCK ↔ SCK', 'MOSI ↔ MOSI', 'MISO ↔ MISO', 'CS ↔ CS'], detail: 'Takt und Datenleitungen werden verbunden. Über CS wird das gewünschte Gerät ausgewählt.', use: 'Displays, schnelle Speicher' },
    { name: 'BLE', lines: ['Central ⇄ Funk ⇄ Peripheral', 'Service → Characteristic'], detail: 'Die Geräte tauschen Daten drahtlos aus. GATT organisiert die Werte in Services und Characteristics.', use: 'Smartphone, Wearable, Sensor' },
  ]
  const [selected, setSelected] = useState(Math.min(index, 3))
  const item = interfaces[selected]
  return <div className="interface-visual">
    <div className="demo-heading"><Radio size={17}/><strong>Schnittstellen vergleichen</strong><span className="simulation-label">LERNÜBERSICHT</span></div>
    <div className="interface-tabs">{interfaces.map((entry,i)=><button type="button" key={entry.name} className={selected===i?'active':''} onClick={()=>setSelected(i)}>{entry.name}</button>)}</div>
    <div className="interface-diagram"><div className="interface-device"><b>Controller</b><small>Mikrocontroller</small></div><div className="interface-wires">{item.lines.map(line=><span key={line}>{line}</span>)}</div><div className="interface-device"><b>{selected===3?'Peripheral':'Baustein'}</b><small>{selected===3?'Sensor / Smartphone':'Sensor / Display'}</small></div></div>
    <p>{item.detail}</p><div className="interface-use"><b>Typische Anwendung</b><span>{item.use}</span></div>
  </div>
}
export default function LessonExperience({ sections }: Props) {
  const [mode, setMode] = useState<'interactive' | 'reading'>('interactive')
  const [activeSection, setActiveSection] = useState(0)
  const panelRef = useRef<HTMLElement | null>(null)
  const goToSection = (next: number) => { setActiveSection(next); panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
  const [circuitClosed, setCircuitClosed] = useState(true)
  const section = sections[activeSection]

  return <div className="lesson-experience">
    <div className="lesson-mode-switch" role="tablist" aria-label="Lernmodus">
      <button role="tab" aria-selected={mode === 'interactive'} className={mode === 'interactive' ? 'selected' : ''} onClick={() => setMode('interactive')}><Play size={15}/> Interaktiv lernen</button>
      <button role="tab" aria-selected={mode === 'reading'} className={mode === 'reading' ? 'selected' : ''} onClick={() => setMode('reading')}><BookOpen size={15}/> Ausführlich nachlesen</button>
    </div>
    <div className="lesson-topic-nav" aria-label="Lektionsabschnitte">
      {sections.map((item, index) => <button key={item.heading} className={activeSection === index ? 'active' : ''} onClick={() => goToSection(index)}><span>{String(index + 1).padStart(2, '0')}</span>{item.heading.replace(/^\d+\.\s*/, '')}</button>)}
    </div>
    {mode === 'interactive' ? <section ref={panelRef} className="lesson-interactive-panel">
      <div className="lesson-panel-kicker">ABSCHNITT {String(activeSection + 1).padStart(2, '0')} VON {String(sections.length).padStart(2, '0')}</div>
      <h2>{section.heading.replace(/^\d+\.\s*/, '')}</h2>
      <LessonText text={section.body} className="explanation-flow"/>
      {sections.length === 6 ? <>{activeSection === 0 && <ChargeVisual/>}{activeSection === 1 && <VoltageVisual/>}{activeSection === 2 && <ResistanceVisual/>}{activeSection === 3 && <OhmsLaw/>}{activeSection === 4 && <div className="interactive-demo"><div className="demo-heading"><Zap size={17}/><strong>Schließe den Stromkreis</strong></div><p>Schalte den Stromkreis und beobachte den Unterschied.</p><CircuitVisual active={circuitClosed}/><button className="demo-action" onClick={() => setCircuitClosed(!circuitClosed)}>{circuitClosed ? 'Schalter öffnen' : 'Schalter schließen'}</button></div>}{activeSection === 5 && <WaterVisual/>}</> : <InterfaceVisual index={activeSection}/>}
      {sections.length === 6 && <aside className="visual-cheat-sheet" aria-label="Visueller Spickzettel Elektronik-Grundlagen">
        <div className="cheat-sheet-heading"><span className="cheat-sheet-icon">✦</span><div><strong>Dein Spickzettel</strong><small>Die wichtigsten Zeichen und Einheiten auf einen Blick</small></div></div>
        <div className="cheat-sheet-grid">
          <div className="cheat-fact"><span className="cheat-symbol negative">−</span><b>Elektron</b><small>negativ geladen</small></div>
          <div className="cheat-fact"><span className="cheat-symbol positive">+</span><b>Proton</b><small>positiv geladen</small></div>
          <div className="cheat-fact"><span className="cheat-symbol">I</span><b>Stromstärke</b><small>Ampere (A)</small></div>
          <div className="cheat-fact"><span className="cheat-symbol">U</span><b>Spannung</b><small>Volt (V)</small></div>
          <div className="cheat-fact"><span className="cheat-symbol">R</span><b>Widerstand</b><small>Ohm (Ω)</small></div>
          <div className="cheat-fact"><span className="cheat-symbol formula">U = R · I</span><b>Ohmsches Gesetz</b><small>Spannung = Widerstand × Strom</small></div>
        </div>
        <div className="cheat-direction"><b>Stromrichtungen merken:</b><span><strong>− → +</strong> Elektronen bewegen sich so im Metall.</span><span><strong>+ → −</strong> So zeigt der technische Strompfeil im Schaltplan.</span></div>
      </aside>}
      <LessonVideos resources={section.resources}/>
      <div className="lesson-interactive-takeaway"><Lightbulb size={17}/><span>{section.takeaway ?? 'Beobachte das Modell und vergleiche es mit der Erklärung.'}</span></div>
      {section.example && <div className="lesson-example"><b>Praxisbeispiel</b><p>{section.example}</p></div>}
      <div className="lesson-panel-actions"><button disabled={activeSection === 0} onClick={() => goToSection(activeSection - 1)}>← Zurück</button><button onClick={() => activeSection === sections.length - 1 ? setMode('reading') : goToSection(activeSection + 1)}>{activeSection === sections.length - 1 ? 'Theorie nachlesen' : 'Nächster Abschnitt →'}</button></div>
    </section> : <div className="lesson-reading-list">
      <div className="reading-intro"><BookOpen size={18}/><span>Ausführliche Erklärungen, Beispiele, typische Denkfehler und weiterführende Quellen.</span></div>
      {sections.map((item, index) => <article className="reading-article" key={item.heading}>
        <div className="reading-number">{String(index + 1).padStart(2, '0')}</div><div><h3>{item.heading.replace(/^\d+\.\s*/, '')}</h3><LessonText text={item.body}/>
          {item.example && <div className="example-card"><strong>Praxisbeispiel</strong><p>{item.example}</p></div>}
          {item.takeaway && <div className="takeaway"><Lightbulb size={16}/><span>{item.takeaway}</span></div>}
          {item.commonMistake && <div className="mistake-card"><strong>Typischer Denkfehler</strong><p>{item.commonMistake}</p></div>}
          <LessonVideos resources={item.resources}/>{item.resources && item.resources.length > 0 && <div className="resource-list"><strong>Weiterlernen in diesem Abschnitt</strong>{item.resources.map(resource => <a className="resource-link" href={resource.url} key={resource.title} target="_blank" rel="noreferrer"><span className="resource-kind">{resource.kind}</span><span className="resource-copy"><b>{resource.title}</b><small>{resource.note}</small></span><span className="resource-arrow">↗</span></a>)}</div>}
        </div>
      </article>)}
    </div>}
  </div>
}
