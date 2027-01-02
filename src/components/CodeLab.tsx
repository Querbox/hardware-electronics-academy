import { useState } from 'react'
import { Code2, Play, RotateCcw, Terminal } from 'lucide-react'

type Exercise = 'blink' | 'button' | 'sensor'

const examples: Record<Exercise, { title: string; goal: string; code: string; output: string[]; note: string }> = {
  blink: {
    title: 'LED blinken lassen',
    goal: 'Verstehe, wie ein digitaler Ausgang geschaltet wird.',
    code: `const int ledPin =  LED_BUILTIN;

void setup() {
  pinMode(ledPin, OUTPUT);
}

void loop() {
  digitalWrite(ledPin, HIGH);
  delay(1000);
  digitalWrite(ledPin, LOW);
  delay(1000);
}`,
    output: ['Programm gestartet', 'LED-Ausgang: HIGH', 'Wartezeit: 1000 ms', 'LED-Ausgang: LOW', 'Wartezeit: 1000 ms', 'Ablauf wiederholt sich …'],
    note: 'HIGH schaltet den Ausgang auf den aktiven Pegel, LOW auf den inaktiven Pegel. Die eingebaute LED und der Pinname hängen vom Board ab.'
  },
  button: {
    title: 'Taster abfragen',
    goal: 'Lerne einen digitalen Eingang mit INPUT_PULLUP kennen.',
    code: `const int buttonPin = 2;

void setup() {
  pinMode(buttonPin, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  int state = digitalRead(buttonPin);
  if (state == LOW) {
    Serial.println("Taster gedrueckt");
  } else {
    Serial.println("Taster offen");
  }
  delay(200);
}`,
    output: ['Serielle Schnittstelle: 9600 Baud', 'Taster offen', 'Taster offen', 'Taster gedrueckt', 'Taster gedrueckt', 'Taster offen'],
    note: 'Bei INPUT_PULLUP ist der Eingang ohne Tastendruck normalerweise HIGH. Beim Verbinden mit GND wird er LOW. Das ist eine häufige Anfängerfalle.'
  },
  sensor: {
    title: 'Sensorwert lesen',
    goal: 'Lies einen analogen Messwert ein und gib ihn aus.',
    code: `const int sensorPin = A0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  int value = analogRead(sensorPin);
  Serial.print("Sensorwert: ");
  Serial.println(value);
  delay(500);
}`,
    output: ['Serielle Schnittstelle: 9600 Baud', 'Sensorwert: 214', 'Sensorwert: 219', 'Sensorwert: 226', 'Sensorwert: 231', 'Sensorwert: 228'],
    note: 'Die Zahlen sind Beispielwerte. Auf einem echten Board hängen Messbereich und Auflösung von Mikrocontroller, Referenzspannung und Sensor ab.'
  }
}

export default function CodeLab() {
  const [exercise, setExercise] = useState<Exercise>('blink')
  const [ran, setRan] = useState(false)
  const current = examples[exercise]

  return <section className="code-lab">
    <div className="code-lab-heading"><div><span className="eyebrow">CODE-LABOR · EINSTIEG</span><h2>Dein erstes Mikrocontroller-Programm</h2><p>Wähle eine kleine Aufgabe, lies den Code und starte die Beispielausgabe.</p></div><span className="code-lab-level">ARDUINO / C++</span></div>
    <div className="code-lab-exercises">
      <button type="button" className={exercise==='blink'?'active':''} onClick={()=>{setExercise('blink');setRan(false)}}><b>01</b><span>LED blinken</span><small>Ausgang schalten</small></button>
      <button type="button" className={exercise==='button'?'active':''} onClick={()=>{setExercise('button');setRan(false)}}><b>02</b><span>Taster lesen</span><small>Eingang abfragen</small></button>
      <button type="button" className={exercise==='sensor'?'active':''} onClick={()=>{setExercise('sensor');setRan(false)}}><b>03</b><span>Sensorwert lesen</span><small>Messwert ausgeben</small></button>
    </div>
    <div className="code-lab-task"><h3>{current.title}</h3><p>{current.goal}</p></div>
    <div className="code-lab-workspace">
      <div className="code-lab-editor"><div className="code-lab-toolbar"><span><Code2 size={16}/> sketch.ino</span><span>Beispielcode · nicht editierbar</span></div><pre><code>{current.code}</code></pre></div>
      <div className="code-lab-console"><div className="code-lab-toolbar"><span><Terminal size={16}/> Serielle Ausgabe</span><span className={ran?'code-live':'code-idle'}>{ran?'Beispiel gestartet':'Bereit'}</span></div><div className="code-lab-output">{ran ? current.output.map((line,index)=><p key={index}><span>{String(index+1).padStart(2,'0')}</span>{line}</p>) : <div className="code-lab-empty">Starte das Beispiel, um eine simulierte Ausgabe zu sehen.</div>}</div><div className="code-lab-actions"><button type="button" onClick={()=>setRan(true)}><Play size={16}/> Beispiel starten</button><button type="button" className="code-lab-reset" onClick={()=>setRan(false)}><RotateCcw size={15}/> Zurücksetzen</button></div></div>
    </div>
    <div className="code-lab-note"><b>Wichtig:</b> Das ist eine Lernsimulation. Der Code wird hier nicht auf ein echtes Board übertragen oder ausgeführt. Die serielle Ausgabe ist ein vorbereitetes Beispiel, keine Live-Messung.</div>
    <div className="code-lab-explain"><b>Worauf du achten solltest</b><p>{current.note}</p></div>
  </section>
}
