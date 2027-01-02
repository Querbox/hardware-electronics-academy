import { useState } from 'react'
import { BookOpen, Lightbulb, Radio, Zap } from 'lucide-react'
import type { LessonSection } from '../data/academy'

type Props = { sections: readonly LessonSection[] }

function GpioPlayground() {
  const [mode, setMode] = useState<'OUTPUT' | 'INPUT'>('OUTPUT')
  const [output, setOutput] = useState(false)
  const [button, setButton] = useState(false)
  const [pin, setPin] = useState('D0')
  return <div className="mcu-demo">
    <div className="mcu-demo-title"><Zap size={17}/> GPIO-Spielplatz <span className="simulation-label">SIMULATION</span></div>
    <p>Wähle einen Pin und probiere aus, wie sich Eingang und Ausgang unterscheiden.</p>
    <div className="mcu-pin-row"><label>Pin<select value={pin} onChange={e=>setPin(e.target.value)}>{['D0','D1','D2','D3','D4','D5','D6','D7','D8','D9','D10'].map(p=><option key={p}>{p}</option>)}</select></label><div className="mcu-pin-chip"><span>{pin}</span><small>GPIO · 3,3 V</small></div></div>
    <div className="mcu-toggle-row"><button className={mode==='OUTPUT'?'active':''} onClick={()=>setMode('OUTPUT')}>OUTPUT</button><button className={mode==='INPUT'?'active':''} onClick={()=>setMode('INPUT')}>INPUT</button></div>
    {mode==='OUTPUT'?<div className="mcu-state-panel"><div className={output?'mcu-led on':'mcu-led'}>●</div><div><b>Digitaler Ausgang: {output?'HIGH':'LOW'}</b><small>{output?'Modell: Pin gibt HIGH aus (Logikpegel 3,3 V).':'Modell: Pin gibt LOW aus (Logikpegel 0 V).'}</small></div><button onClick={()=>setOutput(!output)}>{output?'Auf LOW setzen':'Auf HIGH setzen'}</button></div>:<div className="mcu-state-panel"><button onClick={()=>setButton(!button)}>{button?'Eingang öffnen':'Taster drücken'}</button><div className={button?'mcu-input-indicator high':'mcu-input-indicator'}>{button?'HIGH':'LOW'}</div><div><b>Gelesener Zustand</b><small>Das Modell zeigt, was digitalRead() zurückgeben würde.</small></div></div>}
    <div className="mcu-code-line">{mode==='OUTPUT'?'pinMode('+pin+', OUTPUT);  digitalWrite('+pin+', '+(output?'HIGH':'LOW')+');':'pinMode('+pin+', INPUT);  digitalRead('+pin+');'}</div>
    <small className="mcu-disclaimer">Nur eine Lernsimulation – kein angeschlossenes Board und keine echte elektrische Messung.</small>
  </div>
}

function BlinkDemo() {
  const [running,setRunning]=useState(true)
  return <div className="mcu-demo">
    <div className="mcu-demo-title"><Zap size={17}/> Blink-Programm verstehen</div>
    <div className="blink-board"><div className="blink-chip">XIAO<br/><small>nRF52840</small></div><div className={running?'blink-led active':'blink-led'}>●</div></div>
    <div className="mcu-toggle-row"><button className={running?'active':''} onClick={()=>setRunning(true)}>Programm läuft</button><button className={!running?'active':''} onClick={()=>setRunning(false)}>Pause</button></div>
    <p>{running?'Die loop()-Funktion wiederholt das Ein- und Ausschalten der LED.':'Simulation pausiert: Der Programmablauf steht still.'}</p>
    <pre className="mcu-code"><code>{'void setup() {\n  pinMode(D0, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(D0, HIGH);\n  delay(1000);\n  digitalWrite(D0, LOW);\n  delay(1000);\n}'}</code></pre>
  </div>
}

function SensorDemo() {
  const [tilt,setTilt]=useState(15)
  const [sound,setSound]=useState(35)
  return <div className="mcu-demo">
    <div className="mcu-demo-title"><Radio size={17}/> Sensorwerte erkunden <span className="simulation-label">BEISPIELWERTE</span></div>
    <p>Verändere die Modellwerte. In echter Hardware kämen sie aus dem IMU bzw. dem digitalen Mikrofon.</p>
    <label className="mcu-range">Neigung (Modell) <b>{tilt}°</b><input type="range" min="-90" max="90" value={tilt} onChange={e=>setTilt(Number(e.target.value))}/></label>
    <div className="sensor-meter"><i style={{width:`${(tilt+90)/1.8}%`}}/></div>
    <label className="mcu-range">Schallpegel (Modell) <b>{sound}%</b><input type="range" min="0" max="100" value={sound} onChange={e=>setSound(Number(e.target.value))}/></label>
    <div className="sensor-meter sound"><i style={{width:`${sound}%`}}/></div>
    <div className="sensor-readout"><span>IMU-Neigung <b>{tilt}°</b></span><span>Mikrofon-Level <b>{sound}%</b></span></div>
    <small className="mcu-disclaimer">Keine echten Sensordaten. Die Regler illustrieren nur mögliche Messwerte.</small>
  </div>
}

export default function MicrocontrollerLessonExperience({sections}:Props) {
  const [mode,setMode]=useState<'interactive'|'reading'>('interactive')
  const [active,setActive]=useState(0)
  const section=sections[active]
  return <div className="lesson-experience">
    <div className="lesson-mode-switch" role="tablist" aria-label="Lernmodus">
      <button role="tab" aria-selected={mode==='interactive'} className={mode==='interactive'?'selected':''} onClick={()=>setMode('interactive')}><Zap size={15}/> Interaktiv lernen</button>
      <button role="tab" aria-selected={mode==='reading'} className={mode==='reading'?'selected':''} onClick={()=>setMode('reading')}><BookOpen size={15}/> Ausführlich nachlesen</button>
    </div>
    <div className="lesson-topic-nav">{sections.map((item,index)=><button key={item.heading} className={active===index?'active':''} onClick={()=>setActive(index)}><span>{String(index+1).padStart(2,'0')}</span>{item.heading.replace(/^\d+\.\s*/,'')}</button>)}</div>
    {mode==='interactive'?<section className="lesson-interactive-panel">
      <div className="lesson-panel-kicker">ABSCHNITT {String(active+1).padStart(2,'0')} VON {String(sections.length).padStart(2,'0')}</div>
      <h2>{section.heading.replace(/^\d+\.\s*/,'')}</h2>
      <div className="explanation-flow">{section.body.split(/\n\s*\n+/).flatMap(text => text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) ?? [text]).map((sentence,index)=><div className="explanation-step" key={index}><span className="explanation-step-number">{String(index+1).padStart(2,'0')}</span><p>{sentence.trim().split(/(Elektronen|Stromstärke|Spannung|Widerstand|Kondensator|Kapazität|Multimeter|Durchlassrichtung|Sperrrichtung|Mikrocontroller|GPIO|Sensor|Bluetooth Low Energy|BLE|UART|I²C|SPI)/gi).map((part,i)=>/^(Elektronen|Stromstärke|Spannung|Widerstand|Kondensator|Kapazität|Multimeter|Durchlassrichtung|Sperrrichtung|Mikrocontroller|GPIO|Sensor|Bluetooth Low Energy|BLE|UART|I²C|SPI)$/i.test(part)?<strong key={i}>{part}</strong>:part)}</p></div>)}</div>
      {active===0?<div className="mcu-demo"><div className="mcu-demo-title"><Zap size={17}/> Das Grundprinzip</div><div className="mcu-flow"><span>INPUT</span><b>→</b><strong>MCU<br/><small>Programm</small></strong><b>→</b><span>OUTPUT</span></div><p>Ein Mikrocontroller liest Eingaben, verarbeitet sie und steuert Ausgänge.</p></div>:active===1?<div className="mcu-demo"><div className="mcu-demo-title">XIAO nRF52840 Sense im Überblick</div><div className="xiao-board"><div className="xiao-pin-side">{['D0','D1','D2','D3','D4','D5'].map(p=><span key={p}>{p}</span>)}</div><div className="xiao-chip">XIAO<br/><b>nRF52840</b><small>SENSE</small></div><div className="xiao-pin-side">{['D10','D9','D8','D7','D6','3V3'].map(p=><span key={p}>{p}</span>)}</div></div><p>11 GPIO · 6 ADC · BLE · IMU + PDM-Mikrofon (Sense). Alle GPIOs mit 3,3-V-Logik.</p></div>:active===2?<GpioPlayground/>:active===3?<BlinkDemo/>:<SensorDemo/>}
      <div className="lesson-interactive-takeaway"><Lightbulb size={17}/><span>{section.takeaway}</span></div>
      {section.example&&<div className="lesson-example"><b>Praxisbeispiel</b><p>{section.example}</p></div>}
      <div className="lesson-panel-actions"><button disabled={active===0} onClick={()=>setActive(active-1)}>← Zurück</button><button onClick={()=>active===sections.length-1?setMode('reading'):setActive(active+1)}>{active===sections.length-1?'Theorie nachlesen':'Nächster Abschnitt →'}</button></div>
    </section>:<div className="lesson-reading-list"><div className="reading-intro"><BookOpen size={18}/><span>Ausführliche Erklärungen, Codebeispiel, typische Denkfehler und Herstellerquellen.</span></div>{sections.map((item,index)=><article className="reading-article" key={item.heading}><div className="reading-number">{String(index+1).padStart(2,'0')}</div><div><h3>{item.heading.replace(/^\d+\.\s*/,'')}</h3><p>{item.body}</p>{item.example&&<div className="example-card"><strong>Praxisbeispiel</strong><p>{item.example}</p></div>}{item.takeaway&&<div className="takeaway"><Lightbulb size={16}/><span>{item.takeaway}</span></div>}{item.commonMistake&&<div className="mistake-card"><strong>Typischer Denkfehler</strong><p>{item.commonMistake}</p></div>}{item.resources&&<div className="resource-list"><strong>Weiterlernen in diesem Abschnitt</strong>{item.resources.map(resource=><a className="resource-link" href={resource.url} key={resource.title} target="_blank" rel="noreferrer"><span className="resource-kind">{resource.kind}</span><span className="resource-copy"><b>{resource.title}</b><small>{resource.note}</small></span><span className="resource-arrow">↗</span></a>)}</div>}</div></article>)}</div>}
  </div>
}
