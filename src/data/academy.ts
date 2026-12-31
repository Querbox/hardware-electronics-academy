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
  { number: '02', title: 'Bauteile & Messen', detail: 'LEDs, Dioden, Kondensatoren, Transistoren und Multimeter' , status: 'In Vorbereitung' },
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
        { title: 'Diode – Grundlagen', kind: 'Lesetext', url: 'https://www.elektronik-kompendium.de/sites/bau/020 what.htm', note: 'Weiterführende Erklärung zu Dioden; Link vor Veröffentlichung fachlich prüfen.' }
      ]
    },
    {
      heading: '2. Widerstände – Wert und Belastbarkeit',
      body: 'Ein Widerstand begrenzt den Strom und setzt elektrische Energie in Wärme um. Sein Nennwert wird in Ohm (Ω) angegeben. Bei bedrahteten Widerständen codieren Farbringe den Wert und die Toleranz. Die Verlustleistung berechnest du mit P = U · I oder P = I² · R. Der Widerstand muss für die entstehende Wärme ausreichend dimensioniert sein; die zulässige Leistung steht im Datenblatt.',
      example: 'An einem 330-Ω-Widerstand fallen 3 V ab und es fließen 10 mA. P = U · I = 3 V · 0,01 A = 0,03 W. Ein 0,25-W-Widerstand hat dafür rechnerisch ausreichend Nennleistung – Umgebungstemperatur und Datenblatt bleiben relevant.',
      takeaway: 'Nicht nur den Ohm-Wert prüfen: Auch die Verlustleistung zählt.',
      commonMistake: 'Die Farbringe nicht aus einer beliebigen Richtung lesen. Toleranzring und Abstände helfen, Anfang und Ende zu erkennen.',
      resources: [
        { title: 'Widerstand – Elektronik-Kompendium', kind: 'Lesetext', url: 'https://www.elektronik-kompendium.de/sites/bau/020 ohm.htm', note: 'Grundlagen und Kennzeichnung von Widerständen.' }
      ]
    },
    {
      heading: '3. Kondensatoren – Ladung speichern',
      body: 'Ein Kondensator speichert elektrische Ladung und Energie in einem elektrischen Feld. Die Kapazität C wird in Farad (F) angegeben, in der Praxis oft in µF, nF oder pF. Ein idealer Kondensator sperrt Gleichstrom nach dem Ladevorgang, während sich seine Spannung beim Laden und Entladen verändert. Elektrolytkondensatoren sind meist gepolt; falsche Polung oder Überspannung kann sie beschädigen.',
      example: 'Ein 100-µF-Kondensator kann in einer einfachen RC-Schaltung eine zeitliche Verzögerung erzeugen. Die Zeitkonstante lautet τ = R · C; bei 10 kΩ und 100 µF ergibt sich τ = 1 s.',
      takeaway: 'Kapazität beschreibt, wie viel Ladung pro Volt gespeichert wird: C = Q / U.',
      commonMistake: 'Kondensatoren können nach dem Ausschalten noch geladen sein. Vor dem Berühren oder Messen geeignete Entladeprozedur und Bauteilvorgaben beachten.',
      resources: [
        { title: 'Kondensator – Grundlagen', kind: 'Lesetext', url: 'https://www.elektronik-kompendium.de/sites/bau/020 mis.htm', note: 'Grundlagen zu Kapazität und Kondensatorarten.' }
      ]
    },
    {
      heading: '4. Multimeter – sicher und richtig messen',
      body: 'Für eine Spannungsmessung wird das Multimeter parallel zum Bauteil angeschlossen. Für eine Strommessung muss der Stromkreis geöffnet und das Messgerät in Reihe eingefügt werden. Widerstand und Durchgang misst du nur an einer spannungsfreien Schaltung. Beginne bei unbekannten Größen mit einem passenden hohen Messbereich oder nutze Autorange. Achte auf die richtige Buchse: Spannung/Widerstand meist VΩ, Strom nur in der dafür vorgesehenen A- oder mA-Buchse.',
      example: 'Um die Spannung einer Batterie zu messen, wähle Gleichspannung (V⎓), stecke Schwarz in COM und Rot in VΩ und halte die Messspitzen an Minus und Plus. Das Gerät zeigt die Potenzialdifferenz an.',
      takeaway: 'Spannung parallel, Strom in Reihe, Widerstand nur spannungsfrei messen.',
      commonMistake: 'Niemals eine Spannungsquelle messen, während die rote Leitung noch in einer Strommessbuchse steckt. Das kann einen Kurzschluss verursachen.',
      resources: [
        { title: 'Multimeter – Grundlagen und Messpraxis', kind: 'Lesetext', url: 'https://www.elektronik-kompendium.de/sites/grd/ praktikum-multimeter.htm', note: 'Messarten und grundlegende Bedienung.' }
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
