import { useMemo, useState } from 'react'
import { ExternalLink, Info, Lightbulb, Play, RotateCcw, CheckCircle2, ChevronRight } from 'lucide-react'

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
    detail: 'Starte mit 9 V, 1 kΩ und einer angenommenen LED-Flussspannung von 2 V. Beobachte den Strom und vergleiche ihn mit dem Rechner links.',
    check: 'Ich habe Spannung und Widerstand eingestellt.'
  },
  {
    title: 'Ergebnis erklären',
    detail: 'Verändere den Widerstand. Ein größerer Widerstand reduziert den Strom. Erkläre, warum die LED bei offenem Stromkreis nicht leuchtet.',
    check: 'Ich kann erklären, warum der Widerstand den LED-Strom beeinflusst.'
  }
]

export default function CircuitSimulator() {
  const [voltage, setVoltage] = useState(9)
  const [resistance, setResistance] = useState(1000)
  const [forwardVoltage, setForwardVoltage] = useState(2)
  const [step, setStep] = useState(0)
  const [completed, setCompleted] = useState<number[]>([])
  const currentMa = useMemo(() => Math.max(0, (voltage - forwardVoltage) / resistance * 1000), [voltage, forwardVoltage, resistance])
  const resistanceLabel = resistance >= 1000 ? `${(resistance / 1000).toLocaleString('de-DE', { maximumFractionDigits: 2 })} kΩ` : `${resistance} Ω`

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
          <input aria-label="Versorgungsspannung" type="range" min="3" max="12" step="1" value={voltage} onChange={event => setVoltage(Number(event.target.value))}/>
          <label><span>Vorwiderstand</span><b>{resistanceLabel}</b></label>
          <input aria-label="Vorwiderstand" type="range" min="220" max="2200" step="10" value={resistance} onChange={event => setResistance(Number(event.target.value))}/>
          <label><span>Angenommene LED-Flussspannung</span><b>{forwardVoltage.toLocaleString('de-DE')} V</b></label>
          <input aria-label="LED-Flussspannung" type="range" min="1.6" max="3.2" step="0.1" value={forwardVoltage} onChange={event => setForwardVoltage(Number(event.target.value))}/>
          <div className="experiment-result"><span>Berechneter Strom</span><strong>{currentMa.toFixed(2).replace('.', ',')} mA</strong><small>I ≈ (U − U_F) / R</small></div>
          <button type="button" className="experiment-reset" onClick={() => { setVoltage(9); setResistance(1000); setForwardVoltage(2) }}><RotateCcw size={14}/> Ausgangswerte wiederherstellen</button>
          <div className="experiment-caution"><Info size={15}/><span>Vereinfachtes Modell: Die LED wird mit einer festen Flussspannung angenähert. Prüfe bei realen Bauteilen immer Datenblatt, zulässigen Strom und Widerstandsleistung. Diese Rechnung ersetzt keine Bauteilauslegung.</span></div>
        </aside>
      </div>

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
