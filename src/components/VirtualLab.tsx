import { useEffect, useMemo, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows, OrbitControls, Text } from '@react-three/drei'
import { Activity, Lightbulb, RotateCcw, Zap } from 'lucide-react'
import * as THREE from 'three'

function Breadboard() {
  const holes = useMemo(() => Array.from({ length: 10 * 18 }, (_, i) => ({
    x: (i % 18 - 8.5) * 0.19,
    z: Math.floor(i / 18) < 5 ? -0.56 + Math.floor(i / 18) * 0.14 : 0.28 + (Math.floor(i / 18) - 5) * 0.14,
  })), [])

  return <group>
    <mesh receiveShadow position={[0, -0.13, 0]}>
      <boxGeometry args={[4.2, 0.22, 2.25]} />
      <meshStandardMaterial color="#e5e8e4" roughness={0.78} />
    </mesh>
    {holes.map((hole, i) => <mesh key={i} position={[hole.x, -0.017, hole.z]}>
      <cylinderGeometry args={[0.027, 0.027, 0.012, 12]} />
      <meshStandardMaterial color="#48515a" metalness={0.25} roughness={0.55} />
    </mesh>)}
    <mesh position={[0, -0.017, -0.99]}>
      <boxGeometry args={[3.8, 0.012, 0.025]} />
      <meshStandardMaterial color="#d85d5d" />
    </mesh>
    <mesh position={[0, -0.017, 0.99]}>
      <boxGeometry args={[3.8, 0.012, 0.025]} />
      <meshStandardMaterial color="#5889c5" />
    </mesh>
    <mesh position={[0, -0.017, 0]}>
      <boxGeometry args={[0.08, 0.012, 1.8]} />
      <meshStandardMaterial color="#c6cbc8" />
    </mesh>
  </group>
}

function Resistor() {
  return <group position={[-0.8, 0.23, -0.12]} rotation={[0, 0, Math.PI / 2]}>
    <mesh castShadow>
      <cylinderGeometry args={[0.095, 0.095, 0.52, 24]} />
      <meshStandardMaterial color="#d5b98b" roughness={0.72} />
    </mesh>
    {[ -0.13, -0.045, 0.045, 0.13 ].map((y, i) => <mesh key={i} position={[0, y, 0]}>
      <cylinderGeometry args={[0.097, 0.097, 0.035, 24]} />
      <meshStandardMaterial color={['#9b5b36', '#262626', '#c18b3c', '#9b5b36'][i]} />
    </mesh>)}
    <mesh position={[0, -0.42, 0]} rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.018, 0.018, 0.55, 10]} />
      <meshStandardMaterial color="#b9c1c8" metalness={0.8} />
    </mesh>
    <mesh position={[0, 0.42, 0]} rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.018, 0.018, 0.55, 10]} />
      <meshStandardMaterial color="#b9c1c8" metalness={0.8} />
    </mesh>
  </group>
}

function Led({ lit }: { lit: boolean }) {
  return <group position={[0.72, 0.22, -0.12]}>
    <mesh castShadow>
      <sphereGeometry args={[0.19, 24, 18]} />
      <meshPhysicalMaterial color={lit ? '#ff3434' : '#7b3438'} emissive={lit ? '#ff1717' : '#160404'} emissiveIntensity={lit ? 2.8 : 0.12} roughness={0.22} clearcoat={0.8} />
    </mesh>
    <mesh position={[0, -0.23, 0]}>
      <cylinderGeometry args={[0.12, 0.12, 0.18, 18]} />
      <meshStandardMaterial color="#b8bec5" metalness={0.65} />
    </mesh>
    {[-0.07, 0.07].map(x => <mesh key={x} position={[x, -0.48, 0]}>
      <cylinderGeometry args={[0.014, 0.014, 0.42, 8]} />
      <meshStandardMaterial color="#c6cbd0" metalness={0.8} />
    </mesh>)}
    {lit && <pointLight color="#ff2929" intensity={1.6} distance={2.2} />}
  </group>
}

function Battery({ voltage }: { voltage: number }) {
  return <group position={[-1.65, 0.28, 0.52]}>
    <mesh castShadow>
      <boxGeometry args={[0.58, 0.48, 0.8]} />
      <meshStandardMaterial color="#28394a" metalness={0.35} roughness={0.4} />
    </mesh>
    <mesh position={[0, 0.25, -0.2]}>
      <cylinderGeometry args={[0.075, 0.075, 0.08, 16]} />
      <meshStandardMaterial color="#d7a94b" metalness={0.75} />
    </mesh>
    <mesh position={[0, 0.25, 0.2]}>
      <cylinderGeometry args={[0.075, 0.075, 0.08, 16]} />
      <meshStandardMaterial color="#aab4bf" metalness={0.75} />
    </mesh>
    <Text position={[0, 0.251, 0]} rotation={[-Math.PI / 2, 0, 0]} fontSize={0.13} color="#f0f3f6">{voltage}V</Text>
  </group>
}

function Jumper({ points, color }: { points: [number, number, number][], color: string }) {
  const curve = useMemo(() => new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p))), [points])
  const geometry = useMemo(() => new THREE.TubeGeometry(curve, 32, 0.025, 8, false), [curve])
  useEffect(() => () => geometry.dispose(), [geometry])
  return <mesh geometry={geometry}><meshStandardMaterial color={color} metalness={0.18} roughness={0.38} /></mesh>
}

function Scene({ voltage, connected, lit }: { voltage: number; connected: boolean; lit: boolean }) {
  return <>
    <color attach="background" args={['#eef2f6']} />
    <ambientLight intensity={0.85} />
    <directionalLight position={[3, 5, 4]} intensity={2.1} castShadow />
    <pointLight position={[-3, 3, -2]} intensity={1.2} color="#9182ff" />
    <group position={[0, 0, 0]}>
      <Breadboard />
      <Battery voltage={voltage} />
      <Resistor />
      <Led lit={lit} />
      <Jumper color="#d94e4e" points={[[-1.65, 0.55, 0.52], [-1.4, 0.8, 0.52], [-1.2, 0.8, -0.12], [-1.08, 0.25, -0.12]]} />
      {connected && <Jumper color="#477fc4" points={[[1.0, 0.25, -0.12], [1.35, 0.25, -0.12], [1.55, 0.25, 0.65], [-1.65, 0.25, 0.65]]} />}
      <Jumper color="#d94e4e" points={[[-0.5, 0.25, -0.12], [0.48, 0.25, -0.12]]} />
    </group>
    <ContactShadows position={[0, -0.26, 0]} opacity={0.4} scale={7} blur={2.5} />
    <OrbitControls makeDefault minDistance={3.5} maxDistance={9} maxPolarAngle={Math.PI / 2.05} />
  </>
}


function ResistorExperiment() {
 const [u,setU]=useState(6); const [r,setR]=useState(1000); const i=u/r*1000
 return <div className="lab-simple-experiment"><h3>Experiment: Was macht ein Widerstand?</h3><p>Ein Widerstand begrenzt den Strom. Stelle zuerst eine Spannung ein und verändere dann den Widerstand.</p><div className="lab-visual-resistor"><span>+</span><b>────[ R ]────</b><span>−</span></div><label>Spannung <b>{u} V</b><input type="range" min="1" max="12" value={u} onChange={e=>setU(+e.target.value)}/></label><label>Widerstand <b>{r} Ω</b><input type="range" min="100" max="2200" step="100" value={r} onChange={e=>setR(+e.target.value)}/></label><div className="lab-big-result">Stromstärke: {i.toFixed(2).replace('.',',')} mA</div><p className="lab-observation">{r>1500?'Großer Widerstand: Es fließt weniger Strom.':r<400?'Kleiner Widerstand: Es fließt mehr Strom.':'Beobachte: Erhöhst du R, sinkt der Strom bei gleicher Spannung.'}</p><div className="lab-task"><b>Deine Übung</b><p>Stelle 6 V ein. Finde einen Widerstand, bei dem ungefähr 6 mA fließen.</p><small>Tipp: I = U / R. Du kannst den Regler ausprobieren, bis das Ergebnis passt.</small></div></div>
}
function CapacitorExperiment() {
 const [charge,setCharge]=useState(35); const [cap,setCap]=useState(1000)
 return <div className="lab-simple-experiment"><h3>Experiment: Ein Kondensator speichert Ladung</h3><p>Ein Kondensator kann elektrische Ladung speichern und später wieder abgeben. Verändere die Ladung und beobachte die Modellspannung.</p><div className="lab-capacitor"><span/><i style={{opacity:Math.max(.12,charge/100)}}/><span/></div><label>Ladezustand <b>{charge} %</b><input type="range" min="0" max="100" value={charge} onChange={e=>setCharge(+e.target.value)}/></label><label>Kapazität <b>{cap} µF</b><input type="range" min="100" max="2200" step="100" value={cap} onChange={e=>setCap(+e.target.value)}/></label><div className="lab-big-result">Modell-Ladezustand: {charge}%</div><p className="lab-observation">{charge===0?'Der Kondensator ist im Modell entladen.':charge===100?'Der Kondensator ist im Modell vollständig geladen.':'Je höher der Ladezustand, desto mehr Ladung ist gespeichert.'}</p><div className="lab-task"><b>Deine Übung</b><p>Bringe den Ladezustand auf 80 %. Danach entlade ihn auf 0 %.</p><small>Wichtig: Reale Kondensatoren können auch nach dem Ausschalten noch Spannung führen. Vor Arbeiten sicher entladen.</small></div></div>
}
function MultimeterExperiment() {
 const [mode,setMode]=useState<'voltage'|'current'|'resistance'>('voltage')
 const info={voltage:{name:'Spannung',reading:'6,00 V',rule:'Parallel zum Bauteil messen.'},current:{name:'Strom',reading:'6,00 mA',rule:'Messgerät in Reihe in den Stromkreis einsetzen.'},resistance:{name:'Widerstand',reading:'1,00 kΩ',rule:'Nur am spannungsfreien Bauteil messen.'}}
 return <div className="lab-simple-experiment"><h3>Experiment: Welche Messung ist richtig?</h3><p>Wähle die Messart. Das Display zeigt einen Beispielwert – keine echte Messung.</p><div className="lab-meter"><span>MULTIMETER · SIMULATION</span><strong>{info[mode].reading}</strong><small>{info[mode].name}</small></div><div className="lab-meter-tabs">{(['voltage','current','resistance'] as const).map(m=><button type="button" className={mode===m?'active':''} key={m} onClick={()=>setMode(m)}>{m==='voltage'?'Spannung':m==='current'?'Strom':'Widerstand'}</button>)}</div><div className="lab-big-result">{info[mode].rule}</div><div className="lab-task"><b>Deine Übung</b><p>Ordne zu: Spannung parallel, Strom in Reihe, Widerstand nur spannungsfrei messen.</p><small>Vor jeder Messung Messleitung, Buchse und Messbereich kontrollieren.</small></div></div>
}
export default function VirtualLab() {
  const [experiment, setExperiment] = useState<'led'|'resistor'|'capacitor'|'meter'>('led')
  const [voltage, setVoltage] = useState(9)
  const [resistance, setResistance] = useState(1000)
  const [connected, setConnected] = useState(true)
  const ledForwardVoltage = 2
  const currentMa = connected ? Math.max(voltage - ledForwardVoltage, 0) / resistance * 1000 : 0
  const status = !connected ? 'open' : voltage <= ledForwardVoltage ? 'off' : currentMa < 1 ? 'dim' : currentMa <= 20 ? 'on' : 'overcurrent'
  const lit = status === 'on' || status === 'overcurrent'

  return <div className="virtual-lab">
    <div className="lab-intro-row">
      <div><div className="eyebrow">DEIN ERSTES EXPERIMENT</div><h2>Bring die LED zum Leuchten</h2><p>Verändere die Werte und beobachte, wie sich der Strom im Stromkreis verändert.</p></div>
      <span className="pill current">3D · EXPERIMENT 01</span>
    </div>
    
    <div className="lab-experiment-picker" aria-label="Experiment auswählen">
      {([['led','LED anschließen','Licht und Strom'],['resistor','Widerstand','Strom begrenzen'],['capacitor','Kondensator','Laden und entladen'],['meter','Multimeter','Richtig messen']] as const).map(([id,title,sub],i)=><button type="button" key={id} className={experiment===id?'active':''} onClick={()=>setExperiment(id)}><span>{String(i+1).padStart(2,'0')}</span><b>{title}</b><small>{sub}</small></button>)}
    </div>
    {experiment === 'led' ? <>
    <div className="lab-section-label">1 · Schaltung ansehen</div>
    <div className="lab-workspace">
      <div className="lab-canvas-wrap">
        <div className="canvas-hint">3D-ANSICHT · ZIEHEN ZUM DREHEN · SCROLLEN ZUM ZOOMEN</div>
        <Canvas shadows camera={{ position: [4.1, 3.2, 4.8], fov: 42 }} fallback={<div className="lab-webgl-fallback">3D wird von diesem Browser nicht unterstützt.</div>}>
          <Scene voltage={voltage} connected={connected} lit={lit} />
        </Canvas>
        <div className="canvas-status"><span className={lit ? 'led-indicator on' : 'led-indicator'} />{status === 'on' ? 'LED leuchtet · Strom im Modellbereich' : status === 'overcurrent' ? 'Warnung: LED-Strom zu hoch' : status === 'dim' ? 'LED möglicherweise sehr schwach' : status === 'off' ? 'Spannung reicht im Modell nicht aus' : 'Stromkreis unterbrochen'}</div>
      </div>
      <aside className="lab-controls"><div className="lab-section-label">2 · Werte verändern</div>
        <div className="control-heading"><Zap size={17}/> <strong>Schaltung steuern</strong></div>
        <label className="lab-range-label"><span>Spannung</span><b>{voltage} V</b></label>
        <input aria-label="Spannung in Volt" type="range" min="3" max="12" step="1" value={voltage} onChange={e => setVoltage(Number(e.target.value))}/>
        <div className="range-ends"><span>3 V</span><span>12 V</span></div>
        <label className="lab-range-label"><span>Widerstand</span><b>{resistance >= 1000 ? (resistance / 1000).toFixed(1) + ' kΩ' : resistance + ' Ω'}</b></label>
        <input aria-label="Widerstand in Ohm" type="range" min="220" max="2200" step="10" value={resistance} onChange={e => setResistance(Number(e.target.value))}/>
        <div className="range-ends"><span>220 Ω</span><span>2,2 kΩ</span></div>
        <button className={connected ? 'circuit-toggle connected' : 'circuit-toggle'} onClick={() => setConnected(!connected)}>{connected ? 'Stromkreis unterbrechen' : 'Stromkreis schließen'}</button>
        <button className="reset-lab" onClick={() => { setVoltage(9); setResistance(1000); setConnected(true) }}><RotateCcw size={14}/> Zurücksetzen</button>
      </aside>
    </div>
    <div className="lab-section-label">3 · Ergebnis verstehen</div>
    <div className="lab-readouts">
      <div><span><Activity size={14}/> Stromstärke</span><strong>{currentMa.toFixed(2).replace('.', ',')} mA</strong><small>I = (U − U_F) / R</small></div>
      <div><span><Zap size={14}/> Spannung</span><strong>{voltage} V</strong><small>Spannungsquelle</small></div>
      <div><span><Lightbulb size={14}/> LED-Status</span><strong>{status === 'on' ? 'Leuchtet' : status === 'overcurrent' ? 'Überstrom' : status === 'dim' ? 'Schwach' : 'Aus'}</strong><small>{status === 'on' ? '1–20 mA · vereinfachtes Modell' : status === 'overcurrent' ? 'Über 20 mA · zu hoher Strom' : status === 'dim' ? 'Unter 1 mA · sehr schwach' : 'Kein ausreichender Strom'}</small></div>
    </div>
    <div className="lab-explain"><strong>Warum leuchtet die LED?</strong><p>Bei {voltage} V, einer angenommenen LED-Flussspannung U_F = 2 V und {resistance} Ω ergibt sich näherungsweise I = (U − U_F) / R = {currentMa.toFixed(2).replace('.', ',')} mA. Ein größerer Widerstand verringert den Strom. Öffnest du den Stromkreis, fließt kein Strom mehr.</p><small>Didaktisches vereinfachtes Modell: Die LED wird mit einer festen Modell-Flussspannung von 2 V angenähert; die restliche Spannung fällt am Vorwiderstand ab. Unter 1 mA ist sie im Modell sehr schwach, zwischen 1 und 20 mA leuchtet sie, oberhalb von 20 mA wird eine Überstromwarnung angezeigt. Reale LEDs haben je nach Typ eine eigene Kennlinie und zulässige Grenzwerte. Das ist eine Lernnäherung, keine reale Bauteilfreigabe.</small></div>
    </> : experiment === 'resistor' ? <ResistorExperiment/> : experiment === 'capacitor' ? <CapacitorExperiment/> : <MultimeterExperiment/>}
  </div>
}
