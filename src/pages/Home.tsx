import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../lib/auth'
import { supabase } from '../lib/supabase'
import {
  KINDS, addFavorite, kindInfo, listFavoriteIds, listRecent, removeFavorite, type Title,
} from '../lib/titles'
import { artBackground } from '../lib/art'
import Spine from '../components/Spine'
import { BoxIcon, HeartIcon, PlusIcon } from '../components/Icons'
import { NotConfigured } from './CategoryPage'

const SINGULAR = { movie: 'movie', anime: 'anime', web_series: 'web series' } as const

export default function Home() {
  const { session } = useAuth()
  const [shelves, setShelves] = useState<Record<string, Title[]> | null>(null)
  const [favs, setFavs] = useState<Set<string>>(new Set())
  const [error, setError] = useState('')
  const [pulledId, setPulledId] = useState<string | null>(null)
  const counterRef = useRef<HTMLElement>(null)

  // On narrow screens the counter sits above the shelves: bring it into view when a spine is pulled.
  function pull(id: string) {
    setPulledId(id)
    const el = counterRef.current
    if (!el) return
    const top = el.getBoundingClientRect().top
    if (top < 0 || top > innerHeight * 0.6) {
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    }
  }

  useEffect(() => {
    if (!supabase) return
    let cancelled = false
    Promise.all([
      ...KINDS.map((k) => listRecent(40, k.kind)),
      session ? listFavoriteIds() : Promise.resolve(new Set<string>()),
    ])
      .then((res) => {
        if (cancelled) return
        const favSet = res.pop() as Set<string>
        const next: Record<string, Title[]> = {}
        KINDS.forEach((k, i) => (next[k.kind] = res[i] as Title[]))
        setShelves(next)
        setFavs(favSet)
      })
      .catch((err) => !cancelled && setError(err instanceof Error ? err.message : 'Could not load the shelves.'))
    return () => {
      cancelled = true
    }
  }, [session])

  if (!supabase) return <div className="page"><NotConfigured title="Home" /></div>
  if (error) return <div className="page"><p className="error" role="alert">{error}</p></div>
  if (!shelves) return <div className="shop shop-loading" aria-busy="true"><div className="counter-skeleton" /></div>

  const all = KINDS.flatMap((k) => shelves[k.kind])
  const pulled = all.find((t) => t.id === pulledId) ?? all[0]

  async function toggleFav(t: Title) {
    const on = favs.has(t.id)
    const next = new Set(favs)
    if (on) next.delete(t.id)
    else next.add(t.id)
    setFavs(next)
    try {
      if (on) await removeFavorite(t.id)
      else await addFavorite(t.id)
    } catch (err) {
      setFavs(favs)
      alert(err instanceof Error ? err.message : 'Could not update favourites.')
    }
  }

  const posters = all.filter((t) => t.poster_url).slice(0, 5)
  const latest = [...all].sort((a, b) => b.created_at.localeCompare(a.created_at)).slice(0, 12)

  function scrollToWall() {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById('wall')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <>
    <section className="shopfront">
      <div className="shopfront-copy">
        <h1>Every film, anime and series worth keeping, on one wall.</h1>
        <p>Pull a tape, read its card, punch it into your favourites. Anyone with a membership card can put new ones on the shelf.</p>
        <ul className="stock" aria-label="On the shelves">
          {KINDS.map((k) => (
            <li key={k.kind} data-kind={k.kind}>
              <Link to={k.path}><strong>{shelves[k.kind].length}</strong> {k.label.toLowerCase()}</Link>
            </li>
          ))}
        </ul>
        <div className="shopfront-actions">
          <button className="btn btn-ink btn-lg" onClick={scrollToWall}>browse the wall</button>
          <Link to={session ? '/movies?add=1' : '/register'} className="btn-pop btn-pop-lg" data-kind="movie">
            <PlusIcon /> {session ? 'add a title' : 'get a membership card'}
          </Link>
        </div>
      </div>

      {posters.length > 0 && (
        <div className="fan" aria-label="Featured tapes">
          {posters.map((t, i) => (
            <button
              key={t.id}
              className="fan-box"
              data-kind={t.kind}
              style={{ '--n': i - (posters.length - 1) / 2, '--i': i } as React.CSSProperties}
              onClick={() => pull(t.id)}
              aria-label={`Put ${t.title} on the counter`}
            >
              <img src={t.poster_url!} alt="" loading={i < 3 ? 'eager' : 'lazy'} />
              <span className="tape-edge" />
            </button>
          ))}
        </div>
      )}
    </section>

    {latest.length > 0 && (
      <div className="ticker" aria-label="New on the shelf">
        <span className="ticker-label">new on the shelf</span>
        <div className="ticker-track">
          <ul>
            {[...latest, ...latest].map((t, i) => (
              <li key={`${t.id}-${i}`} data-kind={t.kind} aria-hidden={i >= latest.length}>
                <Link to={`/title/${t.id}`} tabIndex={i >= latest.length ? -1 : undefined}>{t.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    )}

    <div className="shop" id="wall">
      <section className="counter" aria-live="polite" ref={counterRef}>
        {pulled ? (
          <div className="counter-inner" key={pulled.id} data-kind={pulled.kind}>
            <Link to={`/title/${pulled.id}`} className="tape-box" aria-label={`Open ${pulled.title}`}>
              <span className="tape-cover" style={{ background: artBackground(pulled.title, pulled.poster_url) }}>
                {!pulled.poster_url && <span className="tape-cover-title">{pulled.title}</span>}
              </span>
              <span className="tape-edge" />
            </Link>

            <article className="rental-card">
              {pulled.year && <span className="year-sticker corner">{pulled.year}</span>}
              <h1 className="card-title">{pulled.title}</h1>
              {pulled.genre && <p className="card-genre">{pulled.genre}</p>}
              {pulled.description && <p className="card-desc">{pulled.description}</p>}
              <div className="card-actions">
                <Link to={`/title/${pulled.id}`} className="btn btn-ink"><BoxIcon /> open the box</Link>
                {session ? (
                  <button
                    className={`btn btn-punch ${favs.has(pulled.id) ? 'on' : ''}`}
                    onClick={() => toggleFav(pulled)}
                    aria-pressed={favs.has(pulled.id)}
                  >
                    <HeartIcon filled={favs.has(pulled.id)} />
                    {favs.has(pulled.id) ? 'in favourites' : 'add to favourites'}
                  </button>
                ) : (
                  <Link to="/login" className="btn btn-line">log in to keep favourites</Link>
                )}
              </div>
              <dl className="stamps">
                <div><dt>shelf</dt><dd>{kindInfo(pulled.kind).label.toLowerCase()}</dd></div>
                <div><dt>on the shelf since</dt><dd>{new Date(pulled.created_at).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}</dd></div>
                {session && <div><dt>favourite</dt><dd>{favs.has(pulled.id) ? 'punched' : 'not yet'}</dd></div>}
              </dl>
            </article>
          </div>
        ) : (
          <div className="counter-empty">
            <h1 className="card-title">The shelves are empty</h1>
            <p className="card-desc">Run supabase/seed.sql for sample titles, or put the first one on the shelf yourself.</p>
            <Link to={session ? '/movies?add=1' : '/register'} className="btn btn-ink">
              {session ? 'add the first title' : 'create an account'}
            </Link>
          </div>
        )}
      </section>

      <div className="wall">
        {KINDS.map(({ kind, label, path }) => {
          const items = shelves[kind]
          return (
            <section key={kind} className="shelf" data-kind={kind} aria-label={label} style={{ '--shelf': KINDS.findIndex((k) => k.kind === kind) } as React.CSSProperties}>
              {items.length === 0 ? (
                <p className="shelf-empty">Nothing on this shelf yet.</p>
              ) : (
                <ul className="spines">
                  {items.map((t, i) => (
                    <Spine
                      index={i}
                      key={t.id}
                      item={t}
                      pulled={t.id === pulled?.id}
                      favourite={favs.has(t.id)}
                      onPull={() => pull(t.id)}
                    />
                  ))}
                </ul>
              )}
              <div className="shelf-edge">
                <h2>{label.toLowerCase()} <span className="count">{items.length}</span></h2>
                {items.length > 8 && <span className="shelf-more">slide along for more</span>}
                <div className="shelf-links">
                  <Link to={session ? `${path}?add=1` : '/login'} className="btn-pop btn-pop-sm">
                    <PlusIcon size={15} /> add {SINGULAR[kind]}
                  </Link>
                  <Link to={path} className="shelf-all">whole shelf</Link>
                </div>
              </div>
            </section>
          )
        })}
      </div>
    </div>
    </>
  )
}
