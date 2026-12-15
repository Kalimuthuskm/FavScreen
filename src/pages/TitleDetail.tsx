import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../lib/auth'
import { supabase } from '../lib/supabase'
import {
  addFavorite, deleteTitle, getTitle, isFavorite, kindInfo, removeFavorite, updateTitle,
  type Title, type TitleInput,
} from '../lib/titles'
import TitleForm from '../components/TitleForm'
import FormDialog from '../components/FormDialog'
import { ChevronDownIcon, EditIcon, HeartIcon, TrashIcon } from '../components/Icons'
import { artBackground } from '../lib/art'
import { NotConfigured } from './CategoryPage'

export default function TitleDetail() {
  const { id = '' } = useParams()
  const { session } = useAuth()
  const navigate = useNavigate()
  const [item, setItem] = useState<Title | null | undefined>(undefined)
  const [fav, setFav] = useState(false)
  const [error, setError] = useState('')
  const [editing, setEditing] = useState(false)
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    if (!supabase) return
    let cancelled = false
    getTitle(id)
      .then(async (t) => {
        const f = t && session ? await isFavorite(t.id) : false
        if (!cancelled) {
          setItem(t)
          setFav(f)
        }
      })
      .catch((err) => !cancelled && setError(err instanceof Error ? err.message : 'Could not load this title.'))
    return () => {
      cancelled = true
    }
  }, [id, session])

  if (!supabase) return <NotConfigured title="Title" />
  if (error) return <p className="error" role="alert">{error}</p>
  if (item === undefined) return <p className="muted">Loading…</p>
  if (item === null)
    return (
      <section>
        <h1>Title not found</h1>
        <p className="muted">It may have been deleted. <Link to="/">Go home</Link></p>
      </section>
    )

  const current = item
  const info = kindInfo(current.kind)

  async function toggleFav() {
    const next = !fav
    setFav(next)
    try {
      if (next) await addFavorite(current.id)
      else await removeFavorite(current.id)
    } catch (err) {
      setFav(!next)
      alert(err instanceof Error ? err.message : 'Could not update favourites.')
    }
  }

  async function save(input: TitleInput) {
    setItem(await updateTitle(current.id, input))
    setEditing(false)
  }

  async function remove() {
    if (!confirm(`Delete "${current.title}"? This removes it for everyone.`)) return
    try {
      await deleteTitle(current.id)
      navigate(info.path, { replace: true })
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Could not delete.')
    }
  }

  const desc = current.description ?? ''
  const long = desc.length > 180

  const stamp = (iso: string) =>
    new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })

  return (
    <div className="detail" data-kind={current.kind}>
      <div className="detail-box">
        <span className="tape-cover" style={{ background: artBackground(current.title, current.poster_url) }}>
          {!current.poster_url && <span className="tape-cover-title">{current.title}</span>}
        </span>
        <span className="tape-edge" />
      </div>

      <div className="detail-main">
        <article className="rental-card big">
          {current.year && <span className="year-sticker corner">{current.year}</span>}
          <h1 className="card-title">{current.title}</h1>
          {current.genre && <p className="card-genre">{current.genre}</p>}
          {desc ? (
            <div className="desc-wrap">
              <p className={`card-desc ${expanded ? '' : 'clamp'}`}>{desc}</p>
              {long && (
                <button className="btn-text" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>
                  {expanded ? 'show less' : 'read the whole blurb'}
                  <ChevronDownIcon size={16} />
                </button>
              )}
            </div>
          ) : (
            <p className="card-desc muted">No blurb yet. Add one with edit details.</p>
          )}

          <div className="card-actions">
            {session ? (
              <>
                <button className={`btn btn-punch ${fav ? 'on' : ''}`} onClick={toggleFav} aria-pressed={fav}>
                  <HeartIcon filled={fav} /> {fav ? 'in favourites' : 'add to favourites'}
                </button>
                <button className="btn btn-line" onClick={() => setEditing(!editing)} aria-expanded={editing}>
                  <EditIcon /> edit details
                </button>
                <button className="btn btn-danger" onClick={remove}><TrashIcon /> delete</button>
              </>
            ) : (
              <p className="muted"><Link to="/login">Log in</Link> to favourite or edit this title.</p>
            )}
          </div>

          <dl className="stamps">
            <div><dt>shelf</dt><dd><Link to={info.path}>{info.label.toLowerCase()}</Link></dd></div>
            <div><dt>on the shelf since</dt><dd>{stamp(current.created_at)}</dd></div>
            <div><dt>label last rewritten</dt><dd>{stamp(current.updated_at)}</dd></div>
          </dl>
        </article>

        <FormDialog open={editing} kind={current.kind} title={`Edit “${current.title}”`} onClose={() => setEditing(false)}>
          <TitleForm initial={current} onSave={save} onCancel={() => setEditing(false)} />
        </FormDialog>
      </div>
    </div>
  )
}
