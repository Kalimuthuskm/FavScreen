import { supabase } from './supabase'

export type Kind = 'movie' | 'anime' | 'web_series'

export const KINDS: { kind: Kind; label: string; path: string }[] = [
  { kind: 'movie', label: 'Movies', path: '/movies' },
  { kind: 'anime', label: 'Anime', path: '/anime' },
  { kind: 'web_series', label: 'Web Series', path: '/web-series' },
]

export type Title = {
  id: string
  kind: Kind
  title: string
  year: number | null
  genre: string | null
  description: string | null
  poster_url: string | null
  created_at: string
  updated_at: string
}

export type TitleInput = Pick<Title, 'title' | 'year' | 'genre' | 'description' | 'poster_url'>

function client() {
  if (!supabase) throw new Error('Supabase is not configured. Add your keys to .env.')
  return supabase
}

export async function listTitles(kind: Kind): Promise<Title[]> {
  const { data, error } = await client()
    .from('titles')
    .select('*')
    .eq('kind', kind)
    .order('created_at', { ascending: false })
  if (error) throw error
  return data as Title[]
}

export async function createTitle(kind: Kind, input: TitleInput): Promise<Title> {
  const { data, error } = await client().from('titles').insert({ ...input, kind }).select().single()
  if (error) throw error
  return data as Title
}

export async function updateTitle(id: string, input: TitleInput): Promise<Title> {
  const { data, error } = await client().from('titles').update(input).eq('id', id).select().single()
  if (error) throw error
  return data as Title
}

export async function deleteTitle(id: string): Promise<void> {
  const { error } = await client().from('titles').delete().eq('id', id)
  if (error) throw error
}

export async function listFavoriteIds(): Promise<Set<string>> {
  const { data, error } = await client().from('favorites').select('title_id')
  if (error) throw error
  return new Set((data ?? []).map((r) => r.title_id as string))
}

export async function listFavoriteTitles(): Promise<Title[]> {
  const { data, error } = await client()
    .from('favorites')
    .select('created_at, titles(*)')
    .order('created_at', { ascending: false })
  if (error) throw error
  return (data ?? []).map((r) => r.titles as unknown as Title).filter(Boolean)
}

export async function addFavorite(titleId: string): Promise<void> {
  const { error } = await client().from('favorites').insert({ title_id: titleId })
  if (error) throw error
}

export async function removeFavorite(titleId: string): Promise<void> {
  const { error } = await client().from('favorites').delete().eq('title_id', titleId)
  if (error) throw error
}

export async function getTitle(id: string): Promise<Title | null> {
  const { data, error } = await client().from('titles').select('*').eq('id', id).maybeSingle()
  if (error) throw error
  return data as Title | null
}

export async function isFavorite(titleId: string): Promise<boolean> {
  const { data, error } = await client().from('favorites').select('title_id').eq('title_id', titleId).maybeSingle()
  if (error) throw error
  return data !== null
}

export const kindInfo = (kind: Kind) => KINDS.find((k) => k.kind === kind)!

export async function listRecent(limit: number, kind?: Kind): Promise<Title[]> {
  let q = client().from('titles').select('*').order('created_at', { ascending: false }).limit(limit)
  if (kind) q = q.eq('kind', kind)
  const { data, error } = await q
  if (error) throw error
  return data as Title[]
}

export async function searchTitles(term: string): Promise<Title[]> {
  const safe = term.replace(/[%_,()]/g, ' ').trim()
  const { data, error } = await client()
    .from('titles')
    .select('*')
    .ilike('title', `%${safe}%`)
    .order('title')
    .limit(60)
  if (error) throw error
  return data as Title[]
}
