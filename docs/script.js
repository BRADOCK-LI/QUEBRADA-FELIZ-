(() => {
  'use strict';

  const root = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.main-nav');
  const desktop = window.matchMedia('(min-width: 901px)');
  const closeMenu = (restoreFocus = false) => {
    navigation.classList.remove('open');
    document.body.classList.remove('menu-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Abrir menu');
    if (restoreFocus) menuButton.focus();
  };
  menuButton.addEventListener('click', () => {
    const open = !navigation.classList.contains('open');
    navigation.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    if (open) navigation.querySelector('a')?.focus();
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    const target = link.hash ? document.querySelector(link.hash) : null;
    closeMenu();
    if (target) {
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
    }
  }));
  document.addEventListener('keydown', event => {
    if (!navigation.classList.contains('open')) return;
    if (event.key === 'Escape') closeMenu(true);
    if (event.key === 'Tab') {
      const last = [...navigation.querySelectorAll('a')].at(-1);
      if (event.shiftKey && document.activeElement === menuButton) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        menuButton.focus();
      }
    }
  });
  document.addEventListener('click', event => {
    if (navigation.classList.contains('open') && !event.target.closest('.site-header')) closeMenu();
  });
  desktop.addEventListener('change', event => { if (event.matches) closeMenu(); });
  root.classList.add('has-js');

  const homeFilm = document.querySelector('[data-home-film]');
  if (homeFilm) {
    let filmVisible = false;
    const sendFilmState = () => {
      homeFilm.contentWindow?.postMessage({ type: 'qf-film-visibility', visible: filmVisible }, window.location.origin);
    };
    window.addEventListener('message', event => {
      if (event.origin !== window.location.origin || event.source !== homeFilm.contentWindow) return;
      if (event.data?.type !== 'qf-film-height' || !Number.isFinite(event.data.height)) return;
      const height = Math.max(480, Math.min(1600, Math.ceil(event.data.height)));
      if (homeFilm.style.height !== height + 'px') homeFilm.style.height = height + 'px';
    });
    homeFilm.addEventListener('load', () => {
      const rect = homeFilm.getBoundingClientRect();
      filmVisible = rect.bottom > 0 && rect.top < window.innerHeight;
      sendFilmState();
      homeFilm.contentWindow?.postMessage({ type: 'qf-film-measure' }, window.location.origin);
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries => {
        filmVisible = entries[0].isIntersecting;
        sendFilmState();
      }, { threshold: 0 }).observe(homeFilm);
    } else {
      filmVisible = true;
    }
  }


  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    try {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0, rootMargin: '0px 0px -15px 0px' });
      document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
      root.classList.add('js-ready');
      reducedMotion.addEventListener('change', event => {
        if (event.matches) {
          root.classList.remove('js-ready');
          observer.disconnect();
        }
      });
    } catch { root.classList.remove('js-ready'); }
  }

  const chapters = [...document.querySelectorAll('.chapter')];
  const chapterLinks = [...document.querySelectorAll('.chapter-nav a')];
  let scrollFrame = 0;
  function updateReading() {
    const total = Math.max(0, root.scrollHeight - window.innerHeight);
    const progress = total ? Math.max(0, Math.min(1, window.scrollY / total)) : 0;
    root.style.setProperty('--reading-progress', progress.toFixed(4));
    let activeChapter = null;
    chapters.forEach(chapter => {
      if (chapter.getBoundingClientRect().top <= window.innerHeight * .38) activeChapter = chapter.id;
    });
    chapterLinks.forEach(link => {
      if (link.hash === '#' + activeChapter) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    scrollFrame = 0;
  }
  function requestReadingUpdate() {
    if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateReading);
  }
  window.addEventListener('scroll', requestReadingUpdate, { passive: true });
  window.addEventListener('resize', requestReadingUpdate, { passive: true });
  window.addEventListener('load', updateReading);
  updateReading();

  document.querySelector('.reading-toggle').addEventListener('click', event => {
    const active = document.body.classList.toggle('large-text');
    event.currentTarget.setAttribute('aria-pressed', String(active));
    event.currentTarget.querySelector('[data-reading-label]').textContent = active ? 'Restaurar texto' : 'Ampliar texto';
    requestReadingUpdate();
  });
  const wordCount = document.querySelector('.story').textContent.trim().split(/\s+/).length;
  document.querySelector('[data-reading-time]').textContent = Math.max(1, Math.ceil(wordCount / 200)) + ' min de leitura';
  document.querySelector('[data-year]').textContent = new Date().getFullYear();

  const shareButton = document.querySelector('[data-share]');
  const shareStatus = document.querySelector('[data-share-status]');
  const shareFallback = document.querySelector('[data-share-fallback]');
  const projectUrl = document.querySelector('link[rel="canonical"]').href;
  function showShareFallback() {
    shareFallback.hidden = false;
    const field = shareFallback.querySelector('input');
    field.value = projectUrl;
    field.focus();
    field.select();
    shareStatus.textContent = 'O endereço está selecionado para você copiar.';
  }
  shareButton.addEventListener('click', async () => {
    if (shareButton.disabled) return;
    shareButton.disabled = true;
    shareStatus.textContent = '';
    shareFallback.hidden = true;
    try {
      if (navigator.share) {
        try {
          await navigator.share({ title: 'Quebrada Feliz', text: 'Crescer junto é mais feliz. Conheça o Quebrada Feliz e venha somar.', url: projectUrl });
          shareStatus.textContent = 'Obrigado por fazer essa ideia chegar mais longe.';
          return;
        } catch (error) { if (error.name === 'AbortError') return; }
      }
      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(projectUrl);
          shareStatus.textContent = 'Link copiado! Agora é só compartilhar.';
          return;
        } catch { /* Keep a manual copy path when clipboard access is unavailable. */ }
      }
      showShareFallback();
    } finally { shareButton.disabled = false; }
  });

  const photoDialog = document.querySelector('#foto-do-projeto');
  if (photoDialog && typeof photoDialog.showModal === 'function') {
    const photoLinks = [...document.querySelectorAll('[data-open-photo]')];
    const photoFigure = photoDialog.querySelector('figure');
    const photoImage = photoFigure.querySelector('img');
    const photoCaption = photoDialog.querySelector('#photo-dialog-description');
    const photoSource = photoDialog.querySelector('[data-photo-source]');
    const photoPosition = photoDialog.querySelector('[data-photo-position]');
    const photoStatus = photoDialog.querySelector('[data-photo-status]');
    let currentPhoto = 0;
    let openingLink = null;

    function showPhoto(index) {
      currentPhoto = (index + photoLinks.length) % photoLinks.length;
      const link = photoLinks[currentPhoto];
      const thumbnail = link.querySelector('img');
      photoFigure.setAttribute('aria-busy', 'true');
      photoStatus.textContent = 'Carregando a foto em alta qualidade…';
      photoImage.alt = thumbnail.alt;
      photoImage.width = Number(thumbnail.getAttribute('width'));
      photoImage.height = Number(thumbnail.getAttribute('height'));
      photoImage.loading = 'eager';
      photoImage.src = link.href;
      photoCaption.textContent = link.dataset.photoCaption || link.closest('figure')?.querySelector('figcaption')?.textContent.trim() || thumbnail.alt;
      photoSource.href = link.href;
      photoPosition.textContent = (currentPhoto + 1) + ' de ' + photoLinks.length;
    }
    photoImage.addEventListener('load', () => {
      photoFigure.setAttribute('aria-busy', 'false');
      photoStatus.textContent = '';
    });
    photoImage.addEventListener('error', () => {
      photoFigure.setAttribute('aria-busy', 'false');
      photoStatus.textContent = 'Não foi possível carregar a foto. Tente abrir o arquivo pelo link abaixo.';
    });
    photoLinks.forEach((link, index) => {
      link.setAttribute('aria-haspopup', 'dialog');
      link.addEventListener('click', event => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        try {
          openingLink = link;
          showPhoto(index);
          photoDialog.showModal();
          document.body.classList.add('photo-open');
          event.preventDefault();
        } catch { /* Preserve the normal image link if the dialog cannot open. */ }
      });
    });
    photoDialog.querySelector('[data-photo-previous]').addEventListener('click', () => showPhoto(currentPhoto - 1));
    photoDialog.querySelector('[data-photo-next]').addEventListener('click', () => showPhoto(currentPhoto + 1));
    photoDialog.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        showPhoto(currentPhoto + (event.key === 'ArrowRight' ? 1 : -1));
      }
    });
    photoDialog.addEventListener('close', () => {
      document.body.classList.remove('photo-open');
      openingLink?.focus({ preventScroll: true });
    });
    photoDialog.addEventListener('click', event => {
      if (event.target !== photoDialog) return;
      const bounds = photoDialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) photoDialog.close();
    });
  }
})();
