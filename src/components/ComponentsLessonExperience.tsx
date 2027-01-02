import { useState } from 'react'
import { BookOpen, Lightbulb, Zap } from 'lucide-react'
import type { LessonSection } from '../data/academy'

type Props = { sections: readonly LessonSection[] }

function LedDemo() {
  const [orientation, setOrientation] = useState<'forward' | 'reverse'>('forward')
  return <div className="component-demo">
    <div className="component-demo-title"><Zap size={17}/> LED-Polarität ausprobieren</div>
    <div className="led-demo-visual"><span className="led-leg">+</span><div className={orientation === 'forward' ? 'led-bulb lit' : 'led-bulb'}>●</div><span className="led-leg">−</span></div>
    <div className="component-demo-actions"><button className={orientation === 'forward' ? 'active' : ''} onClick={() => setOrientation('forward')}>Durchlassrichtung</button><button className={orientation === 'reverse' ? 'active' : ''} onClick={() => setOrientation('reverse')}>Sperrrichtung</button></div>
    <p>{orientation === 'forward' ? 'Richtig gepolt: In diesem vereinfachten Modell kann Strom fließen – mit passendem Vorwiderstand.' : 'Umgekehrt gepolt: Die LED sperrt im normalen Betrieb. Zu hohe Sperrspannung kann sie beschädigen.'}</p>
  </div>
}

function CapacitorDemo() {
  const [charge, setCharge] = useState(55)
  return <div className="component-demo">
    <div className="component-demo-title"><Zap size={17}/> Kondensator laden und entladen</div>
    <div className="capacitor-visual"><div className="capacitor-plate"/><div className="capacitor-gap"><i style={{opacity:charge/100}}/></div><div className="capacitor-plate"/></div>
    <label className="component-range">Ladezustand (Modell) <b>{charge}%</b><input type="range" min="0" max="100" value={charge} onChange={e=>setCharge(Number(e.target.value))}/></label>
    <p>{charge === 0 ? 'Modell vollständig entladen.' : charge === 100 ? 'Modell vollständig geladen.' : 'Die gespeicherte Ladung und Energie nehmen im Modell mit dem Ladezustand zu.'}</p>
  </div>
}

function MeterDemo() {
  const [mode, setMode] = useState<'voltage'|'current'|'resistance'|'continuity'>('voltage')
  const labels = {voltage:'V⎓',current:'A⎓',resistance:'Ω',continuity:'Durchgang'}
  const values = {voltage:'4,98 V',current:'9,1 mA',resistance:'330 Ω',continuity:'Signalton'}
  return <div className="component-demo">
    <div className="component-demo-title"><Zap size={17}/> Messart auswählen <span className="simulation-label">BEISPIEL · KEINE ECHTE MESSUNG</span></div>
    <div className="meter-visual"><div className="meter-screen">{values[mode]}</div><div className="meter-dial">◉</div><div className="meter-label">MULTIMETER</div></div>
    <div className="component-demo-actions">{(['voltage','current','resistance','continuity'] as const).map(item=><button key={item} className={mode===item?'active':''} onClick={()=>setMode(item)}>{labels[item]}</button>)}</div>
    <p>{mode==='voltage'?'Spannung: parallel messen; rote Leitung in V/Ω, schwarze in COM.':mode==='current'?'Strom: Stromkreis ausschalten, öffnen und das Messgerät in Reihe einsetzen. Richtige abgesicherte Strombuchse wählen; niemals parallel messen.':mode==='resistance'?'Widerstand: nur spannungsfrei messen; Kondensatoren vorher fachgerecht entladen.':'Durchgang: nur spannungsfrei prüfen; der Signalton deutet auf eine niederohmige Verbindung.'}</p>
  </div>
}

export default function ComponentsLessonExperience({sections}:Props) {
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
      {active===0?<LedDemo/>:active===1?<div className="component-demo"><div className="component-demo-title">Widerstand und Verlustleistung</div><div className="resistor-visual"><span/><b>330 Ω</b><span/></div><p>Ein Widerstand wandelt elektrische Energie in Wärme um. Prüfe immer auch die zulässige Verlustleistung.</p><div className="concept-equation">P = U · I = I² · R</div></div>:active===2?<CapacitorDemo/>:<MeterDemo/>}
      <div className="lesson-interactive-takeaway"><Lightbulb size={17}/><span>{section.takeaway}</span></div>
      {section.example&&<div className="lesson-example"><b>Praxisbeispiel</b><p>{section.example}</p></div>}
      <div className="lesson-panel-actions"><button disabled={active===0} onClick={()=>setActive(active-1)}>← Zurück</button><button onClick={()=>active===sections.length-1?setMode('reading'):setActive(active+1)}>{active===sections.length-1?'Theorie nachlesen':'Nächster Abschnitt →'}</button></div>
    </section>:<div className="lesson-reading-list"><div className="reading-intro"><BookOpen size={18}/><span>Ausführliche Erklärungen, Rechenbeispiele, typische Denkfehler und Quellen.</span></div>{sections.map((item,index)=><article className="reading-article" key={item.heading}><div className="reading-number">{String(index+1).padStart(2,'0')}</div><div><h3>{item.heading.replace(/^\d+\.\s*/,'')}</h3><p>{item.body}</p>{item.example&&<div className="example-card"><strong>Praxisbeispiel</strong><p>{item.example}</p></div>}{item.takeaway&&<div className="takeaway"><Lightbulb size={16}/><span>{item.takeaway}</span></div>}{item.commonMistake&&<div className="mistake-card"><strong>Typischer Denkfehler</strong><p>{item.commonMistake}</p></div>}{item.resources&&<div className="resource-list"><strong>Weiterlernen in diesem Abschnitt</strong>{item.resources.map(resource=><a className="resource-link" href={resource.url} key={resource.title} target="_blank" rel="noreferrer"><span className="resource-kind">{resource.kind}</span><span className="resource-copy"><b>{resource.title}</b><small>{resource.note}</small></span><span className="resource-arrow">↗</span></a>)}</div>}</div></article>)}</div>}
  </div>
}
