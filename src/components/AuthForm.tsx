import { useState, type FormEvent } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../lib/auth'
import { NotConfigured } from '../pages/CategoryPage'

export default function AuthForm({ mode }: { mode: 'login' | 'register' }) {
  const { session } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')
  const [busy, setBusy] = useState(false)

  const heading = mode === 'login' ? 'welcome back' : 'membership card'
  if (session) return <Navigate to="/user" replace />
  if (!supabase) return <NotConfigured title={heading} />
  const client = supabase

  async function submit(e: FormEvent) {
    e.preventDefault()
    setError('')
    setInfo('')
    setBusy(true)
    if (mode === 'login') {
      const { error } = await client.auth.signInWithPassword({ email, password })
      if (error) setError(error.message)
    } else {
      const { data, error } = await client.auth.signUp({ email, password })
      if (error) setError(error.message)
      else if (!data.session)
        setInfo('Account created, but Supabase still requires email confirmation. Turn off "Confirm email" in the Supabase dashboard to log in straight away.')
    }
    setBusy(false)
  }

  return (
    <section className="auth member-card-form">
      <h1>{heading}</h1>
      <form onSubmit={submit}>
        <label>
          email
          <input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>
        <label>
          password
          <input
            type="password"
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>
        {error && <p className="error" role="alert">{error}</p>}
        {info && <p className="info" role="status">{info}</p>}
        <button type="submit" className="btn btn-ink" disabled={busy}>{busy ? 'one moment…' : mode === 'login' ? 'log in' : 'get my card'}</button>
      </form>
      <p className="muted">
        {mode === 'login' ? (
          <>no card yet? <Link to="/register">get one</Link></>
        ) : (
          <>already a member? <Link to="/login">log in</Link></>
        )}
      </p>
    </section>
  )
}
