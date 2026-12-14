const music = document.getElementById('backgroundMusic');
const musicBtn = document.getElementById('musicBtn');
const musicText = document.getElementById('musicText');
const openBtn = document.getElementById('openBtn');
const openText = document.getElementById('openText');
const letter = document.getElementById('letter');
const memory = document.getElementById('photoFrame');
const finalNote = document.getElementById('finalNote');
const hint = document.getElementById('hint');
const photo = document.getElementById('isnaPhoto');
const photoFallback = document.getElementById('photoFallback');

let isOpened = false;

if (music) {
  music.volume = 0.55;
  music.loop = true;
}

function updateMusicUI() {
  const playing = music && !music.paused;
  musicBtn?.classList.toggle('playing', Boolean(playing));
  musicBtn?.setAttribute('aria-pressed', String(Boolean(playing)));
  if (musicText) musicText.textContent = playing ? 'Musik sedang diputar' : 'Putar musik';
}

async function startMusic() {
  if (!music) return false;
  try {
    await music.play();
    updateMusicUI();
    return true;
  } catch (error) {
    console.warn('Audio belum dapat diputar:', error);
    if (musicText) musicText.textContent = 'Periksa file musik';
    if (hint) hint.textContent = 'Pastikan file MP3 ada di folder yang sama dan namanya sesuai.';
    return false;
  }
}

musicBtn?.addEventListener('click', async () => {
  if (!music) return;
  if (music.paused) await startMusic();
  else {
    music.pause();
    updateMusicUI();
  }
});

music?.addEventListener('play', updateMusicUI);
music?.addEventListener('pause', updateMusicUI);
music?.addEventListener('error', () => {
  if (musicText) musicText.textContent = 'File musik tidak ditemukan';
});

photo?.addEventListener('error', () => {
  photo.hidden = true;
  if (photoFallback) photoFallback.hidden = false;
});

openBtn?.addEventListener('click', async () => {
  // Klik pertama juga merupakan interaksi pengguna yang dapat mengizinkan audio.
  if (music?.paused) startMusic();

  isOpened = !isOpened;
  [letter, memory, finalNote].forEach((section) => {
    if (!section) return;
    section.classList.toggle('show', isOpened);
    section.setAttribute('aria-hidden', String(!isOpened));
  });

  openBtn.classList.toggle('unlocked', isOpened);
  if (openText) openText.textContent = isOpened ? 'Tutup surat' : 'Buka surat rahasia';
  const arrow = openBtn.querySelector('.arrow');
  if (arrow) arrow.textContent = isOpened ? '↙' : '↗';

  if (hint) {
    hint.textContent = isOpened
      ? 'Surat dan kenangannya sudah terbuka. Semoga membawa senyum ♡'
      : 'Klik tombolnya untuk menemukan kejutan kecil ✨';
  }

  if (isOpened) {
    createConfetti(35);
    setTimeout(() => letter?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 180);
  } else {
    openBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
});

function createFloatingFlowers() {
  const items = ['✿', '❀', '🌸', '🌼', '♡'];
  for (let i = 0; i < 18; i++) {
    const el = document.createElement('span');
    el.className = 'petal';
    el.textContent = items[Math.floor(Math.random() * items.length)];
    el.style.left = `${Math.random() * 100}vw`;
    el.style.fontSize = `${12 + Math.random() * 13}px`;
    el.style.animationDuration = `${13 + Math.random() * 15}s`;
    el.style.animationDelay = `${-Math.random() * 24}s`;
    el.style.setProperty('--drift', `${Math.random() * 130 - 65}px`);
    document.body.appendChild(el);
  }
}

function createConfetti(amount = 35) {
  const items = ['✿', '✨', '♡', '🌼', '🎀'];
  for (let i = 0; i < amount; i++) {
    const el = document.createElement('span');
    el.className = 'confetti';
    el.textContent = items[Math.floor(Math.random() * items.length)];
    el.style.left = `${Math.random() * 100}vw`;
    el.style.fontSize = `${12 + Math.random() * 15}px`;
    el.style.animationDelay = `${Math.random() * 0.7}s`;
    el.style.setProperty('--x', `${Math.random() * 150 - 75}px`);
    document.body.appendChild(el);
    el.addEventListener('animationend', () => el.remove(), { once: true });
  }
}

createFloatingFlowers();
updateMusicUI();
