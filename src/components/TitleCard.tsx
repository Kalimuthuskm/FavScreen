import { Link } from 'react-router-dom'
import type { Title } from '../lib/titles'
import { artBackground } from '../lib/art'
import { HeartIcon } from './Icons'

type Props = {
  item: Title
  isFavorite?: boolean
  onToggleFavorite?: () => void
  index?: number
}

// A cassette box standing face-out: cover, coloured case edge, and a label strip.
export default function TitleCard({ item, isFavorite, onToggleFavorite, index = 0 }: Props) {
  return (
    <li className="box-card" data-kind={item.kind} style={{ '--i': Math.min(index, 12) } as React.CSSProperties}>
      <Link to={`/title/${item.id}`} className="box-link">
        <span className="box-cover" style={{ background: artBackground(item.title, item.poster_url) }}>
          {!item.poster_url && <span className="tape-cover-title">{item.title}</span>}
        </span>
        <span className="box-plank" aria-hidden="true" />
        <span className="box-label">
          <strong>{item.title}</strong>
          <span className="box-meta">
            {item.year && <span className="year-sticker small">{item.year}</span>}
            {item.genre && <span>{item.genre}</span>}
          </span>
        </span>
      </Link>
      {onToggleFavorite && (
        <button
          className={`punch ${isFavorite ? 'on' : ''}`}
          onClick={onToggleFavorite}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? `Remove ${item.title} from favourites` : `Add ${item.title} to favourites`}
          title={isFavorite ? 'Remove from favourites' : 'Add to favourites'}
        >
          <HeartIcon size={16} filled={isFavorite} />
        </button>
      )}
    </li>
  )
}
