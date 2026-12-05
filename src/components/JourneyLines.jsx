import { stars } from '../config.js'

/**
 * Lignes de constellation : chaque segment relie une étoile à la précédente.
 * Le segment N (étoile N-1 → étoile N) s'allume quand l'étoile N est allumée.
 * Le SVG partage les coordonnées en pourcentage des étoiles (viewBox 0 0 100 100).
 */
export default function JourneyLines({ litCount = 0 }) {
  return (
    <svg
      className="journey-lines"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      {stars.slice(1).map((star, index) => {
        const previous = stars[index]
        const lineNumber = index + 2
        const lit = lineNumber <= litCount

        return (
          <line
            key={lineNumber}
            className={lit ? 'journey-line is-lit' : 'journey-line'}
            x1={previous.x}
            y1={previous.y}
            x2={star.x}
            y2={star.y}
            vectorEffect="non-scaling-stroke"
            data-line={lineNumber}
            data-state={lit ? 'on' : 'off'}
          />
        )
      })}
    </svg>
  )
}
