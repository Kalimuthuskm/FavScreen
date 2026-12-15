import { useState, type FormEvent } from 'react'
import type { Title, TitleInput } from '../lib/titles'

type Props = {
  initial?: Title
  onSave: (input: TitleInput) => Promise<void>
  onCancel: () => void
}

export default function TitleForm({ initial, onSave, onCancel }: Props) {
  const [title, setTitle] = useState(initial?.title ?? '')
  const [year, setYear] = useState(initial?.year?.toString() ?? '')
  const [genre, setGenre] = useState(initial?.genre ?? '')
  const [description, setDescription] = useState(initial?.description ?? '')
  const [posterUrl, setPosterUrl] = useState(initial?.poster_url ?? '')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await onSave({
        title: title.trim(),
        year: year ? Number(year) : null,
        genre: genre.trim() || null,
        description: description.trim() || null,
        poster_url: posterUrl.trim() || null,
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save. Try again.')
      setBusy(false)
    }
  }

  return (
    <form className="title-form" onSubmit={submit}>
      <label>
        title
        <input value={title} onChange={(e) => setTitle(e.target.value)} required autoFocus placeholder="e.g. kaithi" />
      </label>
      <div className="row">
        <label>
          year
          <input type="number" min={1870} max={2100} value={year} onChange={(e) => setYear(e.target.value)} />
        </label>
        <label>
          genre
          <input value={genre} onChange={(e) => setGenre(e.target.value)} placeholder="e.g. drama" />
        </label>
      </div>
      <label>
        poster image link
        <input type="url" value={posterUrl} onChange={(e) => setPosterUrl(e.target.value)} placeholder="https://…" />
      </label>
      <label>
        blurb
        <textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
      </label>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="actions">
        <button type="submit" className="btn btn-ink" disabled={busy}>{busy ? 'saving…' : initial ? 'save changes' : 'put it on the shelf'}</button>
        <button type="button" className="btn btn-line" onClick={onCancel}>cancel</button>
      </div>
    </form>
  )
}
