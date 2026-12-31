import { useState } from 'react'
import { academyModules, firstLesson } from './data/academy'
import {
  Activity, BookOpen, Box, CircuitBoard, Compass, FlaskConical,
  FolderKanban, Gauge, Lightbulb, Menu, Search, Settings2, Zap,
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
          <div className="profile"><div className="avatar">F</div><div><strong>Mein Lernplatz</strong><span>Einsteiger · Level 1</span></div></div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menü öffnen"><Menu /></button>
          <div className="breadcrumb">H&E ACADEMY <span>/</span> {current?.label.toUpperCase()}</div>
          <div className="top-actions"><div className="status-dot" /> <span>Dein Lernplatz</span><button className="search-button" aria-label="Suche"><Search size={18} /></button></div>
        </header>

        {section === 'overview' && <div className="page">
          <div className="welcome-row"><div><div className="eyebrow">DEIN EINSTIEG IN DIE ELEKTRONIK</div><h1>Hallo Fabi. <span>Bereit, etwas zu bauen?</span></h1><p className="lead">Verstehe, wie elektronische Dinge funktionieren – und entwickle Schritt für Schritt deine eigenen Ideen.</p></div><div className="hero-symbol"><CircuitBoard size={54} strokeWidth={1.1} /><span className="symbol-pulse" /></div></div>
          <section className="stats-grid">
            <div className="stat-card"><div className="stat-icon purple"><Activity size={19} /></div><span className="stat-label">Lernfortschritt</span><strong>20<span>%</span></strong><div className="mini-track"><i style={{width:'20%'}} /></div></div>
            <div className="stat-card"><div className="stat-icon blue"><BookOpen size={19} /></div><span className="stat-label">Module gestartet</span><strong>1<span> / 6</span></strong><p>Deine Lernreise beginnt</p></div>
            <div className="stat-card"><div className="stat-icon amber"><Gauge size={19} /></div><span className="stat-label">Lernzeit</span><strong>0<span> Std.</span></strong><p>Dein erstes Lernziel wartet</p></div>
          </section>
          <section className="section-heading"><div><div className="eyebrow">WEITERLERNEN</div><h2>Dein Lernpfad</h2></div><button className="text-button" onClick={() => setSection('academy')}>Alle Module <span>→</span></button></section>
          <div className="module-list">{modules.map((module, index) => <button className="module-card" key={module.number} onClick={() => setSection('academy')}><div className="module-number">{module.number}</div><div className="module-info"><div className="module-title-row"><h3>{module.title}</h3><span className={index === 0 ? 'pill current' : 'pill'}>{module.status}</span></div><p>{module.detail}</p><div className="module-progress"><div><span>{module.progress}% abgeschlossen</span><span>{index === 0 ? 'Weiterlernen' : 'Noch offen'}</span></div><div className="mini-track"><i style={{width:`${module.progress}%`}} /></div></div></div><span className="module-arrow">→</span></button>)}</div>
          <section className="quick-lab"><div className="quick-icon"><FlaskConical size={24} /></div><div><div className="eyebrow">AUSPROBIEREN</div><h2>Dein virtuelles Labor wartet</h2><p>Stecke Bauteile zusammen und entdecke, was in einem Stromkreis passiert.</p></div><button className="primary-button" onClick={() => setSection('lab')}>Labor öffnen <span>↗</span></button></section>
        </div>}

        {section === 'academy' && <div className="page">
          <div className="eyebrow">WISSEN AUFBAUEN</div>
          <h1>Die Academy</h1>
          <p className="lead">Dein Lernpfad vom ersten Stromkreis bis zum eigenen Hardwareprodukt. Starte mit Modul 01 – die weiteren Module werden Schritt für Schritt freigeschaltet.</p>
          {!showLesson && <div className="module-list academy-list">{modules.map((m, index) => <button className="module-card" key={m.number} onClick={() => { if (index === 0) { setShowLesson(true); setAnswer(null) } }} disabled={index !== 0}>
            <div className="module-number">{m.number}</div><div className="module-info"><div className="module-title-row"><h3>{m.title}</h3><span className={index === 0 ? 'pill current' : 'pill'}>{m.status}</span></div><p>{m.detail}</p><div className="module-progress"><div><span>{m.progress}% abgeschlossen</span><span>{index === 0 ? 'Lektion öffnen →' : 'Wird später ergänzt'}</span></div><div className="mini-track"><i style={{width:`${m.progress}%`}} /></div></div></div><span className="module-arrow">{index === 0 ? '→' : '·'}</span>
          </button>)}</div>}
          {showLesson && <div className="lesson-view">
            <button className="text-button back-button" onClick={() => setShowLesson(false)}>← Zurück zu den Modulen</button>
            <div className="lesson-heading"><span className="pill current">MODUL 01 · LEKTION 01</span><h2>{firstLesson.title}</h2><p>{firstLesson.duration}</p></div>
            <p className="lesson-intro">{firstLesson.introduction}</p>
            <section className="goals-card"><h3>Das wirst du danach können</h3><ul>{firstLesson.learningGoals.map(goal => <li key={goal}>{goal}</li>)}</ul></section>
            {firstLesson.sections.map((item, index) => <section className="lesson-section" key={item.heading}>
              <div className="lesson-section-number">{String(index + 1).padStart(2, '0')}</div>
              <div className="lesson-section-content">
                <h3>{item.heading}</h3><p>{item.body}</p>
                {item.example && <div className="example-card"><strong>Praxisbeispiel</strong><p>{item.example}</p></div>}
                {item.takeaway && <div className="takeaway"><Lightbulb size={16}/><span>{item.takeaway}</span></div>}
                {item.commonMistake && <div className="mistake-card"><strong>Typischer Denkfehler</strong><p>{item.commonMistake}</p></div>}
                {item.resources && item.resources.length > 0 && <div className="resource-list"><strong>Weiterlernen in diesem Abschnitt</strong>{item.resources.map(resource => <a className="resource-link" href={resource.url} key={resource.title} target="_blank" rel="noreferrer"><span className="resource-kind">{resource.kind}</span><span className="resource-copy"><b>{resource.title}</b><small>{resource.note}</small></span><span className="resource-arrow">↗</span></a>)}</div>}
              </div>
            </section>)}
            <section className="practice-card"><div className="eyebrow">SELBST ÜBEN</div><h2>Rechne selbst nach</h2>{firstLesson.practice.map((task,index)=><div className="practice-task" key={task.prompt}><b>Aufgabe {index+1}</b><p>{task.prompt}</p><details><summary>Lösungsweg anzeigen</summary><p>{task.solution}</p></details></div>)}</section>
            <section className="further-reading"><h3>Quellen und Vertiefung</h3><p>Diese Materialien wurden für die Lektion ausgewählt und dienen zum Nachlesen und Wiederholen.</p>{firstLesson.furtherReading.map(resource=><a href={resource.url} target="_blank" rel="noreferrer" key={resource.title}>{resource.title} ↗<small>{resource.note}</small></a>)}</section>
            <section className="quiz-card"><div className="eyebrow">WISSENSCHECK</div><h2>Teste dein Verständnis</h2><p>{firstLesson.question}</p><div className="quiz-options">{firstLesson.answers.map((item, index) => <button key={item} className={answer === index ? 'quiz-option selected' : 'quiz-option'} onClick={() => setAnswer(index)}><span className="quiz-letter">{String.fromCharCode(65 + index)}</span>{item}</button>)}</div>
              {answer !== null && <div className={answer === firstLesson.correctAnswer ? 'quiz-feedback correct' : 'quiz-feedback incorrect'}>{answer === firstLesson.correctAnswer ? 'Richtig! Sehr gut.' : 'Noch nicht ganz. Schau dir die Formel noch einmal an.'}<p>{firstLesson.explanation}</p></div>}
              <button className="primary-button quiz-submit" disabled={answer === null} onClick={() => setShowLesson(false)}>Lektion abschließen <span>→</span></button>
            </section>
          </div>}
        </div>}
        {section === 'lab' && <div className="page"><div className="eyebrow">EXPERIMENTIEREN</div><h1>Virtual Lab</h1><p className="lead">Hier entsteht dein virtueller Elektronik-Arbeitsplatz.</p><div className="placeholder-panel"><div className="lab-preview"><div className="board"><div className="board-holes">{Array.from({length:80},(_,i)=><i key={i}/>)}</div><div className="board-rail red"/><div className="board-rail blue"/></div><div className="floating-part"><Box size={28}/></div></div><div><span className="pill current">IN ENTWICKLUNG</span><h2>Die Werkbank wird aufgebaut.</h2><p>Als Erstes kommen Breadboard, Batterie, LED, Widerstand und Verbindungskabel. Danach ergänzen wir echte elektrische Berechnungen.</p><div className="feature-chips"><span>3D-Bauteile</span><span>Schaltungen</span><span>Messgeräte</span></div></div></div></div>}
        {section === 'components' && <div className="page"><div className="eyebrow">DEINE WERKZEUGKISTE</div><h1>Bauteilbibliothek</h1><p className="lead">Lerne die wichtigsten elektronischen Bauteile und ihre Aufgaben kennen.</p><div className="component-grid">{[['LED','Macht Strom sichtbar – sie leuchtet.','◉'],['Widerstand','Begrenzt den Strom in einem Stromkreis.','〰'],['Batterie','Stellt elektrische Spannung bereit.','▣'],['Kondensator','Speichert elektrische Ladung kurzzeitig.','Ⅱ']].map(([name,desc,symbol])=><div className="component-card" key={name}><div className="component-symbol">{symbol}</div><h3>{name}</h3><p>{desc}</p><span>Grundlagen · Bauteil</span></div>)}</div></div>}
        {section === 'projects' && <div className="page"><div className="eyebrow">VOM WISSEN ZUM PROTOTYP</div><h1>Deine Projekte</h1><p className="lead">Sammle Experimente und entwickle eigene Hardwareideen.</p><div className="empty-project"><FolderKanban size={32}/><h2>Noch keine Projekte</h2><p>Dein erstes Projekt legen wir an, sobald die Grundlagen sitzen.</p></div></div>}
        <footer>HARDWARE & ELECTRONICS ACADEMY <span>Eine Idee. Viele Experimente.</span></footer>
      </main>
    </div>
  )
}

export default App
