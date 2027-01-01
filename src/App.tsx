import { useState } from 'react'
import LabHub from './components/LabHub'
import LessonExperience from './components/LessonExperience'
import ComponentsLessonExperience from './components/ComponentsLessonExperience'
import MicrocontrollerLessonExperience from './components/MicrocontrollerLessonExperience'
import ProjectWorkbench from './components/ProjectWorkbench'
import Gamification, { awardLearningXP } from './components/Gamification'
import { academyModules, firstLesson, secondLesson, thirdLesson } from './data/academy'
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
  const [showLesson, setShowLesson] = useState(false)
  const [activeModule, setActiveModule] = useState<1 | 2 | 3>(1)
  const [answer, setAnswer] = useState<number | null>(null)
  const current = navigation.find(item => item.id === section)

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><Zap size={21} fill="currentColor" /></div>
          <div><strong>H&E Academy</strong><span>LEARN • BUILD • EXPLORE</span></div>
        </div>
        <div className="workspace-label">LERNBEREICH</div>
        <nav className="navigation">
          {navigation.map(item => {
            const Icon = item.icon
            return <button key={item.id} className={section === item.id ? 'nav-item active' : 'nav-item'} onClick={() => { setSection(item.id); setMobileOpen(false) }}>
              <Icon size={18} /><span>{item.label}</span>{item.id === 'lab' && <span className="nav-tag">BETA</span>}
            </button>
          })}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card"><Lightbulb size={18} /><div><strong>Neugierig bleiben.</strong><p>Jeder Profi hat einmal bei null angefangen.</p></div></div>
          <button className="nav-item"><Settings2 size={18} /><span>Einstellungen</span></button>
          <div className="profile"><div className="avatar">F</div><div><strong>Mein Lernplatz</strong><span>Dein persönlicher Bereich</span></div></div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menü öffnen"><Menu /></button>
          <div className="breadcrumb">H&E ACADEMY <span>/</span> {current?.label.toUpperCase()}</div>
          <div className="top-actions"><Gamification compact /><div className="status-dot" /> <span>Dein Lernplatz</span><button className="search-button" aria-label="Suche"><Search size={18} /></button></div>
        </header>

        {section === 'overview' && <div className="page">
          <div className="welcome-row"><div><div className="eyebrow">DEIN EINSTIEG IN DIE ELEKTRONIK</div><h1>Hallo Fabi. <span>Bereit, etwas zu bauen?</span></h1><p className="lead">Verstehe, wie elektronische Dinge funktionieren – und entwickle Schritt für Schritt deine eigenen Ideen.</p></div><div className="hero-symbol"><CircuitBoard size={54} strokeWidth={1.1} /><span className="symbol-pulse" /></div></div>
          <Gamification />
          <section className="progress-honesty"><div className="stat-icon purple"><Activity size={19} /></div><div><strong>Lernfortschritt wird noch nicht erfasst</strong><p>Wir zeigen erst dann Prozentwerte und Lernzeiten an, wenn abgeschlossene Lektionen tatsächlich gespeichert werden.</p></div></section>
          <section className="section-heading"><div><div className="eyebrow">WEITERLERNEN</div><h2>Dein Lernpfad</h2></div><button className="text-button" onClick={() => setSection('academy')}>Alle Module <span>→</span></button></section>
          <div className="module-list">{modules.map((module, index) => <button className="module-card" key={module.number} onClick={() => setSection('academy')}><div className="module-number">{module.number}</div><div className="module-info"><div className="module-title-row"><h3>{module.title}</h3><span className={index < 3 ? 'pill current' : 'pill'}>{module.status}</span></div><p>{module.detail}</p><div className="module-state">{index < 3 ? 'Lektionsinhalte verfügbar' : 'In Vorbereitung'}</div></div><span className="module-arrow">→</span></button>)}</div>
          <section className="quick-lab"><div className="quick-icon"><FlaskConical size={24} /></div><div><div className="eyebrow">AUSPROBIEREN</div><h2>Dein virtuelles Labor wartet</h2><p>Stecke Bauteile zusammen und entdecke, was in einem Stromkreis passiert.</p></div><button className="primary-button" onClick={() => setSection('lab')}>Labor öffnen <span>↗</span></button></section>
        </div>}

        {section === 'academy' && <div className="page">
          <div className="eyebrow">WISSEN AUFBAUEN</div>
          <h1>Die Academy</h1>
          <p className="lead">Dein Lernpfad vom ersten Stromkreis bis zum eigenen Hardwareprodukt. Starte mit Modul 01 – die weiteren Module werden Schritt für Schritt freigeschaltet.</p>
          {!showLesson && <div className="module-list academy-list">{modules.map((m, index) => <button className="module-card" key={m.number} onClick={() => { if (index < 3) { setActiveModule((index + 1) as 1 | 2 | 3); setShowLesson(true); setAnswer(null) } }} disabled={index > 2}>
            <div className="module-number">{m.number}</div><div className="module-info"><div className="module-title-row"><h3>{m.title}</h3><span className={index === 0 ? 'pill current' : 'pill'}>{m.status}</span></div><p>{m.detail}</p><div className="module-state">{index < 3 ? 'Lektion verfügbar · Fortschritt nicht gespeichert' : 'In Vorbereitung'}</div></div><span className="module-arrow">{index < 3 ? '→' : '·'}</span>
          </button>)}</div>}
          {showLesson && <div className="lesson-view">
            <button className="text-button back-button" onClick={() => setShowLesson(false)}>← Zurück zu den Modulen</button>
            <div className="lesson-heading"><span className="pill current">MODUL 0{activeModule} · LEKTION 01</span><h2>{(activeModule === 1 ? firstLesson : activeModule === 2 ? secondLesson : thirdLesson).title}</h2><p>{(activeModule === 1 ? firstLesson : activeModule === 2 ? secondLesson : thirdLesson).duration}</p></div>
            <p className="lesson-intro">{(activeModule === 1 ? firstLesson : activeModule === 2 ? secondLesson : thirdLesson).introduction}</p>
            <section className="goals-card"><h3>Das wirst du danach können</h3><ul>{(activeModule === 1 ? firstLesson : activeModule === 2 ? secondLesson : thirdLesson).learningGoals.map(goal => <li key={goal}>{goal}</li>)}</ul></section>
            {activeModule === 1 ? <LessonExperience sections={firstLesson.sections} /> : activeModule === 2 ? <ComponentsLessonExperience sections={secondLesson.sections} /> : <MicrocontrollerLessonExperience sections={thirdLesson.sections} />}
            <section className="practice-card"><div className="eyebrow">SELBST ÜBEN</div><h2>Wende dein Wissen an</h2>{(activeModule === 1 ? firstLesson : activeModule === 2 ? secondLesson : thirdLesson).practice.map((task,index)=><div className="practice-task" key={task.prompt}><b>Aufgabe {index+1}</b><p>{task.prompt}</p><details><summary>Lösungsweg anzeigen</summary><p>{task.solution}</p></details></div>)}</section>
            <section className="further-reading"><h3>Quellen und Vertiefung</h3><p>Diese Materialien wurden für die Lektion ausgewählt und dienen zum Nachlesen und Wiederholen.</p>{(activeModule === 1 ? firstLesson : activeModule === 2 ? secondLesson : thirdLesson).furtherReading.map(resource=><a href={resource.url} target="_blank" rel="noreferrer" key={resource.title}>{resource.title} ↗<small>{resource.note}</small></a>)}</section>
            <section className="quiz-card"><div className="eyebrow">WISSENSCHECK</div><h2>Teste dein Verständnis</h2><p>{(activeModule === 1 ? firstLesson : activeModule === 2 ? secondLesson : thirdLesson).question}</p><div className="quiz-options">{(activeModule === 1 ? firstLesson : activeModule === 2 ? secondLesson : thirdLesson).answers.map((item, index) => <button key={item} className={answer === index ? 'quiz-option selected' : 'quiz-option'} onClick={() => { setAnswer(index); const lesson = activeModule === 1 ? firstLesson : activeModule === 2 ? secondLesson : thirdLesson; if (index === lesson.correctAnswer) awardLearningXP(10, 'quiz', `quiz-module-${activeModule}`) }}><span className="quiz-letter">{String.fromCharCode(65 + index)}</span>{item}</button>)}</div>
              {answer !== null && <div className={answer === (activeModule === 1 ? firstLesson.correctAnswer : activeModule === 2 ? secondLesson.correctAnswer : thirdLesson.correctAnswer) ? 'quiz-feedback correct' : 'quiz-feedback incorrect'}>{answer === (activeModule === 1 ? firstLesson.correctAnswer : activeModule === 2 ? secondLesson.correctAnswer : thirdLesson.correctAnswer) ? 'Richtig! Sehr gut.' : 'Noch nicht ganz. Schau dir die Formel noch einmal an.'}<p>{(activeModule === 1 ? firstLesson : activeModule === 2 ? secondLesson : thirdLesson).explanation}</p></div>}
              <button className="primary-button quiz-submit" disabled={answer === null} onClick={() => { awardLearningXP(40, 'lesson', `lesson-module-${activeModule}`); setShowLesson(false) }}>Lektion abschließen <span>→</span></button>
            </section>
          </div>}
        </div>}
        {section === 'lab' && <div className="page"><div className="eyebrow">INTERAKTIV LERNEN</div><h1>Virtual Lab</h1><p className="lead">Deine virtuelle Werkbank. Experimentiere mit Spannung und Widerstand und beobachte die Auswirkungen direkt in 3D.</p><LabHub /></div>}
        {section === 'components' && <div className="page"><div className="eyebrow">DEINE WERKZEUGKISTE</div><h1>Bauteilbibliothek</h1><p className="lead">Lerne die wichtigsten elektronischen Bauteile und ihre Aufgaben kennen.</p><div className="component-grid">{[['LED','Macht Strom sichtbar – sie leuchtet.','◉'],['Widerstand','Begrenzt den Strom in einem Stromkreis.','〰'],['Batterie','Stellt elektrische Spannung bereit.','▣'],['Kondensator','Speichert elektrische Ladung kurzzeitig.','Ⅱ']].map(([name,desc,symbol])=><div className="component-card" key={name}><div className="component-symbol">{symbol}</div><h3>{name}</h3><p>{desc}</p><span>Grundlagen · Bauteil</span></div>)}</div></div>}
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
