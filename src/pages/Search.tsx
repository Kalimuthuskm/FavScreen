import { useEffect, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { searchTitles, type Title } from '../lib/titles'
import TitleCard from '../components/TitleCard'
import { NotConfigured } from './CategoryPage'

export default function Search() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const [draft, setDraft] = useState(q)
  function submit(e: FormEvent) {
    e.preventDefault()
    if (draft.trim()) setParams({ q: draft.trim() })
  }
  const [result, setResult] = useState<{ q: string; items: Title[] } | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!supabase || !q) return
    let cancelled = false
    searchTitles(q)
      .then((items) => !cancelled && setResult({ q, items }))
      .catch((err) => !cancelled && setError(err instanceof Error ? err.message : 'Search failed.'))
    return () => {
      cancelled = true
    }
  }, [q])

  if (!supabase) return <NotConfigured title="Search" />

  return (
    <section>
      <form className="search-page-form" role="search" onSubmit={submit}>
        <label htmlFor="search-all">search every shelf</label>
        <div className="search-row">
          <input id="search-all" type="search" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="title, e.g. kaithi" />
          <button className="btn btn-ink" type="submit">search</button>
        </div>
      </form>
      {q && <h1>results for “{q}”</h1>}
      {error ? (
        <p className="error" role="alert">{error}</p>
      ) : !q ? null : !result || result.q !== q ? (
        <p className="muted">Searching…</p>
      ) : result.items.length === 0 ? (
        <p className="empty">Nothing matches “{q}”. Try a shorter word.</p>
      ) : (
        <ul className="box-grid">
          {result.items.map((t, i) => <TitleCard key={t.id} item={t} index={i} />)}
        </ul>
      )}
    </section>
  )
}
