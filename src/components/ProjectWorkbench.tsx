import { useMemo, useState } from 'react'
import { Battery, BookOpen, CheckCircle2, CircuitBoard, Cpu, FlaskConical, Radio, Send, Smartphone, Wrench } from 'lucide-react'
import LabHub from './LabHub'

type Props = {
  onOpenAcademy: (module: 1 | 2 | 3) => void
  onOpenComponents: () => void
}

type Message = { id: number; text: string; from: 'DU' | 'GERÄT B' }

const materials = [
  { id: 'mcu', name: 'Mikrocontroller', detail: 'z. B. ESP32 oder ein kompatibler Controller mit passendem LoRa-Funkmodul', group: 'Steuerung' },
  { id: 'radio', name: 'LoRa-Transceiver', detail: 'Funkmodul passend zur gewählten Region und Antenne', group: 'Funk' },
  { id: 'display', name: 'Kleines Display', detail: 'OLED oder monochromes Pixel-Display', group: 'Bedienung' },
  { id: 'buttons', name: 'Bedientasten', detail: 'Steuerkreuz und zwei Funktionstasten', group: 'Bedienung' },
  { id: 'battery', name: 'Akku + Ladeschutz', detail: 'Zelle, Ladeelektronik und geeigneter Schutz', group: 'Energie' },
  { id: 'antenna', name: 'Antenne', detail: 'Auf Funkmodul und Frequenz abgestimmt', group: 'Funk' },
  { id: 'case', name: 'Gehäuse', detail: '3D-Druck oder eigenes Gehäuse', group: 'Mechanik' },
]

const milestones = [
  'Anforderungen und Bedienkonzept festlegen',
  'Funkmodul und Mikrocontroller auswählen',
  'Ersten Funk-Test auf dem Tisch durchführen',
  'Nachrichtenformat und Geräte-Adressen definieren',
  'Display und Tasten integrieren',
  'Akku-Laufzeit und Gehäuse testen',
]

export default function ProjectWorkbench({ onOpenAcademy, onOpenComponents }: Props) {
  const [tab, setTab] = useState<'plan' | 'messages' | 'lab'>('plan')
  const [checked, setChecked] = useState<string[]>([])
  const [done, setDone] = useState<number[]>([])
  const [message, setMessage] = useState('Hallo! Bist du da?')
  const [inbox, setInbox] = useState<Message[]>([{ id: 1, from: 'GERÄT B', text: 'Verbindung bereit – Demo-Modus.' }])
  const [capacity, setCapacity] = useState(2000)
  const [averageCurrent, setAverageCurrent] = useState(20)
  const [architecture, setArchitecture] = useState<'p2p' | 'lorawan'>('p2p')
  const byteCount = useMemo(() => new TextEncoder().encode(message).length, [message])
  const runtime = averageCurrent > 0 ? capacity / averageCurrent : 0
  const completed = Math.round(done.length / milestones.length * 100)

  function sendDemoMessage() {
    if (!message.trim()) return
    const text = message.trim()
    setInbox(previous => [...previous, { id: Date.now(), from: 'DU', text }, { id: Date.now() + 1, from: 'GERÄT B', text: `Empfangen: „${text}“ (simulierte Antwort)` }])
    setMessage('')
  }

  return <div className="project-workbench">
    <div className="project-workbench-heading">
      <div><span className="eyebrow">INTERAKTIVER PROJEKTARBEITSPLATZ</span><h2>Baue deinen LoRa Messenger</h2><p>Von der Idee über den ersten Funkversuch bis zum eigenen Handgerät. Alle Werkzeuge an einem Ort.</p></div>
      <div className="project-progress-ring"><strong>{completed}%</strong><span>Projektplan</span></div>
    </div>

    <div className="project-tabs" role="tablist" aria-label="Projektbereiche">
      <button type="button" role="tab" aria-selected={tab === 'plan'} className={tab === 'plan' ? 'active' : ''} onClick={() => setTab('plan')}><Wrench size={16}/> Plan & Material</button>
      <button type="button" role="tab" aria-selected={tab === 'messages'} className={tab === 'messages' ? 'active' : ''} onClick={() => setTab('messages')}><Radio size={16}/> Nachrichten testen</button>
      <button type="button" role="tab" aria-selected={tab === 'lab'} className={tab === 'lab' ? 'active' : ''} onClick={() => setTab('lab')}><FlaskConical size={16}/> Virtuelle Werkbank</button>
    </div>

    {tab === 'plan' && <div className="project-tool-grid">
      <section className="project-tool-card project-wide">
        <div className="project-tool-title"><div><span className="eyebrow">01 · FUNKARCHITEKTUR</span><h3>Wie sollen die Geräte kommunizieren?</h3></div><Radio size={22}/></div>
        <div className="architecture-options">
          <button type="button" className={architecture === 'p2p' ? 'architecture-option active' : 'architecture-option'} onClick={() => setArchitecture('p2p')}><strong>Direktgerät ↔ Direktgerät</strong><span>Beide Handgeräte senden und empfangen direkt. Kein Gateway und kein Internet nötig.</span><b>Empfohlen für den ersten Prototyp</b></button>
          <button type="button" className={architecture === 'lorawan' ? 'architecture-option active' : 'architecture-option'} onClick={() => setArchitecture('lorawan')}><strong>Über LoRaWAN</strong><span>Geräte funken zu einem Gateway und Netzwerkserver. Das ist sinnvoll, wenn mehrere Geräte und Infrastruktur beteiligt sind.</span><b>Mehr Infrastruktur erforderlich</b></button>
        </div>
        <p className="project-note">Auswahl: {architecture === 'p2p' ? 'Direkte LoRa-Kommunikation (kein LoRaWAN).' : 'LoRaWAN mit Gateway und Netzwerkserver.'} Die Wahl beeinflusst Firmware, Nachrichtenformat und Energiebedarf.</p>
      </section>

      <section className="project-tool-card">
        <div className="project-tool-title"><div><span className="eyebrow">02 · MATERIAL</span><h3>Stückliste</h3></div><CircuitBoard size={22}/></div>
        <p className="project-muted">Hake ab, was bereits vorhanden ist. Die Auswahl ist zunächst eine Projekt-Checkliste, keine finale Einkaufsliste.</p>
        <div className="project-material-list">{materials.map(item => <label key={item.id} className="project-material"><input type="checkbox" checked={checked.includes(item.id)} onChange={event => setChecked(previous => event.target.checked ? [...previous, item.id] : previous.filter(id => id !== item.id))}/><span><b>{item.name}</b><small>{item.detail}</small></span><em>{item.group}</em></label>)}</div>
        <button type="button" className="project-link-button" onClick={onOpenComponents}>Bauteilbibliothek öffnen ↗</button>
      </section>

      <section className="project-tool-card">
        <div className="project-tool-title"><div><span className="eyebrow">03 · ENERGIE</span><h3>Akku-Laufzeit grob abschätzen</h3></div><Battery size={22}/></div>
        <label className="project-range-label">Akkukapazität <b>{capacity} mAh</b><input type="range" min="500" max="5000" step="100" value={capacity} onChange={event => setCapacity(Number(event.target.value))}/></label>
        <label className="project-range-label">Angenommener mittlerer Strom <b>{averageCurrent} mA</b><input type="range" min="5" max="250" step="5" value={averageCurrent} onChange={event => setAverageCurrent(Number(event.target.value))}/></label>
        <div className="project-runtime"><strong>{runtime.toFixed(1)} h</strong><span>rechnerischer Idealwert</span></div>
        <p className="project-note">Nur eine Überschlagsrechnung: Kapazitätsverluste, Spannungswandler, Display, Funk-Sendezeit, Schlafmodus und Akku-Schutz sind nicht berücksichtigt. Der echte Verbrauch muss gemessen werden.</p>
      </section>

      <section className="project-tool-card project-wide">
        <div className="project-tool-title"><div><span className="eyebrow">04 · UMSETZUNGSPLAN</span><h3>Meilensteine</h3></div><CheckCircle2 size={22}/></div>
        <div className="project-milestones">{milestones.map((item, index) => <label key={item} className="project-milestone"><input type="checkbox" checked={done.includes(index)} onChange={event => setDone(previous => event.target.checked ? [...previous, index] : previous.filter(value => value !== index))}/><span><small>PHASE 0{index + 1}</small>{item}</span></label>)}</div>
      </section>

      <section className="project-tool-card project-wide">
        <div className="project-tool-title"><div><span className="eyebrow">05 · LERNVORAUSSETZUNGEN</span><h3>Passende Academy-Lektionen</h3></div><BookOpen size={22}/></div>
        <div className="project-learning-links"><button type="button" onClick={() => onOpenAcademy(1)}><span>01</span><b>Spannung, Strom & Widerstand</b><small>Versorgung und Stromaufnahme verstehen</small>Öffnen ↗</button><button type="button" onClick={() => onOpenAcademy(2)}><span>02</span><b>Bauteile & Multimeter</b><small>Komponenten prüfen und messen</small>Öffnen ↗</button><button type="button" onClick={() => onOpenAcademy(3)}><span>03</span><b>Mikrocontroller & GPIO</b><small>Firmware und Anschlüsse verstehen</small>Öffnen ↗</button></div>
      </section>
    </div>}

    {tab === 'messages' && <div className="project-message-layout">
      <section className="project-tool-card">
        <div className="project-tool-title"><div><span className="eyebrow">NACHRICHTEN-PLAYGROUND</span><h3>Textnachricht vorbereiten</h3></div><Smartphone size={22}/></div>
        <p className="project-muted">Teste das Nachrichtenformat und die Größe deiner Texte, bevor echte Funkhardware angeschlossen ist.</p>
        <textarea value={message} onChange={event => setMessage(event.target.value)} maxLength={240} placeholder="Deine Nachricht …" rows={4}/>
        <div className="project-message-stats"><span>{message.length}/240 Zeichen</span><b>{byteCount} UTF-8-Bytes</b></div>
        <button type="button" className="primary-button" disabled={!message.trim()} onClick={sendDemoMessage}><Send size={16}/> Demo-Nachricht senden</button>
        <p className="project-note">Das ist eine lokale Simulation in deinem Browser. Es wird kein Funksignal gesendet und es besteht noch keine Verbindung zu einem echten Gerät.</p>
      </section>
      <section className="project-tool-card project-inbox">
        <div className="project-tool-title"><div><span className="eyebrow">GERÄT B</span><h3>Simulierter Nachrichtenverlauf</h3></div><Radio size={22}/></div>
        <div className="project-chat">{inbox.map(item => <div key={item.id} className={item.from === 'DU' ? 'project-chat-message own' : 'project-chat-message'}><small>{item.from}</small><p>{item.text}</p></div>)}</div>
        <button type="button" className="project-link-button" onClick={() => setInbox([{ id: Date.now(), from: 'GERÄT B', text: 'Verbindung bereit – Demo-Modus.' }])}>Demo zurücksetzen</button>
      </section>
    </div>}

    {tab === 'lab' && <div className="project-embedded-lab"><div className="project-lab-intro"><Cpu size={20}/><div><b>Elektronik-Werkbank</b><p>Nutze die vorhandene Sandbox, 3D-Werkbank und den Schaltungssimulator direkt im Projektkontext.</p></div></div><LabHub/></div>}
  </div>
}
