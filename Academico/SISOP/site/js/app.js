/* Aplicação: rotas, abas, progresso, pomodoro, foco e tema */
(function () {
  const { PAGES, WIDGETS, store, $, $$, toast } = SISOP;
  const sheet = $('#sheet');
  const STUDY = ['t7', 't8', 't9', 'tp'];
  let checks = store.get('checks', {});
  let current = null;

  /* ---------- abas ---------- */
  function buildTabs() {
    const html = PAGES.map(p => `<a class="tab" href="#/${p.id}" data-id="${p.id}" style="--c:${p.color}"><b>${p.num}</b><span>${p.short}<span class="tab-label-sm">${p.id === 'atividades' ? 'questões' : p.id === 'cola' ? 'revisão final' : p.id === 'revisao' ? 'base' : p.id === 'inicio' ? 'plano e nota' : 'prova 2'}</span></span><span class="tick" data-tick="${p.id}"></span></a>`).join('');
    $('#tabs').innerHTML = html;
    $('#mobile-nav').innerHTML = PAGES.map(p => `<a href="#/${p.id}" data-id="${p.id}" style="--c:${p.color}">${p.num} ${p.short}</a>`).join('');
  }

  /* ---------- progresso ---------- */
  function sectionsOf(id) { return (SISOP.sectionIndex[id] || []); }
  function updateProgress() {
    let tot = 0, done = 0;
    STUDY.forEach(id => { const s = sectionsOf(id); tot += s.length; done += s.filter(x => checks[x]).length; });
    const pct = tot ? Math.round(done / tot * 100) : 0;
    $('#prog-txt').textContent = pct + '% entendido';
    $('#prog-bar').style.width = pct + '%';
    PAGES.forEach(p => {
      const s = sectionsOf(p.id), t = $(`[data-tick="${p.id}"]`);
      if (t && s.length && STUDY.includes(p.id)) t.textContent = `${s.filter(x => checks[x]).length}/${s.length}`;
    });
    const grid = $('#topic-grid');
    if (grid) $$('[data-topic]', grid).forEach(c => {
      const s = sectionsOf(c.dataset.topic); const v = s.length ? s.filter(x => checks[x]).length / s.length * 100 : 0;
      $('.pbar i', c).style.width = v + '%';
    });
  }
  // índice de seções: renderiza cada página uma vez, em memória, só para contar
  SISOP.sectionIndex = {};
  function indexSections() {
    const tmp = document.createElement('div');
    PAGES.forEach(p => {
      tmp.innerHTML = p.render();
      SISOP.sectionIndex[p.id] = $$('section.sec[id]', tmp).filter(s => s.querySelector('.checkpoint')).map(s => s.id);
    });
  }

  /* ---------- render ---------- */
  function route() {
    const id = (location.hash.match(/^#\/([\w-]+)/) || [])[1] || 'inicio';
    const page = PAGES.find(p => p.id === id) || PAGES[0];
    const anchor = (location.hash.split('/')[2]) || null;
    if (current === page.id && !anchor) return;
    current = page.id;
    document.documentElement.style.setProperty('--accent', page.color);
    sheet.innerHTML = page.render();
    document.title = page.id === 'inicio' ? 'Fichário SISOP' : `${page.short} · Fichário SISOP`;
    $$('.tab, .mobile-nav a').forEach(t => t.classList.toggle('active', t.dataset.id === page.id));
    const mob = $(`.mobile-nav a[data-id="${page.id}"]`); if (mob) mob.scrollIntoView({ inline: 'center', block: 'nearest' });
    afterRender(page);
    if (anchor) { const a = document.getElementById(anchor); if (a) a.scrollIntoView(); }
    else window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }

  function afterRender(page) {
    // TOC
    const toc = $('[data-toc]', sheet);
    if (toc) toc.innerHTML = $$('section.sec', sheet).map(s => `<a href="#/${page.id}/${s.id}" data-sec="${s.id}" class="${checks[s.id] ? 'done' : ''}">${s.dataset.title.replace(/<[^>]+>/g, '')}</a>`).join('');
    // checkpoints
    $$('.checkpoint', sheet).forEach(cp => {
      const id = cp.dataset.check, inp = $('input', cp);
      inp.checked = !!checks[id]; cp.classList.toggle('done', inp.checked);
      inp.addEventListener('change', () => {
        checks[id] = inp.checked; store.set('checks', checks); cp.classList.toggle('done', inp.checked);
        const tl = $(`[data-sec="${id}"]`, sheet); if (tl) tl.classList.toggle('done', inp.checked);
        updateProgress();
        if (inp.checked) {
          const s = sectionsOf(page.id);
          if (s.length && s.every(x => checks[x])) toast(`Tópico ${page.num} completo! Agora faça as questões dele.`);
          else toast('Marcado! Próxima seção.');
        }
      });
    });
    // TOC: clique rola sem trocar de página
    if (toc) toc.addEventListener('click', e => {
      const a = e.target.closest('a[data-sec]'); if (!a) return;
      e.preventDefault(); history.replaceState(null, '', a.getAttribute('href'));
      document.getElementById(a.dataset.sec).scrollIntoView({ behavior: 'smooth' });
    });
    // home
    if (page.id === 'inicio') {
      SISOP.heroArt($('#hero-art'));
      $('#topic-grid').innerHTML = PAGES.filter(p => STUDY.includes(p.id)).map(p => `<a class="topic-card" href="#/${p.id}" data-topic="${p.id}" style="--c:${p.color}"><div class="num">${p.num}</div><h3>${p.title}</h3><p>${{ t7: 'UID/GID, passwd/shadow, sudo, rwx, chmod, chown', t8: 'ROM/BIOS, HD, /dev, mount, MBR, UEFI, GPT', t9: 'inode, Ext, MACtime, alocação, FAT, journaling, links', tp: 'PCB, contexto, estados, load average, paginação' }[p.id]}</p><div class="pbar"><i></i></div></a>`).join('') +
        `<a class="topic-card" href="#/atividades" style="--c:var(--tq)"><div class="num">?</div><h3>Atividades</h3><p>Questões de múltipla escolha com resposta escondida, simulado e revisão dos erros.</p></a>`;
    }
    if (page.after) page.after(sheet);
    // widgets (lazy)
    const wio = new IntersectionObserver(es => es.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target; wio.unobserve(el);
      const fn = WIDGETS[el.dataset.widget];
      if (fn) { try { fn(el, $('.w-body', el)); } catch (err) { console.error(err); $('.w-body', el).innerHTML = '<p class="error-msg">Erro ao carregar este quadro.</p>'; } }
    }), { rootMargin: '300px' });
    $$('[data-widget]', sheet).forEach(w => wio.observe(w));
    // reveal
    const rio = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); rio.unobserve(en.target); } }), { rootMargin: '0px 0px -40px' });
    $$('.rv', sheet).forEach(r => rio.observe(r));
    // foco: seção atual
    const fio = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { $$('section.sec', sheet).forEach(s => s.classList.toggle('current', s === en.target)); } }), { rootMargin: '-45% 0px -45% 0px' });
    $$('section.sec', sheet).forEach(s => fio.observe(s));
    updateProgress();
  }

  /* ---------- pomodoro ---------- */
  const pomo = { mode: 'foco', left: 25 * 60, running: false, t: null };
  function pomoRender() {
    const m = String(Math.floor(pomo.left / 60)).padStart(2, '0'), s = String(pomo.left % 60).padStart(2, '0');
    $('#pomo-time').textContent = `${m}:${s}`;
    $('#pomo-mode').textContent = pomo.mode;
    $('#pomo').classList.toggle('running', pomo.running);
    $('#pomo-toggle').innerHTML = pomo.running ? '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>' : '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
    if (pomo.running) document.title = `${m}:${s} ${pomo.mode} · SISOP`;
  }
  function beep() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      [0, .25, .5].forEach(d => { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = 880; o.connect(g); g.connect(ctx.destination); g.gain.setValueAtTime(.18, ctx.currentTime + d); g.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + d + .2); o.start(ctx.currentTime + d); o.stop(ctx.currentTime + d + .22); });
    } catch (e) {}
  }
  $('#pomo-toggle').addEventListener('click', () => {
    pomo.running = !pomo.running;
    clearInterval(pomo.t);
    if (pomo.running) pomo.t = setInterval(() => {
      pomo.left--;
      if (pomo.left <= 0) {
        beep();
        pomo.mode = pomo.mode === 'foco' ? 'pausa' : 'foco';
        pomo.left = (pomo.mode === 'foco' ? 25 : 5) * 60;
        toast(pomo.mode === 'pausa' ? 'Pausa de 5 min! Levanta, bebe água.' : 'Bora: mais 25 min de foco.');
      }
      pomoRender();
    }, 1000);
    pomoRender();
  });
  $('#pomo-reset').addEventListener('click', () => { clearInterval(pomo.t); Object.assign(pomo, { mode: 'foco', left: 25 * 60, running: false }); pomoRender(); });

  /* ---------- tema, foco, texto ---------- */
  $('#theme-btn').addEventListener('click', () => {
    const r = document.documentElement;
    const isDark = r.dataset.theme ? r.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    r.dataset.theme = isDark ? 'light' : 'dark';
    try { localStorage.setItem('sisop-theme', r.dataset.theme); } catch (e) {}
    toast(isDark ? 'Modo caderno' : 'Modo lousa');
  });
  $('#focus-btn').addEventListener('click', e => {
    const on = document.body.classList.toggle('focus');
    e.currentTarget.setAttribute('aria-pressed', on);
    toast(on ? 'Modo foco: só a seção do meio da tela fica acesa.' : 'Modo foco desligado');
  });
  if (store.get('big', false)) document.body.classList.add('big-text');
  $('#text-btn').addEventListener('click', () => { const on = document.body.classList.toggle('big-text'); store.set('big', on); });

  /* ---------- start ---------- */
  indexSections();
  buildTabs();
  window.addEventListener('hashchange', route);
  route();
  pomoRender();
})();
