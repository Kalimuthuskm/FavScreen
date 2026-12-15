import { useCallback, useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useAuth } from '../lib/auth'
import { supabase } from '../lib/supabase'
import {
  KINDS, addFavorite, createTitle, listFavoriteIds, listTitles, removeFavorite, 
  type Kind, type Title, type TitleInput,
} from '../lib/titles'
import TitleCard from '../components/TitleCard'
import TitleForm from '../components/TitleForm'
import FormDialog from '../components/FormDialog'
import { PlusIcon } from '../components/Icons'

export default function CategoryPage({ kind }: { kind: Kind }) {
  const label = KINDS.find((k) => k.kind === kind)!.label
  const { session } = useAuth()
  const [items, setItems] = useState<Title[]>([])
  const [favs, setFavs] = useState<Set<string>>(new Set())
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [params, setParams] = useSearchParams()
  const adding = params.get('add') === '1'
  const setAdding = (on: boolean) => setParams(on ? { add: '1' } : {}, { replace: true })

  const load = useCallback(async () => {
    if (!supabase) {
      setLoading(false)
      return
    }
    setLoading(true)
    setError('')
    try {
      setItems(await listTitles(kind))
      setFavs(session ? await listFavoriteIds() : new Set())
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load titles.')
    } finally {
      setLoading(false)
    }
  }, [kind, session])

  useEffect(() => {
    setSearch('')
    void load()
  }, [load])

  async function save(input: TitleInput) {
    const created = await createTitle(kind, input)
    setItems((prev) => [created, ...prev])
    setAdding(false)
  }

  async function toggleFav(item: Title) {
    const on = favs.has(item.id)
    const next = new Set(favs)
    if (on) next.delete(item.id)
    else next.add(item.id)
    setFavs(next)
    try {
      if (on) await removeFavorite(item.id)
      else await addFavorite(item.id)
    } catch (err) {
      setFavs(favs)
      alert(err instanceof Error ? err.message : 'Could not update favourites.')
    }
  }

  if (!supabase) return <NotConfigured title={label} />

  const q = search.trim().toLowerCase()
  const shown = items.filter((t) => t.title.toLowerCase().includes(q))

  return (
    <section>
      <div className="page-head shelf-head" data-kind={kind}>
        <h1>{label.toLowerCase()} <span className="count">{items.length}</span></h1>
        {session ? (
          (
            <button className="btn-pop" data-kind={kind} onClick={() => setAdding(true)}>
              <PlusIcon /> add {label === 'Movies' ? 'movie' : label === 'Anime' ? 'anime' : 'web series'}
            </button>
          )
        ) : (
          <p className="muted"><Link to="/login">Log in</Link> to add titles and keep favourites.</p>
        )}
      </div>

      <FormDialog
        open={adding && !!session}
        kind={kind}
        title={`New ${label === 'Movies' ? 'movie' : label === 'Anime' ? 'anime' : 'web series'} for the shelf`}
        onClose={() => setAdding(false)}
      >
        <TitleForm onSave={save} onCancel={() => setAdding(false)} />
      </FormDialog>

      {items.length > 0 && (
        <input
          className="search"
          type="search"
          placeholder={`find a ${label === 'Movies' ? 'movie' : label === 'Anime' ? 'anime' : 'web series'} on this shelf`}
          aria-label={`Search ${label}`}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      )}

      {loading ? (
        <p className="muted">Loading…</p>
      ) : error ? (
        <p className="error" role="alert">{error} <button className="link" onClick={load}>Try again</button></p>
      ) : items.length === 0 ? (
        <p className="empty">No {label.toLowerCase()} yet.{session && ' Be the first to add one.'}</p>
      ) : shown.length === 0 ? (
        <p className="empty">Nothing matches “{search}”.</p>
      ) : (
        <div className="genre-shelves">
          {groupByGenre(shown).map(([genre, group]) => (
            <section key={genre} className="genre-shelf" aria-label={`${genre} ${label.toLowerCase()}`}>
              <h2 className="genre-title">{genre} <span className="count">{group.length}</span></h2>
              <ul className="box-grid rack">
                {group.map((item, i) => (
                  <TitleCard
                    index={i}
                    key={item.id}
                    item={item}
                    isFavorite={favs.has(item.id)}
                    onToggleFavorite={session ? () => toggleFav(item) : undefined}
                  />
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </section>
  )
}

export function NotConfigured({ title }: { title: string }) {
  return (
    <section>
      <h1>{title}</h1>
      <p className="error" role="alert">
        Supabase isn't set up yet: copy .env.example to .env, add your keys, and restart the dev server.
      </p>
    </section>
  )
}

// One shelf per genre, biggest shelves first; titles without a genre go on "other".
function groupByGenre(items: Title[]): [string, Title[]][] {
  const map = new Map<string, Title[]>()
  for (const t of items) {
    const g = t.genre?.trim().toLowerCase() || 'other'
    map.set(g, [...(map.get(g) ?? []), t])
  }
  return [...map.entries()].sort((a, b) => (a[0] === 'other' ? 1 : b[0] === 'other' ? -1 : b[1].length - a[1].length || a[0].localeCompare(b[0])))
}
