import { useMemo, useState } from 'react'
import { awardLearningXP } from './Gamification'
import { Battery, Cpu, Gauge, Lightbulb, Radio, Zap } from 'lucide-react'

type Part = {
  id: string
  name: string
  family: string
  symbol: string
  summary: string
  function: string
  pins: string
  uses: string
  caution: string
}

const parts: Part[] = [
  { id:'resistor',name:'Widerstand',family:'Passiv',symbol:'R',summary:'Begrenzt den Strom und setzt elektrische Energie in Wärme um.',function:'Bei einem ohmschen Widerstand gilt U = R · I. Der Widerstandswert wird in Ohm (Ω) angegeben. Die Verlustleistung muss innerhalb der Bauteilgrenzen bleiben.',pins:'Zwei Anschlüsse; bei gewöhnlichen Festwiderständen ist die Einbaurichtung egal.',uses:'LED-Strom begrenzen, Spannungsteiler, Pull-up/Pull-down und Strommess-Shunts.',caution:'Wert und Belastbarkeit prüfen. Widerstände können bei Überlast heiß werden.'},
  { id:'led',name:'LED',family:'Halbleiter',symbol:'↗',summary:'Eine Leuchtdiode wandelt elektrische Energie in Licht um.',function:'Eine LED leitet in Durchlassrichtung. Ihre Flussspannung hängt unter anderem von Typ, Farbe und Strom ab. Der Strom muss durch eine geeignete Schaltung begrenzt werden.',pins:'Anode (A) und Kathode (K). Bei vielen bedrahteten LEDs ist das lange Bein die Anode; Datenblatt prüfen.',uses:'Statusanzeigen, Beleuchtung, optische Signale und Anzeigen auf Platinen.',caution:'Nicht direkt an eine Spannungsquelle anschließen. Vorwiderstand oder geeignete Konstantstromquelle verwenden.'},
  { id:'diode',name:'Diode',family:'Halbleiter',symbol:'▷|',summary:'Lässt Strom in Durchlassrichtung passieren und sperrt in Gegenrichtung.',function:'Eine reale Diode besitzt eine strom- und temperaturabhängige Kennlinie sowie eine begrenzte Sperrspannung. Es gibt viele Typen, etwa Gleichrichter-, Schottky- und Zenerdioden.',pins:'Anode und Kathode. Der Ring am Gehäuse vieler bedrahteter Dioden markiert die Kathode.',uses:'Gleichrichtung, Verpolschutz, Freilaufpfade und Spannungsbegrenzung.',caution:'Maximalstrom, Verlustleistung und Sperrspannung beachten; eine Freilaufdiode passend zur induktiven Last dimensionieren.'},
  { id:'capacitor',name:'Kondensator',family:'Passiv',symbol:'Ⅱ',summary:'Speichert Energie in einem elektrischen Feld und kann Spannungsschwankungen puffern.',function:'Die Kapazität C wird in Farad angegeben. Für den idealen Kondensator gilt Q = C · U. Beim Laden und Entladen verändert sich seine Spannung; in RC-Schaltungen ist τ = R · C eine wichtige Zeitkonstante.',pins:'Zwei Anschlüsse. Keramiktypen sind meist ungepolt; Elektrolytkondensatoren sind üblicherweise gepolt.',uses:'Abblocken, Glätten, Koppeln, Filtern und Zeitglieder.',caution:'Nennspannung und Polarität beachten. Kondensatoren können nach dem Abschalten noch geladen sein.'},
  { id:'transistor',name:'Transistor',family:'Halbleiter',symbol:'T',summary:'Steuert mit einem kleinen Signal einen größeren Strom oder arbeitet als Verstärker.',function:'Bipolartransistoren besitzen Basis, Kollektor und Emitter. MOSFETs besitzen Gate, Drain und Source. Typ, Beschaltung und Grenzwerte bestimmen das Verhalten.',pins:'Anschlussbelegung ist stark vom Gehäuse und konkreten Typ abhängig – Datenblatt verwenden.',uses:'LEDs und Motoren schalten, Signale verstärken und Lasten durch Mikrocontroller steuern.',caution:'Pinout und Grenzwerte prüfen. Induktive Lasten benötigen geeignete Schutzbeschaltung.'},
  { id:'battery',name:'Batterie & Akku',family:'Energie',symbol:'＋',summary:'Stellt elektrische Energie über eine Spannung an den Anschlüssen bereit.',function:'Eine Quelle besitzt eine Nennspannung und einen Innenwiderstand. Unter Last kann die Klemmenspannung sinken. Akkus sind wiederaufladbar und benötigen passende Lade- und Schutztechnik.',pins:'Plus und Minus; Polarität vor dem Anschließen kontrollieren.',uses:'Mobile Geräte, Mikrocontroller-Projekte und tragbare Sensoren.',caution:'Zellchemie, Ladeschlussspannung, Entladestrom und Schutzschaltung müssen zusammenpassen. Zellen niemals kurzschließen.'},
  { id:'mcu',name:'Mikrocontroller',family:'Digital',symbol:'µC',summary:'Programmierbarer Baustein, der Eingänge liest, Daten verarbeitet und Ausgänge steuert.',function:'Ein Mikrocontroller kombiniert CPU, Speicher und Peripherie. GPIO, Timer, ADC und Kommunikationsschnittstellen verbinden ihn mit der Außenwelt.',pins:'Versorgung, GND und je nach Aufgabe GPIO- oder Schnittstellenpins. Pin-Funktionen sind boardabhängig.',uses:'Sensoren auslesen, Displays ansteuern, Automatisierung und Funkgeräte.',caution:'GPIO-Spannung und maximal zulässige Ströme aus dem Datenblatt beachten; 5-V-Logik ist nicht automatisch kompatibel.'},
  { id:'sensor',name:'Sensor',family:'Eingabe',symbol:'⌁',summary:'Erfasst eine physikalische Größe und stellt sie als elektrisches Signal oder Daten bereit.',function:'Sensoren messen beispielsweise Temperatur, Licht, Druck oder Bewegung. Manche liefern analoge Signale, andere digitale Daten über I²C, SPI oder eine andere Schnittstelle.',pins:'Je nach Modul Versorgung, GND und analoge oder digitale Signalleitungen.',uses:'Umweltmessung, Bewegungserkennung, Regelung und Überwachung.',caution:'Messbereich, Genauigkeit, Versorgung, Signalpegel und Kalibrierung beachten.'},
  { id:'multimeter',name:'Multimeter',family:'Messgerät',symbol:'VΩ',summary:'Misst je nach Einstellung Spannung, Strom, Widerstand und weitere Größen.',function:'Spannung wird parallel gemessen, Strom in Reihe. Widerstand und Durchgang werden nur an spannungsfreien Schaltungen geprüft.',pins:'Schwarz in COM. Rot je nach Messart in VΩ oder die ausdrücklich vorgesehene Strombuchse.',uses:'Fehlersuche, Versorgung prüfen, Widerstände messen und Leitungen auf Durchgang testen.',caution:'Messbereich und Buchse vor jeder Messung kontrollieren. Niemals im Strommessmodus direkt parallel an eine Spannungsquelle gehen.'}
]

export default function ComponentLibrary() {
  const [selectedId,setSelectedId]=useState('led')
  const [query,setQuery]=useState('')
  const [supply,setSupply]=useState(5)
  const [forward,setForward]=useState(2)
  const [current,setCurrent]=useState(10)
  const selected=parts.find(part=>part.id===selectedId) ?? parts[0]
  const filtered=parts.filter(part=>`${part.name} ${part.family} ${part.summary}`.toLowerCase().includes(query.toLowerCase()))
  const resistor=useMemo(()=>Math.max(0,(supply-forward)/(current/1000)),[supply,forward,current])
  const standard=[100,120,150,180,220,270,330,390,470,560,680,820,1000,1200,1500,1800,2200,2700,3300,3900,4700,5600,6800,8200,10000]
  const recommended=standard.find(value=>value>=resistor) ?? Math.ceil(resistor/1000)*1000
  function choose(part:Part){setSelectedId(part.id);awardLearningXP(5,'experiment',`component-explore-${part.id}`)}
  return <div className="component-library">
    <div className="component-library-intro"><div><span className="eyebrow">DEIN DIGITALES BAUTEIL-LEXIKON</span><h2>Entdecke, was in Elektronik steckt.</h2><p>Wähle ein Bauteil aus, lerne seine Funktion kennen und probiere unten eine kleine Dimensionierung aus.</p></div><div className="component-library-count"><strong>{parts.length}</strong><span>Bauteilgruppen</span></div></div>
    <label className="component-search"><span>Bauteile durchsuchen</span><input value={query} onChange={event=>setQuery(event.target.value)} placeholder="z. B. LED, Sensor, Widerstand …"/></label>
    <div className="component-library-layout">
      <div className="component-picker">{filtered.map(part=><button type="button" key={part.id} className={selectedId===part.id?'component-picker-item active':'component-picker-item'} onClick={()=>choose(part)}><span className="component-picker-symbol">{part.symbol}</span><span><b>{part.name}</b><small>{part.family}</small></span><span className="component-picker-arrow">→</span></button>)}{filtered.length===0&&<p className="component-empty">Kein passendes Bauteil gefunden.</p>}</div>
      <article className="component-detail">
        <div className="component-detail-top"><span className="component-detail-symbol">{selected.symbol}</span><div><span className="eyebrow">{selected.family.toUpperCase()}</span><h2>{selected.name}</h2><p>{selected.summary}</p></div></div>
        <div className="component-detail-grid">
          <section><h3>Wie funktioniert es?</h3><p>{selected.function}</p></section>
          <section><h3>Anschlüsse & Pinbelegung</h3><p>{selected.pins}</p></section>
          <section><h3>Typische Anwendungen</h3><p>{selected.uses}</p></section>
          <section className="component-caution"><h3>Worauf musst du achten?</h3><p>{selected.caution}</p></section>
        </div>
      </article>
    </div>
    <section className="component-calculator">
      <div className="component-calculator-heading"><div><span className="eyebrow">MINI-LABOR</span><h2>LED-Vorwiderstand berechnen</h2><p>Verändere die Werte und sieh, wie sich der benötigte Widerstand ändert.</p></div><Lightbulb size={25}/></div>
      <div className="component-calculator-controls">
        <label>Versorgungsspannung <b>{supply.toFixed(1)} V</b><input type="range" min="3" max="12" step=".5" value={supply} onChange={event=>setSupply(Number(event.target.value))}/></label>
        <label>LED-Flussspannung (Beispiel) <b>{forward.toFixed(1)} V</b><input type="range" min="1.2" max="3.4" step=".1" value={forward} onChange={event=>setForward(Number(event.target.value))}/></label>
        <label>Zielstrom <b>{current} mA</b><input type="range" min="2" max="20" value={current} onChange={event=>setCurrent(Number(event.target.value))}/></label>
      </div>
      {supply<=forward?<div className="component-calc-warning">Die Versorgungsspannung muss größer als die angenommene LED-Flussspannung sein.</div>:<div className="component-calc-result"><div><span>Rechnerischer Wert</span><strong>{Math.round(resistor)} Ω</strong></div><div><span>Beispiel: nächster höherer Normwert</span><strong>{recommended>=1000?`${(recommended/1000).toFixed(recommended%1000===0?0:1)} kΩ`:`${recommended} Ω`}</strong></div><p>Formel: R = (U<sub>Quelle</sub> − U<sub>LED</sub>) / I. Das ist eine vereinfachte DC-Auslegung. Prüfe LED-Datenblatt, Widerstandsleistung und tatsächliche Versorgung, bevor du aufbaust.</p></div>}
    </section>
  </div>
}
