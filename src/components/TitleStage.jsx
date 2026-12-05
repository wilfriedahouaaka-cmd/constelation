import { site } from '../config.js'

/**
 * Écran d'accueil : eyebrow, titre, sous-titre et bouton « Entrer ».
 * Le clic démarre la musique et rejoint le premier palier (App fournit l'action).
 */
export default function TitleStage({ onEnter }) {
  return (
    <section className="title-stage" aria-labelledby="main-title">
      <p className="label-sm title-stage__eyebrow">{site.eyebrow}</p>

      <h1 id="main-title" className="display-lg title-stage__title">
        {site.titleLines.map((line) => (
          <span className="title-stage__line" key={line}>
            {line}
          </span>
        ))}
      </h1>

      <p className="body-lg title-stage__subtitle">{site.description}</p>

      <div className="title-stage__actions">
        <button className="button-outline" type="button" onClick={onEnter}>
          {site.cta}
        </button>
      </div>
    </section>
  )
}
