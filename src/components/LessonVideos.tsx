import type { LearningResource } from '../data/academy'

type Props = { resources?: readonly LearningResource[] }

function getYouTubeId(url: string) {
  try {
    const parsed = new URL(url)
    if (parsed.hostname.includes('youtu.be')) return parsed.pathname.slice(1)
    if (parsed.hostname.includes('youtube.com')) return parsed.searchParams.get('v')
  } catch { return null }
  return null
}

export default function LessonVideos({ resources }: Props) {
  const videos = (resources ?? []).filter(resource => /video/i.test(resource.kind))
  if (!videos.length) return null
  return <section className="lesson-videos" aria-label="Passende Lernvideos">
    <div className="lesson-videos-heading"><span>▶</span><div><strong>Passend zum Abschnitt: Videos</strong><small>Schau dir die Erklärung an und kehre danach zur interaktiven Aufgabe zurück.</small></div></div>
    <div className="lesson-video-grid">
      {videos.map(video => {
        const id = getYouTubeId(video.url)
        return <article className="lesson-video-card" key={video.title}>
          {id ? <div className="lesson-video-frame"><iframe src={`https://www.youtube-nocookie.com/embed/${id}`} title={video.title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div> : <a className="lesson-video-external" href={video.url} target="_blank" rel="noreferrer"><span>▶</span><b>Video auf externer Lernseite ansehen</b><small>Beim Öffnen gelten die Datenschutz- und Cookie-Einstellungen des Anbieters.</small></a>}
          <div className="lesson-video-copy"><b>{video.title}</b><p>{video.note}</p><a href={video.url} target="_blank" rel="noreferrer">Video direkt öffnen ↗</a></div>
        </article>
      })}
    </div>
  </section>
}
