import { chapters } from '../config.js'

/**
 * Phrases des paliers. Toutes les entrées sont empilées dans la scène ;
 * seule celle du palier courant est visible (`is-active`).
 * Les paliers sans contenu (4 à 25 pour l'instant) laissent la scène vide.
 */
export default function JourneyChapter({ chapter }) {
  return (
    <div className="journey-chapters">
      {chapters.map((content, index) => {
        const active = chapter === index + 1

        return (
          <article
            key={content.phrase}
            className={active ? 'journey-chapter is-active' : 'journey-chapter'}
            aria-hidden={!active}
          >
            <p className="journey-chapter__phrase">{content.phrase}</p>

            {content.image ? (
              <figure className="journey-chapter__figure">
                <img
                  src={content.image}
                  alt={content.imageAlt}
                  width="800"
                  height="1000"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            ) : null}
          </article>
        )
      })}
    </div>
  )
}
