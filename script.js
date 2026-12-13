(() => {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Tema claro/escuro
  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    const cur = root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const next = cur === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  // Menu mobile
  const bar = document.querySelector('.top-bar');
  const btn = document.getElementById('menu-toggle');
  const menu = document.getElementById('menu');
  if (bar && btn && menu) {
    const setOpen = (open) => {
      bar.classList.toggle('menu-open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    };
    btn.addEventListener('click', () => setOpen(!bar.classList.contains('menu-open')));
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('click', (e) => { if (!bar.contains(e.target)) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
    matchMedia('(min-width: 769px)').addEventListener('change', (e) => { if (e.matches) setOpen(false); });
  }

  // Galeria (GLightbox): clicar na capa abre o quadrinho
  if (typeof GLightbox !== 'undefined') {
    const lightbox = GLightbox({ touchNavigation: true, loop: false, zoomable: false });
    lightbox.on('slide_after_load', ({ slideNode, trigger }) => {
      const url = trigger?.dataset?.link;
      const img = slideNode.querySelector('.gslide-image img');
      if (img && url) {
        img.style.cursor = 'pointer';
        img.title = 'Clique para abrir o quadrinho';
        img.onclick = () => window.open(url, '_blank', 'noopener');
      }
    });
  }

  // Beats: um por vez + visualizador (só roda enquanto algo toca)
  const sound = document.getElementById('sound');
  const canvas = document.getElementById('audio-visualizer');
  const players = [...document.querySelectorAll('.audio-player')];
  if (sound && canvas) {
    const ctx = canvas.getContext('2d');
    const wired = new WeakSet();
    let audioCtx, analyser, data, raf = null;

    const resize = () => {
      const r = sound.getBoundingClientRect();
      const dpr = devicePixelRatio || 1;
      canvas.width = r.width * dpr;
      canvas.height = r.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    addEventListener('resize', resize);
    resize();

    const wire = () => {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        analyser = audioCtx.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.82;
        analyser.connect(audioCtx.destination);
        data = new Uint8Array(analyser.frequencyBinCount);
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();
      players.forEach((a) => {
        if (!wired.has(a)) { audioCtx.createMediaElementSource(a).connect(analyser); wired.add(a); }
      });
    };

    const draw = () => {
      const w = sound.clientWidth, h = sound.clientHeight;
      ctx.clearRect(0, 0, w, h);
      analyser.getByteFrequencyData(data);
      ctx.fillStyle = getComputedStyle(root).getPropertyValue('--accent').trim() || '#ff3b00';
      const bins = Math.floor(data.length * 0.75), gap = 4, bw = Math.max(w / bins - gap, 2);
      for (let i = 0; i < bins; i++) {
        const bh = (data[i] / 255) * h * 0.85;
        ctx.fillRect(i * (bw + gap), h - bh, bw, bh);
      }
      raf = requestAnimationFrame(draw);
    };

    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = null;
      ctx.clearRect(0, 0, sound.clientWidth, sound.clientHeight);
    };

    players.forEach((a) => {
      a.addEventListener('play', () => {
        players.forEach((o) => { if (o !== a) o.pause(); });
        if (reduce) return;
        wire();
        if (!raf) draw();
      });
      ['pause', 'ended'].forEach((ev) =>
        a.addEventListener(ev, () => { if (players.every((p) => p.paused)) stop(); }));
    });
  }

  // Scroll suave (Lenis) com fallback para o scroll nativo
  let lenis = null;
  if (typeof Lenis !== 'undefined' && !reduce) {
    lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    const tick = (t) => { lenis.raf(t); requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target && lenis) { e.preventDefault(); lenis.scrollTo(target, { offset: -90 }); }
    });
  });

  // Revelação ao rolar
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      });
    }, { threshold: 0.2 });
    document.querySelectorAll('.card, .code-card, .hero-tag, .giant-title, .hero-sub, .hero-actions, .tool')
      .forEach((el) => { el.classList.add('reveal-on-scroll'); io.observe(el); });
  }
})();
