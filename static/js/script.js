(() => {
  const $ = (selector) => document.querySelector(selector);
  const intro = $('#intro'); const celebration = $('#celebration');
  const openButton = $('#openGreeting'); const music = $('#music');
  const musicToggle = $('#musicToggle'); const replay = $('#replay');
  const fullscreen = $('#fullscreenToggle'); const flash = $('#flash');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function scatter(container, amount, kind) {
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < amount; i += 1) {
      const item = document.createElement('i'); item.className = kind;
      item.style.setProperty('--x', `${Math.random() * 100}%`);
      item.style.setProperty('--y', `${Math.random() * 100}%`);
      item.style.setProperty('--delay', `${Math.random() * -9}s`);
      item.style.setProperty('--duration', `${6 + Math.random() * 8}s`);
      item.style.setProperty('--size', `${1 + Math.random() * 3}px`);
      fragment.appendChild(item);
    }
    container.appendChild(fragment);
  }
  scatter($('#stars'), 92, 'star'); scatter($('#dust'), 42, 'particle');

  function syncMusicButton() {
    const playing = !music.paused && !music.error;
    musicToggle.textContent = playing ? '🔇' : '🔊';
    musicToggle.setAttribute('aria-label', playing ? 'إيقاف الموسيقى' : 'تشغيل الموسيقى');
  }
  async function playMusic() { try { await music.play(); } catch (_) { /* music file is optional */ } syncMusicButton(); }
  function openGreeting() {
    flash.classList.remove('active'); void flash.offsetWidth; flash.classList.add('active');
    playMusic(); intro.classList.add('leaving');
    setTimeout(() => { intro.hidden = true; celebration.classList.add('visible'); celebration.setAttribute('aria-hidden', 'false'); }, reduceMotion ? 0 : 480);
  }
  openButton.addEventListener('click', openGreeting);
  musicToggle.addEventListener('click', () => music.paused ? playMusic() : (music.pause(), syncMusicButton()));
  music.addEventListener('play', syncMusicButton); music.addEventListener('pause', syncMusicButton); music.addEventListener('error', syncMusicButton);
  replay.addEventListener('click', () => { celebration.classList.remove('visible'); celebration.setAttribute('aria-hidden', 'true'); intro.hidden = false; requestAnimationFrame(() => intro.classList.remove('leaving')); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  fullscreen.addEventListener('click', async () => { try { if (document.fullscreenElement) await document.exitFullscreen(); else await document.documentElement.requestFullscreen(); } catch (_) {} });
  if (!reduceMotion && matchMedia('(pointer:fine)').matches) {
    window.addEventListener('pointermove', (event) => {
      document.documentElement.style.setProperty('--px', `${(event.clientX / innerWidth - .5) * 16}px`);
      document.documentElement.style.setProperty('--py', `${(event.clientY / innerHeight - .5) * 12}px`);
    }, { passive: true });
  }
  window.addEventListener('load', () => setTimeout(() => $('#loader').classList.add('done'), 300));
})();
