import { stars } from '../config.js'

/**
 * Les 25 étoiles principales.
 * `litCount` = nombre d'étoiles allumées : à chaque palier, une étoile de plus
 * s'illumine. Le rendu React ne change qu'au changement de palier.
 */
export default function JourneyStars({ litCount = 0 }) {
  return (
    <div className="journey-stars" aria-hidden="true">
      {stars.map((star, index) => {
        const lit = index < litCount
        const className = [
          'journey-star',
          star.tone === 'blue' ? 'journey-star--blue' : '',
          lit ? 'is-lit' : '',
        ]
          .filter(Boolean)
          .join(' ')

        return (
          <span
            key={`${star.x}-${star.y}`}
            className={className}
            style={{
              '--x': `${star.x}%`,
              '--y': `${star.y}%`,
              '--size': `${star.size}px`,
            }}
            data-star={index + 1}
            data-state={lit ? 'on' : 'off'}
          />
        )
      })}
    </div>
  )
}
