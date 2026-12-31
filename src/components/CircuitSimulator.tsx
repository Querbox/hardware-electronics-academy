import { ExternalLink, Info } from 'lucide-react'

const simulatorUrl = 'https://www.falstad.com/circuit/circuitjs.html'

export default function CircuitSimulator() {
  return (
    <section className="circuit-simulator">
      <div className="circuit-simulator-heading">
        <div>
          <div className="eyebrow">SCHALTUNGEN SELBST BAUEN</div>
          <h2>Elektronik-Simulator</h2>
          <p>Bauteile platzieren, Leitungen verbinden und elektrische Größen direkt in der Simulation beobachten.</p>
        </div>
        <a className="simulator-external-link" href={simulatorUrl} target="_blank" rel="noreferrer">
          In neuem Tab öffnen <ExternalLink size={14} />
        </a>
      </div>

      <div className="simulator-notice">
        <Info size={17} />
        <p>Dieser Simulator wird von CircuitJS bereitgestellt und in einem eigenen Fenster innerhalb der Academy angezeigt. Die Simulation läuft im Browser. Bei Problemen mit der Einbettung kannst du ihn über „In neuem Tab öffnen“ starten.</p>
      </div>

      <div className="simulator-frame-wrap">
        <iframe
          className="simulator-frame"
          src={simulatorUrl}
          title="CircuitJS Elektronik-Schaltungssimulator"
          loading="lazy"
          allow="fullscreen"
        />
      </div>
      <p className="simulator-attribution">
        Simulator: <a href="https://github.com/pfalstad/circuitjs1" target="_blank" rel="noreferrer">CircuitJS1 auf GitHub</a>. Externe Anwendung; nicht Teil unseres eigenen 3D-Labors.
      </p>
    </section>
  )
}
