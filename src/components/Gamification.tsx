import { useEffect, useMemo, useState } from 'react'
import { Flame, Gem, Star, Trophy, Zap } from 'lucide-react'

type Profile = { xp: number; streak: number; lastVisit: string; earned: string[]; completed: string[]; claimed: string[] }
const KEY = 'he-academy-gamification-v1'
const badges = [
  { id: 'first-steps', name: 'Erster Schritt', description: 'Sammle deine ersten 25 XP.', icon: '🌱', test: (p: Profile) => p.xp >= 25 },
  { id: 'curious', name: 'Neugieriger Geist', description: 'Sammle 100 XP.', icon: '🔎', test: (p: Profile) => p.xp >= 100 },
  { id: 'streak-3', name: 'Dranbleiber', description: 'Lerne an drei aufeinanderfolgenden Tagen.', icon: '🔥', test: (p: Profile) => p.streak >= 3 },
  { id: 'quiz', name: 'Wissensblitz', description: 'Schließe einen Wissenscheck erfolgreich ab.', icon: '⚡', test: (p: Profile) => p.completed.includes('quiz') },
  { id: 'lesson', name: 'Grundlagen gelegt', description: 'Schließe eine Lektion ab.', icon: '📘', test: (p: Profile) => p.completed.includes('lesson') },
]
const initial: Profile = { xp: 0, streak: 1, lastVisit: '', earned: [], completed: [], claimed: [] }
function readProfile(): Profile {
  try { return { ...initial, ...JSON.parse(localStorage.getItem(KEY) || '{}') } } catch { return initial }
}
function levelFor(xp: number) { return Math.floor(xp / 100) + 1 }
export function awardLearningXP(amount: number, reason: 'quiz' | 'lesson' | 'experiment' | 'project' = 'experiment', key?: string) {
  window.dispatchEvent(new CustomEvent('he-academy-xp', { detail: { amount, reason, key } }))
}

export default function Gamification({ compact = false, classroom = false }: { compact?: boolean; classroom?: boolean }) {
  const [profile, setProfile] = useState<Profile>(readProfile)
  const [notice, setNotice] = useState('')
  useEffect(() => {
    const today = new Date().toLocaleDateString('sv-SE')
    setProfile(previous => {
      if (previous.lastVisit === today) return previous
      const yesterday = new Date(Date.now() - 86400000).toLocaleDateString('sv-SE')
      const next = { ...previous, streak: previous.lastVisit === yesterday ? previous.streak + 1 : previous.lastVisit ? 1 : 1, lastVisit: today }
      localStorage.setItem(KEY, JSON.stringify(next))
      return next
    })
    const handle = (event: Event) => {
      const detail = (event as CustomEvent<{ amount: number; reason: string; key?: string }>).detail
      setProfile(previous => {
        if (detail.key && previous.claimed.includes(detail.key)) return previous
        const completed = detail.reason === 'quiz' || detail.reason === 'lesson' ? [...new Set([...previous.completed, detail.reason])] : previous.completed
        const claimed = detail.key ? [...previous.claimed, detail.key] : previous.claimed
        const next = { ...previous, xp: previous.xp + detail.amount, completed, claimed }
        next.earned = badges.filter(b => b.test(next)).map(b => b.id)
        localStorage.setItem(KEY, JSON.stringify(next))
        setNotice(`+${detail.amount} XP · ${detail.reason === 'quiz' ? 'Wissenscheck' : detail.reason === 'lesson' ? 'Lektion' : detail.reason === 'project' ? 'Projekt' : 'Experiment'}`)
        window.setTimeout(() => setNotice(''), 2600)
        return next
      })
    }
    window.addEventListener('he-academy-xp', handle)
    return () => window.removeEventListener('he-academy-xp', handle)
  }, [])
  const level = levelFor(profile.xp)
  const progress = profile.xp % 100
  const nextBadge = useMemo(() => badges.find(b => !profile.earned.includes(b.id)), [profile.earned])
  return <section className={compact ? 'gamification-compact' : 'gamification-panel'}>
    <div className="gamification-top"><div className="gamification-level-icon"><Zap size={19}/></div><div className="gamification-level-copy"><span>{classroom ? 'EURES KLASSEN-LEVEL' : 'DEIN LEVEL'}</span><strong>Level {level} · {level === 1 ? 'Einsteiger' : level < 4 ? 'Entdecker' : level < 8 ? 'Tüftler' : 'Elektronik-Profi'}</strong></div><div className="gamification-xp"><b>{profile.xp}</b><span>XP</span></div></div>
    <div className="gamification-progress"><div style={{ width: progress + '%' }}/></div>
    <div className="gamification-meta"><span>{progress}/100 XP bis Level {level + 1}</span><span><Flame size={13}/> {profile.streak} {profile.streak === 1 ? 'Lerntag' : 'Lerntage'} in Folge</span></div>
    {!compact && <><div className="gamification-badges-title"><Trophy size={16}/> {classroom ? 'Unsere Klassen-Erfolge' : 'Deine Erfolge'} <span>{profile.earned.length}/{badges.length}</span></div><div className="gamification-badges">{badges.map(b => <div key={b.id} className={profile.earned.includes(b.id) ? 'gamification-badge unlocked' : 'gamification-badge'} title={b.description}><span>{profile.earned.includes(b.id) ? b.icon : '🔒'}</span><b>{b.name}</b><small>{b.description}</small></div>)}</div><div className="gamification-daily"><Star size={16}/><div><b>{classroom ? 'Nächstes Team-Abzeichen' : 'Nächstes Abzeichen'}</b><span>{nextBadge ? nextBadge.description : 'Alle bisherigen Abzeichen gesammelt – stark!'}</span></div></div></>}
    {notice && <div className="gamification-toast"><Gem size={15}/>{notice}</div>}
    <p className="gamification-footnote">{classroom ? 'Klassen-XP und Erfolge werden lokal auf diesem Gerät gespeichert.' : 'XP und Erfolge werden lokal in diesem Browser gespeichert.'}</p>
  </section>
}
