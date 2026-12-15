import type { Title } from '../lib/titles'

type Props = {
  item: Title
  pulled: boolean
  favourite: boolean
  onPull: () => void
  index: number
}

// Width varies a little per title, like real cassette cases on a shop shelf.
function spineWidth(title: string) {
  let h = 0
  for (const c of title) h = (h * 33 + c.charCodeAt(0)) >>> 0
  return 50 + (h % 4) * 5
}

export default function Spine({ item, pulled, favourite, onPull, index }: Props) {
  return (
    <li className="spine-slot" style={{ '--i': Math.min(index, 14) } as React.CSSProperties}>
      <button
        className={`spine ${pulled ? 'pulled' : ''}`}
        data-kind={item.kind}
        style={{ width: spineWidth(item.title) }}
        onClick={onPull}
        aria-pressed={pulled}
        aria-label={`${item.title}${item.year ? `, ${item.year}` : ''}${favourite ? ', in your favourites' : ''}`}
      >
        <span className="spine-band" />
        <span className="spine-title" style={{ fontSize: item.title.length > 16 ? 13 : item.title.length > 11 ? 15 : undefined }}>{item.title}</span>
        {item.year && <span className="spine-year">{String(item.year).slice(2)}</span>}
        <span className={`spine-punch ${favourite ? 'on' : ''}`} />
      </button>
    </li>
  )
}
