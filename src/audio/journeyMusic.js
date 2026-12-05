import { music } from '../config.js'

const audio = typeof Audio !== 'undefined' ? new Audio(music.src) : null

if (audio) {
  audio.loop = true
  audio.preload = 'none'
  audio.volume = 0
}

let started = false
let muted = false
let ended = false
let fadeFrame = null
let snapshot = { started, muted, ended }
const listeners = new Set()

function emit() {
  snapshot = { started, muted, ended }
  listeners.forEach((listener) => listener())
}

export function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function getMusicState() {
  return snapshot
}

function fadeTo(target, duration) {
  if (!audio) return Promise.resolve()

  if (fadeFrame) {
    cancelAnimationFrame(fadeFrame)
    fadeFrame = null
  }

  if (duration <= 0) {
    audio.volume = target
    return Promise.resolve()
  }

  return new Promise((resolve) => {
    const from = audio.volume
    const begin = performance.now()

    const step = (now) => {
      const progress = Math.min(1, (now - begin) / duration)
      const value = from + (target - from) * progress
      audio.volume = Math.min(1, Math.max(0, value))

      if (progress < 1) {
        fadeFrame = requestAnimationFrame(step)
      } else {
        fadeFrame = null
        resolve()
      }
    }

    fadeFrame = requestAnimationFrame(step)
  })
}

export function startMusic() {
  if (!audio || started) return

  started = true
  ended = false
  muted = false
  audio.muted = false
  audio.currentTime = 0
  audio.volume = 0
  emit()

  const playback = audio.play()

  if (playback && typeof playback.then === 'function') {
    playback
      .then(() => fadeTo(music.volume, music.fadeIn))
      .catch(() => {
        started = false
        emit()
      })
  } else {
    fadeTo(music.volume, music.fadeIn)
  }
}

export function toggleMusicMute() {
  if (!audio || !started || ended) return

  muted = !muted
  audio.muted = muted
  emit()
}

export function resetMusic() {
  if (!audio) return

  if (fadeFrame) {
    cancelAnimationFrame(fadeFrame)
    fadeFrame = null
  }

  audio.pause()
  audio.currentTime = 0
  audio.volume = 0
  audio.muted = false
  started = false
  muted = false
  ended = false
  emit()
}

export async function setMusicChapter(chapter) {
  if (!audio || !started || ended || chapter < music.cutAt) return

  ended = true
  emit()

  await fadeTo(0, music.fadeOut)
  audio.pause()
}

if (import.meta.env.DEV && audio) {
  window.__journeyMusicAudio = audio
}
