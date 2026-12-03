(function () {
  const { store, esc, $, $$, toast } = SISOP;
  const TOP = { t7: ['7 · Permissões', 'var(--t7)'], t8: ['8 · Discos', 'var(--t8)'], t9: ['9 · Filesystems', 'var(--t9)'], tp: ['Processos', 'var(--tp)'] };
  const L = 'ABCDE';
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  const FLASH = [
    ['t7', 'UID 0', 'Sempre o root.'], ['t7', '/etc/shadow', 'Guarda os hashes das senhas ($id$salt$hash).'], ['t7', '$6$', 'SHA-512 ($1$ MD5, $2a$ Blowfish, $5$ SHA-256).'],
    ['t7', 'Salt', 'Valor aleatório misturado à senha: senhas iguais → hashes diferentes; protege contra rainbow tables.'],
    ['t7', 'sudo pede a senha de quem?', 'Do usuário que chama (não a do root). Funciona por causa do setuid em /usr/bin/sudo.'],
    ['t7', 'r w x em octal', 'r = 4, w = 2, x = 1. Some por classe (dono, grupo, outros).'], ['t7', 'chmod 750', 'rwx r-x ---'],
    ['t7', 'x em diretório', 'Permite acessar/entrar no diretório.'], ['t7', 'chown .games arq', 'Muda só o grupo.'],
    ['t8', 'CMOS', 'RAM com bateria que guarda as configurações do BIOS.'], ['t8', 'EPROM × EEPROM', 'EPROM apaga com ultravioleta; EEPROM com carga elétrica.'],
    ['t8', 'Bloco padrão', '8 setores × 512 B = 4 KB.'], ['t8', 'CHS', 'Cylinder-Head-Sector (endereçamento antigo). LBA = linear.'],
    ['t8', '/dev/hdb', 'Slave do 1º cabo IDE.'], ['t8', 'Partição 5+', 'Lógica (dentro da estendida). 1–4 = primárias/estendida.'],
    ['t8', 'MBR', '512 B = 446 boot + 64 tabela (4×16) + 2 assinatura 55AA.'], ['t8', 'Tipo 05h', 'Partição estendida.'],
    ['t8', 'Limite do MBR', '32 bits → 2 TB.'], ['t8', 'GPT', '64 bits → 9,4 ZB; preserva MBR protetor; backup no fim.'], ['t8', 'Partição EFI', 'FAT32, /boot/efi, boot loaders .efi.'],
    ['t9', 'Inode guarda…', 'Todos os metadados menos o nome (o nome fica no diretório).'], ['t9', 'ctime', 'status Change: mudança de metadados (não é criação!).'],
    ['t9', 'ls -lu', 'Mostra o atime (último acesso).'], ['t9', 'Best-fit', 'Escolhe o MENOR espaço livre que cabe.'], ['t9', 'Alocação contígua', '1º bloco + tamanho. Problema: fragmentação externa. ISO 9660.'],
    ['t9', 'FAT16 máx. (cluster 32 KB)', '65.536 × 32 KB = 2 GB.'], ['t9', 'Journaling', 'Log de alterações em buffer circular; recupera em segundos.'],
    ['t9', 'Hard link', 'Mesmo inode, outro nome. Sem diretórios, só na mesma partição.'], ['t9', 'Soft link', 'Inode próprio; aponta para o nome; quebra se o original sumir.'],
    ['tp', 'PCB', 'Bloco de Controle de Processo: contexto de HW + SW + espaço de endereçamento. Fica na RAM.'], ['tp', 'PC × IR', 'PC = próxima instrução; IR = instrução atual.'],
    ['tp', 'MAR × MBR (registradores)', 'MAR = endereço; MBR = dado em trânsito.'], ['tp', 'Wait → ?', 'Sempre para Ready (nunca direto para Running).'],
    ['tp', 'Load average', 'Média de 1, 5 e 15 min; divida pelo nº de CPUs (>1 = saturado).'], ['tp', 'Paginação × segmentação', 'Páginas de tamanho fixo (4 KB) × segmentos de tamanho variável.'],
    ['tp', '32 bits com páginas de 4 KB', '20 bits de página + 12 bits de offset.']
  ];

  /* gerador de questões infinitas */
  function genQ() {
    const kind = Math.floor(Math.random() * 6);
    const d2s = d => (d & 4 ? 'r' : '-') + (d & 2 ? 'w' : '-') + (d & 1 ? 'x' : '-');
    const rndOct = () => [Math.floor(Math.random() * 8), Math.floor(Math.random() * 8), Math.floor(Math.random() * 8)];
    const near = (o) => { const c = o.slice(); const i = Math.floor(Math.random() * 3); c[i] = (c[i] + 1 + Math.floor(Math.random() * 6)) % 8; return c; };
    if (kind === 0) {
      const o = rndOct(); const s = o.map(d2s).join('');
      const opts = [o, near(o), near(o), o.slice().reverse()].map(x => x.join(''));
      return uniq({ t: 't7', q: `Qual o octal de <code>${s}</code>?`, o: opts, a: 0, e: `${o.map(d => `${d2s(d)} = ${d}`).join(' · ')}` });
    }
    if (kind === 1) {
      const o = rndOct(); const s = o.map(d2s).join('');
      const opts = [o, near(o), near(o), near(o)].map(x => x.map(d2s).join(''));
      return uniq({ t: 't7', q: `<code>chmod ${o.join('')} arq</code> deixa o arquivo como:`, o: opts, a: 0, e: `${o.join('')} → ${s}` });
    }
    if (kind === 2) {
      const o = rndOct(); const cls = Math.floor(Math.random() * 3), nm = ['o dono', 'o grupo', 'os outros'][cls];
      const d = o[cls]; const can = [d & 4 ? 'ler' : null, d & 2 ? 'escrever' : null, d & 1 ? 'executar' : null].filter(Boolean).join(', ') || 'nada';
      const all = ['ler', 'ler, escrever', 'ler, executar', 'ler, escrever, executar', 'escrever', 'executar', 'escrever, executar', 'nada'];
      const opts = [can].concat(shuffle(all.filter(x => x !== can)).slice(0, 3));
      return { t: 't7', q: `Arquivo <code>-${o.map(d2s).join('')}</code>: o que ${nm} pode fazer?`, o: opts, a: 0, e: `O trio de ${nm} é ${d2s(d)} = ${d}.` };
    }
    if (kind === 3) {
      const cpus = [1, 2, 4, 8][Math.floor(Math.random() * 4)];
      const la = +(Math.random() * cpus * 1.8).toFixed(2), per = la / cpus;
      const right = per < 1 ? `${per.toFixed(2)} por CPU: uso satisfatório` : `${per.toFixed(2)} por CPU: saturação`;
      const wrong1 = per < 1 ? `${per.toFixed(2)} por CPU: saturação` : `${per.toFixed(2)} por CPU: uso satisfatório`;
      return uniq({ t: 'tp', q: `Load average de 1 min = <b>${la}</b> numa máquina com <b>${cpus}</b> CPU(s). Interpretação:`, o: [right, wrong1, `${la.toFixed(2)} por CPU: saturação`, `${(la * cpus).toFixed(2)} por CPU: uso satisfatório`], a: 0, e: `${la} ÷ ${cpus} = ${per.toFixed(2)}. Abaixo de 1 = satisfatório; acima de 1 = saturado.` });
    }
    if (kind === 4) {
      const c = [1, 2, 4, 8, 16, 32][Math.floor(Math.random() * 6)];
      const f = v => v >= 1024 ? (v / 1024) + ' GB' : v + ' MB';
      const right = 64 * c;
      return uniq({ t: 't9', q: `FAT16 com cluster de <b>${c} KB</b>: tamanho máximo da partição?`, o: [f(right), f(right * 2), f(right / 2), f(32 * c)], a: 0, e: `2¹⁶ = 65.536 clusters × ${c} KB = ${f(right)}.` });
    }
    const p = [1024, 2048, 4096, 8192, 16384][Math.floor(Math.random() * 5)], bits = Math.log2(p);
    return uniq({ t: 'tp', q: `Endereço virtual de 32 bits com páginas de <b>${p / 1024} KB</b>: quantos bits de offset?`, o: [bits, 32 - bits, bits + 1, bits - 2].map(String), a: 0, e: `${p} = 2^${bits} → ${bits} bits de offset e ${32 - bits} de nº de página.` });
  }
  function uniq(q) { // remove opções repetidas
    const seen = new Set(); const o = []; let a = 0;
    q.o.forEach((x, i) => { if (!seen.has(x)) { if (i === q.a) a = o.length; seen.add(x); o.push(x); } });
    while (o.length < 3) o.push('nenhuma das anteriores');
    return Object.assign({}, q, { o, a });
  }

  SISOP.page({
    id: 'atividades', num: '?', short: 'Atividades', title: 'Atividades', color: 'var(--tq)',
    render() {
      const n = t => QUIZ.filter(q => q.t === t).length;
      return `
      <span class="kicker">Hora de treinar</span>
      <h1>Atividades</h1>
      <p class="lead">${QUIZ.length} questões de múltipla escolha dos tópicos 7, 8, 9 e Processos, no estilo da prova. As respostas ficam escondidas até você pedir.</p>
      <div class="widget" style="margin-top:2em"><span class="widget-title">escolha_o_modo</span>
        <div class="row" id="q-modes">
          <button class="btn" data-mode="treino" aria-pressed="true">Treino (1 por vez)</button>
          <button class="btn" data-mode="simulado" aria-pressed="false">Simulado (nota no fim)</button>
          <button class="btn" data-mode="lista" aria-pressed="false">Lista com respostas ocultas</button>
          <button class="btn" data-mode="erros" aria-pressed="false">Revisar meus erros</button>
          <button class="btn" data-mode="gerador" aria-pressed="false">Gerador infinito (contas)</button>
          <button class="btn" data-mode="flash" aria-pressed="false">Flashcards</button>
        </div>
        <p class="widget-help" style="margin:12px 0 6px">Tópicos:</p>
        <div class="chips" id="q-topics">${Object.entries(TOP).map(([k, [nm, c]]) => `<button class="chip" data-t="${k}" aria-pressed="true" style="--c:${c}">${nm} (${n(k)})</button>`).join('')}</div>
        <div class="row" id="q-stats" style="margin-top:12px;font-size:.85rem;color:var(--ink-soft)"></div>
      </div>
      <div id="q-area"></div>`;
    },
    after(root) {
      let mode = 'treino';
      let topics = new Set(Object.keys(TOP));
      const stats = store.get('qstats', {});
      const area = $('#q-area', root);
      const save = () => store.set('qstats', stats);
      const pool = () => QUIZ.map((q, i) => Object.assign({ id: i }, q)).filter(q => topics.has(q.t));

      function renderStats() {
        const ids = Object.keys(stats);
        const ok = ids.filter(i => stats[i].last).length;
        const byT = Object.keys(TOP).map(t => {
          const qs = QUIZ.map((q, i) => [q, i]).filter(([q]) => q.t === t);
          const done = qs.filter(([, i]) => stats[i]); const right = done.filter(([, i]) => stats[i].last);
          return `<span>${TOP[t][0]}: <b>${right.length}/${qs.length}</b></span>`;
        }).join(' · ');
        $('#q-stats', root).innerHTML = ids.length ? `Acertando agora: <b>${ok}</b> de ${QUIZ.length} &nbsp;|&nbsp; ${byT} <button class="btn sm" id="q-clear" style="margin-left:auto">Zerar histórico</button>` : 'Seu histórico de acertos aparece aqui.';
        const c = $('#q-clear', root); if (c) c.onclick = () => { if (confirm('Apagar o histórico de acertos e erros?')) { Object.keys(stats).forEach(k => delete stats[k]); save(); renderStats(); toast('Histórico zerado'); } };
      }

      function questionCard(q, idx, total, onAnswer, opts = {}) {
        const order = shuffle(q.o.map((t, i) => i));
        const el = document.createElement('div');
        el.className = 'widget';
        el.innerHTML = `<span class="widget-title" style="background:${TOP[q.t][1]}">${TOP[q.t][0]}</span>
          ${total ? `<div class="qmeta"><span>Questão ${idx + 1} de ${total}</span><span>${opts.right !== undefined ? `acertos: ${opts.right}` : ''}</span></div><div class="qbar"><i style="width:${(idx) / total * 100}%"></i></div>` : ''}
          <p class="quiz-q">${q.q}</p>
          <div class="quiz-opts">${order.map((oi, k) => `<button class="quiz-opt" data-oi="${oi}"><span class="L">${L[k]})</span><span>${esc(String(q.o[oi])).replace(/&lt;(\/?)(code|b)&gt;/g, '<$1$2>')}</span></button>`).join('')}</div>
          <div class="error-msg" style="margin-top:8px"></div>
          <div class="row" style="margin-top:12px">
            ${opts.noReveal ? '' : '<button class="btn primary" data-act="confirm">Confirmar resposta</button><button class="btn" data-act="peek">Só mostrar a resposta</button>'}
            ${opts.nextLabel ? `<button class="btn" data-act="next" style="${opts.noReveal ? '' : 'display:none'}">${opts.nextLabel}</button>` : ''}
          </div>
          <div class="reveal-box"></div>`;
        let sel = null, done = false;
        el.addEventListener('click', e => {
          const o = e.target.closest('.quiz-opt');
          if (o && !done) {
            sel = +o.dataset.oi; $$('.quiz-opt', el).forEach(x => x.classList.toggle('sel', x === o));
            $('.error-msg', el).textContent = '';
            if (opts.noReveal) onAnswer(sel === q.a, sel);
          }
          const a = e.target.closest('[data-act]'); if (!a) return;
          if (a.dataset.act === 'confirm') {
            if (sel === null) { $('.error-msg', el).textContent = 'Escolha uma alternativa primeiro (ou clique em "Só mostrar a resposta").'; return; }
            reveal(true);
          }
          if (a.dataset.act === 'peek') reveal(false);
          if (a.dataset.act === 'next') onAnswer(null, null, true);
        });
        function reveal(answered) {
          done = true;
          $$('.quiz-opt', el).forEach(x => {
            x.disabled = true; const oi = +x.dataset.oi;
            if (oi === q.a) x.classList.add('right');
            else if (answered && oi === sel) x.classList.add('wrong');
          });
          const ok = answered && sel === q.a;
          const rightL = L[order.indexOf(q.a)];
          $('.reveal-box', el).innerHTML = `<div class="quiz-exp ${answered && !ok ? 'bad' : ''}"><b>${!answered ? `Resposta: ${rightL}` : ok ? 'Acertou!' : `Errou — a certa é a ${rightL}.`}</b> ${q.e}</div>`;
          $$('[data-act="confirm"],[data-act="peek"]', el).forEach(x => x.style.display = 'none');
          const nx = $('[data-act="next"]', el); if (nx) { nx.style.display = ''; nx.classList.add('primary'); nx.focus({ preventScroll: true }); }
          onAnswer(answered ? ok : null, sel);
        }
        return el;
      }

      function record(q, ok) {
        if (ok === null || q.id === undefined) return;
        const s = stats[q.id] || { ok: 0, bad: 0 }; ok ? s.ok++ : s.bad++; s.last = ok; stats[q.id] = s; save(); renderStats();
      }

      /* ---- modos ---- */
      function treino(list, label) {
        let qs = shuffle(list), i = 0, right = 0;
        if (!qs.length) { area.innerHTML = `<p class="pen" style="font-size:1.2rem">${label || 'Nenhuma questão nesse filtro.'}</p>`; return; }
        function show() {
          area.innerHTML = '';
          if (i >= qs.length) {
            area.innerHTML = `<div class="widget"><span class="widget-title">fim_da_rodada</span><p class="score-big">${right}/${qs.length}</p><p>Acertos nesta rodada. ${right / qs.length >= .9 ? 'Nível de prova: excelente!' : 'Faça de novo os erros no modo "Revisar meus erros".'}</p><button class="btn primary" id="again">Mais uma rodada</button></div>`;
            $('#again', area).onclick = () => start(); return;
          }
          const q = qs[i];
          area.appendChild(questionCard(q, i, qs.length, (ok, sel, next) => {
            if (next) { i++; show(); area.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
            if (ok) right++; record(q, ok);
          }, { nextLabel: 'Próxima →', right }));
        }
        show();
      }

      function simulado() {
        area.innerHTML = `<div class="widget"><span class="widget-title">config_simulado</span><p>Quantas questões? As respostas só aparecem no final, como na prova.</p>
          <div class="row">${[10, 20, 30].map(n => `<button class="btn" data-n="${n}">${n} questões</button>`).join('')}</div></div>`;
        area.onclick = e => {
          const b = e.target.closest('[data-n]'); if (!b) return; area.onclick = null;
          const qs = shuffle(pool()).slice(0, +b.dataset.n); const ans = {}; let i = 0;
          const t0 = Date.now();
          function show() {
            area.innerHTML = '';
            if (i >= qs.length) return finish();
            const q = qs[i];
            const card = questionCard(q, i, qs.length, (ok, sel, next) => {
              if (next) { if (ans[i] === undefined) { $('.error-msg', card).textContent = 'Escolha uma alternativa (no simulado não dá para pular).'; return; } i++; show(); return; }
              ans[i] = sel;
            }, { noReveal: true, nextLabel: i === qs.length - 1 ? 'Entregar simulado' : 'Próxima →' });
            area.appendChild(card);
          }
          function finish() {
            let right = 0; qs.forEach((q, k) => { const ok = ans[k] === q.a; if (ok) right++; record(q, ok); });
            const pct = right / qs.length, nota = pct * 7, min = Math.round((Date.now() - t0) / 60000);
            const need = Math.max(0, 9.4 - store.get('ativ', 2.5));
            area.innerHTML = `<div class="widget"><span class="widget-title">resultado</span>
              <div class="row" style="gap:28px"><div><p style="margin:0">Acertos</p><p class="score-big">${right}/${qs.length}</p></div>
              <div><p style="margin:0">Nota estimada (de 7)</p><p class="score-big" style="color:${nota >= need ? 'var(--ok)' : 'var(--bad)'}">${nota.toFixed(1).replace('.', ',')}</p></div>
              <div><p style="margin:0">Tempo</p><p class="score-big">${min}<small style="font-size:1rem"> min</small></p></div></div>
              <p>${nota >= need ? `Passou da meta de ${need.toFixed(1).replace('.', ',')} (calculada na página inicial)! Continue treinando para garantir.` : `Sua meta é ${need.toFixed(1).replace('.', ',')}. Revise abaixo e depois use "Revisar meus erros".`}</p>
              <button class="btn primary" id="again">Novo simulado</button></div>
              <h3>Correção <span class="pen" style="font-size:.9rem">(clique na resposta borrada para ver)</span></h3>
              ${qs.map((q, k) => { const ok = ans[k] === q.a; return `<div class="callout ${ok ? 'tip' : 'warn'}"><b>${k + 1}.</b> ${q.q}<br><span style="font-size:.92em">Você marcou: ${esc(String(q.o[ans[k]]))} ${ok ? '✔' : '✘'}</span><br><span class="spoiler" title="clique para revelar">Certa: <b>${esc(String(q.o[q.a]))}</b> — ${q.e}</span></div>`; }).join('')}`;
            $('#again', area).onclick = simulado;
            $$('.spoiler', area).forEach(s => s.onclick = () => s.classList.add('shown'));
          }
          show();
        };
      }

      function lista() {
        const qs = pool();
        area.innerHTML = `<div class="row" style="margin:1em 0"><button class="btn" id="l-all">Revelar todas</button><button class="btn" id="l-hide">Esconder todas</button><span class="pen">Responda no papel e depois clique para conferir.</span></div>` +
          Object.keys(TOP).filter(t => topics.has(t)).map(t => `<h2 style="margin-top:1.2em">${TOP[t][0]}</h2><ol style="padding-left:1.4em">` + qs.filter(q => q.t === t).map(q => `<li style="margin-bottom:1.1em"><div>${q.q}</div>
            <div style="font-size:.95em;margin:.3em 0">${q.o.map((o, k) => `<div>${L[k]}) ${esc(String(o))}</div>`).join('')}</div>
            <div class="spoiler" title="clique para revelar"><span class="pen">Resposta: ${L[q.a]}</span> — ${q.e}</div></li>`).join('') + '</ol>').join('');
        $$('.spoiler', area).forEach(s => s.onclick = () => s.classList.toggle('shown'));
        $('#l-all', area).onclick = () => $$('.spoiler', area).forEach(s => s.classList.add('shown'));
        $('#l-hide', area).onclick = () => $$('.spoiler', area).forEach(s => s.classList.remove('shown'));
      }

      function gerador() {
        let right = 0, n = 0;
        function show() {
          area.innerHTML = '';
          const q = genQ();
          area.appendChild(questionCard(q, 0, 0, (ok, sel, next) => { if (next) return show(); if (ok !== null) { n++; if (ok) right++; } }, { nextLabel: 'Gerar outra →' }));
          area.insertAdjacentHTML('afterbegin', `<p class="pen">Questões geradas na hora (chmod, leitura de rwx, load average, FAT16, paginação). Placar: ${right}/${n}</p>`);
        }
        show();
      }

      function flash() {
        let cards = shuffle(FLASH.filter(c => topics.has(c[0]))), i = 0;
        if (!cards.length) { area.innerHTML = '<p class="pen">Selecione pelo menos um tópico.</p>'; return; }
        area.innerHTML = `<div class="flash-wrap" style="margin-top:1.5em"><div class="flash" id="fl"><div class="face front"></div><div class="face back"></div></div></div>
          <p style="text-align:center" class="widget-help">Clique no cartão para virar · <span id="fl-n"></span></p>
          <div class="row" style="justify-content:center"><button class="btn" id="fl-prev">← Anterior</button><button class="btn primary" id="fl-next">Próximo →</button></div>`;
        const fl = $('#fl', area);
        function show() {
          fl.classList.remove('flipped');
          const c = cards[i];
          setTimeout(() => {
            $('.front', fl).innerHTML = `<span class="tag">${TOP[c[0]][0]}</span>${c[1]}`;
            $('.back', fl).innerHTML = `<span class="tag">${TOP[c[0]][0]}</span>${c[2]}`;
          }, fl.classList.contains('flipped') ? 300 : 0);
          $('#fl-n', area).textContent = `${i + 1} de ${cards.length}`;
        }
        fl.onclick = () => fl.classList.toggle('flipped');
        $('#fl-next', area).onclick = () => { i = (i + 1) % cards.length; show(); };
        $('#fl-prev', area).onclick = () => { i = (i - 1 + cards.length) % cards.length; show(); };
        show();
      }

      function start() {
        area.onclick = null;
        if (mode === 'treino') treino(pool());
        else if (mode === 'simulado') simulado();
        else if (mode === 'lista') lista();
        else if (mode === 'erros') treino(pool().filter(q => stats[q.id] && stats[q.id].last === false), 'Nenhum erro registrado nesse filtro. Faça o treino ou um simulado primeiro!');
        else if (mode === 'gerador') gerador();
        else flash();
      }

      $('#q-modes', root).addEventListener('click', e => {
        const b = e.target.closest('[data-mode]'); if (!b) return;
        mode = b.dataset.mode; $$('[data-mode]', root).forEach(x => x.setAttribute('aria-pressed', x === b)); start();
      });
      $('#q-topics', root).addEventListener('click', e => {
        const c = e.target.closest('[data-t]'); if (!c) return;
        const on = c.getAttribute('aria-pressed') === 'true';
        if (on && topics.size === 1) { toast('Deixe pelo menos um tópico ligado'); return; }
        c.setAttribute('aria-pressed', !on); on ? topics.delete(c.dataset.t) : topics.add(c.dataset.t); start();
      });
      renderStats(); start();
    }
  });
})();
