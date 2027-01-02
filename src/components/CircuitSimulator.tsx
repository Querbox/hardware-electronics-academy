import { useMemo, useState } from 'react'
import { ExternalLink, Info, Lightbulb, RotateCcw, CheckCircle2, ChevronRight } from 'lucide-react'

const simulatorUrl = 'https://www.falstad.com/circuit/circuitjs.html'

const steps = [
  {
    title: 'Bauteile verstehen',
    detail: 'Für dieses Experiment brauchst du eine Gleichspannungsquelle, einen Widerstand und eine LED. Der Widerstand begrenzt den Strom durch die LED.',
    check: 'Ich weiß, welche drei Bauteile ich benötige.'
  },
  {
    title: 'Schaltung aufbauen',
    detail: 'Verbinde Plus der Spannungsquelle mit dem Vorwiderstand, danach mit der LED und schließlich zurück zum Minuspol. Die LED muss in Durchlassrichtung angeschlossen sein.',
    check: 'Meine Schaltung bildet einen geschlossenen Reihenkreis.'
  },
  {
    title: 'Werte einstellen',
    detail: 'Starte mit 5 V, 330 Ω und einer angenommenen LED-Flussspannung von 2 V. Beobachte den Strom und vergleiche ihn mit dem Rechner.',
    check: 'Ich habe Spannung und Widerstand eingestellt.'
  },
  {
    title: 'Ergebnis erklären',
    detail: 'Verändere den Widerstand. Ein größerer Widerstand reduziert den Strom. Erkläre, warum die LED bei offenem Stromkreis nicht leuchtet.',
    check: 'Ich kann erklären, warum der Widerstand den LED-Strom beeinflusst.'
  }
]

export default function CircuitSimulator() {
  const [voltage, setVoltage] = useState(5)
  const [resistance, setResistance] = useState(1000)
  const [forwardVoltage, setForwardVoltage] = useState(2)
  const [step, setStep] = useState(0)
  const [completed, setCompleted] = useState<number[]>([])
  const currentMa = useMemo(() => Math.max(0, (voltage - forwardVoltage) / resistance * 1000), [voltage, forwardVoltage, resistance])
  const resistanceLabel = resistance >= 1000 ? `${(resistance / 1000).toLocaleString('de-DE', { maximumFractionDigits: 2 })} kΩ` : `${resistance} Ω`
  const resistorPower = currentMa * currentMa * resistance / 1000000
  const resistorVoltage = currentMa > 0 ? voltage - forwardVoltage : 0
  const ledPowerMw = currentMa * forwardVoltage
  const resistorPowerRating = resistorPower <= 0.125 ? '0,125 W' : resistorPower <= 0.25 ? '0,25 W' : resistorPower <= 0.5 ? '0,5 W' : 'über 0,5 W'
  const ledState = currentMa > 0 && currentMa <= 20 ? 'lit' : 'off'
  const circuitStatus = currentMa <= 0 ? 'Kein LED-Strom: Prüfe Versorgung und Flussspannung.' : currentMa > 20 ? 'Achtung: Der Modellstrom liegt über 20 mA. Widerstand erhöhen oder Versorgung reduzieren.' : resistorPower > 0.25 ? 'Achtung: Die berechnete Widerstandsleistung übersteigt 0,25 W. Verwende einen ausreichend dimensionierten Widerstand.' : 'Modellbetrieb innerhalb des eingestellten 20-mA-Zielbereichs. Bauteildaten trotzdem prüfen.'
  const [answer, setAnswer] = useState<'double' | 'half' | 'same' | null>(null)
  const [challengeResult, setChallengeResult] = useState<'correct' | 'adjust' | 'setup' | null>(null)
  const [faultChoice, setFaultChoice] = useState<string | null>(null)
  const [faultChecked, setFaultChecked] = useState(false)

  function toggleComplete() {
    setCompleted(previous => previous.includes(step) ? previous.filter(item => item !== step) : [...previous, step])
  }

  return (
    <section className="circuit-simulator">
      <div className="circuit-simulator-heading">
        <div>
          <div className="eyebrow">GEFÜHRTES EXPERIMENT 01</div>
          <h2>Bring eine LED zum Leuchten</h2>
          <p>Baue einen einfachen Gleichstromkreis auf und untersuche, wie der Vorwiderstand den Strom begrenzt.</p>
        </div>
        <a className="simulator-external-link" href={simulatorUrl} target="_blank" rel="noreferrer">
          In neuem Tab öffnen <ExternalLink size={14} />
        </a>
      </div>

      <div className="experiment-led-preview">
        <div className={`experiment-led-bulb ${ledState}`} aria-label={ledState === 'lit' ? 'LED-Modell leuchtet' : 'LED-Modell aus'}><Lightbulb size={34}/></div>
        <div><strong>{ledState === 'lit' ? 'Die LED leuchtet im Modell' : 'Die LED leuchtet nicht im Modell'}</strong><p>Vereinfachte Darstellung – keine reale Messung und keine Aussage über die tatsächliche Helligkeit.</p></div>
        <div className="experiment-schematic"><span>+ {voltage} V</span><i>→</i><b>{resistanceLabel}</b><i>→</i><span className={ledState}>LED</span><i>→</i><span>−</span></div>
      </div>
      <div className="experiment-layout">
        <div className="experiment-guide">
          <div className="experiment-progress"><span>DEIN EXPERIMENT</span><b>{completed.length} / 4 Schritte</b></div>
          <div className="experiment-step-list">
            {steps.map((item, index) => (
              <button key={item.title} type="button" className={step === index ? 'experiment-step active' : 'experiment-step'} onClick={() => setStep(index)}>
                <span className="experiment-step-number">{completed.includes(index) ? <CheckCircle2 size={17} /> : index + 1}</span>
                <span><b>{item.title}</b><small>{item.detail}</small></span>
              </button>
            ))}
          </div>
          <div className="experiment-current-step">
            <div className="eyebrow">SCHRITT {step + 1} VON 4</div>
            <h3>{steps[step].title}</h3>
            <p>{steps[step].detail}</p>
            <label className="experiment-check">
              <input type="checkbox" checked={completed.includes(step)} onChange={toggleComplete} />
              <span>{steps[step].check}</span>
            </label>
            <div className="experiment-step-actions">
              <button type="button" disabled={step === 0} onClick={() => setStep(value => value - 1)}>Zurück</button>
              <button type="button" disabled={step === steps.length - 1} onClick={() => setStep(value => value + 1)}>Weiter <ChevronRight size={14}/></button>
            </div>
          </div>
        </div>

        <aside className="experiment-calculator">
          <div className="calculator-title"><Lightbulb size={17}/><strong>Rechner für deinen Aufbau</strong></div>
          <p>Ändere die Werte und berechne den theoretischen Strom im vereinfachten LED-Modell.</p>
          <label><span>Versorgungsspannung</span><b>{voltage} V</b></label>
          <input aria-label="Versorgungsspannung" type="range" min="3" max="12" step="1" value={voltage} onChange={event => { setVoltage(Number(event.target.value)); setChallengeResult(null) }}/>
          <label><span>Vorwiderstand</span><b>{resistanceLabel}</b></label>
          <input aria-label="Vorwiderstand" type="range" min="220" max="2200" step="10" value={resistance} onChange={event => { setResistance(Number(event.target.value)); setChallengeResult(null) }}/>
          <label><span>Angenommene LED-Flussspannung</span><b>{forwardVoltage.toLocaleString('de-DE')} V</b></label>
          <input aria-label="LED-Flussspannung" type="range" min="1.6" max="3.2" step="0.1" value={forwardVoltage} onChange={event => setForwardVoltage(Number(event.target.value))}/>
          <div className="experiment-challenge">
            <div className="eyebrow">DEINE RECHENAUFGABE</div>
            <strong>Finde einen passenden Vorwiderstand</strong>
            <p>Stelle 5 V Versorgung und 2 V LED-Flussspannung ein. Wähle anschließend einen Widerstand, sodass der Modellstrom zwischen 8 und 12 mA liegt.</p>
            <button type="button" onClick={() => setChallengeResult(voltage !== 5 || forwardVoltage !== 2 ? 'setup' : currentMa >= 8 && currentMa <= 12 ? 'correct' : 'adjust')}>Meine Lösung prüfen</button>
            {challengeResult && <p className={challengeResult === 'correct' ? 'challenge-feedback correct' : 'challenge-feedback'}>{challengeResult === 'correct' ? 'Richtig! Dein Widerstand ergibt einen Modellstrom im Zielbereich. Erkläre, warum mehrere Widerstandswerte passen können.' : challengeResult === 'setup' ? 'Prüfe zuerst die Vorgaben: 5 V Versorgung und 2 V LED-Flussspannung.' : 'Noch nicht im Zielbereich. Verändere den Widerstand und beobachte, wie sich der Strom verändert.'}</p>}
          </div>
          <div className="experiment-challenge fault-challenge">
            <div className="eyebrow">FEHLERSUCHE · FALL 01</div>
            <strong>Die LED bleibt dunkel – was ist passiert?</strong>
            <p>Bei der Sichtprüfung fällt auf: Die LED ist entgegen ihrer Durchlassrichtung angeschlossen. Welche Fehlerursache erklärt, dass kein Strom fließt?</p>
            <div className="fault-options">
              {([
                { value: 'reversed', label: 'Die LED ist verpolt.' },
                { value: 'high-resistance', label: 'Der Vorwiderstand ist etwas zu groß.' },
                { value: 'voltage', label: 'Die Versorgungsspannung ist zu hoch.' },
                { value: 'power', label: 'Der Widerstand hat eine zu hohe Nennleistung.' }
              ]).map(option => <button type="button" key={option.value} className={faultChoice === option.value ? 'selected' : ''} onClick={() => { setFaultChoice(option.value); setFaultChecked(false) }}>{option.label}</button>)}
            </div>
            <button type="button" disabled={!faultChoice} onClick={() => setFaultChecked(true)}>Diagnose prüfen</button>
            {faultChecked && <p className={faultChoice === 'reversed' ? 'challenge-feedback correct' : 'challenge-feedback'}>{faultChoice === 'reversed' ? 'Richtig. Eine normale LED leitet in Durchlassrichtung. Drehe sie im spannungsfreien Aufbau korrekt herum und prüfe Anode und Kathode anhand des Datenblatts.' : 'Das passt nicht zum beschriebenen Fehler. Ein etwas größerer Widerstand reduziert den Strom, und eine zu hohe Nennleistung ist nicht die Ursache für einen offenen Stromkreis. Prüfe die Polung der LED.'}</p>}
          </div>
          <div className="experiment-result"><span>Berechneter Strom</span><strong>{currentMa.toFixed(2).replace('.', ',')} mA</strong><small>I ≈ (U − U_F) / R</small><div className="experiment-metrics"><div><span>Spannung am Widerstand</span><b>{resistorVoltage.toFixed(2).replace('.', ',')} V</b></div><div><span>LED-Leistung (Modell)</span><b>{ledPowerMw.toFixed(1).replace('.', ',')} mW</b></div><div><span>Widerstandsleistung</span><b>{resistorPower.toFixed(3).replace('.', ',')} W</b></div><div><span>Vergleichs-Nennleistung</span><b>{resistorPowerRating}</b></div></div><p className={currentMa > 20 || resistorPower > 0.25 ? 'experiment-status warning' : 'experiment-status'}>{circuitStatus}</p></div>
          <button type="button" className="experiment-reset" onClick={() => { setVoltage(5); setResistance(1000); setForwardVoltage(2); setAnswer(null); setChallengeResult(null); setFaultChoice(null); setFaultChecked(false) }}><RotateCcw size={14}/> Ausgangswerte wiederherstellen</button>
          <div className="experiment-caution"><Info size={15}/><span>Vereinfachtes Gleichstrommodell: Die LED wird mit einer festen Flussspannung angenähert; reale LEDs haben eine nichtlineare Kennlinie und ihre Flussspannung hängt vom Strom und der Temperatur ab. Der Vergleich mit 20 mA und 0,25 W ist nur eine Lernorientierung, keine Freigabe für konkrete Bauteile. Prüfe stets die Datenblätter, Grenzwerte und Temperaturbedingungen.</span></div>
        </aside>
      </div>

      <section className="experiment-knowledge-check"><div className="eyebrow">KURZER WISSENSCHECK</div><h3>Was passiert, wenn du den Widerstand von 330 Ω auf 660 Ω erhöhst?</h3><div className="experiment-answer-options">{([{value:'double',label:'Die Stromstärke verdoppelt sich.'},{value:'half',label:'Die Stromstärke halbiert sich.'},{value:'same',label:'Die Stromstärke bleibt gleich.'}] as const).map(option => <button type="button" key={option.value} className={answer === option.value ? 'selected' : ''} onClick={() => setAnswer(option.value)}>{option.label}</button>)}</div>{answer && <p className={answer === 'half' ? 'correct' : 'incorrect'}>{answer === 'half' ? 'Richtig! Bei gleicher Spannung und gleicher LED-Flussspannung halbiert sich der Strom ungefähr.' : 'Noch nicht ganz. Nach I = (U − U_F) / R sinkt der Strom, wenn der Widerstand steigt.'}</p>}</section>

      <div className="simulator-launch-heading">
        <div><div className="eyebrow">JETZT SELBST BAUEN</div><h3>CircuitJS-Simulator</h3><p>Setze die Schaltung anhand der vier Schritte um. Der Simulator startet separat in diesem Bereich.</p></div>
        <a className="simulator-external-link" href={simulatorUrl} target="_blank" rel="noreferrer">Simulator separat öffnen <ExternalLink size={14}/></a>
      </div>
      <div className="simulator-notice">
        <Info size={17} />
        <p>Baue eine Spannungsquelle, einen Widerstand und eine LED in Reihe. Verbinde den Kreis vollständig und vergleiche den angezeigten Strom mit dem berechneten Wert. Die Simulation ist ein Lernmodell und kann je nach Bauteilmodell leicht abweichen.</p>
      </div>
      <div className="simulator-frame-wrap">
        <iframe className="simulator-frame" src={simulatorUrl} title="CircuitJS Elektronik-Schaltungssimulator" loading="lazy" allow="fullscreen"/>
      </div>
      <p className="simulator-attribution">Simulator: <a href="https://github.com/pfalstad/circuitjs1" target="_blank" rel="noreferrer">CircuitJS1 auf GitHub</a>. Externe Anwendung; nicht Teil unseres eigenen 3D-Labors.</p>
    </section>
  )
}
