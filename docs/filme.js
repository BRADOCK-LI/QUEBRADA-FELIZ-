(() => {
  'use strict';

  const embedded = new URLSearchParams(window.location.search).get('embed') === '1';
  if (embedded) document.documentElement.classList.add('film-embedded');

  const viewport = document.querySelector('[data-film-viewport]');
  const track = document.querySelector('[data-film-track]');
  if (!viewport || !track) return;

  const frames = [...track.querySelectorAll('[data-original]')];
  const count = frames.length;
  if (!count) return;

  const play = document.querySelector('[data-play]');
  const playLabel = play.querySelector('span');
  const playIcon = play.querySelector('path');
  const previous = document.querySelector('[data-previous]');
  const next = document.querySelector('[data-next]');
  const speed = document.querySelector('[data-speed]');
  const timeline = document.querySelector('[data-timeline]');
  const counter = document.querySelector('[data-counter]');
  const caption = document.querySelector('[data-current-caption]');
  const note = document.querySelector('[data-note]');
  const announcement = document.querySelector('[data-announcement]');
  const chapters = [...document.querySelectorAll('[data-chapter-start]')];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  let position = 0;
  let step = 1;
  let cycle = 1;
  let inset = 0;
  let clonesBefore = 0;
  let active = -1;
  let playing = false;
  let onScreen = !embedded;
  let ready = false;
  let userInteracted = false;
  let animation = null;
  let previousTime = null;

  const wrap = value => ((value % cycle) + cycle) % cycle;
  const currentIndex = () => Math.round(position / step) % count;

  function updateCaption(force = false) {
    const index = currentIndex();
    if (index === active && !force) return;
    active = index;
    const frame = frames[index];
    frames.forEach((item, itemIndex) => item.querySelector('a').tabIndex = itemIndex === index ? 0 : -1);
    caption.textContent = frame.dataset.caption;
    counter.textContent = `${String(index + 1).padStart(2, '0')} / ${count}`;
    timeline.value = String(index);
    timeline.setAttribute('aria-valuetext', `Foto ${index + 1} de ${count}: ${frame.dataset.caption}`);
    chapters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.chapter === frame.dataset.chapter)));
  }

  function render() {
    track.style.transform = `translate3d(${inset - clonesBefore * step - position}px, 0, 0)`;
    updateCaption();
  }

  function cloneFrame(frame) {
    const clone = frame.cloneNode(true);
    clone.removeAttribute('data-original');
    clone.dataset.clone = '';
    clone.setAttribute('aria-hidden', 'true');
    clone.querySelectorAll('a').forEach(link => link.tabIndex = -1);
    clone.querySelectorAll('img').forEach(img => {
      img.loading = 'lazy';
      img.removeAttribute('fetchpriority');
    });
    return clone;
  }

  function measure() {
    const progress = position / step;
    const width = frames[0].getBoundingClientRect().width;
    step = width + parseFloat(getComputedStyle(track).columnGap);
    cycle = step * count;
    inset = (viewport.clientWidth - width) / 2;
    const needed = Math.min(count, Math.ceil(viewport.clientWidth / step) + 2);
    if (needed !== clonesBefore) {
      track.querySelectorAll('[data-clone]').forEach(frame => frame.remove());
      const before = document.createDocumentFragment();
      const after = document.createDocumentFragment();
      frames.slice(-needed).forEach(frame => before.append(cloneFrame(frame)));
      frames.slice(0, needed).forEach(frame => after.append(cloneFrame(frame)));
      track.prepend(before);
      track.append(after);
      clonesBefore = needed;
    }
    position = wrap(progress * step);
    render();
  }

  function stopLoop() {
    if (animation !== null) cancelAnimationFrame(animation);
    animation = null;
    previousTime = null;
  }

  function tick(time) {
    animation = null;
    if (!playing || !ready || document.hidden || !onScreen) return;
    if (previousTime !== null) {
      // Limit elapsed time so a busy frame or a background tab never skips a photo.
      const elapsed = Math.min(time - previousTime, 80) / 1000;
      position = wrap(position + elapsed * Number(speed.value));
      render();
    }
    previousTime = time;
    animation = requestAnimationFrame(tick);
  }

  function startLoop() {
    if (animation === null && playing && ready && !document.hidden && onScreen) animation = requestAnimationFrame(tick);
  }

  function setPlaying(value) {
    playing = value;
    playLabel.textContent = value ? 'Pausar filme' : 'Reproduzir';
    play.setAttribute('aria-label', value ? 'Pausar filme' : 'Reproduzir filme');
    playIcon.setAttribute('d', value ? 'M3 2h4v14H3zm8 0h4v14h-4z' : 'M4 1l12 8-12 8z');
    if (value) {
      note.textContent = 'Abra qualquer fotografia para ver em alta qualidade.';
      startLoop();
    } else {
      stopLoop();
      note.textContent = reducedMotion.matches ? 'Movimento reduzido: avance pelas fotos ou escolha reproduzir.' : 'Filme pausado. Vá no seu tempo.';
    }
  }

  function seek(index) {
    userInteracted = true;
    setPlaying(false);
    position = wrap(index * step);
    render();
    announcement.textContent = `Foto ${active + 1} de ${count}. ${frames[active].dataset.caption}`;
  }

  play.addEventListener('click', () => {
    userInteracted = true;
    setPlaying(!playing);
  });
  previous.addEventListener('click', () => seek(currentIndex() - 1));
  next.addEventListener('click', () => seek(currentIndex() + 1));
  timeline.addEventListener('input', () => seek(Number(timeline.value)));
  speed.addEventListener('change', () => { userInteracted = true; });
  chapters.forEach(button => button.addEventListener('click', () => seek(Number(button.dataset.chapterStart))));

  viewport.addEventListener('focusin', () => {
    userInteracted = true;
    setPlaying(false);
    const focused = document.activeElement.closest('[data-original]');
    if (focused) {
      position = frames.indexOf(focused) * step;
      render();
      viewport.scrollLeft = 0;
    }
  });
  viewport.addEventListener('click', event => {
    if (event.target.closest('a')) {
      userInteracted = true;
      setPlaying(false);
    }
  });
  viewport.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      seek(currentIndex() + (event.key === 'ArrowRight' ? 1 : -1));
      frames[active].querySelector('a').focus({ preventScroll: true });
    }
  });

  document.addEventListener('visibilitychange', () => {
    stopLoop();
    startLoop();
  });
  reducedMotion.addEventListener('change', event => {
    if (event.matches) setPlaying(false);
  });

  if (embedded) {
    let reportedHeight = 0;
    const reportHeight = () => {
      const height = Math.ceil(document.body.getBoundingClientRect().height);
      if (height !== reportedHeight) {
        reportedHeight = height;
        window.parent.postMessage({ type: 'qf-film-height', height }, window.location.origin);
      }
    };
    window.addEventListener('message', event => {
      if (event.origin !== window.location.origin || event.source !== window.parent) return;
      if (event.data?.type === 'qf-film-visibility' && typeof event.data.visible === 'boolean') {
        onScreen = event.data.visible;
        stopLoop();
        startLoop();
      }
      if (event.data?.type === 'qf-film-measure') {
        reportedHeight = 0;
        reportHeight();
      }
    });
    new ResizeObserver(reportHeight).observe(document.body);
    window.addEventListener('load', reportHeight);
    reportHeight();
  }

  new ResizeObserver(measure).observe(viewport);

  document.documentElement.classList.add('film-ready');
  document.querySelector('[data-film-controls]').hidden = false;
  document.querySelector('[data-chapter-nav]').hidden = false;
  measure();
  setPlaying(false);

  // Begin after the opening images decode; later frames load ahead through native lazy loading.
  const opening = frames.slice(0, 4).map(frame => {
    const img = frame.querySelector('img');
    img.loading = 'eager';
    return img.decode().catch(() => {});
  });
  Promise.allSettled(opening).then(() => {
    ready = true;
    if (!userInteracted && !reducedMotion.matches) setPlaying(true);
    else startLoop();
  });
})();
