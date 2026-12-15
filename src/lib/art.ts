// Placeholder artwork for titles without a poster: a stable colour gradient per title.
const PALETTES = [
  ['#7a1630', '#1c1d21'], ['#1f3a68', '#121316'], ['#5b2a86', '#16141c'], ['#0f5c4d', '#111514'],
  ['#8a4b12', '#17130f'], ['#6b1d5c', '#151116'], ['#24506e', '#101418'], ['#7d2a1e', '#161110'],
]

export function artBackground(title: string, poster: string | null): string {
  if (poster) return `url("${poster}") center / cover no-repeat`
  let h = 0
  for (const c of title) h = (h * 31 + c.charCodeAt(0)) >>> 0
  const [a, b] = PALETTES[h % PALETTES.length]
  return `radial-gradient(circle at 70% 25%, ${a}, ${b} 75%)`
}
