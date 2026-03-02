// @ts-check

/**
 * Core type-safe models for the player feature.
 * These JSDoc types are enforced by TypeScript tooling.
 */

/**
 * @typedef {Object} Track
 * @property {string} id
 * @property {string} title
 * @property {string} artist
 * @property {string} audioSrc
 * @property {string} coverSrc
 * @property {number} durationSeconds
 */

/**
 * @type {Track[]}
 */
export const TRACKS = [
  {
    id: 'song-1',
    title: 'Deewani Mastani',
    artist: 'Bajirao Mastani',
    audioSrc: 'Song-1.mp3',
    coverSrc: 'image/Cover-1.png',
    durationSeconds: 5 * 60 + 39,
  },
  {
    id: 'song-2',
    title: 'Neela Nilave',
    artist: 'RRR',
    audioSrc: 'Song-2.mp3',
    coverSrc: 'image/Cover-2.png',
    durationSeconds: 4 * 60 + 12,
  },
  {
    id: 'song-3',
    title: 'Bekhayali',
    artist: 'Kabir Singh',
    audioSrc: 'Song-3.mp3',
    coverSrc: 'image/Cover--3.png',
    durationSeconds: 6 * 60 + 10,
  },
  {
    id: 'song-4',
    title: 'Vaathilil',
    artist: 'Malayalam',
    audioSrc: 'Song-4.mp3',
    coverSrc: 'image/Cover--4.png',
    durationSeconds: 4 * 60 + 54,
  },
  {
    id: 'song-5',
    title: 'Tum Hi Ho',
    artist: 'Aashiqui 2',
    audioSrc: 'Song-5.mp3',
    coverSrc: 'image/Cover--5.png',
    durationSeconds: 4 * 60 + 22,
  },
  {
    id: 'song-6',
    title: 'Samjhawan',
    artist: 'Humpty Sharma Ki Dulhania',
    audioSrc: 'Song-6.mp3',
    coverSrc: 'image/Cover--6.png',
    durationSeconds: 4 * 60 + 29,
  },
  {
    id: 'song-7',
    title: 'Makhmali Lofi',
    artist: 'Lofi',
    audioSrc: 'Song-7.mp3',
    coverSrc: 'image/Cover--7.png',
    durationSeconds: 5 * 60 + 37,
  },
  {
    id: 'song-8',
    title: 'Jugg',
    artist: 'Punjabi',
    audioSrc: 'Song-8.mp3',
    coverSrc: 'image/Cover--8.png',
    durationSeconds: 3 * 60 + 28,
  },
  {
    id: 'song-9',
    title: 'Flying Dreams',
    artist: 'Instrumental',
    audioSrc: 'Song-9.mp3',
    coverSrc: 'image/Cover--9.png',
    durationSeconds: 2 * 60 + 38,
  },
  {
    id: 'song-10',
    title: 'You Never Can Tell',
    artist: 'Chuck Berry',
    audioSrc: 'Song-10.mp3',
    coverSrc: 'image/Cover--10.png',
    durationSeconds: 2 * 60 + 10,
  },
];

