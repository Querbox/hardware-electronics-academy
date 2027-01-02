import { useEffect, useMemo, useState } from 'react'
import { Battery, BookOpen, CheckCircle2, CircuitBoard, Cpu, FlaskConical, Radio, Send, Smartphone, Wrench } from 'lucide-react'
import LabHub from './LabHub'
import { awardLearningXP } from './Gamification'

type Props = {
  onOpenAcademy: (module: 1 | 2 | 3) => void
  onOpenComponents: () => void
}

type Message = { id: number; text: string; from: 'DU' | 'GERÄT B' }

const materials = [
  { id: 'mcu', name: 'Mikrocontroller', detail: 'ESP32-Board mit passender LoRa-Funk-Hardware (z. B. integriertes LoRa-Board)', group: 'Steuerung' },
  { id: 'radio', name: 'LoRa-Transceiver', detail: 'Bei einem ESP32-LoRa-Board eventuell bereits integriert; Frequenz passend zur Region', group: 'Funk' },
  { id: 'display', name: 'Kleines Display', detail: 'OLED oder monochromes Pixel-Display', group: 'Bedienung' },
  { id: 'buttons', name: 'Bedientasten', detail: 'Steuerkreuz und zwei Funktionstasten', group: 'Bedienung' },
  { id: 'battery', name: 'Akku + USB-C-Laden', detail: 'Akku, Ladeelektronik und Zellschutz – USB-C nicht direkt an die Zelle', group: 'Energie' },
  { id: 'antenna', name: 'Antenne', detail: 'Auf Funkmodul und Frequenz abgestimmt', group: 'Funk' },
  { id: 'case', name: 'Gehäuse', detail: '3D-Druck oder eigenes Gehäuse', group: 'Mechanik' },
]

const milestones = [
  'Zwei ESP32-LoRa-Geräte als Prototyp planen',
  'Regionale Frequenz- und Funkregeln prüfen',
  'Meshtastic-Firmware auf beiden Geräten testen',
  'Ersten Nachrichtenaustausch durchführen',
  'Pixel-Display, Tasten und Chatoberfläche integrieren',
  'Akku, USB-C-Laden und Gehäuse testen',
]

export default function ProjectWorkbench({ onOpenAcademy, onOpenComponents }: Props) {
  const [project, setProject] = useState<'messages' | 'wearable'>('messages')
  const [tab, setTab] = useState<'plan' | 'messages' | 'lab' | 'wearable'>('plan')
  const [checked, setChecked] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem('he-academy-lora-materials') || '[]') as string[] } catch { return [] }
  })
  const [done, setDone] = useState<number[]>(() => {
    try { return JSON.parse(localStorage.getItem('he-academy-lora-milestones') || '[]') as number[] } catch { return [] }
  })
  const [message, setMessage] = useState('Hallo! Bist du da?')
  const [inbox, setInbox] = useState<Message[]>([{ id: 1, from: 'GERÄT B', text: 'Verbindung bereit – Demo-Modus.' }])
  const [capacity, setCapacity] = useState(2000)
  const [averageCurrent, setAverageCurrent] = useState(20)
  const [architecture, setArchitecture] = useState<'mesh' | 'p2p' | 'lorawan'>('mesh')
  const byteCount = useMemo(() => new TextEncoder().encode(message).length, [message])
  const runtime = averageCurrent > 0 ? capacity / averageCurrent : 0
  const completed = Math.round(done.length / milestones.length * 100)

  useEffect(() => {
    localStorage.setItem('he-academy-lora-materials', JSON.stringify(checked))
  }, [checked])

  useEffect(() => {
    localStorage.setItem('he-academy-lora-milestones', JSON.stringify(done))
  }, [done])

  function sendDemoMessage() {
    if (!message.trim()) return
    const text = message.trim()
    setInbox(previous => [...previous, { id: Date.now(), from: 'DU', text }, { id: Date.now() + 1, from: 'GERÄT B', text: `Empfangen: „${text}“ (simulierte Antwort)` }])
    setMessage('')
  }

  return <div className={`project-workbench ${project === 'wearable' ? 'wearable-project' : 'messages-project'}`}>
    <div className="project-selector" aria-label="Projekt auswählen">
      <button type="button" className={project === 'messages' ? 'project-selector-card active messages' : 'project-selector-card messages'} onClick={() => { setProject('messages'); setTab('plan') }} aria-pressed={project === 'messages'}>
        <span className="project-selector-icon"><Radio size={22}/></span><span className="project-selector-copy"><small>PROJEKT 01 · KOMMUNIKATION</small><strong>MESSAGES · OFF-GRID</strong><em>Eigenes Funk-Messengersystem mit LoRa und Meshtastic.</em></span><span className="project-selector-arrow">↗</span>
      </button>
      <button type="button" className={project === 'wearable' ? 'project-selector-card active wearable' : 'project-selector-card wearable'} onClick={() => { setProject('wearable'); setTab('wearable') }} aria-pressed={project === 'wearable'}>
        <span className="project-selector-icon"><Cpu size={22}/></span><span className="project-selector-copy"><small>PROJEKT 02 · KI & HARDWARE</small><strong>AI WEARABLE</strong><em>Tragbarer KI-Begleiter mit Mikrofon, Speicher und Bluetooth.</em></span><span className="project-selector-arrow">↗</span>
      </button>
    </div>
    <div className="project-workbench-heading">
      <div><span className="eyebrow">{project === 'wearable' ? 'PROJEKT 02 · AI WEARABLE' : 'PROJEKT 01 · MESSAGES · OFF-GRID'}</span><h2>{project === 'wearable' ? 'Dein AI Wearable entwickeln' : 'Deinen Off-Grid Messenger entwickeln'}</h2><p>{project === 'wearable' ? 'Ein kompakter KI-Begleiter, der Sprache erfasst und daraus persönliche Erinnerungen macht.' : 'Ein eigenständiges Funk-Messengersystem für Nachrichten ohne WLAN oder Mobilfunk.'}</p></div>
      {project === 'messages' && <div className="project-progress-ring"><strong>{completed}%</strong><span>Projektplan</span></div>}
    </div>

    {tab !== 'wearable' && <div className="project-version-cards">
      <article><span>VERSION 01</span><h3>Einfacher Prototyp</h3><strong>25–45 € / Gerät</strong><p>Funknachrichten mit zwei Entwicklungsboards testen.</p><small>Schwierigkeit 2/10</small></article>
      <article><span>VERSION 02</span><h3>Eigenes Handheld</h3><strong>45–80 € / Gerät</strong><p>Display, Tasten, Akku und eigenes Gehäuse integrieren.</p><small>Schwierigkeit 5/10</small></article>
      <article><span>VERSION 03</span><h3>Professioneller Nachbau</h3><strong>Preis offen</strong><p>Eigene Platine, robustes Gehäuse und Produktreife.</p><small>Schwierigkeit 7/10</small></article>
    </div>}
    {tab !== 'wearable' && <div className="project-note project-meshtastic-note"><b>Software-Strategie:</b> Wir starten mit <a href="https://meshtastic.org/" target="_blank" rel="noreferrer">Meshtastic</a> als Open-Source-Basis. Erst wenn zwei Geräte zuverlässig kommunizieren, entwickeln wir schrittweise unsere eigene Retro-Oberfläche und prüfen, welche Firmware-Anpassungen sinnvoll sind. Kosten sind grobe Planwerte und hängen stark von Board, Display, Akku, Gehäuse und Versand ab.</div>}
    {project === 'messages' && <div className="project-tabs" role="tablist" aria-label="Bereiche von Messages Off-Grid">
      <button type="button" role="tab" aria-selected={tab === 'plan'} className={tab === 'plan' ? 'active' : ''} onClick={() => setTab('plan')}><Wrench size={16}/> Plan & Material</button>
      <button type="button" role="tab" aria-selected={tab === 'messages'} className={tab === 'messages' ? 'active' : ''} onClick={() => setTab('messages')}><Radio size={16}/> Nachrichten testen</button>
      <button type="button" role="tab" aria-selected={tab === 'lab'} className={tab === 'lab' ? 'active' : ''} onClick={() => setTab('lab')}><FlaskConical size={16}/> Virtuelle Werkbank</button>
      </div>}

    {tab === 'plan' && <div className="project-tool-grid">
      <section className="project-tool-card project-wide">
        <div className="project-tool-title"><div><span className="eyebrow">01 · FUNKARCHITEKTUR</span><h3>Wie sollen die Geräte kommunizieren?</h3></div><Radio size={22}/></div>
        <div className="architecture-options">
          <button type="button" className={architecture === 'mesh' ? 'architecture-option active' : 'architecture-option'} onClick={() => setArchitecture('mesh')}><strong>Meshtastic · Mesh-Netzwerk</strong><span>Open-Source-Firmware. Geräte können Nachrichten über weitere Mesh-Knoten weiterleiten; WLAN oder Mobilfunk ist für den Funktransport nicht erforderlich.</span><b>Empfohlener Start: zwei kompatible Geräte</b></button><button type="button" className={architecture === 'p2p' ? 'architecture-option active' : 'architecture-option'} onClick={() => setArchitecture('p2p')}><strong>Eigene direkte LoRa-Verbindung</strong><span>Wir entwickeln später ein eigenes Protokoll zwischen zwei Geräten – ohne Meshtastic-Kompatibilität.</span><b>Mehr Firmware-Arbeit</b></button>
          <button type="button" className={architecture === 'lorawan' ? 'architecture-option active' : 'architecture-option'} onClick={() => setArchitecture('lorawan')}><strong>Über LoRaWAN</strong><span>Geräte funken zu einem Gateway und Netzwerkserver. Das ist sinnvoll, wenn mehrere Geräte und Infrastruktur beteiligt sind.</span><b>Mehr Infrastruktur erforderlich</b></button>
        </div>
        <p className="project-note">Auswahl: {architecture === 'mesh' ? 'Meshtastic-Mesh als Softwarebasis.' : architecture === 'p2p' ? 'Eigene direkte LoRa-Kommunikation.' : 'LoRaWAN mit Gateway und Netzwerkserver.'} Die Wahl beeinflusst Firmware, Nachrichtenformat und Energiebedarf.</p>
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
        <div className="project-milestones">{milestones.map((item, index) => <label key={item} className="project-milestone"><input type="checkbox" checked={done.includes(index)} onChange={event => { if (event.target.checked) { setDone(previous => previous.includes(index) ? previous : [...previous, index]); awardLearningXP(15, 'project', `lora-milestone-${index}`) } else setDone(previous => previous.filter(value => value !== index)) }}/><span><small>PHASE 0{index + 1}</small>{item}</span></label>)}</div>
      </section>

      <section className="project-tool-card project-wide">
        <div className="project-tool-title"><div><span className="eyebrow">05 · FEHLERSUCHE</span><h3>Wenn der erste Funkversuch nicht klappt</h3></div><Wrench size={22}/></div>
        <div className="project-troubleshooting">
          <details><summary>Beide Geräte finden sich nicht</summary><p>Prüfe zuerst, ob beide Geräte dieselbe regionale Frequenzvariante und kompatible Firmware verwenden. Stelle sie für den Test nahe zueinander, kontrolliere die Antennenverbindung und prüfe, ob beide Geräte eingeschaltet und korrekt konfiguriert sind.</p></details>
          <details><summary>Gerät startet ständig neu</summary><p>Trenne für die Fehlersuche den Akku und versorge das Board zunächst über eine geeignete, stabile USB-Stromquelle. Prüfe Kabel, Steckverbindungen und mögliche Kurzschlüsse. Akku und Ladeelektronik erst nach Prüfung ihrer Spezifikation anschließen.</p></details>
          <details><summary>Display bleibt dunkel</summary><p>Prüfe Versorgungsspannung, Masseverbindung, Displaytyp und die im Datenblatt genannten Schnittstellen. I²C-Adresse und Pinbelegung sind modellabhängig – nicht blind Beispiel-Pins übernehmen.</p></details>
          <details><summary>Nachrichten kommen nur sporadisch an</summary><p>Prüfe Antenne, Funkregion, Sendeleistung und Standort. Hindernisse und Störungen beeinflussen die Funkstrecke. Teste zunächst im Freien und ändere immer nur einen Parameter gleichzeitig.</p></details>
        </div>
        <p className="project-note">Vor jedem Verdrahten das Datenblatt und die Pinbelegung des exakt ausgewählten Boards prüfen. Keine unbekannten Pins verbinden und keine Antenne bei aktivem Sender entfernen.</p>
      </section>

      <section className="project-tool-card project-wide">
        <div className="project-tool-title"><div><span className="eyebrow">05 · LERNVORAUSSETZUNGEN</span><h3>Passende Academy-Lektionen</h3></div><BookOpen size={22}/></div>
        <div className="project-learning-links"><button type="button" onClick={() => onOpenAcademy(1)}><span>01</span><b>Spannung, Strom & Widerstand</b><small>Versorgung und Stromaufnahme verstehen</small>Öffnen ↗</button><button type="button" onClick={() => onOpenAcademy(2)}><span>02</span><b>Bauteile & Multimeter</b><small>Komponenten prüfen und messen</small>Öffnen ↗</button><button type="button" onClick={() => onOpenAcademy(3)}><span>03</span><b>Mikrocontroller & GPIO</b><small>Firmware und Anschlüsse verstehen</small>Öffnen ↗</button></div>
      </section>
    </div>}

    {tab === 'wearable' && <div className="project-tool-grid">
      <section className="project-tool-card project-wide"><div className="project-tool-title"><div><span className="eyebrow">AI WEARABLE · PRODUKTIDEE</span><h3>Ein persönlicher KI-Begleiter zum Tragen</h3></div><Radio size={22}/></div>
        <p>Das Gerät soll Sprache im Alltag erfassen und daraus durch KI durchsuchbare Transkripte, Zusammenfassungen und persönliche Erinnerungen erstellen. Die Produktidee orientiert sich an Friend und Omi, wird aber als eigenes Hardware- und Softwareprojekt entwickelt.</p>
        <div className="project-version-cards"><article><span>PHASE 01</span><h3>Funktionsprototyp</h3><strong>Budget: ca. 100 €</strong><p>Vorhandene Hardware nutzen, Mikrofonaufnahme und Datenspeicherung testen.</p></article><article><span>PHASE 02</span><h3>Kompaktes Wearable</h3><strong>Größe optimieren</strong><p>Akku, Mikrofon, Speicher und Gehäuse tragbar integrieren.</p></article><article><span>PHASE 03</span><h3>KI-Erlebnis</h3><strong>App & Assistenz</strong><p>Transkription, Zusammenfassungen, Erinnerungen und Synchronisierung ergänzen.</p></article></div></section>
      <section className="project-tool-card"><div className="project-tool-title"><div><span className="eyebrow">01 · START-HARDWARE</span><h3>Geplanter erster Aufbau</h3></div><CircuitBoard size={22}/></div><div className="project-material-list">
        <label className="project-material"><span><b>Seeed XIAO nRF52840 Sense</b><small>Mikrocontroller mit integriertem Mikrofon und Bluetooth Low Energy – unser Startboard.</small></span><em>Startboard</em></label>
        <label className="project-material"><span><b>microSD-Speicher</b><small>Für längere Audioaufnahmen; Schnittstelle und geeignete Erweiterung müssen noch festgelegt werden.</small></span><em>Speicher</em></label>
        <label className="project-material"><span><b>LiPo-Akku ca. 800 mAh</b><small>Mit passender Lade- und Schutzschaltung.</small></span><em>Energie</em></label>
        <label className="project-material"><span><b>Gehäuse & Befestigung</b><small>Klein, leicht und tragbar – zum Beispiel als Anhänger oder Clip.</small></span><em>Mechanik</em></label>
        <label className="project-material"><span><b>Bluetooth-Synchronisierung</b><small>Audio später an Smartphone oder Companion-App übertragen.</small></span><em>Verbindung</em></label></div></section>
      <section className="project-tool-card"><div className="project-tool-title"><div><span className="eyebrow">02 · PRODUKTZIELE</span><h3>Was das Wearable können soll</h3></div><CheckCircle2 size={22}/></div><ul className="project-feature-list"><li>Audio im Alltag kontinuierlich oder gezielt aufnehmen</li><li>Aufnahmen lokal speichern und später synchronisieren</li><li>Sprache per KI transkribieren und zusammenfassen</li><li>Persönliche Erinnerungen und Gesprächskontext auffindbar machen</li><li>Langfristiges Ziel: bis zu 24 Stunden Laufzeit – noch zu messen und zu bestätigen</li></ul><p className="project-note">24 Stunden sind ein Entwicklungsziel, keine zugesicherte Laufzeit. Den echten Verbrauch müssen wir messen.</p></section>
      <section className="project-tool-card project-wide"><div className="project-tool-title"><div><span className="eyebrow">03 · ENTWICKLUNGSPLAN</span><h3>Meilensteine</h3></div><CheckCircle2 size={22}/></div><div className="project-milestones">
        {['XIAO nRF52840 Sense in Betrieb nehmen und Mikrofon testen','Audio aufnehmen und Qualität sowie Dateigröße messen','Speicherlösung für längere Aufnahmen auswählen und testen','Stromaufnahme in Aufnahme-, Ruhe- und Übertragungsphasen messen','Akku mit geeigneter Lade- und Schutzschaltung integrieren','Kompaktes Gehäuse und tragbare Befestigung entwickeln','Bluetooth-Synchronisierung und Companion-App prototypisch umsetzen','KI-Transkription, Zusammenfassungen und Erinnerungen integrieren'].map((item,index)=><label key={item} className="project-milestone"><input type="checkbox"/><span><small>PHASE {String(index+1).padStart(2,'0')}</small>{item}</span></label>)}</div></section>
      <section className="project-tool-card project-wide"><div className="project-tool-title"><div><span className="eyebrow">04 · PRIVATSPHÄRE & SICHERHEIT</span><h3>Wichtige Produktfragen</h3></div><BookOpen size={22}/></div><div className="project-troubleshooting"><details><summary>Wie wird Audio verarbeitet?</summary><p>Wir trennen Aufnahme, Speicherung, Übertragung und KI-Verarbeitung. Der erste Prototyp soll zunächst zuverlässig aufnehmen und speichern – KI kommt danach.</p></details><details><summary>Wie gehen wir mit Privatsphäre um?</summary><p>Aufnahmen müssen klar erkennbar und kontrollierbar sein. Für Gespräche mit anderen Personen sind Einwilligung und geltende rechtliche Vorgaben zu beachten. Keine heimliche Aufnahme.</p></details><details><summary>Wie erreichen wir lange Akkulaufzeit?</summary><p>Wir messen den Stromverbrauch in Aufnahme-, Ruhe- und Übertragungsphasen. Erst danach dimensionieren wir Akku und Energiesparmodi.</p></details></div></section>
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
