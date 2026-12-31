export type LessonSection = {
  heading: string
  body: string
  takeaway?: string
}

export const academyModules = [
  { number: '01', title: 'Elektronik verstehen', detail: 'Spannung, Strom, Widerstand und einfache Stromkreise', progress: 20, status: 'Aktuell' },
  { number: '02', title: 'Bauteile & Messen', detail: 'LEDs, Dioden, Kondensatoren und Multimeter', progress: 0, status: 'Als Nächstes' },
  { number: '03', title: 'Mikrocontroller', detail: 'XIAO, GPIO, Sensoren und erste Programme', progress: 0, status: 'Geplant' },
  { number: '04', title: 'Kommunikation & Systeme', detail: 'Bluetooth LE, I²C, SPI, UART und Funk', progress: 0, status: 'Geplant' },
  { number: '05', title: 'Schaltungen & PCB-Design', detail: 'Schaltpläne, KiCad, Löten und Stromversorgung', progress: 0, status: 'Geplant' },
  { number: '06', title: 'Eigene Hardwareprodukte', detail: 'Prototyping, Gehäuse, Tests und Fehlersuche', progress: 0, status: 'Geplant' },
] as const

export const firstLesson = {
  title: 'Strom, Spannung und Widerstand',
  duration: 'ca. 15 Minuten',
  introduction: 'Elektronik beginnt mit drei Grundgrößen. Wenn du sie verstehst, kannst du viele einfache Schaltungen nachvollziehen und später selbst berechnen.',
  sections: [
    {
      heading: '1. Spannung – der elektrische Antrieb',
      body: 'Spannung wird in Volt (V) gemessen. Sie beschreibt den Unterschied im elektrischen Potenzial zwischen zwei Punkten. Als grobes Bild kannst du dir den Druck in einer Wasserleitung vorstellen: Spannung ist der Antrieb, der Ladungen durch einen Stromkreis bewegen kann.',
      takeaway: 'Merke: Spannung wird in Volt (V) angegeben.'
    },
    {
      heading: '2. Strom – die Bewegung elektrischer Ladung',
      body: 'Stromstärke wird in Ampere (A) gemessen. Sie beschreibt, wie viel elektrische Ladung pro Sekunde durch einen Leiter fließt. In unserem Wasserbild entspricht das ungefähr der Durchflussmenge.',
      takeaway: 'Merke: Stromstärke wird in Ampere (A) angegeben.'
    },
    {
      heading: '3. Widerstand – die Begrenzung',
      body: 'Ein Widerstand bremst den Stromfluss. Sein Wert wird in Ohm (Ω) angegeben. Ein größerer Widerstand bedeutet bei gleicher Spannung einen kleineren Strom.',
      takeaway: 'Merke: Widerstand wird in Ohm (Ω) angegeben.'
    },
    {
      heading: '4. Das Ohmsche Gesetz',
      body: 'Spannung, Strom und Widerstand hängen zusammen: U = R · I. Du kannst damit eine unbekannte Größe berechnen, wenn die beiden anderen bekannt sind. Beispiel: 9 Volt an 1.000 Ohm ergeben 0,009 Ampere – also 9 Milliampere.',
      takeaway: 'Merke: I = U / R. Einheiten immer passend umrechnen.'
    },
    {
      heading: '5. Ein Stromkreis muss geschlossen sein',
      body: 'Damit Strom fließen kann, braucht es einen geschlossenen leitenden Weg von einer Spannungsquelle zurück zu ihr. Wird der Schalter geöffnet oder eine Leitung unterbrochen, ist der Stromkreis offen und der Stromfluss stoppt.'
    }
  ] satisfies LessonSection[],
  question: 'An einer Spannung von 6 V liegt ein Widerstand von 1.000 Ω. Wie groß ist der Strom?',
  answers: ['0,006 A (6 mA)', '6 A', '600 A'],
  correctAnswer: 0,
  explanation: 'I = U / R = 6 V / 1.000 Ω = 0,006 A. Das entspricht 6 Milliampere.'
}
