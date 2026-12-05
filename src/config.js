/**
 * Source unique de vérité du projet.
 * Toutes les données du voyage vivent ici : identité, puis (étapes suivantes)
 * les 25 étoiles, les phrases, les chemins d'images et la musique.
 * Aucun composant ne doit contenir de contenu en dur.
 */

export const site = {
  wordmark: 'La Constellation',
  title: 'Ce que la nuit garde',
  titleLines: ['Ce que la nuit', 'garde'],
  eyebrow: 'Une traversée en 25 étoiles',
  description:
    "Vingt-cinq fragments de silence reliés par la lumière d'une même constellation.",
  cta: 'Entrer',
  chapters: 25,
  acts: 5,
}

/**
 * Défilement : Lenis pilote le scroll natif, GSAP ScrollTrigger lit la position.
 * `chapterHeight` = nombre de hauteurs d'écran consommées par un palier.
 */
export const scroll = {
  duration: 1.1,
  wheelMultiplier: 1,
  touchMultiplier: 1.4,
  chapterHeight: 100,
}

/**
 * Les 25 étoiles principales du récit.
 * Coordonnées en pourcentage de la scène (x, y), taille en pixels.
 * Elles sont éteintes au départ : l'étape 7 les allumera une à une.
 * `tone` : 'ivory' (défaut) ou 'blue' pour les accents de constellation.
 */
export const stars = [
  { x: 18, y: 72, size: 2.4 },
  { x: 26, y: 64, size: 1.8 },
  { x: 33, y: 70, size: 2.2, tone: 'blue' },
  { x: 30, y: 55, size: 1.6 },
  { x: 39, y: 50, size: 2.6 },
  { x: 47, y: 58, size: 1.9 },
  { x: 52, y: 45, size: 2.3, tone: 'blue' },
  { x: 60, y: 40, size: 1.7 },
  { x: 57, y: 30, size: 2.1 },
  { x: 66, y: 26, size: 2.8 },
  { x: 74, y: 34, size: 1.8 },
  { x: 81, y: 24, size: 2.4, tone: 'blue' },
  { x: 72, y: 48, size: 2.0 },
  { x: 64, y: 55, size: 1.6 },
  { x: 69, y: 63, size: 2.2 },
  { x: 58, y: 66, size: 1.9 },
  { x: 49, y: 72, size: 2.5 },
  { x: 43, y: 76, size: 1.7 },
  { x: 34, y: 81, size: 2.1, tone: 'blue' },
  { x: 25, y: 78, size: 1.8 },
  { x: 16, y: 58, size: 2.0 },
  { x: 44, y: 38, size: 1.7 },
  { x: 53, y: 24, size: 2.3 },
  { x: 78, y: 60, size: 1.9, tone: 'blue' },
  { x: 86, y: 44, size: 2.6 },
]

/**
 * Contenu des paliers : phrase et image optionnelle.
 * Les paliers 1 à 3 sont posés à l'étape 9.
 * ⚠️ Les phrases 2 et 3 sont provisoires : à remplacer par le script validé.
 * `image` : chemin dans /public (ex. '/images/chapitre-01.webp') ou null.
 * Format attendu : WebP 4:5, 800 × 1000 px (le composant réserve déjà le ratio).
 */
export const chapters = [
  {
    phrase: 'Il y a des nuits qui savent ton nom.',
    image: null,
    imageAlt: '',
  },
  {
    phrase: 'Tu as marché longtemps sans lever les yeux.',
    image: null,
    imageAlt: '',
  },
  {
    phrase: "Chaque étoile est un mot que tu n'as pas dit.",
    image: null,
    imageAlt: '',
  },
]


/**
 * Musique : piste ambient libre de droits (Pixabay, licence Content).
 * Démarre au clic « Entrer », boucle, puis se coupe au palier 24.
 * Crédits complets dans CREDITS.md.
 */
export const music = {
  src: '/audio/theme.mp3',
  volume: 0.45,
  fadeIn: 1800,
  fadeOut: 1500,
  cutAt: 24,
}

/**
 * Finale : les 25 étoiles convergent en cercle, puis se contractent.
 * `length` = hauteur de la section en svh (le plateau reste sticky).
 * `radius` = rayon du cercle, en fraction du plus petit côté de l'écran.
 */
export const finale = {
  length: 320,
  radius: 0.34,
  rotation: Math.PI / 6,
  message: "Tu n'as jamais été perdu.",
  replay: 'Rejouer',
}

/**
 * Ciel de fond : petites étoiles décoratives (Canvas 2D).
 * Les valeurs sont volontairement douces pour rester derrière le récit.
 */
export const starfield = {
  count: 300,
  mobileRatio: 0.55,
  targetFps: 30,
  background: '#04060F',
  seed: 4207,
  colors: {
    ivory: '#F5F0E1',
    blue: '#8FB4FF',
  },
  blueRatio: 0.18,
  minRadius: 0.35,
  maxRadius: 1.4,
  minAlpha: 0.15,
  maxAlpha: 0.8,
  minSpeed: 0.4,
  maxSpeed: 1.5,
  twinkleFloor: 0.65,
  twinkleRange: 0.35,
}
