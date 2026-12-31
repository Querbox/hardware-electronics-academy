export type LearningResource = {
  title: string
  kind: string
  url: string
  note: string
  duration?: string
}

export type LessonSection = {
  heading: string
  body: string
  example?: string
  takeaway?: string
  commonMistake?: string
  resources?: LearningResource[]
}

export const academyModules = [
  { number: '01', title: 'Elektronik verstehen', detail: 'Ladung, Spannung, Strom, Widerstand und einfache Stromkreise' , status: 'Verfügbar' },
  { number: '02', title: 'Bauteile & Messen', detail: 'LEDs, Dioden, Kondensatoren, Transistoren und Multimeter' , status: 'Verfügbar' },
  { number: '03', title: 'Mikrocontroller', detail: 'XIAO nRF52840, GPIO, Sensoren und erste Programme' , status: 'In Vorbereitung' },
  { number: '04', title: 'Kommunikation & Systeme', detail: 'Bluetooth LE, I²C, SPI, UART und Funk' , status: 'In Vorbereitung' },
  { number: '05', title: 'Schaltungen & PCB-Design', detail: 'Schaltpläne, KiCad, Löten und Stromversorgung', status: 'In Vorbereitung' },
  { number: '06', title: 'Eigene Hardwareprodukte', detail: 'Prototyping, Gehäuse, Tests und systematische Fehlersuche', status: 'In Vorbereitung' },
] as const

export const firstLesson = {
  title: 'Strom, Spannung und Widerstand',
  duration: 'ca. 35–45 Minuten inklusive Videos und Übungen',
  introduction: 'In dieser Lektion lernst du die drei wichtigsten elektrischen Grundgrößen kennen. Du sollst danach nicht nur Formeln wiederholen, sondern erklären können, was in einem einfachen Gleichstromkreis passiert und wie du erste Werte berechnest.',
  learningGoals: [
    'Spannung, Stromstärke und Widerstand mit Symbol und Einheit benennen.',
    'Erklären, warum ein Stromkreis geschlossen sein muss.',
    'Das Ohmsche Gesetz nach U, I oder R umstellen und mit Einheiten rechnen.',
    'Die Grenzen des Wasservergleichs und des Ohmschen Gesetzes erkennen.'
  ],
  sections: [
    {
      heading: '1. Was bewegt sich in einem Stromkreis?',
      body: 'Materie besteht aus Atomen. In metallischen Leitern gibt es Elektronen, die sich bewegen können. Eine elektrische Stromstärke entsteht, wenn elektrische Ladung durch einen Querschnitt transportiert wird. Die Ladungsmenge Q wird in Coulomb (C) gemessen; die Stromstärke I beschreibt Ladung pro Zeit: I = ΔQ / Δt. Ein Ampere entspricht einem Coulomb pro Sekunde.',
      example: 'Fließen in einer Sekunde 2 Coulomb Ladung durch einen Leiterquerschnitt, beträgt die Stromstärke 2 A.',
      takeaway: 'Stromstärke I = transportierte Ladung pro Zeit. Einheit: Ampere (A).',
      commonMistake: 'Strom wird nicht „verbraucht“ wie Wasser aus einem Tank. In einem unverzweigten, stationären Stromkreis ist die Stromstärke an allen Stellen gleich. Elektrische Energie wird im Verbraucher umgewandelt.',
      resources: [
        { title: 'Wie funktioniert ein Stromkreis?', kind: 'Video', url: 'https://www.youtube.com/watch?v=cLzdbPXMXmk', note: 'Serlo-Erklärung zu Ladungsträgern, Widerstand und Stromkreis.' },
        { title: 'Elektrischer Strom – Grundlagen', kind: 'Video', url: 'https://www.elektrotechnik-einfach.de/youtube/', note: 'Auf der Seite im Abschnitt „Grundlagen“ das Video „Elektrischer Strom“ auswählen.' }
      ]
    },
    {
      heading: '2. Spannung – Unterschied im elektrischen Potenzial',
      body: 'Die elektrische Spannung U ist die Potenzialdifferenz zwischen zwei Punkten. Sie gibt an, wie viel Energie pro Ladungsmenge übertragen werden kann: 1 Volt entspricht 1 Joule pro Coulomb. Spannung wird immer zwischen zwei Punkten gemessen – eine einzelne Stelle hat nicht „einfach so“ eine Spannung.',
      example: 'Eine ideale 9-V-Batterie stellt zwischen ihren Anschlüssen eine Potenzialdifferenz von 9 V bereit. Ob Strom fließt, hängt zusätzlich davon ab, ob ein leitender Stromkreis angeschlossen ist.',
      takeaway: 'Spannung U = Energie pro Ladung. Einheit: Volt (V).',
      commonMistake: 'Spannung und Strom sind nicht dasselbe. Eine Spannungsquelle kann Spannung anliegen haben, obwohl der Stromkreis offen ist und praktisch kein Strom fließt.',
      resources: [
        { title: 'Elektrische Spannung und Potential', kind: 'Video', url: 'https://www.elektrotechnik-einfach.de/youtube/', note: 'Im Bereich „Grundlagen“ das Video zur elektrischen Spannung öffnen.' },
        { title: 'Spannung, Strom und Widerstand', kind: 'Lesetext', url: 'https://www.elektronik-kompendium.de/sites/grd/2803021.htm', note: 'Nachschlageartikel zu den drei Grundgrößen.' }
      ]
    },
    {
      heading: '3. Widerstand – wie stark der Strom begrenzt wird',
      body: 'Der elektrische Widerstand R beschreibt, wie stark ein Bauteil den Strom bei einer gegebenen Spannung begrenzt. Für einen ohmschen Widerstand gilt R = U / I. Die Einheit ist Ohm (Ω). Bei gleicher Spannung führt ein größerer Widerstand zu einem kleineren Strom.',
      example: 'Bei 5 V an 100 Ω fließen 0,05 A = 50 mA. Bei 200 Ω und denselben 5 V sind es nur 25 mA.',
      takeaway: 'Widerstand R = Spannung geteilt durch Stromstärke. Einheit: Ohm (Ω).',
      commonMistake: 'Ein Widerstand ist nicht dasselbe wie ein Strombegrenzer mit beliebigem Verhalten. Das Ohmsche Gesetz beschreibt lineare ohmsche Widerstände; Dioden und LEDs haben eine nichtlineare Kennlinie.',
      resources: [
        { title: 'Widerstand und Ohmsches Gesetz – Conrad Academy', kind: 'Video', url: 'https://www.youtube.com/watch?v=d66YUs-H-UQ', note: 'Praktische Einführung mit Messbeispiel.' },
        { title: 'Widerstände und ihre Kennlinien', kind: 'Video-Sammlung', url: 'https://www.elektrotechnik-einfach.de/youtube/', note: 'Im Abschnitt „Gleichstromtechnik“ passende Videos auswählen.' }
      ]
    },
    {
      heading: '4. Das Ohmsche Gesetz sicher anwenden',
      body: 'Für einen ohmschen Widerstand bei gleichbleibenden physikalischen Bedingungen gilt U = R · I. Daraus folgen I = U / R und R = U / I. Prüfe vor dem Rechnen, welche Größe gesucht ist, setze die Werte mit Einheiten ein und kontrolliere, ob die Größenordnung plausibel ist.',
      example: 'Gegeben: U = 9 V und R = 1.000 Ω. Gesucht: I. Rechnung: I = U / R = 9 V / 1.000 Ω = 0,009 A = 9 mA. Milliampere sind ein Tausendstel Ampere.',
      takeaway: 'URI-Merksatz: U = R · I. Für den Strom: I = U / R.',
      commonMistake: 'Einheiten nicht vermischen: 1 kΩ = 1.000 Ω und 1 mA = 0,001 A. Außerdem gilt die einfache lineare Beziehung nicht pauschal für jedes elektronische Bauteil.',
      resources: [
        { title: 'Ohmsches Gesetz einfach erklärt – #Sogeht', kind: 'Video', url: 'https://www.youtube.com/watch?v=T5o-STnGTqk', note: 'Anschauliche Erklärung von U, R und I durch einen Elektromeister.' },
        { title: 'Ohmsches Gesetz – Elektronik-Kompendium', kind: 'Lesetext', url: 'https://www.elektronik-kompendium.de/sites/grd/0201113.htm', note: 'Formeln, Messreihen und Grenzen für ohmsche Widerstände.' }
      ]
    },
    {
      heading: '5. Der geschlossene Stromkreis',
      body: 'Ein einfacher Stromkreis besteht mindestens aus einer Spannungsquelle, leitenden Verbindungen und einem Verbraucher. Der leitende Weg muss geschlossen sein. Ein geöffneter Schalter unterbricht den Weg: Der Stromfluss stoppt. Bei einem Kurzschluss wird die Quelle nahezu ohne vorgesehenen Verbraucher über einen sehr kleinen Widerstand verbunden – dabei können gefährlich hohe Ströme entstehen.',
      example: 'Batterie → Draht → Lampe → Draht → zurück zur Batterie: Der Weg ist geschlossen. Wird eine Leitung getrennt, ist der Stromkreis offen.',
      takeaway: 'Eine Spannungsquelle allein garantiert keinen Stromfluss. Der Stromkreis muss geschlossen sein.',
      commonMistake: 'Eine Batterie niemals absichtlich direkt mit einem Draht kurzschließen. Auch Kleinspannungs-Akkus können sehr hohe Ströme liefern und heiß werden.',
      resources: [
        { title: 'Einfacher Stromkreis & Ohmsches Gesetz', kind: 'Lesetext / Video', url: 'https://hubbs.schule/mediathek/einfacher-elektrischer-stromkreis-ohmsches-gesetz', note: 'Deutschsprachiges Lernvideo (8:40 min) mit Spannungsquelle, Stromstärke und Widerstand.' },
        { title: 'Stromkreis – das Ohmsche Gesetz', kind: 'Lesetext / Video', url: 'https://de.serlo.org/mathe/24417/stromkreis-das-ohmsche-gesetz', note: 'Freie Lernressource mit Erklärung und Video.' }
      ]
    },
    {
      heading: '6. Das Wassermodell – hilfreich, aber nicht perfekt',
      body: 'Als erste Vorstellung kann ein Wasserkreislauf helfen: Spannung ähnelt einem Druckunterschied, Stromstärke der Durchflussmenge und Widerstand einer Engstelle. Das Modell ist aber nur eine Analogie. Elektrische Felder und Ladungsträger verhalten sich nicht in jeder Hinsicht wie Wasser in einem Rohr. Nutze das Modell zum Einstieg und wechsle bei tieferen Fragen zur physikalischen Erklärung.',
      takeaway: 'Analogien helfen beim Einstieg – sie ersetzen keine genaue physikalische Beschreibung.'
    }
  ] satisfies LessonSection[],
  practice: [
    { prompt: 'An 100 Ω liegen 5 V. Wie groß ist der Strom?', solution: 'I = 5 V / 100 Ω = 0,05 A = 50 mA.' },
    { prompt: 'Durch 220 Ω fließen 0,02 A. Welche Spannung liegt am Widerstand?', solution: 'U = R · I = 220 Ω · 0,02 A = 4,4 V.' },
    { prompt: 'An 12 V fließen 0,03 A durch einen ohmschen Widerstand. Wie groß ist R?', solution: 'R = U / I = 12 V / 0,03 A = 400 Ω. Der Widerstand beträgt 400 Ohm.' }
  ],
  question: 'An einer Spannung von 6 V liegt ein ohmscher Widerstand von 1.000 Ω. Wie groß ist der Strom?',
  answers: ['0,006 A (6 mA)', '0,06 A (60 mA)', '0,6 A (600 mA)'],
  correctAnswer: 0,
  explanation: 'I = U / R = 6 V / 1.000 Ω = 0,006 A. Weil 1 A = 1.000 mA sind, entspricht das 6 mA.',
  furtherReading: [
    { title: 'Ohmsches Gesetz – Elektronik-Kompendium', url: 'https://www.elektronik-kompendium.de/sites/grd/0201113.htm', note: 'Fachliche Vertiefung mit Messreihen und Kennlinien.' },
    { title: 'Elektrotechnik einfach erklärt – Videoübersicht', url: 'https://www.elektrotechnik-einfach.de/youtube/', note: 'Thematisch sortierte Videos zu Grundlagen, Bauteilen, Arduino und Messgeräten.' },
    { title: 'Serlo: Stromkreis und Ohmsches Gesetz', url: 'https://de.serlo.org/mathe/24417/stromkreis-das-ohmsche-gesetz', note: 'Kostenlose Lernressource mit CC BY-SA 4.0 gekennzeichnetem Material.' }
  ]
}


export const secondLesson = {
  title: 'Bauteile verstehen und mit dem Multimeter messen',
  duration: 'ca. 45–60 Minuten inklusive Experimente und Übungen',
  introduction: 'Du lernst vier zentrale Bauteile kennen und übst, wie du Spannung, Widerstand und Durchgang mit einem Multimeter misst. Die Beispiele sind für einfache, stromlose Übungsschaltungen gedacht.',
  learningGoals: [
    'LEDs anhand ihrer Polarität richtig einordnen und mit Vorwiderstand betreiben.',
    'Widerstände lesen und ihre Leistung nicht überschreiten.',
    'Kondensatoren als Energiespeicher verstehen und sicher behandeln.',
    'Das Multimeter für Spannung, Widerstand und Durchgang richtig einstellen.'
  ],
  sections: [
    {
      heading: '1. LEDs und Dioden – Strom nur in einer Richtung',
      body: 'Eine Diode leitet in Durchlassrichtung und sperrt in Gegenrichtung – das reale Verhalten ist nicht ideal. Eine LED (Leuchtdiode) gibt bei Stromfluss in Durchlassrichtung Licht ab. Das längere Anschlussbein ist bei vielen bedrahteten LEDs die Anode (+), das kürzere die Kathode (−); die abgeflachte Gehäuseseite markiert häufig die Kathode. Prüfe im Zweifel das Datenblatt. Eine LED wird in einer einfachen Schaltung mit einem passenden Vorwiderstand betrieben.',
      example: 'Bei einer 5-V-Versorgung, einer roten LED mit beispielhaft 2 V Flussspannung und 10 mA Zielstrom ergibt sich R = (5 V − 2 V) / 0,01 A = 300 Ω. Ein nächster höherer Normwert wie 330 Ω ergibt etwa 9,1 mA.',
      takeaway: 'LED-Polarität beachten und den Strom mit einem Vorwiderstand begrenzen.',
      commonMistake: 'Eine LED nicht direkt an eine Spannungsquelle anschließen. Die Flussspannung ist kein eingebauter Strombegrenzer.',
      resources: [
        { title: 'LED – Grundlagen und Anschluss', kind: 'Lesetext', url: 'https://www.elektronik-kompendium.de/sites/bau/0201111.htm', note: 'Aufbau, Funktion und Kennwerte einer Leuchtdiode.' },
        { title: 'Diode – Grundlagen', kind: 'Lesetext', url: 'https://www.elektronik-kompendium.de/', note: 'Weiterführende Erklärung zu Dioden; Link vor Veröffentlichung fachlich prüfen.' }
      ]
    },
    {
      heading: '2. Widerstände – Wert und Belastbarkeit',
      body: 'Ein Widerstand begrenzt den Strom und setzt elektrische Energie in Wärme um. Sein Nennwert wird in Ohm (Ω) angegeben. Bei bedrahteten Widerständen codieren Farbringe den Wert und die Toleranz. Die Verlustleistung berechnest du mit P = U · I oder P = I² · R. Der Widerstand muss für die entstehende Wärme ausreichend dimensioniert sein; die zulässige Leistung steht im Datenblatt.',
      example: 'An einem 330-Ω-Widerstand fallen 3 V ab und es fließen 10 mA. P = U · I = 3 V · 0,01 A = 0,03 W. Ein 0,25-W-Widerstand hat dafür rechnerisch ausreichend Nennleistung – Umgebungstemperatur und Datenblatt bleiben relevant.',
      takeaway: 'Nicht nur den Ohm-Wert prüfen: Auch die Verlustleistung zählt.',
      commonMistake: 'Die Farbringe nicht aus einer beliebigen Richtung lesen. Toleranzring und Abstände helfen, Anfang und Ende zu erkennen.',
      resources: [
        { title: 'Widerstand – Elektronik-Kompendium', kind: 'Lesetext', url: 'https://www.elektronik-kompendium.de/', note: 'Grundlagen und Kennzeichnung von Widerständen.' }
      ]
    },
    {
      heading: '3. Kondensatoren – Ladung speichern',
      body: 'Ein Kondensator speichert elektrische Ladung und Energie in einem elektrischen Feld. Die Kapazität C wird in Farad (F) angegeben, in der Praxis oft in µF, nF oder pF. Ein idealer Kondensator sperrt Gleichstrom nach dem Ladevorgang, während sich seine Spannung beim Laden und Entladen verändert. Elektrolytkondensatoren sind meist gepolt; falsche Polung oder Überspannung kann sie beschädigen.',
      example: 'Ein 100-µF-Kondensator kann in einer einfachen RC-Schaltung eine zeitliche Verzögerung erzeugen. Die Zeitkonstante lautet τ = R · C; bei 10 kΩ und 100 µF ergibt sich τ = 1 s.',
      takeaway: 'Kapazität beschreibt, wie viel Ladung pro Volt gespeichert wird: C = Q / U.',
      commonMistake: 'Kondensatoren können nach dem Ausschalten noch geladen sein. Vor dem Berühren oder Messen geeignete Entladeprozedur und Bauteilvorgaben beachten.',
      resources: [
        { title: 'Kondensator – Grundlagen', kind: 'Lesetext', url: 'https://www.elektronik-kompendium.de/', note: 'Grundlagen zu Kapazität und Kondensatorarten.' }
      ]
    },
    {
      heading: '4. Multimeter – sicher und richtig messen',
      body: 'Für eine Spannungsmessung wird das Multimeter parallel zum Bauteil angeschlossen. Für eine Strommessung muss der Stromkreis geöffnet und das Messgerät in Reihe eingefügt werden. Widerstand und Durchgang misst du nur an einer spannungsfreien Schaltung. Beginne bei unbekannten Größen mit einem passenden hohen Messbereich oder nutze Autorange. Achte auf die richtige Buchse: Spannung/Widerstand meist VΩ, Strom nur in der dafür vorgesehenen A- oder mA-Buchse.',
      example: 'Um die Spannung einer Batterie zu messen, wähle Gleichspannung (V⎓), stecke Schwarz in COM und Rot in VΩ und halte die Messspitzen an Minus und Plus. Das Gerät zeigt die Potenzialdifferenz an.',
      takeaway: 'Spannung parallel, Strom in Reihe, Widerstand nur spannungsfrei messen.',
      commonMistake: 'Niemals eine Spannungsquelle messen, während die rote Leitung noch in einer Strommessbuchse steckt. Das kann einen Kurzschluss verursachen.',
      resources: [
        { title: 'Multimeter – Grundlagen und Messpraxis', kind: 'Lesetext', url: 'https://www.elektronik-kompendium.de/', note: 'Messarten und grundlegende Bedienung.' }
      ]
    }
  ] satisfies LessonSection[],
  practice: [
    { prompt: 'Eine LED hat beispielhaft 2 V Flussspannung. Du versorgst sie mit 5 V und möchtest etwa 10 mA. Welcher Vorwiderstand ergibt sich rechnerisch?', solution: 'R = (5 V − 2 V) / 0,01 A = 300 Ω. Ein passender nächsthöherer Normwert ist beispielsweise 330 Ω.' },
    { prompt: 'An einem Widerstand liegen 4 V an, durch ihn fließen 20 mA. Wie groß ist die Verlustleistung?', solution: 'P = U · I = 4 V · 0,02 A = 0,08 W.' },
    { prompt: 'Wie schließt du ein Multimeter an, um die Spannung an einem Widerstand zu messen?', solution: 'Im Spannungsmessbereich parallel zu den beiden Anschlüssen des Widerstands.' }
  ],
  question: 'Wie wird die Spannung an einem Bauteil mit dem Multimeter gemessen?',
  answers: ['In Reihe zum Bauteil', 'Parallel zum Bauteil', 'Mit der Strommessbuchse direkt an Plus und Minus'],
  correctAnswer: 1,
  explanation: 'Spannung wird zwischen zwei Punkten gemessen. Deshalb wird das Multimeter parallel zum Bauteil angeschlossen.',
  furtherReading: [
    { title: 'LED – Grundlagen', url: 'https://www.elektronik-kompendium.de/sites/bau/0201111.htm', note: 'Aufbau, Polarität und Betrieb.' },
    { title: 'Elektronik-Kompendium', url: 'https://www.elektronik-kompendium.de/', note: 'Nachschlagewerk für Bauteile und Messpraxis.' }
  ]
}


export const thirdLesson = {
  title: 'Mikrocontroller programmieren: Dein erster GPIO',
  duration: 'ca. 50–70 Minuten inklusive Simulation und Übungen',
  introduction: 'Ein Mikrocontroller ist ein kleiner programmierbarer Rechner für elektronische Geräte. Du lernst die Rolle des XIAO nRF52840 Sense kennen, steuerst einen digitalen Ausgang und verstehst, wie Sensoren Messwerte liefern. Die interaktiven Anzeigen sind Lernmodelle – sie steuern kein angeschlossenes Board.',
  learningGoals: [
    'Mikrocontroller, Prozessor, Speicher und Ein-/Ausgänge unterscheiden.',
    'Die wichtigsten Anschlüsse des XIAO nRF52840 Sense zuordnen.',
    'GPIO als digitalen Eingang oder Ausgang verstehen.',
    'Ein einfaches Arduino-Programm lesen und die LED-Steuerung nachvollziehen.',
    'Erklären, wie ein Sensor Messwerte an den Mikrocontroller übergibt.'
  ],
  sections: [
    {
      heading: '1. Was ist ein Mikrocontroller?',
      body: 'Ein Mikrocontroller (MCU) vereint Recheneinheit, Speicher und Ein-/Ausgabefunktionen in einem integrierten Schaltkreis. Ein Programm legt fest, wie er auf Eingänge reagiert und Ausgänge ansteuert. Anders als ein PC ist er typischerweise für eine klar umrissene Aufgabe in einem Gerät gedacht. Er kann beispielsweise Tasten abfragen, LEDs schalten, Sensorwerte verarbeiten und über Funk kommunizieren.',
      example: 'Ein einfacher Temperaturwarner liest regelmäßig einen Sensor. Überschreitet die Temperatur einen festgelegten Grenzwert, schaltet der Mikrocontroller einen Ausgang und damit beispielsweise eine LED ein.',
      takeaway: 'Ein Mikrocontroller liest Eingaben, verarbeitet sie nach einem Programm und steuert Ausgaben.',
      commonMistake: 'Ein Mikrocontroller ist nicht automatisch ein vollständiger Computer mit Betriebssystem und Bildschirm. Er führt meist ein gezieltes, direkt auf die Hardware abgestimmtes Programm aus.'
    },
    {
      heading: '2. Dein Board: Seeed Studio XIAO nRF52840 Sense',
      body: 'Das XIAO nRF52840 Sense ist ein sehr kleines Entwicklungsboard mit dem Nordic nRF52840. Der Mikrocontroller nutzt einen Arm Cortex-M4F mit bis zu 64 MHz, 1 MB Flash und 256 kB RAM. Das Board bietet 11 digitale I/O-Pins, die auch PWM unterstützen, sowie 6 Analogeingänge. Es unterstützt unter anderem UART, I²C und SPI. Die Sense-Version ergänzt ein 6-Achsen-IMU und ein digitales PDM-Mikrofon. Die I/O-Pins arbeiten mit 3,3 V – mehr als 3,3 V am Pin kann den Chip beschädigen.',
      example: 'D0 bis D10 sind die herausgeführten digitalen Pins. D4 ist zusätzlich SDA und D5 ist SCL für I²C. D6 und D7 dienen auch als UART TX/RX. D8, D9 und D10 sind SPI-Signale.',
      takeaway: 'Das Board ist ein 3,3-V-Mikrocontroller mit BLE, vielseitigen Pins und bei der Sense-Version mit IMU und Mikrofon.',
      commonMistake: 'Die 5-V-Versorgung am USB-Anschluss bedeutet nicht, dass die GPIO-Pins 5-V-tolerant sind. Lege niemals 5 V direkt an einen GPIO-Eingang.',
      resources: [
        { title: 'Seeed Studio: XIAO nRF52840 – Getting Started und Pinout', kind: 'Herstellerdokumentation', url: 'https://wiki.seeedstudio.com/XIAO_BLE/', note: 'Offizielle Pinbelegung, Board-Varianten und Einstieg.' },
        { title: 'Seeed Studio: Pin Multiplexing', kind: 'Herstellerdokumentation', url: 'https://wiki.seeedstudio.com/XIAO-BLE-Sense-Pin-Multiplexing/', note: 'Zuordnung von GPIO, ADC, PWM, UART, I²C und SPI.' }
      ]
    },
    {
      heading: '3. GPIO: Ein Pin wird zum Eingang oder Ausgang',
      body: 'GPIO steht für General Purpose Input/Output. Ein digitaler Eingang liest einen logischen Zustand – LOW oder HIGH. Ein digitaler Ausgang setzt einen solchen Zustand und kann damit beispielsweise eine geeignete LED-Schaltung steuern. In Arduino-Sketches werden Pins mit pinMode() konfiguriert, mit digitalWrite() gesetzt und mit digitalRead() gelesen. Ein GPIO ist kein beliebig belastbarer Stromausgang: beachte die elektrischen Grenzwerte des Boards und verwende bei einer externen LED einen passend berechneten Vorwiderstand.',
      example: 'pinMode( D0, OUTPUT ) konfiguriert D0 als Ausgang. digitalWrite( D0, HIGH ) setzt den Ausgang auf HIGH. Beim XIAO entspricht HIGH am GPIO ungefähr dem 3,3-V-Logikpegel – nicht 5 V.',
      takeaway: 'INPUT liest einen Zustand, OUTPUT gibt einen Zustand aus. HIGH und LOW sind digitale Logikpegel.',
      commonMistake: 'Eine LED niemals ohne Vorwiderstand direkt an einen GPIO hängen. Auch einen GPIO nicht direkt mit 5 V beaufschlagen.'
    },
    {
      heading: '4. Dein erstes Programm: LED blinken lassen',
      body: 'Ein Arduino-Sketch enthält typischerweise setup() und loop(). setup() läuft einmal beim Start und eignet sich zum Einrichten der Hardware. loop() wird danach fortlaufend wiederholt. Im Beispiel wird D0 als Ausgang eingerichtet, eingeschaltet, eine Sekunde gewartet, ausgeschaltet und erneut gewartet. Für eine externe LED brauchst du eine geeignete Reihenschaltung mit Vorwiderstand zwischen GPIO und GND. Prüfe vor dem Aufbau Pinbelegung, LED-Polung und Stromgrenzen.',
      example: 'const int ledPin = D0;\nvoid setup() {\n  pinMode(ledPin, OUTPUT);\n}\nvoid loop() {\n  digitalWrite(ledPin, HIGH);\n  delay(1000);\n  digitalWrite(ledPin, LOW);\n  delay(1000);\n}',
      takeaway: 'setup() richtet ein, loop() wiederholt. Mit digitalWrite() schaltest du einen digitalen Ausgang.',
      commonMistake: 'Pinbezeichnungen und Board-Varianten nicht ungeprüft übertragen. Dieses Beispiel verwendet den Arduino-Pinnamen D0 des XIAO und setzt ein passendes Boardpaket voraus.',
      resources: [
        { title: 'Arduino Language Reference', kind: 'Dokumentation', url: 'https://docs.arduino.cc/language-reference/', note: 'Referenz zu pinMode(), digitalWrite(), digitalRead() und delay().' },
        { title: 'Seeed Studio: XIAO nRF52840 – Getting Started', kind: 'Herstellerdokumentation', url: 'https://wiki.seeedstudio.com/XIAO_BLE/', note: 'Board in der Arduino IDE einrichten und Beispielprogramme starten.' }
      ]
    },
    {
      heading: '5. Sensoren: Die Umgebung messbar machen',
      body: 'Ein Sensor wandelt eine physikalische Größe wie Bewegung, Beschleunigung, Temperatur, Licht oder Schall in ein elektrisches Signal um. Der Mikrocontroller liest dieses Signal über einen passenden Eingang oder eine digitale Schnittstelle. Beim XIAO nRF52840 Sense sind ein 6-Achsen-IMU und ein digitales PDM-Mikrofon integriert. Das IMU-Modul kombiniert Beschleunigungs- und Drehratensensorik. Das Mikrofon liefert digitale Audiodaten über PDM. Für viele Sensoren werden Daten über I²C oder SPI übertragen.',
      example: 'Ein Bewegungserkenner kann Beschleunigungswerte aus dem IMU auslesen. Ändern sich die Werte deutlich, kann das Programm eine Bewegung melden oder per Bluetooth Low Energy übertragen.',
      takeaway: 'Sensor = Eingang zur realen Welt. Der Mikrocontroller liest, verarbeitet und reagiert auf die Messdaten.',
      commonMistake: 'Ein Sensor liefert nicht automatisch eine fertige Aussage wie „Person ist gegangen“. Rohdaten müssen passend eingelesen, kalibriert und interpretiert werden.',
      resources: [
        { title: 'Seeed Studio: XIAO nRF52840 Sense', kind: 'Herstellerdokumentation', url: 'https://wiki.seeedstudio.com/XIAO_BLE/', note: 'Pinout und Informationen zu integriertem IMU und PDM-Mikrofon.' }
      ]
    }
  ] satisfies LessonSection[],
  practice: [
    { prompt: 'Was macht ein GPIO im Modus OUTPUT?', solution: 'Er gibt einen digitalen Logikzustand aus, zum Beispiel HIGH oder LOW.' },
    { prompt: 'Warum darfst du am GPIO des XIAO nRF52840 Sense nicht einfach 5 V anlegen?', solution: 'Die I/O-Pins arbeiten mit 3,3 V. Mehr als 3,3 V kann den Mikrocontroller beschädigen.' },
    { prompt: 'Welche Aufgabe hat setup() in einem Arduino-Sketch?', solution: 'setup() wird einmal beim Start ausgeführt und richtet typischerweise Pins und Hardware ein.' }
  ],
  question: 'Welche Aussage über die GPIO-Pins des XIAO nRF52840 Sense ist richtig?',
  answers: ['Sie sind 5-V-tolerant.', 'Sie arbeiten mit 3,3-V-Logik.', 'Sie können nur als Ausgänge genutzt werden.'],
  correctAnswer: 1,
  explanation: 'Die GPIOs arbeiten mit 3,3-V-Logik. Die 5-V-Versorgung über USB macht die Pins nicht 5-V-tolerant.',
  furtherReading: [
    { title: 'Seeed Studio: XIAO nRF52840 Getting Started', url: 'https://wiki.seeedstudio.com/XIAO_BLE/', note: 'Offizielle Anleitung und Pinout.' },
    { title: 'Seeed Studio: Pin Multiplexing', url: 'https://wiki.seeedstudio.com/XIAO-BLE-Sense-Pin-Multiplexing/', note: 'Pin-Funktionen und Schnittstellen.' },
    { title: 'Arduino Language Reference', url: 'https://docs.arduino.cc/language-reference/', note: 'Sprachreferenz für die ersten Programme.' }
  ]
}
