import { useEffect, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../lib/auth'
import { KINDS, listFavoriteTitles, removeFavorite, type Title } from '../lib/titles'
import TitleCard from '../components/TitleCard'
import { LogOutIcon } from '../components/Icons'

export default function User() {
  const { session, loading } = useAuth()
  const [favs, setFavs] = useState<Title[] | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!session) return
    listFavoriteTitles()
      .then(setFavs)
      .catch((err) => setError(err instanceof Error ? err.message : 'Could not load favourites.'))
  }, [session])

  if (loading) return <p className="muted">Loading…</p>
  if (!session) return <Navigate to="/login" replace />

  async function unfavorite(id: string) {
    try {
      await removeFavorite(id)
      setFavs((prev) => prev?.filter((t) => t.id !== id) ?? null)
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Could not update favourites.')
    }
  }

  return (
    <section>
      <div className="member-card">
        <div>
          <h1>membership card</h1>
          <p className="member-email">{session.user.email}</p>
          <p className="muted">{favs ? `${favs.length} ${favs.length === 1 ? 'favourite' : 'favourites'} punched` : 'counting favourites…'}</p>
        </div>
        <button className="btn btn-line" onClick={() => supabase?.auth.signOut()}><LogOutIcon /> log out</button>
      </div>

      <h2 className="section-title">your favourites</h2>
      {error ? (
        <p className="error" role="alert">{error}</p>
      ) : favs === null ? (
        <p className="muted">Loading…</p>
      ) : (
        KINDS.map(({ kind, label, path }) => {
          const group = favs.filter((t) => t.kind === kind)
          return (
            <div key={kind} className="fav-group" data-kind={kind}>
              <h3 className="shelf-label">{label.toLowerCase()} <span className="count">{group.length}</span></h3>
              {group.length === 0 ? (
                <p className="empty-inline">
                  No favourite {label.toLowerCase()} yet. <Link to={path}>Browse {label.toLowerCase()}</Link>
                </p>
              ) : (
                <ul className="box-grid">
                  {group.map((t) => (
                    <TitleCard key={t.id} item={t} isFavorite onToggleFavorite={() => unfavorite(t.id)} />
                  ))}
                </ul>
              )}
            </div>
          )
        })
      )}
    </section>
  )
}
