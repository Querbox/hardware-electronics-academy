import { useState } from 'react'
import LabHub from './components/LabHub'
import LessonExperience from './components/LessonExperience'
import ComponentsLessonExperience from './components/ComponentsLessonExperience'
import MicrocontrollerLessonExperience from './components/MicrocontrollerLessonExperience'
import ProjectWorkbench from './components/ProjectWorkbench'
import SchematicWorkshop from './components/SchematicWorkshop'
import ComponentLibrary from './components/ComponentLibrary'
import Gamification, { awardLearningXP } from './components/Gamification'
import { academyModules, firstLesson, secondLesson, thirdLesson, fourthLesson } from './data/academy'
import {
  Activity, BookOpen, CircuitBoard, Compass, FlaskConical,
  FolderKanban, Lightbulb, Menu, Search, Settings2, Zap,
} from 'lucide-react'

type Section = 'overview' | 'academy' | 'lab' | 'components' | 'projects'

const navigation = [
  { id: 'overview', label: 'Übersicht', icon: Compass },
  { id: 'academy', label: 'Academy', icon: BookOpen },
  { id: 'lab', label: 'Virtual Lab', icon: FlaskConical },
  { id: 'components', label: 'Bauteile', icon: CircuitBoard },
  { id: 'projects', label: 'Projekte', icon: FolderKanban },
] as const

const modules = academyModules

function App() {
  const [section, setSection] = useState<Section>('overview')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [classroomMode, setClassroomMode] = useState(true)
  const [showLesson, setShowLesson] = useState(false)
  const [activeModule, setActiveModule] = useState<1 | 2 | 3 | 4>(1)
  const [answer, setAnswer] = useState<number | null>(null)
  const visibleNavigation = classroomMode ? navigation.filter(item => ['overview', 'academy', 'lab', 'projects'].includes(item.id)) : navigation
  const visibleModules = classroomMode ? modules.slice(0, 4) : modules
  const current = navigation.find(item => item.id === section)
  const activeLesson = activeModule === 1 ? firstLesson : activeModule === 2 ? secondLesson : activeModule === 3 ? thirdLesson : fourthLesson

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><Zap size={21} fill="currentColor" /></div>
          <div><strong>H&E Academy</strong><span>{classroomMode ? 'GEMEINSAM LERNEN' : 'LEARN • BUILD • EXPLORE'}</span></div>
        </div>
        <div className="workspace-label">{classroomMode ? 'UNTERRICHT' : 'LERNBEREICH'}</div>
        <nav className="navigation">
          {visibleNavigation.map(item => {
            const Icon = item.icon
            return <button key={item.id} className={section === item.id ? 'nav-item active' : 'nav-item'} onClick={() => { setSection(item.id); setMobileOpen(false) }}>
              <Icon size={18} /><span>{item.label}</span>{item.id === 'lab' && <span className="nav-tag">BETA</span>}
            </button>
          })}
        </nav>
        {!classroomMode && <div className="sidebar-bottom">
          <div className="help-card"><Lightbulb size={18} /><div><strong>Neugierig bleiben.</strong><p>Jeder Profi hat einmal bei null angefangen.</p></div></div>
          {!classroomMode && <button className="nav-item"><Settings2 size={18} /><span>Einstellungen</span></button>}
          <div className="profile"><div className="avatar">F</div><div><strong>Mein Lernplatz</strong><span>Dein persönlicher Bereich</span></div></div>
        </div>}
      </aside>

      <main className="main-content">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menü öffnen"><Menu /></button>
          <div className="breadcrumb">H&E ACADEMY <span>/</span> {current?.label.toUpperCase()}</div>
          <div className="top-actions">{!classroomMode && <Gamification compact />}<button type="button" className={classroomMode ? 'classroom-toggle active' : 'classroom-toggle'} aria-pressed={classroomMode} onClick={() => { setClassroomMode(value => !value); if (!classroomMode && ['components','projects'].includes(section)) setSection('overview') }}>{classroomMode ? 'Unterrichtsmodus an' : 'Unterrichtsmodus'}</button>{!classroomMode && <><div className="status-dot" /> <span>Dein Lernplatz</span><button className="search-button" aria-label="Suche"><Search size={18} /></button></>}</div>
        </header>

        {section === 'overview' && <div className="page">
          <div className="welcome-row"><div><div className="eyebrow">{classroomMode ? 'DEIN UNTERRICHTSMODUS' : 'DEIN EINSTIEG IN DIE ELEKTRONIK'}</div><h1>{classroomMode ? <>Willkommen im Elektronik-Unterricht.</> : <>Hallo Fabi. <span>Bereit, etwas zu bauen?</span></>}</h1><p className="lead">{classroomMode ? 'Lerne Schritt für Schritt: erst verstehen, dann ausprobieren und zum Schluss eine kleine Aufgabe lösen.' : 'Verstehe, wie elektronische Dinge funktionieren – und entwickle Schritt für Schritt deine eigenen Ideen.'}</p></div><div className="hero-symbol"><CircuitBoard size={54} strokeWidth={1.1} /><span className="symbol-pulse" /></div></div>
          {classroomMode ? <Gamification classroom /> : <Gamification />}
          {!classroomMode && <section className="progress-honesty"><div className="stat-icon purple"><Activity size={19} /></div><div><strong>Lernfortschritt wird noch nicht erfasst</strong><p>Wir zeigen erst dann Prozentwerte und Lernzeiten an, wenn abgeschlossene Lektionen tatsächlich gespeichert werden.</p></div></section>}
          <section className="section-heading"><div><div className="eyebrow">{classroomMode ? 'UNTERRICHTSPLAN' : 'WEITERLERNEN'}</div><h2>{classroomMode ? 'Unser Lernpfad' : 'Dein Lernpfad'}</h2></div><button className="text-button" onClick={() => setSection('academy')}>Alle Module <span>→</span></button></section>
          <div className="module-list">{visibleModules.map((module, index) => <button className="module-card" key={module.number} onClick={() => setSection('academy')}><div className="module-number">{module.number}</div><div className="module-info"><div className="module-title-row"><h3>{module.title}</h3><span className={index < 4 ? 'pill current' : 'pill'}>{module.status}</span></div><p>{module.detail}</p><div className="module-state">{classroomMode ? (index < 4 ? 'Gemeinsam durcharbeiten' : 'Späteres Thema') : (index < 4 ? 'Lektionsinhalte verfügbar' : 'In Vorbereitung')}</div></div><span className="module-arrow">→</span></button>)}</div>
          <section className="quick-lab"><div className="quick-icon"><FlaskConical size={24} /></div><div><div className="eyebrow">{classroomMode ? 'AUSPROBIEREN UND ENTDECKEN' : 'AUSPROBIEREN'}</div><h2>{classroomMode ? 'Das virtuelle Labor' : 'Dein virtuelles Labor wartet'}</h2><p>{classroomMode ? 'Probiere die Erklärungen direkt aus. Starte am besten mit dem Schaltungssimulator.' : 'Stecke Bauteile zusammen und entdecke, was in einem Stromkreis passiert.'}</p></div><button className="primary-button" onClick={() => setSection('lab')}>Labor öffnen <span>↗</span></button></section>
          <section className="academy-method">
            <div className="eyebrow">SO LERNST DU HIER</div><h2>Vom Verstehen zum eigenen Hardwareprojekt</h2>
            <p>Jedes größere Thema verbindet Erklärung, Anschauung und eigenes Ausprobieren.</p>
            <div className="academy-method-grid">
              <button onClick={()=>setSection('academy')}><span>01</span><BookOpen/><b>Verstehen</b><small>Kurze Erklärungen, Beispiele und Videos</small></button>
              <button onClick={()=>setSection('lab')}><span>02</span><CircuitBoard/><b>Simulieren</b><small>Schaltungen und Bauteile virtuell testen</small></button>
              <button onClick={()=>setSection('academy')}><span>03</span><Lightbulb/><b>Zeichnen</b><small>Schaltpläne lesen und selbst erstellen</small></button>
              <button onClick={()=>setSection('lab')}><span>04</span><FlaskConical/><b>Experimentieren</b><small>Werte verändern und Fehler finden</small></button>
              <button onClick={()=>setSection('projects')}><span>05</span><FolderKanban/><b>Bauen</b><small>Das Gelernte im AI Wearable anwenden</small></button>
            </div>
          </section>
        </div>}

        {section === 'academy' && <div className="page">
          <div className="eyebrow">{classroomMode ? 'UNTERRICHTSEINHEITEN' : 'WISSEN AUFBAUEN'}</div>
          <h1>{classroomMode ? 'Themen Schritt für Schritt erarbeiten' : 'Die Academy'}</h1>
          <p className="lead">{classroomMode ? 'Wähle ein Thema aus und arbeite die Abschnitte Schritt für Schritt durch. Die Experimente helfen dir, das Gelernte direkt anzuwenden.' : 'Dein Lernpfad vom ersten Stromkreis bis zum eigenen Hardwareprodukt. Starte mit Modul 01 – die weiteren Module werden Schritt für Schritt freigeschaltet.'}</p>
          {!showLesson && <div className="module-list academy-list">{visibleModules.map((m, index) => <button className="module-card" key={m.number} onClick={() => { if (index < 4) { setActiveModule((index + 1) as 1 | 2 | 3 | 4); setShowLesson(true); setAnswer(null) } }} disabled={index > 3}>
            <div className="module-number">{m.number}</div><div className="module-info"><div className="module-title-row"><h3>{m.title}</h3><span className={index === 0 ? 'pill current' : 'pill'}>{m.status}</span></div><p>{m.detail}</p><div className="module-state">{index < 4 ? 'Lektion verfügbar · Fortschritt nicht gespeichert' : 'In Vorbereitung'}</div></div><span className="module-arrow">{index < 4 ? '→' : '·'}</span>
          </button>)}</div>}
          {showLesson && <div className="lesson-view">
            <button className="text-button back-button" onClick={() => setShowLesson(false)}>← Zurück zu den Modulen</button>
            <div className="lesson-heading"><span className="pill current">{classroomMode ? `UNTERRICHT · MODUL 0${activeModule}` : `MODUL 0${activeModule} · LEKTION 01`}</span><h2>{activeLesson.title}</h2><p>{activeLesson.duration}</p></div>
            <p className="lesson-intro">{activeLesson.introduction}</p>
            <section className="goals-card"><h3>Das wirst du danach können</h3><ul>{activeLesson.learningGoals.map(goal => <li key={goal}>{goal}</li>)}</ul></section>
            {classroomMode && <div className="classroom-sequence"><div><b>1 · Verstehen</b><span>Erklärung und Lernziel</span></div><div><b>2 · Beobachten</b><span>Beispiel und interaktives Modell</span></div><div><b>3 · Anwenden</b><span>Aufgabe und Wissenscheck</span></div></div>}{activeModule === 1 ? <><LessonExperience sections={firstLesson.sections} /><SchematicWorkshop /></> : activeModule === 2 ? <ComponentsLessonExperience sections={secondLesson.sections} /> : activeModule === 3 ? <MicrocontrollerLessonExperience sections={thirdLesson.sections} /> : <LessonExperience sections={fourthLesson.sections} />}
            {activeModule === 1 ? <section className="project-lesson-bridge"><div className="eyebrow">DEIN PRAXISPROJEKT</div><h3>Das Gelernte im AI Wearable</h3><p>Bevor wir unser Wearable bauen, müssen wir verstehen, wie Spannung, Strom und Widerstand zusammenhängen. Diese Grundlagen helfen uns später, Akku, Stromaufnahme und Schutz der Elektronik richtig zu planen.</p><button className="text-button" onClick={() => setSection('projects')}>AI Wearable im Projektbereich ansehen →</button></section> : activeModule === 2 ? <section className="project-lesson-bridge"><div className="eyebrow">DEIN PRAXISPROJEKT</div><h3>Bauteile für das AI Wearable</h3><p>Hier lernst du die Bauteile kennen, die wir für den Prototyp brauchen: Mikrofon, Kondensatoren, Akku, Lade- und Schutzschaltung. Mit dem Multimeter prüfen wir später Spannungen und Stromaufnahme.</p><button className="text-button" onClick={() => setSection('projects')}>AI Wearable im Projektbereich ansehen →</button></section> : activeModule === 3 ? <section className="project-lesson-bridge"><div className="eyebrow">DEIN PRAXISPROJEKT</div><h3>Das XIAO nRF52840 Sense programmieren</h3><p>Jetzt wird es praktisch: Wir nutzen den Mikrocontroller als Steuerzentrale, lesen das integrierte Mikrofon aus und untersuchen, wie wir Daten für die spätere Audioverarbeitung bereitstellen.</p><button className="text-button" onClick={() => setSection('projects')}>AI Wearable im Projektbereich ansehen →</button></section> : <section className="project-lesson-bridge"><div className="eyebrow">DEIN PRAXISPROJEKT</div><h3>Daten vom Wearable übertragen</h3><p>Wir verbinden die Grundlagen von UART, I²C, SPI und Bluetooth Low Energy mit dem Aufbau: Sensor- und Audiodaten müssen zwischen Mikrocontroller, Speicher und Smartphone übertragen werden.</p><button className="text-button" onClick={() => setSection('projects')}>AI Wearable im Projektbereich ansehen →</button></section>}
            <section className="practice-card"><div className="eyebrow">{classroomMode ? 'DEINE AUFGABE' : 'SELBST ÜBEN'}</div><h2>{classroomMode ? 'Wende dein Wissen an' : 'Wende dein Wissen an'}</h2><p className="practice-intro">{classroomMode ? 'Bearbeite die Aufgabe zuerst selbst. Halte deinen Rechenweg bzw. deine Begründung fest. Öffne die Lösung erst danach und vergleiche die Schritte.' : 'Versuche jede Aufgabe zuerst ohne Lösung. Notiere deinen Rechenweg und prüfe anschließend dein Ergebnis.'}</p>{activeLesson.practice.map((task,index)=><div className="practice-task" key={task.prompt}><b>Arbeitsauftrag {index+1}</b><p>{task.prompt}</p><div className="practice-guidance">{activeModule === 1 || activeModule === 2 ? 'Achtet auf: Gegeben · Gesucht · Formel · Einsetzen · Ergebnis mit Einheit.' : activeModule === 3 ? 'Achtet auf: Bauteile · Anschlüsse · Signalrichtung · notwendige gemeinsame Verbindung.' : 'Achtet auf: Zweck · benötigte Leitungen · Grenzen der Schnittstelle · Begründung.'}</div><details><summary>Lösungsweg vergleichen</summary><p>{task.solution}</p></details></div>)}</section>
            {!classroomMode && <section className="further-reading"><h3>Quellen und Vertiefung</h3><p>Diese Materialien wurden für die Lektion ausgewählt und dienen zum Nachlesen und Wiederholen.</p>{activeLesson.furtherReading.map(resource=><a href={resource.url} target="_blank" rel="noreferrer" key={resource.title}>{resource.title} ↗<small>{resource.note}</small></a>)}</section>}
            <section className="quiz-card"><div className="eyebrow">WISSENSCHECK</div><h2>{classroomMode ? 'Teste dein Verständnis' : 'Teste dein Verständnis'}</h2><p>{activeLesson.question}</p><div className="quiz-options">{activeLesson.answers.map((item, index) => <button key={item} className={answer === index ? 'quiz-option selected' : 'quiz-option'} onClick={() => { setAnswer(index); const lesson = activeLesson; if (index === lesson.correctAnswer) awardLearningXP(10, 'quiz', `quiz-module-${activeModule}`) }}><span className="quiz-letter">{String.fromCharCode(65 + index)}</span>{item}</button>)}</div>
              {answer !== null && <div className={answer === activeLesson.correctAnswer ? 'quiz-feedback correct' : 'quiz-feedback incorrect'}>{answer === activeLesson.correctAnswer ? 'Richtig! Sehr gut.' : 'Noch nicht ganz. Schau dir die Erklärung noch einmal an.'}<p>{activeLesson.explanation}</p></div>}
              <button className="primary-button quiz-submit" disabled={answer === null} onClick={() => { awardLearningXP(40, 'lesson', `lesson-module-${activeModule}`); setShowLesson(false) }}>{classroomMode ? 'Zurück zur Themenübersicht' : 'Lektion abschließen'} <span>→</span></button>
            </section>
          </div>}
        </div>}
        {section === 'lab' && <div className="page"><div className="eyebrow">INTERAKTIV LERNEN</div><h1>Virtual Lab</h1><p className="lead">{classroomMode ? 'Wähle ein Experiment aus. Verändere immer nur einen Wert und beobachte, was sich dadurch verändert.' : 'Deine virtuelle Werkbank. Experimentiere mit Spannung und Widerstand und beobachte die Auswirkungen direkt in 3D.'}</p><LabHub /></div>}
        {!classroomMode && section === 'components' && <div className="page"><div className="eyebrow">DEINE WERKZEUGKISTE</div><h1>Bauteilbibliothek</h1><p className="lead">Lerne elektronische Bauteile nicht nur auswendig: entdecke ihre Funktion, Anschlüsse, typische Anwendungen und wichtige Sicherheitsregeln.</p><ComponentLibrary /></div>}
        {section === 'projects' && <div className="page">
          <div className="eyebrow">VOM WISSEN ZUM PROTOTYP</div><h1>Deine Projekte</h1><p className="lead">Sammle Experimente und entwickle eigene Hardwareideen – vom ersten Konzept bis zum funktionierenden Gerät.</p>
          <article className="project-card">
            <div className="project-visual">
              <div className="project-device device-left"><div className="project-antenna"/><div className="project-device-cap">RADIO</div><div className="project-screen"><span>HI!</span></div><div className="project-controls"><i/><i/><i/></div></div>
              <div className="project-device device-right"><div className="project-antenna"/><div className="project-device-cap">RADIO</div><div className="project-screen"><span>HEY</span></div><div className="project-controls"><i/><i/><i/></div></div>
              <span className="project-visual-label">MESSAGES · OFF-GRID</span>
            </div>
            <div className="project-card-body">
              <div className="project-card-top"><span className="pill current">IDEE</span><span className="project-category">FUNK · EMBEDDED · DIY</span></div>
              <h2>LoRa Messenger</h2>
              <p>Ein eigenes kleines Handfunkgerät, mit dem sich Textnachrichten auch dort austauschen lassen, wo kein Mobilfunknetz verfügbar ist. Inspiriert von kompakten Retro-Pagern mit Pixel-Display und physischen Tasten.</p>
              <div className="feature-chips"><span>LoRa-Funk</span><span>Pixel-Display</span><span>Tastensteuerung</span><span>Akku-Betrieb</span><span>Off-Grid-Kommunikation</span></div>
              <div className="project-meta"><div><small>PROJEKTSTATUS</small><b>Konzept · noch nicht gebaut</b></div><div><small>TECHNIK</small><b>Mikrocontroller + Funkmodul</b></div></div>
              <a className="project-source-link" href="https://chatgpt.com/share/6b382514-eb64-83eb-8216-a0a34d17babe?ogimg=plain" target="_blank" rel="noreferrer">Ursprüngliches Konzept öffnen ↗</a>
            </div>
          </article>
          <ProjectWorkbench
            onOpenAcademy={(module) => { setSection('academy'); setActiveModule(module); setShowLesson(true); setAnswer(null) }}
            onOpenComponents={() => setSection('components')}
          />
        </div>}
        <footer>HARDWARE & ELECTRONICS ACADEMY <span>Eine Idee. Viele Experimente.</span></footer>
      </main>
    </div>
  )
}

export default App
