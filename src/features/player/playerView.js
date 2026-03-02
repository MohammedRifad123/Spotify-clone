// @ts-check

import { TRACKS } from './models.js';
import { createPlayerController } from './playerLogic.js';

/**
 * Initialize the DOM bindings for the player feature.
 *
 * @param {Document} doc
 */
export function initPlayerUI(doc) {
  const songItems = Array.from(doc.getElementsByClassName('songItem'));
  const masterPlay = /** @type {HTMLElement|null} */ (doc.getElementById('masterPlay'));
  const progressBar = /** @type {HTMLInputElement|null} */ (doc.getElementById('myprogressBar'));
  const gif = /** @type {HTMLElement|null} */ (doc.getElementById('gif'));
  const masterSongName = /** @type {HTMLElement|null} */ (doc.getElementById('masterSongName'));
  const nextBtn = /** @type {HTMLElement|null} */ (doc.getElementById('next'));
  const prevBtn = /** @type {HTMLElement|null} */ (doc.getElementById('previous'));

  if (!masterPlay || !progressBar || !nextBtn || !prevBtn) {
    // DOM not ready or structure changed – fail gracefully
    return;
  }

  // Populate song list artwork & titles from models
  songItems.forEach((element, i) => {
    const track = TRACKS[i];
    if (!track) return;

    const img = element.getElementsByTagName('img')[0];
    const nameEl = element.getElementsByClassName('songName')[0];

    if (img) img.src = track.coverSrc;
    if (nameEl) /** @type {HTMLElement} */ (nameEl).innerText = track.title;
  });

  const audio = new Audio();

  const controller = createPlayerController(audio, (state, currentTrack) => {
    // Update master play icon
    if (state.isPlaying) {
      masterPlay.classList.remove('fa-play');
      masterPlay.classList.add('fa-pause');
      if (gif) gif.style.opacity = '1';
    } else {
      masterPlay.classList.remove('fa-pause');
      masterPlay.classList.add('fa-play');
      if (gif) gif.style.opacity = '0';
    }

    // Update active song item icon
    Array.from(doc.getElementsByClassName('songItemPlay')).forEach((el, index) => {
      el.classList.remove('fa-pause-circle');
      el.classList.add('fa-play-circle');
      if (index === state.currentIndex && state.isPlaying) {
        el.classList.remove('fa-play-circle');
        el.classList.add('fa-pause-circle');
      }
    });

    // Update progress bar
    progressBar.value = String(state.progressPercent || 0);

    // Update master song name
    if (masterSongName && currentTrack) {
      masterSongName.innerText = currentTrack.title;
    }
  });

  // Master play toggle
  masterPlay.addEventListener('click', () => {
    controller.togglePlayPause();
  });

  // Individual song item play buttons
  Array.from(doc.getElementsByClassName('songItemPlay')).forEach((element) => {
    element.addEventListener('click', (e) => {
      const target = /** @type {HTMLElement} */ (e.currentTarget);
      const id = target.id || target.getAttribute('data-index');
      const index = id ? parseInt(id, 10) : 0;

      controller.playTrackAtIndex(index);
    });
  });

  // Next / previous controls
  nextBtn.addEventListener('click', () => {
    controller.next();
  });

  prevBtn.addEventListener('click', () => {
    controller.previous();
  });

  // Progress bar seeking
  progressBar.addEventListener('change', () => {
    const percent = parseFloat(progressBar.value);
    controller.seekToPercent(percent);
  });
}

