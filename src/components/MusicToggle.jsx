import { useSyncExternalStore } from 'react'
import {
  getMusicState,
  subscribe,
  toggleMusicMute,
} from '../audio/journeyMusic.js'

export default function MusicToggle() {
  const { started, muted, ended } = useSyncExternalStore(
    subscribe,
    getMusicState,
    getMusicState,
  )

  if (!started || ended) return null

  return (
    <button
      type="button"
      className="music-toggle"
      onClick={toggleMusicMute}
      aria-pressed={muted}
      aria-label={muted ? 'Activer le son' : 'Couper le son'}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 9.5h3.2L12 5.5v13L7.2 14.5H4z" />
        {muted ? (
          <>
            <path d="M16 9.5l4 5" />
            <path d="M20 9.5l-4 5" />
          </>
        ) : (
          <>
            <path d="M15.5 9a4 4 0 0 1 0 6" />
            <path d="M18 6.5a7.5 7.5 0 0 1 0 11" />
          </>
        )}
      </svg>
    </button>
  )
}
