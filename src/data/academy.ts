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
  { number: '02', title: 'Bauteile & Messen', detail: 'LEDs, Widerstände, Kondensatoren und sichere Multimeter-Messungen' , status: 'Verfügbar' },
  { number: '03', title: 'Mikrocontroller', detail: 'XIAO nRF52840, GPIO, Sensoren und erste Programme' , status: 'Verfügbar' },
  { number: '04', title: 'Kommunikation & Systeme', detail: 'UART, I²C, SPI, Bluetooth Low Energy und Datenprotokolle' , status: 'Verfügbar' },
  { number: '05', title: 'Schaltungen & PCB-Design', detail: 'Schaltpläne, KiCad, Löten und Stromversorgung', status: 'In Vorbereitung' },
  { number: '06', title: 'Eigene Hardwareprodukte', detail: 'Prototyping, Gehäuse, Tests und systematische Fehlersuche', status: 'In Vorbereitung' },
] as const

export const firstLesson = {
  title: 'Strom, Spannung und Widerstand',
  duration: 'ca. 35–45 Minuten inklusive Erklärungen und Übungen',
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
      body: 'Stell dir ein Kabel vor, das eine Batterie mit einer Lampe verbindet. Im Kabel bewegen sich winzige Teilchen. Sie heißen Elektronen. Wenn der Weg geschlossen ist, können sie sich durch das Kabel bewegen. Diese Bewegung nennen wir elektrischen Strom.\n\nStromstärke sagt nur, wie viel Ladung in einer Sekunde an einer Stelle vorbeikommt. Du musst dafür noch nichts ausrechnen: Stell dir eine Straße vor. Fahren in jeder Sekunde mehr Autos an dir vorbei, ist der Verkehr stärker. Bei Strom ist es ähnlich – nur bewegen sich elektrische Ladungen statt Autos.\n\nDie Einheit heißt Ampere (A). Für den Anfang reicht: 1 A ist eine bestimmte Menge Ladung pro Sekunde. Im Schaltplan zeigt der Strompfeil von Plus nach Minus. Die Elektronen bewegen sich im Metall tatsächlich andersherum – von Minus nach Plus.',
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
      body: 'Spannung beschreibt, wie viel Energie eine elektrische Ladung zwischen zwei Punkten mitbekommen oder abgeben kann. Das Formelzeichen ist U, die Einheit heißt Volt (V).\n\nStell dir eine Kugel auf einer Rampe vor: Oben hat sie mehr Lageenergie als unten. Der Höhenunterschied sorgt dafür, dass sie herunterrollen kann. Bei einer Batterie ist es ähnlich: Zwischen Plus und Minus gibt es einen elektrischen Unterschied. Dieser Unterschied heißt Spannung. Die Kugel ist nur ein Vergleich – Elektronen sind keine rollenden Kugeln.\n\nDie Formel lautet U = E / Q. Das sieht kompliziert aus, bedeutet aber nur: Energie geteilt durch Ladungsmenge. E steht für Energie in Joule (J), Q für Ladung in Coulomb (C).\n\nBeispiel: 3 Joule Energie verteilen sich auf 3 Coulomb Ladung. 3 geteilt durch 3 ergibt 1. Also beträgt die Spannung 1 Volt (1 V). Ja: In deinem Experiment ist U = 1 V.\n\nWichtig: Spannung misst du immer zwischen zwei Punkten – zum Beispiel zwischen Plus und Minus einer Batterie.',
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
      body: 'Ein Widerstand bremst den elektrischen Strom. Das Formelzeichen ist R, die Einheit heißt Ohm (Ω).\n\nStell dir einen Gartenschlauch vor: Ist der Schlauch an einer Stelle enger, kommt bei gleichem Wasserdruck weniger Wasser hindurch. Ein größerer elektrischer Widerstand wirkt ähnlich: Bei gleicher Spannung fließt weniger Strom.\n\nBeispiel: Wir legen an zwei Widerstände jeweils 5 V an. Durch 100 Ω fließt mehr Strom als durch 200 Ω. Der doppelte Widerstand lässt bei gleicher Spannung nur halb so viel Strom fließen.\n\nMerke: Mehr Widerstand bedeutet bei gleicher Spannung weniger Strom. Der Vergleich mit dem Schlauch hilft beim Einstieg, ist aber keine vollständige Erklärung der Elektrizität.',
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
      body: 'Das Ohmsche Gesetz verbindet drei Größen: Spannung (U), Widerstand (R) und Stromstärke (I). Du musst die Formel nicht auswendig verstehen, bevor du sie benutzt. Wir setzen einfach die Werte ein.\n\nDie Grundformel lautet U = R · I. Gesucht ist der Strom? Dann teilst du die Spannung durch den Widerstand: I = U / R. Gesucht ist der Widerstand? Dann teilst du die Spannung durch den Strom: R = U / I.\n\nBeispiel: Eine Batterie liefert 6 V. Ein Widerstand hat 1.000 Ω. Gesucht ist der Strom. Also: 6 geteilt durch 1.000 = 0,006 A. Das sind 6 mA. „milli“ bedeutet tausendstel – 6 mA sind also 0,006 A.\n\nDenk an drei Schritte: 1. Was ist gesucht? 2. Welche Formel passt? 3. Werte mit Einheiten einsetzen. Der Rechner übernimmt das Rechnen – wichtig ist zuerst zu verstehen, welche Größe du suchst.',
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
      body: 'Ein einfacher Stromkreis besteht mindestens aus einer Spannungsquelle, leitenden Verbindungen und einem Verbraucher. Der leitende Weg muss geschlossen sein. Ein geöffneter Schalter unterbricht den Weg: Der Stromfluss stoppt. Bei einem Kurzschluss wird die Quelle unbeabsichtigt über einen sehr kleinen Widerstand verbunden – dadurch können sehr hohe Ströme, starke Erwärmung und Brandgefahr entstehen. Auch Kleinspannungs-Akkus können dabei gefährlich viel Strom liefern.',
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
    { prompt: 'Unser AI Wearable soll mit einem 3,7-V-Akku betrieben werden. Warum reicht die Angabe 3,7 V allein nicht aus, um die Akkulaufzeit zu bestimmen?', solution: 'Wir benötigen zusätzlich die Akkukapazität in mAh und die mittlere Stromaufnahme des gesamten Geräts. Als grobe Näherung gilt: Laufzeit (h) = Kapazität (mAh) / mittlerer Strom (mA). In der Praxis reduzieren Verluste und Betriebszustände die Laufzeit.' },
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
    { title: 'Serlo: Stromkreis und Ohmsches Gesetz', url: 'https://de.serlo.org/mathe/24417/stromkreis-das-ohmsche-gesetz', note: 'Kostenlose Lernressource mit CC BY-SA 4.0 gekennzeichnetem Material.' },
    { title: 'Fluke: Multimeter sicher verwenden', url: 'https://www.fluke.com/en-us/learn/blog/maintenance-monitoring/how-to-use-a-multimeter-guide', note: 'Sicherheitsgrundlagen für Messungen.' }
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
      body: 'Eine Diode leitet in Durchlassrichtung und sperrt in Gegenrichtung – das reale Verhalten ist nicht ideal. Eine LED (Leuchtdiode) gibt bei Stromfluss in Durchlassrichtung Licht ab. Das längere Anschlussbein ist bei vielen bedrahteten LEDs die Anode (+), das kürzere die Kathode (−); die abgeflachte Gehäuseseite markiert häufig die Kathode. Prüfe im Zweifel das Datenblatt. Eine LED wird in einer einfachen Schaltung mit einem passenden Vorwiderstand oder einer geeigneten Konstantstromquelle betrieben. Der Widerstand ist anhand von Versorgungsspannung, LED-Flussspannung und gewünschtem Strom zu berechnen.',
      example: 'Bei einer 5-V-Versorgung, einer roten LED mit beispielhaft 2 V Flussspannung und 10 mA Zielstrom ergibt sich R = (5 V − 2 V) / 0,01 A = 300 Ω. Ein nächster höherer Normwert wie 330 Ω ergibt etwa 9,1 mA.',
      takeaway: 'LED-Polarität beachten und den Strom mit einem Vorwiderstand begrenzen.',
      commonMistake: 'Eine LED nicht direkt an eine Spannungsquelle anschließen. Die Flussspannung ist kein eingebauter Strombegrenzer.',
      resources: [
        { title: 'LED – Grundlagen und Anschluss', kind: 'Lesetext', url: 'https://www.elektronik-kompendium.de/sites/bau/0201111.htm', note: 'Aufbau, Funktion und Kennwerte einer Leuchtdiode.' },
        { title: 'LED Basics – Funktion und Polarität', kind: 'Video', url: 'https://www.digikey.de/en/videos/d/digi-key-electronics/led-basics-electronics-with-becky-stern-digi-key-electronics', note: 'Praktische Demonstration, wie eine LED funktioniert und wie du ihre Polung erkennst.' },
        { title: 'Elektronik-Kompendium: Elektronische Bauelemente', kind: 'Nachschlagewerk', url: 'https://www.elektronik-kompendium.de/sites/bau/', note: 'Übersicht zu Dioden, LEDs, Widerständen, Kondensatoren und Halbleitern.' }
      ]
    },
    {
      heading: '2. Widerstände – Wert und Belastbarkeit',
      body: 'Ein Widerstand begrenzt den Strom und setzt elektrische Energie in Wärme um. Sein Nennwert wird in Ohm (Ω) angegeben. Bei bedrahteten Widerständen codieren Farbringe den Wert und die Toleranz. Die Verlustleistung berechnest du mit P = U · I oder P = I² · R. Der Widerstand muss für die entstehende Wärme ausreichend dimensioniert sein; die zulässige Leistung steht im Datenblatt.',
      example: 'An einem 330-Ω-Widerstand fallen 3 V ab und es fließen 10 mA. P = U · I = 3 V · 0,01 A = 0,03 W. Ein 0,25-W-Widerstand hat dafür rechnerisch ausreichend Nennleistung – Umgebungstemperatur und Datenblatt bleiben relevant.',
      takeaway: 'Nicht nur den Ohm-Wert prüfen: Auch die Verlustleistung zählt.',
      commonMistake: 'Die Farbringe nicht aus einer beliebigen Richtung lesen. Toleranzring und Abstände helfen, Anfang und Ende zu erkennen.',
      resources: [
        { title: 'Widerstand – Elektronik-Kompendium', kind: 'Lesetext', url: 'https://www.elektronik-kompendium.de/sites/bau/0208071.htm', note: 'Widerstandswert, Kennzeichnung und Toleranz.' }
      ]
    },
    {
      heading: '3. Kondensatoren – Ladung speichern',
      body: 'Ein Kondensator speichert elektrische Ladung und Energie in einem elektrischen Feld. Die Kapazität C wird in Farad (F) angegeben, in der Praxis oft in µF, nF oder pF. Ein idealer Kondensator sperrt Gleichstrom nach dem Ladevorgang, während sich seine Spannung beim Laden und Entladen verändert. Elektrolytkondensatoren sind meist gepolt; falsche Polung oder Überspannung kann sie beschädigen.',
      example: 'Ein 100-µF-Kondensator kann in einer einfachen RC-Schaltung eine zeitliche Verzögerung erzeugen. Die Zeitkonstante lautet τ = R · C; bei 10 kΩ und 100 µF ergibt sich τ = 1 s. Bei einem idealen RC-Ladevorgang ist nach einer Zeitkonstante etwa 63 % der Endspannung erreicht – nicht bereits 100 %.',
      takeaway: 'Kapazität beschreibt, wie viel Ladung pro Volt gespeichert wird: C = Q / U.',
      commonMistake: 'Kondensatoren können nach dem Ausschalten noch geladen sein. Vor dem Berühren oder Messen die Spannung prüfen und nach Herstellerangaben über einen geeigneten Entladewiderstand entladen. Nicht einfach mit einem Schraubendreher oder Draht kurzschließen.',
      resources: [
        { title: 'Kondensator – Grundlagen', kind: 'Lesetext', url: 'https://www.elektronik-kompendium.de/sites/bau/0205141.htm', note: 'Kapazität, Aufbau, Polarität und Eigenschaften.' }
      ]
    },
    {
      heading: '4. Multimeter – sicher und richtig messen',
      body: 'Für eine Spannungsmessung wird das Multimeter parallel zum Bauteil angeschlossen; die rote Messleitung steckt dabei in der V/Ω-Buchse und die schwarze in COM. Für eine Strommessung muss die Schaltung zuerst ausgeschaltet, der Stromkreis geöffnet und das Messgerät in Reihe eingefügt werden. Verwende dafür die passende, abgesicherte Strombuchse und prüfe Messbereich sowie Gerätesicherung. Widerstand, Durchgang und Diodentest misst du nur an einer spannungsfreien Schaltung; Kondensatoren müssen zuvor fachgerecht entladen sein. Stecke die rote Leitung nach einer Strommessung wieder in die V/Ω-Buchse.',
      example: 'Um die Spannung einer Batterie zu messen, wähle Gleichspannung (V⎓), stecke Schwarz in COM und Rot in VΩ und halte die Messspitzen an Minus und Plus. Das Gerät zeigt die Potenzialdifferenz an.',
      takeaway: 'Spannung parallel, Strom in Reihe, Widerstand nur spannungsfrei messen.',
      commonMistake: 'Niemals eine Spannungsquelle parallel messen, während die rote Leitung in einer Strommessbuchse steckt: Das kann einen Kurzschluss verursachen. Strommessung ist ein eigener Messaufbau in Reihe – niemals einfach die Messspitzen im A- oder mA-Modus an Plus und Minus halten.',
      resources: [
        { title: 'Multimeter – Grundlagen und Messpraxis', kind: 'Lesetext', url: 'https://www.fluke.com/en-us/learn/blog/maintenance-monitoring/how-to-use-a-multimeter-guide', note: 'Sicherheitsregeln für Messarten, Sicherungen und spannungsfreie Widerstandsmessung.' },
        { title: 'Multimeter: Spannung, Strom und Widerstand messen', kind: 'Video', url: 'https://www.youtube.com/watch?v=sOPhlxh0wdc', note: 'Deutschsprachige praktische Einführung mit Messarten, Bedienung und Sicherheit.' },
      ]
    }
  ] satisfies LessonSection[],
  practice: [
    { prompt: 'Eine LED hat beispielhaft 2 V Flussspannung. Du versorgst sie mit 5 V und möchtest etwa 10 mA. Welcher Vorwiderstand ergibt sich rechnerisch?', solution: 'R = (5 V − 2 V) / 0,01 A = 300 Ω. Ein passender nächsthöherer Normwert ist beispielsweise 330 Ω.' },
    { prompt: 'An einem Widerstand liegen 4 V an, durch ihn fließen 20 mA. Wie groß ist die Verlustleistung?', solution: 'P = U · I = 4 V · 0,02 A = 0,08 W.' },
    { prompt: 'Wie schließt du ein Multimeter an, um die Spannung an einem Widerstand zu messen?', solution: 'Im Spannungsmessbereich mit der roten Leitung in V/Ω und der schwarzen in COM parallel zu den beiden Anschlüssen des Widerstands.' },
    { prompt: 'Du möchtest den Strom durch eine LED messen. Wie gehst du vor?', solution: 'Schaltung ausschalten, Stromkreis an geeigneter Stelle öffnen, Messgerät mit richtiger Strombuchse und passendem abgesichertem Messbereich in Reihe einsetzen und erst dann wieder einschalten. Danach ausschalten und die Messleitung zurück in V/Ω stecken. Niemals im Strommessmodus parallel an die Spannungsquelle anschließen.' },
    { prompt: 'Beim AI Wearable soll ein Mikrofon dauerhaft Audiodaten liefern. Welche drei Mess- oder Datenblattwerte helfen dir, den Energiebedarf abzuschätzen?', solution: 'Wichtig sind die Versorgungsspannung, die Stromaufnahme des Mikrofons bzw. Boards in den relevanten Betriebszuständen und die Akkukapazität. Für eine realistische Laufzeit muss zusätzlich der Verbrauch von Speicher und Bluetooth berücksichtigt und später gemessen werden.' },
  ],
  question: 'Wie wird die Spannung an einem Bauteil mit dem Multimeter gemessen?',
  answers: ['In Reihe zum Bauteil', 'Parallel zum Bauteil', 'Mit der Strommessbuchse direkt an Plus und Minus'],
  correctAnswer: 1,
  explanation: 'Spannung wird zwischen zwei Punkten gemessen. Deshalb wird das Multimeter parallel zum Bauteil angeschlossen.',
  furtherReading: [
    { title: 'LED – Grundlagen', url: 'https://www.elektronik-kompendium.de/sites/bau/0201111.htm', note: 'Aufbau, Polarität und Betrieb.' },
    { title: 'Fluke: Multimeter sicher verwenden', url: 'https://www.fluke.com/en-us/learn/blog/maintenance-monitoring/how-to-use-a-multimeter-guide', note: 'Messpraxis und Sicherheitshinweise.' }
  ]
}


export const thirdLesson = {
  title: 'Mikrocontroller programmieren: Dein erster GPIO',
  duration: 'ca. 50–70 Minuten inklusive Simulation und Übungen',
  introduction: 'Ein Mikrocontroller ist ein kleiner programmierbarer Rechner für elektronische Geräte. Du lernst die Rolle des XIAO nRF52840 Sense kennen, steuerst einen digitalen Ausgang und verstehst, wie Sensoren Messwerte liefern. Die interaktiven Anzeigen sind Lernmodelle – sie steuern kein angeschlossenes Board und zeigen keine echten Messwerte.',
  learningGoals: [
    'Mikrocontroller, Prozessor, Speicher und Ein-/Ausgänge unterscheiden.',
    'Die wichtigsten Anschlüsse des XIAO nRF52840 Sense zuordnen.',
    'GPIO als digitalen Eingang oder Ausgang verstehen.',
    'Ein einfaches Arduino-Programm lesen und eine externe LED mit geeignetem Vorwiderstand an einem GPIO steuern.',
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
        { title: 'XIAO nRF52840 Sense – Board, Pins und erster LED-Test', kind: 'Video', url: 'https://www.youtube.com/watch?v=ulbGCXNCduY', note: 'Boardvorstellung, Pinout, Arduino-Einrichtung und erste praktische Tests. Das Video ist auf Englisch.' },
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
    { prompt: 'Welche Aufgabe hat setup() in einem Arduino-Sketch?', solution: 'setup() wird einmal beim Start ausgeführt und richtet typischerweise Pins und Hardware ein.' },
    { prompt: 'Warum ist es sinnvoll, beim AI Wearable zuerst eine kurze Mikrofonaufnahme zu testen, bevor du Speicher und Bluetooth integrierst?', solution: 'So prüfst du eine Funktion nach der anderen. Du kannst Mikrofonzugriff, Signalqualität und Programmablauf getrennt testen und Fehler leichter eingrenzen.' },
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


export const fourthLesson = {
  title: 'Kommunikation: So tauschen elektronische Geräte Daten aus',
  duration: 'ca. 60–75 Minuten inklusive Übungen',
  introduction: 'Ein Mikrocontroller wird erst richtig vielseitig, wenn er mit Sensoren, Displays, anderen Controllern oder einem Smartphone kommunizieren kann. In dieser Lektion lernst du die Unterschiede zwischen UART, I²C, SPI und Bluetooth Low Energy kennen und kannst für einfache Projekte eine passende Schnittstelle auswählen.',
  learningGoals: [
    'Serielle Kommunikation und den Unterschied zwischen synchron und asynchron erklären.',
    'UART, I²C und SPI anhand von Leitungen, Rollen und typischen Einsatzgebieten unterscheiden.',
    'Die I²C-, UART- und SPI-Pins des XIAO nRF52840 anhand der Herstellerdokumentation zuordnen.',
    'Bluetooth Low Energy mit Central-, Peripheral-, Service- und Characteristic-Begriffen einordnen.',
    'Vor dem Verdrahten Spannung, gemeinsame Masse und Datenblatt prüfen.'
  ],
  sections: [
    {
      heading: '1. Warum brauchen Geräte Schnittstellen?',
      body: 'Ein Sensor kann einen Messwert erfassen, ein Display kann Informationen anzeigen und ein Funkmodul kann Daten übertragen. Damit diese Bausteine zusammenarbeiten, brauchen sie eine definierte elektrische und logische Schnittstelle. Dazu gehören die verwendeten Leitungen, Signalpegel, das Timing und ein Protokoll, das festlegt, wie Daten interpretiert werden. Eine Verbindung passt nur dann, wenn beide Seiten dieselben elektrischen Bedingungen und dasselbe Kommunikationsverfahren unterstützen.',
      example: 'Ein Mikrocontroller fragt einen Temperatursensor über I²C ab und sendet den Messwert anschließend per Bluetooth Low Energy an ein Smartphone.',
      takeaway: 'Eine Schnittstelle beschreibt, wie Geräte elektrisch und logisch Daten austauschen.',
      commonMistake: 'Gleiche Stecker oder ähnlich aussehende Pins bedeuten nicht automatisch Kompatibilität. Spannung, Pinbelegung und Protokoll müssen zusammenpassen.'
    },
    {
      heading: '2. UART – einfach und direkt',
      body: 'UART steht für Universal Asynchronous Receiver/Transmitter. Die Übertragung erfolgt asynchron: Sender und Empfänger vereinbaren vorab Parameter wie Baudrate, Datenbits, Parität und Stoppbits. Typisch sind TX (Transmit) und RX (Receive); TX des einen Geräts wird mit RX des anderen verbunden. Zusätzlich wird normalerweise eine gemeinsame Masse (GND) benötigt. UART ist eine Punkt-zu-Punkt-Verbindung und benötigt keine separate Taktleitung.',
      example: 'Zwei Mikrocontroller können mit 9.600 Baud kommunizieren. TX von Gerät A geht an RX von Gerät B, RX von A an TX von B und GND wird verbunden. Beide Seiten müssen dieselben seriellen Einstellungen verwenden.',
      takeaway: 'UART: TX/RX plus GND, kein gemeinsamer Takt, passende Baudrate auf beiden Seiten.',
      commonMistake: 'TX nicht mit TX verbinden. Außerdem müssen die Logikpegel kompatibel sein; ein 5-V-TX-Signal darf nicht ungeprüft an einen 3,3-V-Eingang.'
    },
    {
      heading: '3. I²C – mehrere Bausteine über zwei Signalleitungen',
      body: 'I²C (Inter-Integrated Circuit) ist ein synchroner Bus. SDA überträgt die Daten, SCL liefert den Takt. Geräte teilen sich die beiden Busleitungen; jedes Gerät besitzt üblicherweise eine Adresse, über die es angesprochen wird. Klassisch arbeitet ein Controller als Bus-Master und startet die Kommunikation, während ein adressiertes Target antwortet. I²C-Leitungen benötigen Pull-up-Widerstände. Auf vielen Breakout-Modulen sind diese bereits vorhanden – prüfe das Schaltbild oder Datenblatt, bevor du zusätzliche Widerstände einsetzt.',
      example: 'Ein Mikrocontroller liest einen Sensor und steuert ein kleines OLED-Display über denselben I²C-Bus. Beide Geräte sind an SDA, SCL, Versorgung und GND angeschlossen, benötigen aber unterschiedliche I²C-Adressen.',
      takeaway: 'I²C: SDA + SCL, geteilte Busleitungen, Geräteadressen und Pull-ups.',
      commonMistake: 'Zwei Geräte mit derselben Adresse können Konflikte verursachen. Auch zu viele parallel geschaltete Pull-ups können den Bus elektrisch zu stark belasten.'
    },
    {
      heading: '4. SPI – schnell mit separaten Signalen',
      body: 'SPI (Serial Peripheral Interface) ist ein synchroner serieller Bus. Übliche Signale sind SCK (Takt), MOSI (Daten vom Controller zum Peripheriegerät), MISO (Daten zurück) und CS/SS (Chip Select). Mehrere Geräte können Takt- und Datenleitungen teilen; jedes Gerät benötigt in der üblichen Verdrahtung eine eigene Chip-Select-Leitung. SPI hat kein einheitliches Adressierungssystem wie I²C. Taktmodus, Frequenz und Datenreihenfolge müssen zum jeweiligen Baustein passen.',
      example: 'Ein Mikrocontroller steuert ein Display und einen Speicherchip. SCK, MOSI und gegebenenfalls MISO werden geteilt; über separate CS-Leitungen wird jeweils nur das gewünschte Gerät ausgewählt.',
      takeaway: 'SPI: SCK, MOSI, MISO und meist eine eigene CS-Leitung pro Gerät.',
      commonMistake: 'MOSI und MISO nicht verwechseln. Die Bezeichnungen beziehen sich auf die Controller-Seite; bei manchen Datenblättern werden die Signale auch als COPI/CIPO bezeichnet.'
    },
    {
      heading: '5. Bluetooth Low Energy – Funk für kurze Datenpakete',
      body: 'Bluetooth Low Energy (BLE) ist für energieeffiziente Funkverbindungen ausgelegt. Geräte können beispielsweise beim Advertising ihre Anwesenheit und bestimmte Informationen bekanntgeben. Ein Central-Gerät kann eine Verbindung zu einem Peripheral aufbauen. Für strukturierte Daten wird häufig das GATT-Modell verwendet: Ein Service bündelt zusammengehörige Characteristics. Eine Characteristic enthält einen Wert und legt fest, ob er gelesen, geschrieben oder über Notifications gemeldet werden kann. BLE ist nicht dasselbe wie klassisches Bluetooth-Audio.',
      example: 'Ein Sensor-Board stellt einen Service mit einer Temperatur-Characteristic bereit. Eine Smartphone-App verbindet sich als Central, liest den Wert oder abonniert Notifications, damit neue Messwerte automatisch gemeldet werden.',
      takeaway: 'BLE: Advertising und Verbindungen; GATT organisiert Daten in Services und Characteristics.',
      commonMistake: 'BLE garantiert keine beliebige Reichweite oder dauerhafte Verbindung. Funkumgebung, Sendeleistung, Intervall und Energiesparverhalten beeinflussen die Praxis.'
    },
    {
      heading: '6. Welche Schnittstelle passt zu welchem Projekt?',
      body: 'UART ist praktisch für Debug-Ausgaben, GPS-Module oder einfache Punkt-zu-Punkt-Verbindungen. I²C eignet sich für mehrere langsamere Sensoren oder Displays mit wenigen Leitungen. SPI wird häufig für Displays, Speicher und Peripherie verwendet, wenn höhere Datenraten oder ein einfaches schnelles Protokoll wichtig sind. BLE passt, wenn ein Gerät drahtlos mit Smartphone oder anderen BLE-Geräten kommunizieren soll. Die tatsächliche Auswahl hängt immer vom konkreten Bauteil, Datenblatt, Datenrate, Leitungslänge und Energiebedarf ab.',
      example: 'Für einen kleinen Umweltsensor: I²C für den Sensor, BLE für die Smartphone-Verbindung und UART für Debug-Ausgaben während der Entwicklung.',
      takeaway: 'Wähle die Schnittstelle nach Datenrate, Leitungsaufwand, Gerätezahl, Energiebedarf und Bauteilunterstützung.',
      commonMistake: 'Nicht jede Schnittstelle ist für lange Kabel geeignet. I²C und SPI sind typischerweise Board-nahe Verbindungen; für längere Strecken braucht es ein dafür ausgelegtes Übertragungsverfahren.'
    },
    {
      heading: '7. Schnittstellen am XIAO nRF52840',
      body: 'Beim Seeed Studio XIAO nRF52840 sind laut Hersteller D4 als SDA und D5 als SCL für I²C ausgewiesen. D6 ist TX und D7 ist RX für UART. Für SPI sind D8 = SCK, D9 = MISO und D10 = MOSI vorgesehen. Die genaue Arduino-Pinbezeichnung und die verwendete Bibliothek müssen zum Boardpaket passen. Die GPIO-Signale arbeiten mit 3,3-V-Logik. Lege niemals 5 V an einen GPIO an; die USB-5-V-Versorgung ist kein Beleg für 5-V-tolerante Pins. Prüfe vor dem Anschluss zusätzlich das Datenblatt des externen Moduls und dessen Versorgungsspannung.',
      example: 'Ein I²C-Sensor wird mit SDA an D4, SCL an D5, GND an GND und einer passenden Versorgung verbunden. Erst danach wird die Bibliothek so konfiguriert, dass sie den Bus des Boards verwendet.',
      takeaway: 'XIAO nRF52840: I²C D4/D5, UART D6/D7, SPI D8/D9/D10 – immer Hersteller-Pinout und Bibliothek prüfen.',
      commonMistake: 'Pinbelegungen anderer XIAO-Modelle oder anderer Mikrocontroller nicht ungeprüft übernehmen. Die 5-V-USB-Versorgung macht GPIOs nicht 5-V-tolerant.',
      resources: [
        { title: 'Seeed Studio: XIAO nRF52840 – Pin Map', kind: 'Herstellerdokumentation', url: 'https://wiki.seeedstudio.com/XIAO_BLE/', note: 'Offizielle Zuordnung von D4/D5, UART und SPI sowie Hinweise zur Sense-Hardware.' },
        { title: 'XIAO nRF52840 Sense – Einstieg und Schnittstellen', kind: 'Video', url: 'https://www.youtube.com/watch?v=ulbGCXNCduY', note: 'Zeigt das Board, Pinbelegung und einen Einstieg in die Arduino-Entwicklung. Das Video ist auf Englisch.' },
        { title: 'Arduino Language Reference', kind: 'Dokumentation', url: 'https://docs.arduino.cc/language-reference/', note: 'Grundlagen der Arduino-Programmierschnittstellen.' }
      ]
    }
  ] satisfies LessonSection[],
  practice: [
    { prompt: 'Du möchtest zwei Mikrocontroller mit einer einfachen seriellen Punkt-zu-Punkt-Verbindung koppeln. Welche Schnittstelle eignet sich und wie verbindest du die Datenleitungen?', solution: 'UART. TX von Gerät A wird mit RX von Gerät B verbunden und RX von A mit TX von B. Zusätzlich GND verbinden und auf beiden Seiten dieselben seriellen Parameter einstellen.' },
    { prompt: 'Ein Sensor und ein OLED-Display sollen über nur zwei gemeinsame Datenleitungen mit dem Mikrocontroller kommunizieren. Welche Schnittstelle ist naheliegend und was muss jedes Gerät typischerweise haben?', solution: 'I²C über SDA und SCL. Die Geräte benötigen unterschiedliche Adressen; Pull-ups und kompatible Pegel müssen vorhanden sein.' },
    { prompt: 'Welche drei SPI-Signale teilen sich mehrere Geräte typischerweise und wie wählt der Controller ein einzelnes Gerät aus?', solution: 'SCK, MOSI und MISO werden typischerweise geteilt. Über eine separate CS/SS-Leitung wird das jeweilige Gerät ausgewählt.' },
    { prompt: 'Welche Pins des XIAO nRF52840 sind laut Seeed-Dokumentation für I²C vorgesehen?', solution: 'D4 ist SDA und D5 ist SCL. Vor dem Aufbau die aktuelle Hersteller-Pinmap und das konkrete Board prüfen.' },
    { prompt: 'Warum ist Bluetooth Low Energy für die Synchronisierung eines Wearables interessant, und was muss trotzdem getestet werden?', solution: 'BLE ist für kurze Datenübertragungen mit geringem Energiebedarf ausgelegt. Trotzdem müssen Verbindungsstabilität, Datenrate, Übertragungsdauer und tatsächlicher Energieverbrauch im eigenen Aufbau gemessen werden.' },
  ],
  question: 'Welche Aussage zu I²C ist richtig?',
  answers: ['I²C nutzt SDA und SCL und adressiert Geräte typischerweise über Bus-Adressen.', 'I²C benötigt für jedes Gerät immer eine eigene MOSI- und MISO-Leitung.', 'I²C ist ein Funkstandard für Smartphone-Verbindungen.'],
  correctAnswer: 0,
  explanation: 'I²C ist ein synchroner Bus mit den Leitungen SDA und SCL. Geräte werden üblicherweise über Adressen angesprochen; Pull-ups gehören zur elektrischen Auslegung.',
  furtherReading: [
    { title: 'Seeed Studio: XIAO nRF52840 – Pin Map', url: 'https://wiki.seeedstudio.com/XIAO_BLE/', note: 'Offizielle Pinbelegung für I²C, UART, SPI und weitere Funktionen.' },
    { title: 'Arduino Language Reference', url: 'https://docs.arduino.cc/language-reference/', note: 'Referenz für den Einstieg in die Programmierung.' }
  ]
}
