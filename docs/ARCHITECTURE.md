# Technische Architektur

## Leitidee
Die Anwendung wird in fachliche Bereiche gegliedert. UI, 3D-Darstellung und elektrische Berechnungen bleiben voneinander getrennt.

## Schichten
- **App / Layout:** Navigation, Seitenrahmen und globale UI.
- **Features:** Dashboard, Academy, Virtual Lab, Bauteilbibliothek und Projekte.
- **Electronics UI:** Wiederverwendbare visuelle Bauteile und Werkzeuge.
- **3D Scene:** Three.js / React Three Fiber für Kamera, Breadboard und 3D-Modelle.
- **Simulation:** Eigenständige Datenmodelle und Berechnungen für Netze, Knoten, Bauteile und Messwerte.
- **Data:** Statische Lerninhalte und Bauteil-Metadaten.

## Geplante Simulationsentwicklung
1. Elektrische Größen und Einheiten als typisierte Modelle definieren.
2. Widerstände und einfache DC-Netzwerke modellieren.
3. Knoten-/Zweigmodell und Kirchhoff-Regeln ergänzen.
4. Solver mit Referenzfällen testen.
5. Simulationsergebnisse mit 3D-Komponenten verbinden.

Die 3D-Szene darf keine elektrische Wahrheit enthalten. Sie zeigt den Zustand, den die Simulationsschicht liefert.

## Qualitätsregeln
- TypeScript strict mode.
- Rechenlogik ohne UI-Abhängigkeiten.
- Tests für Formeln und Solver.
- Keine Secrets im Repository.
- Erst lokale Daten; Backend und Accounts nur bei echtem Bedarf.
