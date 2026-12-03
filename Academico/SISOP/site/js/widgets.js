/* Widgets interativos. Cada um recebe (el, body). */
(function () {
  const { widget, store, esc, toast, $, $$ } = SISOP;
  const fmt = (n, d = 1) => Number(n).toLocaleString('pt-BR', { maximumFractionDigits: d, minimumFractionDigits: 0 });

  function bytesHuman(b) {
    const u = ['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
    let i = 0; while (b >= 1000 && i < u.length - 1) { b /= 1000; i++; }
    return fmt(b, b < 10 ? 2 : 1) + ' ' + u[i];
  }
  function binHuman(b) {
    const u = ['B', 'KiB', 'MiB', 'GiB', 'TiB', 'PiB', 'EiB', 'ZiB', 'YiB'];
    let i = 0; while (b >= 1024 && i < u.length - 1) { b /= 1024; i++; }
    return fmt(b, b < 10 ? 2 : 1) + ' ' + u[i];
  }
  SISOP.util = { fmt, bytesHuman, binHuman };

  /* ---------------- Arte do topo (home) ---------------- */
  SISOP.heroArt = function (el) {
    el.innerHTML = `
    <svg viewBox="0 0 320 260" width="100%" height="100%" style="overflow:visible">
      <g transform="translate(150 130)">
        <rect x="-118" y="-92" width="236" height="184" rx="18" fill="var(--card)" stroke="var(--ink)" stroke-width="2.5"/>
        <g style="transform-origin:-20px 0; animation: spin 3.2s linear infinite">
          <circle cx="-20" cy="0" r="74" fill="color-mix(in srgb, var(--t9) 18%, var(--card))" stroke="var(--ink)" stroke-width="2"/>
          <circle cx="-20" cy="0" r="56" fill="none" stroke="var(--ink-faint)" stroke-dasharray="4 5"/>
          <circle cx="-20" cy="0" r="38" fill="none" stroke="var(--ink-faint)" stroke-dasharray="4 5"/>
          <path d="M-20 0 L-20 -74 A74 74 0 0 1 32 -52 Z" fill="var(--hl)" stroke="var(--red-pen)" stroke-width="1.5"/>
          <circle cx="-20" cy="0" r="12" fill="var(--sheet)" stroke="var(--ink)" stroke-width="2"/>
        </g>
        <g style="transform-origin:88px 66px; animation: seek 2.6s ease-in-out infinite alternate">
          <path d="M88 66 L20 -10" stroke="var(--ink)" stroke-width="7" stroke-linecap="round"/>
          <rect x="12" y="-18" width="16" height="12" rx="3" fill="var(--red-pen)"/>
          <circle cx="88" cy="66" r="11" fill="var(--sheet)" stroke="var(--ink)" stroke-width="2.5"/>
        </g>
      </g>
      <g transform="translate(206 8) rotate(6)">
        <rect width="118" height="62" rx="6" fill="var(--term-bg)" stroke="var(--ink)" stroke-width="2"/>
        <text x="10" y="24" font-family="JetBrains Mono" font-size="12" fill="var(--term-ink)">$ ls -i</text>
        <text x="10" y="44" font-family="JetBrains Mono" font-size="12" fill="var(--term-ink)">7615420 nota</text>
        <rect x="104" y="35" width="7" height="12" fill="var(--term-ink)"><animate attributeName="opacity" values="1;0;1" dur="1s" repeatCount="indefinite"/></rect>
      </g>
      <text x="8" y="252" font-family="Kalam" font-size="17" fill="var(--red-pen)" transform="rotate(-3 8 252)">trilha, setor, bloco… tudo junto!</text>
    </svg>
    <style>@keyframes spin{to{transform:rotate(360deg)}}@keyframes seek{from{transform:rotate(-6deg)}to{transform:rotate(14deg)}}</style>`;
  };

  /* ---------------- Calculadora de nota ---------------- */
  widget('grade', (el, b) => {
    b.innerHTML = `
      <label for="g-at">Nota da atividade (de 0 a 3): <b id="g-atv">2,5</b></label>
      <input type="range" id="g-at" min="0" max="3" step="0.1" value="${store.get('ativ', 2.5)}">
      <div class="grade-out" style="margin-top:12px">
        <div class="card" style="--c:var(--th);flex:1;min-width:160px"><p>Precisa na prova (de 7)</p><div class="big" id="g-need">6,9</div></div>
        <div class="card" style="--c:var(--t9);flex:1;min-width:160px"><p>Acertos necessários</p><div class="big" id="g-pct">99%</div></div>
      </div>
      <p id="g-msg" style="margin-top:12px"></p>`;
    const r = $('#g-at', b);
    function upd() {
      const a = +r.value; store.set('ativ', a);
      $('#g-atv', b).textContent = fmt(a, 1);
      const need = Math.max(0, +(9.4 - a).toFixed(2));
      const pct = need / 7 * 100;
      $('#g-need', b).textContent = need > 7 ? '> 7' : fmt(need, 1);
      $('#g-pct', b).textContent = need > 7 ? '—' : Math.ceil(pct) + '%';
      let msg;
      if (need > 7) msg = `<span class="pen">Com ${fmt(a, 1)} na atividade, nem 7 na prova fecha a conta (faltaria ${fmt(need - 7, 1)}). Você precisa de pelo menos <b>2,4</b> na atividade.</span> Vale perguntar ao professor se há recuperação ou trabalho extra.`;
      else if (pct >= 90) msg = `Meta: acertar <b>${Math.ceil(pct)}%</b> da prova. É alto, mas é exatamente para isso que existem as ${'<a href="#/atividades">questões</a>'}. Faça o simulado até passar de ${Math.ceil(pct)}%.`;
      else msg = `Meta: acertar <b>${Math.ceil(pct)}%</b> da prova. Bem possível: domine as fichas TL;DR e treine as questões.`;
      $('#g-msg', b).innerHTML = msg;
    }
    r.addEventListener('input', upd); upd();
  });

  /* ---------------- Plano de estudo ---------------- */
  widget('plan', (el, b) => {
    const plan = [
      ['Dia 1', 'Permissões', ['T7: UID/GID e os 3 arquivos (passwd, group, shadow)', 'T7: comandos de conta + sudo × su', 'T7: ler ls -l + chmod (treine na calculadora!)', 'Questões do tópico 7']],
      ['Dia 2', 'Discos', ['T8: memórias + HD 3D + blocos', 'T8: /dev, nomes, df/lsblk/mount', 'T8: MBR (decodifique as 4 entradas) + UEFI/GPT', 'Questões do tópico 8']],
      ['Dia 3', 'Filesystems I', ['T9: VFS, Ext, inode', 'T9: MACtime + fragmentação', 'T9: alocações (brinque no simulador)', 'Questões do tópico 9 (1ª metade)']],
      ['Dia 4', 'FS II + Proc.', ['T9: FAT, journaling, NTFS/Ext', 'T9: hard × soft link no terminal', 'Processos: o que é, PCB, registradores', 'Questões do tópico 9']],
      ['Dia 5', 'Processos', ['Processos: memória + estados', 'Processos: load average + swap', 'Processos: paginação × segmentação', 'Questões de Processos']],
      ['Véspera', 'Revisão', ['Folha de cola em voz alta (2×)', 'Simulado completo (30 questões)', 'Refazer só as que errou', 'Dormir cedo (sério, memória consolida no sono)']]
    ];
    const done = store.get('plan', {});
    b.innerHTML = plan.map(([d, sub, items], i) => `
      <div class="plan-day"><div class="d">${d}<small>${sub}</small></div>
      <ul>${items.map((t, j) => `<li><input type="checkbox" id="pl-${i}-${j}" ${done[i + '-' + j] ? 'checked' : ''}><label for="pl-${i}-${j}">${t} <span class="pen" style="font-size:.85em">· 25 min</span></label></li>`).join('')}</ul></div>`).join('');
    b.addEventListener('change', e => {
      if (!e.target.id.startsWith('pl-')) return;
      const k = e.target.id.slice(3); done[k] = e.target.checked; store.set('plan', done);
      if (e.target.checked) toast('Boa! Mais um bloco feito.');
    });
  });

  /* ---------------- Anatomia de linhas ---------------- */
  const ANAT = {
    passwd: {
      segs: [
        ['tux', 'Login (nome do usuário)', 'O apelido que você digita para entrar.', 'var(--t7)'],
        ['x', 'Senha', 'O <b>x</b> diz: "a senha (hash) está no /etc/shadow", não aqui.', 'var(--red-pen)'],
        ['1000', 'UID', 'Número do usuário. 1000+ = usuário comum.', 'var(--t9)'],
        ['1000', 'GID', 'Número do <b>grupo primário</b>.', 'var(--t8)'],
        [',,,', 'Informações (GECOS)', 'Nome completo, sala, telefone… (o que o adduser pergunta). Aqui está vazio.', 'var(--tp)'],
        ['/home/tux', 'Diretório home', 'Pasta pessoal, criada copiando o /etc/skel.', 'var(--th)'],
        ['/bin/bash', 'Shell', 'Programa aberto quando o usuário faz login.', 'var(--tq)']
      ], sep: ':'
    },
    shadow: {
      segs: [
        ['tux', 'Login', 'De quem é essa senha.', 'var(--t7)'],
        ['$1$', '$id$ = algoritmo', '<b>$1$ = MD5</b>. ($2a$ Blowfish, $5$ SHA-256, $6$ SHA-512.)', 'var(--red-pen)', ''],
        ['30RS7b2w$', 'Salt', 'Valor aleatório misturado à senha. Faz senhas iguais terem hashes diferentes e atrapalha rainbow tables.', 'var(--t8)', ''],
        ['AU/cwF0nFy0oiWMF8t540.', 'Hash', 'O resultado irreversível. Esse aqui é o hash da senha "123" (exemplo do slide).', 'var(--t9)'],
        ['12853', 'Última troca', 'Dia da última troca de senha, contado em <b>dias desde 01/01/1970</b>.', 'var(--tp)'],
        ['0', 'Mínimo', 'Dias mínimos antes de poder trocar de novo.', 'var(--th)'],
        ['99999', 'Máximo', 'Dias máximos de validade da senha (99999 = praticamente nunca expira).', 'var(--tq)'],
        ['7', 'Aviso', 'Avisa 7 dias antes de expirar.', 'var(--t7)'],
        ['', 'Inatividade', '(vazio) Dias de tolerância depois de expirar.', 'var(--ink-faint)'],
        ['', 'Expiração', '(vazio) Data em que a conta expira.', 'var(--ink-faint)'],
        ['', 'Reservado', '(vazio)', 'var(--ink-faint)']
      ], sep: ':'
    },
    sudoers: {
      segs: [
        ['john', 'Usuário', 'Quem recebe a permissão. Com <b>%</b> na frente seria um grupo (ex.: %sudo).', 'var(--t7)', ' '],
        ['ALL', 'Hosts', 'Em quais máquinas vale (nomes, IPs…). ALL = todas.', 'var(--t8)', '=('],
        ['ALL', 'Como qual usuário', 'Pode executar como qualquer usuário: <code>sudo -u &lt;user&gt;</code>.', 'var(--t9)', ':'],
        ['ALL', 'Como qual grupo', 'Pode executar como qualquer grupo: <code>sudo -g &lt;group&gt;</code>.', 'var(--tp)', ') '],
        ['NOPASSWD:', 'Sem senha', 'Comandos à direita disso rodam <b>sem pedir senha</b>. À esquerda continuam pedindo.', 'var(--red-pen)', ''],
        ['ALL', 'Comandos', 'Todos os comandos. Poderia ser uma lista: <code>/bin/ls, /usr/bin/apt</code>. Com <b>!</b> exclui: <code>!/usr/bin/passwd</code>.', 'var(--tq)', '']
      ]
    }
  };
  widget('anatomy', (el, b) => {
    const k = el.dataset.kind, A = ANAT[k];
    b.innerHTML = `<div class="anatomy">${A.segs.map((s, i) => {
      const sep = s[4] !== undefined ? s[4] : (i < A.segs.length - 1 ? A.sep : '');
      const txt = s[0] === '' ? '&nbsp;&nbsp;' : esc(s[0]);
      return `<span data-i="${i}" style="--seg:${s[3]}">${txt}</span>${sep ? `<span class="sep">${esc(sep)}</span>` : ''}`;
    }).join('')}</div><div class="anat-info">Passe o mouse ou toque em uma parte da linha.</div>`;
    const info = $('.anat-info', b);
    function show(i) {
      $$('[data-i]', b).forEach(s => s.classList.toggle('sel', s.dataset.i == i));
      const s = A.segs[i]; info.innerHTML = `<b style="color:${s[3]}">${s[1]}</b> — ${s[2]}`;
    }
    $$('[data-i]', b).forEach(s => { s.addEventListener('mouseenter', () => show(s.dataset.i)); s.addEventListener('click', () => show(s.dataset.i)); });
  });

  /* ---------------- SHA-256 (fallback sem crypto.subtle) ---------------- */
  function sha256(ascii) {
    function rr(v, a) { return (v >>> a) | (v << (32 - a)); }
    const mp = Math.pow, maxWord = mp(2, 32);
    let result = '', words = [], asciiBitLength = ascii.length * 8;
    let hash = [], k = [], primeCounter = 0; const isComposite = {};
    for (let candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
        hash[primeCounter] = (mp(candidate, .5) * maxWord) | 0;
        k[primeCounter++] = (mp(candidate, 1 / 3) * maxWord) | 0;
      }
    }
    hash = hash.slice(0, 8);
    ascii += '\x80';
    while (ascii.length % 64 - 56) ascii += '\x00';
    for (let i = 0; i < ascii.length; i++) {
      const j = ascii.charCodeAt(i);
      words[i >> 2] |= j << ((3 - i) % 4) * 8;
    }
    words[words.length] = ((asciiBitLength / maxWord) | 0);
    words[words.length] = (asciiBitLength);
    for (let j = 0; j < words.length;) {
      const w = words.slice(j, j += 16), oldHash = hash;
      hash = hash.slice(0, 8);
      for (let i = 0; i < 64; i++) {
        const w15 = w[i - 15], w2 = w[i - 2];
        const a = hash[0], e = hash[4];
        const temp1 = hash[7] + (rr(e, 6) ^ rr(e, 11) ^ rr(e, 25)) + ((e & hash[5]) ^ ((~e) & hash[6])) + k[i] +
          (w[i] = (i < 16) ? w[i] : (w[i - 16] + (rr(w15, 7) ^ rr(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (rr(w2, 17) ^ rr(w2, 19) ^ (w2 >>> 10))) | 0);
        const temp2 = (rr(a, 2) ^ rr(a, 13) ^ rr(a, 22)) + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash = [(temp1 + temp2) | 0].concat(hash);
        hash[4] = (hash[4] + temp1) | 0;
      }
      for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }
    for (let i = 0; i < 8; i++) for (let j = 3; j + 1; j--) {
      const bb = (hash[i] >> (j * 8)) & 255; result += ((bb < 16) ? 0 : '') + bb.toString(16);
    }
    return result;
  }
  const utf8 = s => unescape(encodeURIComponent(s));

  widget('hash', (el, b) => {
    b.innerHTML = `
      <div class="row"><label style="min-width:60px">Senha</label><input type="text" class="mono" id="h-pw" value="123" style="flex:1;min-width:140px" autocomplete="off"></div>
      <div class="row" style="margin-top:8px"><label style="min-width:60px">Salt</label><input type="text" class="mono" id="h-salt" value="30RS7b2w" style="flex:1;min-width:140px" autocomplete="off"><button class="btn sm" id="h-rand">Sortear salt</button></div>
      <div class="out" id="h-out" style="word-break:break-all"></div>
      <p class="widget-help" id="h-diff" style="margin-top:8px"></p>
      <p class="widget-help">Demonstração com SHA-256 (o mesmo do <code>$5$</code>). O Linux de verdade aplica milhares de rodadas, mas a ideia é a mesma.</p>`;
    let prev = null;
    function upd() {
      const pw = $('#h-pw', b).value, salt = $('#h-salt', b).value;
      const h = sha256(utf8(salt + pw));
      let diff = 0, html = '';
      for (let i = 0; i < h.length; i++) {
        const ch = prev && prev[i] !== h[i];
        if (ch) diff++;
        html += ch ? `<span style="background:var(--hl)">${h[i]}</span>` : h[i];
      }
      $('#h-out', b).innerHTML = `<span style="color:var(--red-pen)">$5$</span><span style="color:var(--t8)">${esc(salt)}</span>$${html}`;
      $('#h-diff', b).innerHTML = prev ? `Mudaram <b>${diff} de 64</b> caracteres em relação ao anterior (destacados).` : 'Mude uma letra da senha ou do salt.';
      prev = h;
    }
    $('#h-pw', b).addEventListener('input', upd);
    $('#h-salt', b).addEventListener('input', upd);
    $('#h-rand', b).addEventListener('click', () => {
      const c = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789./';
      $('#h-salt', b).value = Array.from({ length: 8 }, () => c[Math.floor(Math.random() * c.length)]).join(''); upd();
    });
    upd();
  });

  /* ---------------- Decodificador de permissões ---------------- */
  widget('permdecode', (el, b) => {
    const ex = ['-rw-r--r--', 'drwxr-xr-x', '-rwxr-x---', 'lrwxrwxrwx', '-rw-r-----', 'drwx------', 'crw-rw----', 'brw-rw----'];
    b.innerHTML = `<div class="row"><input type="text" class="mono" id="pd-in" value="drwxr-x---" maxlength="10" style="width:170px;font-size:1.1rem" autocomplete="off" aria-label="Permissões">
      ${ex.map(e => `<button class="btn sm mono" data-ex="${e}">${e}</button>`).join('')}</div>
      <div class="error-msg" id="pd-err"></div><div id="pd-out"></div>`;
    const types = { '-': 'arquivo regular', d: 'diretório', l: 'link simbólico', c: 'dispositivo de caractere (tópico 8)', b: 'dispositivo de bloco (tópico 8)' };
    function upd() {
      const v = $('#pd-in', b).value.trim();
      if (!/^[-dlcb]([r-][w-][x-]){3}$/.test(v)) {
        $('#pd-err', b).textContent = 'Use 10 caracteres: tipo (- d l c b) + 3 trios de r/w/x ou -';
        return;
      }
      $('#pd-err', b).textContent = '';
      const isDir = v[0] === 'd';
      const cls = [['dono (u)', 'var(--t7)'], ['grupo (g)', 'var(--t8)'], ['outros (o)', 'var(--t9)']];
      let oct = '';
      const rows = cls.map(([n, c], i) => {
        const t = v.substr(1 + i * 3, 3);
        const val = (t[0] === 'r' ? 4 : 0) + (t[1] === 'w' ? 2 : 0) + (t[2] === 'x' ? 1 : 0);
        oct += val;
        const can = [];
        if (t[0] === 'r') can.push(isDir ? 'listar o conteúdo' : 'ler');
        if (t[1] === 'w') can.push(isDir ? 'criar/apagar/renomear dentro' : 'alterar');
        if (t[2] === 'x') can.push(isDir ? 'entrar (cd)' : 'executar');
        return `<tr><td style="color:${c};font-weight:700">${n}</td><td class="mono">${t}</td><td class="mono">${val}</td><td>${can.length ? can.join(', ') : '<i>nada</i>'}</td></tr>`;
      }).join('');
      $('#pd-out', b).innerHTML = `<p style="margin:.6em 0 .3em">Tipo: <b>${types[v[0]]}</b> · octal: <b class="mono" style="font-size:1.2em;color:var(--accent)">${oct}</b> · comando: <code>chmod ${oct} nome</code></p>
        <div class="tbl-wrap" style="margin:0"><table class="nb"><thead><tr><th>Classe</th><th>Trio</th><th>Soma</th><th>Pode</th></tr></thead><tbody>${rows}</tbody></table></div>`;
    }
    $('#pd-in', b).addEventListener('input', upd);
    b.addEventListener('click', e => { const x = e.target.closest('[data-ex]'); if (x) { $('#pd-in', b).value = x.dataset.ex; upd(); } });
    upd();
  });

  /* ---------------- Calculadora chmod ---------------- */
  widget('chmod', (el, b) => {
    let bits = [1, 1, 1, 1, 0, 1, 1, 0, 0]; // 754
    let challenge = null;
    const names = ['dono (u)', 'grupo (g)', 'outros (o)'];
    const L = ['r', 'w', 'x'], V = [4, 2, 1];
    b.innerHTML = `
      <div class="perm-grid">
        <span></span>${L.map((l, i) => `<span class="hd">${l} <small style="font-weight:400;color:var(--ink-soft)">(${V[i]})</small></span>`).join('')}
        ${names.map((n, r) => `<span class="hd" style="text-align:left;font-size:.95rem">${n}</span>` + L.map((l, c) => `<button class="perm-bit" data-b="${r * 3 + c}" aria-label="${n} ${l}">${l}<small>${V[c]}</small></button>`).join('')).join('')}
      </div>
      <div class="octal-show">
        ${names.map((n, i) => `<div class="octal-digit"><span class="d" id="od-${i}">0</span><small>${n.split(' ')[0]}</small></div>`).join('')}
        <div style="flex:1;min-width:200px">
          <div class="row"><label for="ch-oct">Octal:</label><input type="text" class="mono" id="ch-oct" maxlength="3" style="width:80px;font-size:1.1rem" inputmode="numeric"></div>
          <div class="error-msg" id="ch-err"></div>
        </div>
      </div>
      <div class="out" id="ch-out"></div>
      <div class="row" style="margin-top:12px"><button class="btn" id="ch-chal">Desafio: me dê um número</button><span id="ch-chal-txt" class="pen"></span></div>`;
    function render() {
      $$('.perm-bit', b).forEach(btn => btn.classList.toggle('on', !!bits[+btn.dataset.b]));
      let oct = '', sym = '';
      for (let r = 0; r < 3; r++) {
        const v = bits[r * 3] * 4 + bits[r * 3 + 1] * 2 + bits[r * 3 + 2];
        oct += v; $('#od-' + r, b).textContent = v;
        sym += (bits[r * 3] ? 'r' : '-') + (bits[r * 3 + 1] ? 'w' : '-') + (bits[r * 3 + 2] ? 'x' : '-');
      }
      if (document.activeElement !== $('#ch-oct', b)) $('#ch-oct', b).value = oct;
      $('#ch-out', b).innerHTML = `$ chmod ${oct} arquivo<br>$ ls -l arquivo<br>-${sym} 1 tux tux 512 nov 16 10:00 arquivo<br><span style="color:var(--ink-soft)">simbólico: chmod u=${sym.slice(0, 3).replace(/-/g, '')},g=${sym.slice(3, 6).replace(/-/g, '')},o=${sym.slice(6).replace(/-/g, '')} arquivo</span>`;
      if (challenge && oct === challenge) { $('#ch-chal-txt', b).textContent = `Isso! ${challenge} = ${sym}. Tente outro.`; challenge = null; toast('Acertou o desafio de chmod!'); }
    }
    b.addEventListener('click', e => {
      const btn = e.target.closest('.perm-bit'); if (!btn) return;
      bits[+btn.dataset.b] ^= 1; render();
    });
    $('#ch-oct', b).addEventListener('input', e => {
      const v = e.target.value;
      if (!/^[0-7]{0,3}$/.test(v)) { $('#ch-err', b).textContent = 'Só dígitos de 0 a 7'; return; }
      $('#ch-err', b).textContent = '';
      if (v.length === 3) { bits = v.split('').flatMap(d => [(d >> 2) & 1, (d >> 1) & 1, d & 1]); render(); }
    });
    $('#ch-chal', b).addEventListener('click', () => {
      const pool = ['640', '755', '700', '644', '600', '750', '711', '664', '775', '540', '751', '420', '604', '731'];
      challenge = pool[Math.floor(Math.random() * pool.length)];
      bits = [0, 0, 0, 0, 0, 0, 0, 0, 0]; render();
      $('#ch-chal-txt', b).textContent = `Monte ${challenge} clicando nos quadrados (sem digitar!)`;
    });
    render();
  });

  /* ---------------- chmod simbólico ---------------- */
  widget('chmodsym', (el, b) => {
    let p = [1, 1, 0, 1, 0, 0, 1, 0, 0];
    const hist = [];
    b.innerHTML = `<div class="row"><code style="font-size:1rem">chmod</code><input type="text" class="mono" id="cs-in" placeholder="u+x" style="width:160px" autocomplete="off"><code>arquivo</code><button class="btn primary sm" id="cs-go">Aplicar</button><button class="btn sm" id="cs-reset">Voltar p/ 644</button></div>
      <div class="error-msg" id="cs-err"></div>
      <div class="row" style="margin:4px 0">${['u+x', 'go-r', 'a=rw', 'g+w,o-r', 'u=rwx,go=rx', 'a-x', '750', 'o+X'].map(c => `<button class="btn sm mono" data-c="${c}">${c}</button>`).join('')}</div>
      <div class="out" id="cs-out"></div>`;
    const str = () => p.map((v, i) => v ? 'rwx'[i % 3] : '-').join('');
    const oct = () => [0, 1, 2].map(r => p[r * 3] * 4 + p[r * 3 + 1] * 2 + p[r * 3 + 2]).join('');
    function apply(cmd) {
      cmd = cmd.trim().replace(/^chmod\s+/, '').replace(/\s+arquivo$/, '');
      if (/^[0-7]{3}$/.test(cmd)) { p = cmd.split('').flatMap(d => [(d >> 2) & 1, (d >> 1) & 1, d & 1]); return true; }
      const parts = cmd.split(',');
      const np = p.slice();
      for (const part of parts) {
        const m = part.match(/^([ugoa]*)([+\-=])([rwxX]*)$/);
        if (!m) return false;
        let who = m[1] || 'a'; if (who.includes('a')) who = 'ugo';
        const anyX = np[2] || np[5] || np[8];
        const set = [m[3].includes('r'), m[3].includes('w'), m[3].includes('x') || (m[3].includes('X') && anyX)];
        for (const w of who) {
          const r = 'ugo'.indexOf(w);
          for (let c = 0; c < 3; c++) {
            const i = r * 3 + c;
            if (m[2] === '+') { if (set[c]) np[i] = 1; }
            else if (m[2] === '-') { if (set[c]) np[i] = 0; }
            else np[i] = set[c] ? 1 : 0;
          }
        }
      }
      p = np; return true;
    }
    function render() {
      $('#cs-out', b).innerHTML = hist.slice(-6).map(h => `<div>$ chmod ${esc(h.c)} arquivo <span style="color:var(--ink-faint)">→</span> <b>-${h.s}</b> (${h.o})</div>`).join('') + `<div style="margin-top:6px">Estado atual: <b style="color:var(--accent);font-size:1.15em">-${str()}</b> = ${oct()}</div>`;
    }
    function go(c) {
      if (!c.trim()) { $('#cs-err', b).textContent = 'Digite um comando primeiro (ex.: u+x)'; return; }
      if (!apply(c)) { $('#cs-err', b).textContent = 'Formato: quem(u g o a) + operador(+ - =) + permissões(r w x X). Ex.: go-w'; return; }
      $('#cs-err', b).textContent = '';
      hist.push({ c: c.trim(), s: str(), o: oct() }); render();
    }
    $('#cs-go', b).addEventListener('click', () => go($('#cs-in', b).value));
    $('#cs-in', b).addEventListener('keydown', e => { if (e.key === 'Enter') go(e.target.value); });
    $('#cs-in', b).addEventListener('input', () => { $('#cs-err', b).textContent = ''; });
    $('#cs-reset', b).addEventListener('click', () => { p = [1, 1, 0, 1, 0, 0, 1, 0, 0]; hist.length = 0; render(); });
    b.addEventListener('click', e => { const x = e.target.closest('[data-c]'); if (x) go(x.dataset.c); });
    render();
  });

  /* ---------------- Nomes de dispositivos ---------------- */
  widget('devname', (el, b) => {
    b.innerHTML = `<div class="row">
      <label>Interface <select id="dn-if"><option value="ide">IDE (antigo)</option><option value="sd" selected>SATA / SCSI / SAS / USB</option><option value="nvme">NVMe (curiosidade)</option></select></label>
      <label>Disco <select id="dn-d"><option value="0">1º</option><option value="1" selected>2º</option><option value="2">3º</option><option value="3">4º</option></select></label>
      <label>Partição <select id="dn-p"><option value="0">disco inteiro</option>${[1, 2, 3, 4, 5, 6, 7].map(n => `<option value="${n}" ${n === 5 ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      </div><div class="out" id="dn-out" style="font-size:1.05rem"></div>`;
    function upd() {
      const f = $('#dn-if', b).value, d = +$('#dn-d', b).value, p = +$('#dn-p', b).value;
      const L = 'abcd'[d];
      let name, ex = [];
      if (f === 'nvme') {
        name = `/dev/nvme${d}n1${p ? 'p' + p : ''}`;
        ex.push(`NVMe usa outro padrão: controlador <b>${d}</b>, namespace <b>1</b>${p ? `, partição <b>p${p}</b>` : ''}. (Aparece no meme do slide, não é foco da prova.)`);
      } else {
        name = `/dev/${f === 'ide' ? 'hd' : 'sd'}${L}${p || ''}`;
        if (f === 'ide') ex.push(`IDE: <b>hd${L}</b> = ${['master do IDE 1', 'slave do IDE 1', 'master do IDE 2', 'slave do IDE 2'][d]}.`);
        else ex.push(`<b>sd</b> = SCSI disk (também SATA, SAS, USB). Letra <b>${L}</b> = ${d + 1}º disco.`);
        if (p) ex.push(p <= 4 ? `Partição <b>${p}</b> (1 a 4) = <b>primária ou estendida</b>.` : `Partição <b>${p}</b> (5 em diante) = <b>lógica</b>, dentro da estendida.`);
        else ex.push('Sem número = o <b>disco inteiro</b>.');
      }
      $('#dn-out', b).innerHTML = `<b style="font-size:1.3em;color:var(--accent)">${name}</b><br><span style="font-family:var(--font-body);font-size:.92rem">${ex.join(' ')}</span>`;
    }
    b.addEventListener('change', upd); upd();
  });

  /* ---------------- MBR ---------------- */
  widget('mbr', (el, b) => {
    const entries = [
      '80 01 01 00 83 fe 3f 49 3f 00 00 00 8b 23 12 00',
      '00 00 01 4a 83 fe 3f 62 ca 23 12 00 d9 20 06 00',
      '00 00 01 63 05 fe bf 09 a3 44 18 00 e7 b0 67 00',
      '00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00'
    ].map(s => s.split(' '));
    const fields = [
      ['Status', 0, 1, 'var(--red-pen)'], ['CHS inicial', 1, 3, 'var(--t8)'], ['Tipo', 4, 1, 'var(--t7)'],
      ['CHS final', 5, 3, 'var(--t8)'], ['LBA inicial', 8, 4, 'var(--t9)'], ['Nº de setores', 12, 4, 'var(--tp)']
    ];
    const typeName = { '83': 'Linux', '05': 'Estendida', '07': 'NTFS', '0b': 'FAT32', '0c': 'FAT32 (LBA)', '82': 'Linux swap', 'ee': 'GPT protetor', '00': 'vazia' };
    const areas = {
      boot: ['Código do boot loader', '<b>446 bytes</b> (0x000 a 0x1BD). O 1º estágio do LILO/GRUB e mensagens de erro. Tão pequeno que só carrega o 2º estágio, que fica na partição ativa.'],
      table: ['Tabela de partições', '<b>64 bytes</b> (0x1BE a 0x1FD) = <b>4 entradas × 16 bytes</b>. Cada entrada é uma partição primária (ou a estendida). Escolha uma entrada abaixo.'],
      sig: ['Assinatura', '<b>2 bytes</b> (0x1FE e 0x1FF) = <code>55 AA</code>. Diz ao BIOS: "este setor é um MBR válido".']
    };
    b.innerHTML = `
      <div class="mbr-bar">
        <div data-a="boot" style="flex:5;background:color-mix(in srgb,var(--t9) 30%,var(--sheet))">446 B<br>boot loader</div>
        <div data-a="table" style="flex:2.6;background:color-mix(in srgb,var(--t8) 35%,var(--sheet));border-left:2px solid var(--ink)">64 B<br>tabela</div>
        <div data-a="sig" style="flex:1;background:color-mix(in srgb,var(--red-pen) 35%,var(--sheet));border-left:2px solid var(--ink)">2 B<br>55AA</div>
      </div>
      <p class="widget-help" style="text-align:right;margin:0">desenho fora de escala · total = 512 bytes</p>
      <div class="anat-info" id="mbr-info">Clique numa área da barra.</div>
      <h4>Entradas da tabela (bytes reais do slide)</h4>
      <div class="entry-pick">${[0, 1, 2, 3].map(i => `<button class="btn sm" data-e="${i}">Entrada ${i + 1} · 0x${(0x1BE + i * 16).toString(16).toUpperCase()}</button>`).join('')}</div>
      <div class="hexrow" id="mbr-hex"></div>
      <div id="mbr-dec"></div>`;
    $$('[data-a]', b).forEach(d => d.addEventListener('click', () => {
      $$('[data-a]', b).forEach(x => x.classList.toggle('sel', x === d));
      const a = areas[d.dataset.a]; $('#mbr-info', b).innerHTML = `<b>${a[0]}</b> — ${a[1]}`;
    }));
    const le = arr => parseInt(arr.slice().reverse().join(''), 16);
    function showE(i) {
      $$('[data-e]', b).forEach(x => x.setAttribute('aria-pressed', x.dataset.e == i));
      const e = entries[i];
      $('#mbr-hex', b).innerHTML = e.map((h, j) => {
        const f = fields.find(f => j >= f[1] && j < f[1] + f[2]);
        return `<span class="seg" style="--seg:${f[3]}" title="${f[0]}">${h}</span>`;
      }).join('');
      if (e.every(x => x === '00')) { $('#mbr-dec', b).innerHTML = '<p>Tudo zero: <b>entrada vazia</b>. Esse disco usa só 3 das 4 posições.</p>'; return; }
      const lba = le(e.slice(8, 12)), n = le(e.slice(12, 16));
      $('#mbr-dec', b).innerHTML = `<div class="tbl-wrap" style="margin:.4em 0"><table class="nb"><tbody>
        <tr><td style="color:var(--red-pen)"><b>Status</b> (1 B)</td><td class="mono">${e[0]}</td><td>${e[0] === '80' ? '<b>80h = ativa</b> (bootável)' : '00h = não ativa'}</td></tr>
        <tr><td style="color:var(--t8)"><b>CHS inicial</b> (3 B)</td><td class="mono">${e.slice(1, 4).join(' ')}</td><td>Endereço antigo (cilindro/cabeça/setor), mantido por compatibilidade</td></tr>
        <tr><td style="color:var(--t7)"><b>Tipo</b> (1 B)</td><td class="mono">${e[4]}</td><td><b>${e[4]}h = ${typeName[e[4]] || '?'}</b>${e[4] === '05' ? ' → aqui dentro ficam as lógicas (sda5, sda6…), ligadas por EBRs' : ''}</td></tr>
        <tr><td style="color:var(--t8)"><b>CHS final</b> (3 B)</td><td class="mono">${e.slice(5, 8).join(' ')}</td><td>Fim em CHS</td></tr>
        <tr><td style="color:var(--t9)"><b>LBA inicial</b> (4 B)</td><td class="mono">${e.slice(8, 12).join(' ')}</td><td>Lido de trás para frente (little-endian): 0x${e.slice(8, 12).reverse().join('')} = <b>setor ${lba.toLocaleString('pt-BR')}</b></td></tr>
        <tr><td style="color:var(--tp)"><b>Nº de setores</b> (4 B)</td><td class="mono">${e.slice(12, 16).join(' ')}</td><td>${n.toLocaleString('pt-BR')} setores × 512 B ≈ <b>${binHuman(n * 512)}</b></td></tr>
      </tbody></table></div>
      <p class="pen">Repare: 4 bytes = 32 bits. É daí que vem o limite de 2 TB do MBR!</p>`;
    }
    b.addEventListener('click', e => { const x = e.target.closest('[data-e]'); if (x) showE(+x.dataset.e); });
    showE(0);
  });

  widget('mbrcalc', (el, b) => {
    b.innerHTML = `<label>Bits de endereço: <b id="mc-b">32</b></label><input type="range" id="mc-r" min="16" max="64" step="1" value="32">
      <div class="out" id="mc-out" style="font-family:var(--font-body)"></div>`;
    function upd() {
      const bits = +$('#mc-r', b).value; $('#mc-b', b).textContent = bits;
      const sectors = Math.pow(2, bits), bytes = sectors * 512;
      const tag = bits === 32 ? ' ← <b>MBR</b>' : bits === 64 ? ' ← <b>GPT</b>' : bits === 16 ? ' (parecido com o FAT16)' : '';
      $('#mc-out', b).innerHTML = `2<sup>${bits}</sup> setores × 512 bytes = <b style="font-size:1.2em;color:var(--accent)">${bytesHuman(bytes)}</b> (${binHuman(bytes)})${tag}`;
    }
    $('#mc-r', b).addEventListener('input', upd); upd();
  });

  /* ---------------- Sequência de boot ---------------- */
  widget('boot', (el, b) => {
    const seqs = {
      bios: [
        ['BIOS', 'Liga, testa o hardware (POST) e lê a sequência de boot guardada no CMOS.'],
        ['MBR', 'Lê o 1º setor (512 B) do disco. Os 446 bytes de código são executados.'],
        ['Boot loader', 'O 1º estágio carrega o 2º estágio do GRUB/LILO, que fica na partição ativa (com o menu).'],
        ['Kernel', 'O boot loader carrega o kernel na RAM e passa o UUID da partição raiz. Kernel usa o initramfs.'],
        ['Sistema', 'Kernel monta a raiz de verdade e inicia o primeiro processo (PID 1).']
      ],
      uefi: [
        ['UEFI', 'Firmware moderno. Consulta a NVRAM: "onde está o boot loader?"'],
        ['Partição EFI', 'Lê a partição EFI (FAT32, montada em /boot/efi). Cada SO tem sua pasta.'],
        ['.efi', 'Executa o boot loader, ex.: EFI/ubuntu/grubx64.efi (ou shimx64.efi com Secure Boot).'],
        ['Kernel', 'Kernel vai para a RAM com o UUID da raiz e usa o initramfs (FS temporário com mount e scripts).'],
        ['Sistema', 'Raiz montada, PID 1 iniciado. Pronto!']
      ]
    };
    let mode = 'bios', i = 0;
    b.innerHTML = `<div class="row"><button class="btn sm" data-m="bios" aria-pressed="true">Jeito antigo: BIOS + MBR</button><button class="btn sm" data-m="uefi" aria-pressed="false">Jeito novo: UEFI + GPT</button></div>
      <div class="steps" id="bt-steps"></div><div class="anat-info" id="bt-info"></div>
      <div class="row" style="margin-top:10px"><button class="btn primary" id="bt-next">Próximo passo →</button><button class="btn" id="bt-reset">Recomeçar</button></div>`;
    function render() {
      const s = seqs[mode];
      $('#bt-steps', b).innerHTML = s.map((x, j) => `<div class="step ${j <= i ? 'lit' : ''}"><b>${x[0]}</b>${j + 1}</div>`).join('');
      $('#bt-info', b).innerHTML = `<b>${i + 1}. ${s[i][0]}</b> — ${s[i][1]}`;
      $('#bt-next', b).textContent = i < s.length - 1 ? 'Próximo passo →' : 'Fim! Recomeçar';
    }
    b.addEventListener('click', e => {
      const m = e.target.closest('[data-m]');
      if (m) { mode = m.dataset.m; i = 0; $$('[data-m]', b).forEach(x => x.setAttribute('aria-pressed', x === m)); render(); }
    });
    $('#bt-next', b).addEventListener('click', () => { i = i < seqs[mode].length - 1 ? i + 1 : 0; render(); });
    $('#bt-reset', b).addEventListener('click', () => { i = 0; render(); });
    render();
  });

  /* ---------------- Layout do Ext ---------------- */
  widget('extlayout', (el, b) => {
    const parts = [
      ['Superbloco', 1, 'var(--red-pen)', 'Nº total de blocos e inodes, tamanho do bloco, estado do FS (limpo/sujo), UUID. É tão importante que fica <b>replicado</b> em vários grupos (se um estragar, há cópia).'],
      ['GDT', 1.4, 'var(--t8)', '<b>Group Descriptor Table</b>: para cada grupo, contagens (blocos/inodes livres) e <b>onde estão</b> os bitmaps e a tabela de inodes.'],
      ['GDT reservado', 1, 'color-mix(in srgb,var(--t8) 50%,var(--sheet))', 'Espaço reservado para a GDT crescer se o FS for aumentado.'],
      ['Bitmap de blocos', 1.2, 'var(--tp)', 'Um bit por bloco de dados do grupo: <b>1 = ocupado, 0 = livre</b>. 1 bloco de 4 KB = 32768 bits = 32768 blocos.'],
      ['Bitmap de inodes', 1.2, 'color-mix(in srgb,var(--tp) 60%,var(--sheet))', 'Um bit por inode: 1 = em uso, 0 = livre. Consultado quando você cria um arquivo novo.'],
      ['Tabela de inodes', 2.4, 'var(--t9)', 'Os inodes em sequência (256 B cada), localizados pelo número. Esses blocos são chamados de <b>blocos de controle</b>.'],
      ['Blocos de dados', 6, 'color-mix(in srgb,var(--t9) 30%,var(--sheet))', 'O conteúdo dos arquivos e as listas dos diretórios (nome → inode).']
    ];
    b.innerHTML = `
      <div class="mbr-bar" style="height:44px;cursor:default">
        <div style="flex:1;background:var(--ink);color:var(--paper)">Boot block</div>
        <div style="flex:3;border-left:2px solid var(--ink);background:color-mix(in srgb,var(--t9) 22%,var(--sheet))">Block group 0</div>
        <div style="flex:3;border-left:2px solid var(--ink);background:color-mix(in srgb,var(--t9) 12%,var(--sheet))">Block group 1</div>
        <div style="flex:1;border-left:2px solid var(--ink)">…</div>
        <div style="flex:3;border-left:2px solid var(--ink);background:color-mix(in srgb,var(--t9) 12%,var(--sheet))">Block group n</div>
      </div>
      <p class="widget-help" style="margin:2px 0 0">▼ dentro de um block group:</p>
      <div class="mbr-bar" style="height:70px">${parts.map((p, i) => `<div data-x="${i}" style="flex:${p[1]};background:${p[2]};${i ? 'border-left:2px solid var(--ink);' : ''}color:${i === 0 || i === 1 || i === 3 || i === 5 ? '#fff' : 'var(--ink)'}">${p[0]}</div>`).join('')}</div>
      <div class="anat-info" id="ex-info">Clique numa parte.</div>`;
    $$('[data-x]', b).forEach(d => d.addEventListener('click', () => {
      $$('[data-x]', b).forEach(x => x.classList.toggle('sel', x === d));
      const p = parts[+d.dataset.x]; $('#ex-info', b).innerHTML = `<b>${p[0]}</b> — ${p[3]}`;
    }));
  });

  /* ---------------- MACtime ---------------- */
  widget('mactime', (el, b) => {
    let clock = new Date(2026, 10, 16, 9, 0);
    let t = { m: new Date(clock), a: new Date(clock), c: new Date(clock) };
    const acts = [
      ['cat notas.txt', ['a'], 'Leu o conteúdo → muda o <b>atime</b>.'],
      ['echo "oi" >> notas.txt', ['m', 'c'], 'Mudou o conteúdo → <b>mtime</b>. E como tamanho/metadados mudaram, <b>ctime</b> junto.'],
      ['chmod 600 notas.txt', ['c'], 'Só mudou permissão (metadado) → <b>ctime</b>.'],
      ['chown root notas.txt', ['c'], 'Mudou o dono (metadado) → <b>ctime</b>.'],
      ['mv notas.txt n.txt', ['c'], 'Renomear mexe no inode (status) → <b>ctime</b>. O conteúdo não mudou.'],
      ['touch notas.txt', ['m', 'a', 'c'], 'touch sem opção → atualiza <b>tudo</b> para agora.'],
      ['touch -a notas.txt', ['a', 'c'], '-a → só o <b>atime</b>... e o ctime vai junto (mudar M ou A muda C).'],
      ['touch -m notas.txt', ['m', 'c'], '-m → só o <b>mtime</b>, e o ctime junto.'],
      ['ls -l notas.txt', [], 'ls só <b>lê o inode</b>, não o conteúdo → nada muda!']
    ];
    const f = d => d.toLocaleString('pt-BR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
    b.innerHTML = `<div class="row">${acts.map((a, i) => `<button class="btn sm mono" data-a="${i}">${esc(a[0])}</button>`).join('')}</div>
      <div class="cards" style="margin-top:14px">
        <div class="card" style="--c:var(--t7)" id="mt-m"><p><b>M · mtime</b> (conteúdo)</p><div class="mono"></div></div>
        <div class="card" style="--c:var(--t8)" id="mt-a"><p><b>A · atime</b> (acesso)</p><div class="mono"></div></div>
        <div class="card" style="--c:var(--t9)" id="mt-c"><p><b>C · ctime</b> (metadados)</p><div class="mono"></div></div>
      </div>
      <div class="anat-info" id="mt-info">Clique numa ação. Cada clique avança o relógio 7 minutos.</div>`;
    function render(changed = []) {
      ['m', 'a', 'c'].forEach(k => {
        const card = $('#mt-' + k, b); $('.mono', card).textContent = f(t[k]);
        if (changed.includes(k)) { card.animate([{ transform: 'scale(1.06)', background: 'var(--hl)' }, { transform: 'scale(1)' }], { duration: 700, easing: 'cubic-bezier(.2,.8,.2,1)' }); }
      });
    }
    b.addEventListener('click', e => {
      const x = e.target.closest('[data-a]'); if (!x) return;
      clock = new Date(clock.getTime() + 7 * 60000);
      const a = acts[+x.dataset.a]; a[1].forEach(k => t[k] = new Date(clock));
      $('#mt-info', b).innerHTML = `<code>$ ${esc(a[0])}</code> — ${a[2]}`;
      render(a[1]);
    });
    render();
  });

  /* ---------------- Simulador de alocação ---------------- */
  widget('alloc', (el, b) => {
    const N = 32;
    const colors = ['#e8704e', '#23998b', '#5566d8', '#d9961f', '#cf4f84', '#4a7c3a', '#8a5cc7', '#2a8fbf', '#b5532f', '#6b7f1a'];
    let disk, files, method = 'cont', fit = 'first', letter = 0;
    function reset() {
      disk = Array(N).fill(null); files = {}; letter = 0;
      // cenário inicial com buracos
      [3, 4, 2, 5, 3].forEach(s => create(s, true));
      del('B', true); del('D', true);
    }
    function freeRuns() {
      const runs = []; let s = -1;
      for (let i = 0; i <= N; i++) {
        if (i < N && disk[i] === null) { if (s < 0) s = i; }
        else if (s >= 0) { runs.push([s, i - s]); s = -1; }
      }
      return runs;
    }
    function create(size, silent) {
      const name = String.fromCharCode(65 + (letter % 26)); letter++;
      const color = colors[(letter - 1) % colors.length];
      const free = disk.reduce((acc, v, i) => (v === null ? acc.concat(i) : acc), []);
      if (method === 'cont') {
        const runs = freeRuns().filter(r => r[1] >= size);
        if (!runs.length) {
          letter--;
          if (!silent) msg(`<b>Não coube!</b> Há ${free.length} blocos livres no total, mas nenhum buraco com ${size} blocos seguidos. Isso é <b>fragmentação externa</b>.`, true);
          return;
        }
        let run = runs[0];
        if (fit === 'best') run = runs.reduce((a, r) => r[1] < a[1] ? r : a);
        if (fit === 'worst') run = runs.reduce((a, r) => r[1] > a[1] ? r : a);
        const blocks = Array.from({ length: size }, (_, k) => run[0] + k);
        blocks.forEach(i => disk[i] = name);
        files[name] = { blocks, color };
        if (!silent) msg(`${fit === 'first' ? 'First-fit: pegou o <b>primeiro</b> buraco que cabe' : fit === 'best' ? 'Best-fit: pegou o <b>menor</b> buraco que cabe' : 'Worst-fit: pegou o <b>maior</b> buraco'} (blocos ${run[0]}–${run[0] + size - 1}). Diretório guarda só: início = ${run[0]}, tamanho = ${size}.`);
      } else {
        const need = method === 'idx' ? size + 1 : size;
        if (free.length < need) { letter--; if (!silent) msg(`Disco cheio: precisa de ${need} blocos livres${method === 'idx' ? ' (1 de índice + ' + size + ' de dados)' : ''}.`, true); return; }
        const take = free.slice(0, need);
        take.forEach(i => disk[i] = name);
        if (method === 'idx') files[name] = { idx: take[0], blocks: take.slice(1), color };
        else files[name] = { blocks: take, color };
        if (!silent) msg(method === 'link'
          ? `Encadeada: usou os blocos livres onde estivessem (${take.join(', ')}). Cada bloco guarda um <b>ponteiro para o próximo</b>. Diretório guarda só o 1º (${take[0]}).`
          : `Indexada: o bloco <b>${take[0]}</b> virou o bloco de índice, com a lista dos ponteiros (${take.slice(1).join(', ')}). Acesso direto a qualquer bloco!`);
      }
      render();
    }
    function del(name, silent) {
      const f = files[name]; if (!f) return;
      disk = disk.map(v => v === name ? null : v);
      delete files[name];
      if (!silent) msg(`Apagou ${name}: os blocos foram só <b>marcados como livres</b> (os dados velhos continuam lá até alguém escrever por cima).`);
      render();
    }
    function msg(h, bad) { const m = $('#al-msg', b); m.innerHTML = h; m.style.borderColor = bad ? 'var(--bad)' : ''; }
    b.innerHTML = `
      <div class="row">
        <button class="btn sm" data-m="cont" aria-pressed="true">Contígua</button>
        <button class="btn sm" data-m="link" aria-pressed="false">Encadeada</button>
        <button class="btn sm" data-m="idx" aria-pressed="false">Indexada</button>
        <span id="al-fit" class="row" style="margin-left:6px"><label>Estratégia <select id="al-fs"><option value="first">first-fit</option><option value="best">best-fit</option><option value="worst">worst-fit</option></select></label></span>
      </div>
      <div class="row" style="margin-top:8px"><label>Tamanho do novo arquivo <input type="number" id="al-sz" min="1" max="12" value="3" style="width:70px"> blocos</label><button class="btn primary sm" id="al-new">Criar arquivo</button><button class="btn sm" id="al-reset">Recomeçar</button></div>
      <div class="error-msg" id="al-err"></div>
      <div class="blocks" id="al-disk"></div>
      <div class="legend" id="al-files"></div>
      <div class="anat-info" id="al-msg" style="margin-top:10px">O disco começa com alguns arquivos e dois buracos (B e D foram apagados). Clique num arquivo da legenda para apagá-lo.</div>
      <div id="al-dir" style="margin-top:10px"></div>`;
    function render() {
      $('#al-fit', b).style.display = method === 'cont' ? '' : 'none';
      const nextOf = {};
      Object.entries(files).forEach(([n, f]) => { if (method === 'link' || !method) f.blocks.forEach((x, i) => nextOf[x] = f.blocks[i + 1] ?? '∅'); });
      $('#al-disk', b).innerHTML = disk.map((v, i) => {
        if (v === null) return `<div class="blk" title="bloco ${i} livre">${i}</div>`;
        const f = files[v];
        const isIdx = f.idx === i;
        const label = isIdx ? 'idx' : (method === 'link' && nextOf[i] !== undefined ? `${v}→${nextOf[i]}` : v);
        return `<div class="blk f ${isIdx ? 'idx' : ''}" style="background:${f.color}" title="bloco ${i}: ${v}">${label}</div>`;
      }).join('');
      $('#al-files', b).innerHTML = Object.entries(files).map(([n, f]) => `<button class="chip" style="--c:${f.color}" data-del="${n}" title="Apagar ${n}"><i style="width:10px;height:10px;border-radius:2px;display:inline-block;background:${f.color}"></i> ${n} ✕</button>`).join('') || '<span class="pen">disco vazio</span>';
      const free = disk.filter(v => v === null).length;
      const runs = freeRuns();
      let dir = '';
      if (method === 'cont') dir = `<b>Diretório</b> (nome · início · tamanho): ${Object.entries(files).map(([n, f]) => `<code>${n} · ${f.blocks[0]} · ${f.blocks.length}</code>`).join(' ')}`;
      else if (method === 'link') dir = `<b>Diretório</b> (nome · 1º bloco): ${Object.entries(files).map(([n, f]) => `<code>${n} · ${f.blocks[0]}</code>`).join(' ')}`;
      else dir = `<b>Diretório/inode</b> (nome · bloco de índice → ponteiros): ${Object.entries(files).map(([n, f]) => `<code>${n} · ${f.idx ?? '-'} → [${f.blocks.join(',')}]</code>`).join(' ')}`;
      $('#al-dir', b).innerHTML = `<p style="font-size:.9em;margin:0">${dir}</p><p style="font-size:.85em;color:var(--ink-soft);margin:.3em 0 0">Livres: ${free} blocos em ${runs.length} buraco(s): ${runs.map(r => `[${r[0]}…${r[0] + r[1] - 1}] (${r[1]})`).join(' ')}</p>`;
    }
    b.addEventListener('click', e => {
      const m = e.target.closest('[data-m]');
      if (m) { method = m.dataset.m; $$('[data-m]', b).forEach(x => x.setAttribute('aria-pressed', x === m)); reset(); render(); msg(method === 'cont' ? 'Contígua: cada arquivo em blocos seguidos.' : method === 'link' ? 'Encadeada: blocos espalhados, cada um aponta para o próximo (como a FAT faz, mas ela guarda os ponteiros numa tabela separada).' : 'Indexada: um bloco de índice guarda a lista de ponteiros (como o inode do Ext, com até 12 ponteiros diretos).'); }
      const d = e.target.closest('[data-del]'); if (d) del(d.dataset.del);
    });
    $('#al-fs', b).addEventListener('change', e => { fit = e.target.value; });
    $('#al-new', b).addEventListener('click', () => {
      const s = +$('#al-sz', b).value;
      if (!Number.isInteger(s) || s < 1 || s > 12) { $('#al-err', b).textContent = 'Tamanho entre 1 e 12 blocos'; return; }
      $('#al-err', b).textContent = ''; create(s);
    });
    $('#al-sz', b).addEventListener('input', () => { $('#al-err', b).textContent = ''; });
    $('#al-reset', b).addEventListener('click', () => { reset(); render(); msg('Recomeçou.'); });
    reset(); render();
  });

  /* ---------------- FAT16 ---------------- */
  widget('fat16', (el, b) => {
    b.innerHTML = `<div class="row"><label>Tamanho do cluster <select id="f16-c">${[512, 1024, 2048, 4096, 8192, 16384, 32768].map(v => `<option value="${v}" ${v === 32768 ? 'selected' : ''}>${v >= 1024 ? v / 1024 + ' KB' : v + ' B'}</option>`).join('')}</select></label>
      <label>Arquivo de <input type="number" id="f16-f" value="1000" min="1" style="width:110px"> bytes</label></div>
      <div class="error-msg" id="f16-err"></div>
      <div class="out" id="f16-out" style="font-family:var(--font-body)"></div>`;
    function upd() {
      const c = +$('#f16-c', b).value, f = Math.floor(+$('#f16-f', b).value);
      if (!(f > 0)) { $('#f16-err', b).textContent = 'Digite um tamanho maior que zero'; return; }
      $('#f16-err', b).textContent = '';
      const max = 65536 * c, cl = Math.ceil(f / c), slack = cl * c - f;
      $('#f16-out', b).innerHTML = `Partição máxima: 2<sup>16</sup> × ${c.toLocaleString('pt-BR')} B = <b style="color:var(--accent)">${binHuman(max).replace('i', '')}</b><br>
        O arquivo ocupa <b>${cl}</b> cluster(s) = ${(cl * c).toLocaleString('pt-BR')} B → desperdício (slack) de <b>${slack.toLocaleString('pt-BR')} B</b> (${fmt(slack / (cl * c) * 100, 1)}% do espaço usado).<br>
        <span class="pen">Cluster maior = partição maior, mas mais desperdício em arquivos pequenos.</span>`;
    }
    b.addEventListener('input', upd); b.addEventListener('change', upd); upd();
  });

  /* ---------------- Journaling ---------------- */
  widget('journal', (el, b) => {
    const steps = ['1. Excluir os dados antigos da indexação', '2. Escrever o conteúdo da memória no disco', '3. Inserir nome e localização na área de controle'];
    let j = false, cut = null;
    b.innerHTML = `<div class="row"><button class="btn sm" data-j="0" aria-pressed="true">Sem journaling (FAT, Ext2)</button><button class="btn sm" data-j="1" aria-pressed="false">Com journaling (Ext3/4, NTFS)</button></div>
      <p class="widget-help" style="margin-top:10px">Puxar a tomada depois do passo:</p>
      <div class="row">${steps.map((s, i) => `<button class="btn sm" data-cut="${i}">⚡ ${i + 1}</button>`).join('')}<button class="btn sm" data-cut="3">não puxar</button></div>
      <div class="steps" id="jn-steps"></div><div class="anat-info" id="jn-out">Escolha quando a energia cai.</div>`;
    function render() {
      $('#jn-steps', b).innerHTML = (j ? ['0. Escrever no journal: "vou fazer 1, 2, 3"'] : []).concat(steps).map((s, i) => {
        const k = j ? i - 1 : i;
        const lit = cut === null ? false : k <= cut;
        return `<div class="step ${lit ? 'lit' : ''}" style="${cut !== null && k === cut + 1 ? 'border-color:var(--bad);opacity:1' : ''}">${s}</div>`;
      }).join('');
      if (cut === null) return;
      let out;
      if (cut === 3 || cut === 2) out = '<b>Tudo certo.</b> Os 3 passos terminaram: controle e dados consistentes.';
      else if (!j) out = cut === 0
        ? '<b>Inconsistência!</b> O índice antigo sumiu, mas o conteúdo novo nem foi escrito. O sistema precisará rodar o <code>fsck</code>, que varre <b>o disco todo</b> (minutos).'
        : '<b>Inconsistência!</b> Os <b>dados existem no disco, mas sem inode/entrada</b> apontando para eles. O <code>fsck</code> pode jogá-los no <code>/lost+found</code> — depois de varrer o disco inteiro.';
      else out = `<b>Recuperação rápida.</b> No boot o FS lê o journal (um <b>buffer circular</b>), vê que a transação parou no passo ${cut + 1} e <b>refaz ou desfaz</b> só ela. Leva <b>segundos</b>, sem varrer o disco.`;
      $('#jn-out', b).innerHTML = out;
    }
    b.addEventListener('click', e => {
      const x = e.target.closest('[data-j]'); if (x) { j = x.dataset.j === '1'; $$('[data-j]', b).forEach(y => y.setAttribute('aria-pressed', y === x)); render(); }
      const c = e.target.closest('[data-cut]'); if (c) { cut = +c.dataset.cut; render(); }
    });
    render();
  });

  /* ---------------- Time sharing ---------------- */
  widget('timeshare', (el, b) => {
    const procs = [['firefox', 'var(--t7)'], ['spotify', 'var(--t8)'], ['bash', 'var(--t9)'], ['vscode', 'var(--tq)']];
    b.innerHTML = `<div id="ts-rows"></div>
      <label style="display:block;margin-top:10px">Fatia de tempo (quantum): <b id="ts-qv">400 ms</b></label>
      <input type="range" id="ts-q" min="20" max="900" step="10" value="400">
      <div class="row" style="margin-top:8px"><button class="btn sm" id="ts-play">Pausar</button><span class="widget-help" id="ts-info"></span></div>`;
    $('#ts-rows', b).innerHTML = procs.map((p, i) => `<div style="display:grid;grid-template-columns:80px 1fr 64px;gap:10px;align-items:center;margin:6px 0">
      <span class="mono" style="font-size:.85rem">${p[0]}</span>
      <div style="height:14px;border-radius:9px;background:var(--rule);overflow:hidden"><i id="ts-b${i}" style="display:block;height:100%;width:0;background:${p[1]};transition:width .15s"></i></div>
      <span id="ts-s${i}" class="mono" style="font-size:.75rem">pronto</span></div>`).join('');
    const prog = [0, 0, 0, 0]; let cur = 0, last = performance.now(), sliceStart = last, running = true, raf;
    function tick(now) {
      raf = requestAnimationFrame(tick);
      if (!el.isConnected) { cancelAnimationFrame(raf); return; }
      if (!running) { last = now; return; }
      const q = +$('#ts-q', b).value, dt = now - last; last = now;
      prog[cur] = (prog[cur] + dt / 60) % 100;
      if (now - sliceStart > q) { cur = (cur + 1) % 4; sliceStart = now; }
      procs.forEach((p, i) => {
        $('#ts-b' + i, b).style.width = prog[i] + '%';
        const s = $('#ts-s' + i, b); s.textContent = i === cur ? 'na CPU' : 'pronto'; s.style.color = i === cur ? 'var(--red-pen)' : '';
      });
      $('#ts-info', b).textContent = q < 80 ? 'Rápido assim, parece que todos rodam juntos: pseudoparalelismo!' : 'Devagar dá para ver: só UM processo usa a CPU por vez.';
    }
    $('#ts-q', b).addEventListener('input', e => { $('#ts-qv', b).textContent = e.target.value + ' ms'; });
    $('#ts-play', b).addEventListener('click', e => { running = !running; e.target.textContent = running ? 'Pausar' : 'Continuar'; });
    raf = requestAnimationFrame(tick);
  });

  /* ---------------- Ligar registradores ---------------- */
  widget('regmatch', (el, b) => {
    const pairs = [['PC', 'endereço da próxima instrução'], ['IR', 'instrução atual em execução'], ['SP', 'topo da pilha do processo'], ['MAR', 'endereço do dado na memória'], ['MBR', 'dado sendo transferido de/para a RAM'], ['AC', 'resultado de operações aritméticas/lógicas'], ['PSW', 'estado da CPU e do programa']];
    let sel = null, ok = 0;
    const shuffled = pairs.map((p, i) => [p[1], i]).sort(() => Math.random() - .5);
    b.innerHTML = `<div style="display:grid;grid-template-columns:auto 1fr;gap:10px 18px;align-items:start">
      <div style="display:grid;gap:6px">${pairs.map((p, i) => `<button class="btn mono" data-r="${i}">${p[0]}</button>`).join('')}</div>
      <div style="display:grid;gap:6px">${shuffled.map(([d, i]) => `<button class="btn" data-d="${i}" style="justify-content:flex-start;text-align:left">${d}</button>`).join('')}</div></div>
      <div class="anat-info" id="rm-info" style="margin-top:10px">Clique numa sigla e depois na descrição.</div>`;
    b.addEventListener('click', e => {
      const r = e.target.closest('[data-r]'), d = e.target.closest('[data-d]');
      if (r && !r.disabled) { sel = +r.dataset.r; $$('[data-r]', b).forEach(x => x.setAttribute('aria-pressed', x === r)); }
      if (d && !d.disabled && sel !== null) {
        if (+d.dataset.d === sel) {
          ok++; d.disabled = true; d.style.borderColor = 'var(--ok)'; d.style.background = 'color-mix(in srgb,var(--ok) 15%,var(--sheet))';
          const rb = $(`[data-r="${sel}"]`, b); rb.disabled = true; rb.setAttribute('aria-pressed', 'false'); rb.style.borderColor = 'var(--ok)';
          $('#rm-info', b).innerHTML = ok === pairs.length ? '<b>Todos certos!</b> Dica: <b>MAR</b> = Address (endereço), <b>MBR</b> = Buffer (o dado).' : `Certo: <b>${pairs[sel][0]}</b> = ${pairs[sel][1]}.`;
          sel = null;
        } else {
          d.animate([{ transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'none' }], { duration: 300 });
          $('#rm-info', b).innerHTML = `Não. <b>${pairs[sel][0]}</b> não é "${pairs[+d.dataset.d][1]}".`;
        }
      }
    });
  });

  /* ---------------- Pirâmide de memória ---------------- */
  widget('memhier', (el, b) => {
    const lv = [
      ['Registradores', 'Dentro da CPU. Guardam 1 palavra (32/64 bits). Mais rápido que tudo.', 'var(--red-pen)'],
      ['Cache (SRAM) L1/L2/L3', 'SRAM: não precisa de refresh. Troca com a CPU por <b>palavras</b>. Latência &lt; 10 ciclos.', 'var(--tp)'],
      ['RAM (DRAM)', 'Memória principal. DRAM: a carga vaza, precisa de <b>refresh</b>. Troca com a cache por <b>blocos</b>. Latência &gt; 100 ciclos.', 'var(--t7)'],
      ['Secundária (SSD/HD)', 'Não-volátil, enorme e lenta. Troca com a RAM por <b>páginas/segmentos</b>. Área de swap mora aqui.', 'var(--t9)'],
      ['Fitas, ópticos, rede', 'Backup e arquivamento. Lentíssimo, baratíssimo.', 'var(--tr)']
    ];
    b.innerHTML = `<div style="display:grid;gap:6px;justify-items:center">${lv.map((l, i) => `<div data-l="${i}" style="width:${40 + i * 15}%;min-width:160px;padding:10px;text-align:center;border-radius:8px;background:color-mix(in srgb,${l[2]} 22%,var(--sheet));border:2px solid ${l[2]};cursor:pointer;font-weight:700;font-size:.9rem;transition:transform .2s">${l[0]}</div>`).join('')}</div>
      <div class="row" style="justify-content:space-between;font-size:.8rem;color:var(--ink-soft);margin-top:6px"><span>▲ mais rápido, menor, mais caro</span><span>▼ mais lento, maior, mais barato</span></div>
      <div class="anat-info" id="mh-info">Passe o mouse num nível.</div>`;
    $$('[data-l]', b).forEach(d => {
      const f = () => { $$('[data-l]', b).forEach(x => x.style.transform = x === d ? 'scale(1.05)' : ''); const l = lv[+d.dataset.l]; $('#mh-info', b).innerHTML = `<b>${l[0]}</b> — ${l[1]}`; };
      d.addEventListener('mouseenter', f); d.addEventListener('click', f);
    });
  });

  /* ---------------- Máquina de estados ---------------- */
  widget('fsm', (el, b) => {
    const nodes = { created: [80, 60, 'Criado'], ready: [230, 170, 'Pronto'], running: [470, 170, 'Executando'], waiting: [350, 300, 'Espera'], terminated: [620, 60, 'Terminado'] };
    const edges = [
      ['admitir', 'created', 'ready', 'M118 78 Q 170 110 200 150', [150, 100]],
      ['despachar (escalonador)', 'ready', 'running', 'M282 178 L 412 178', [347, 196]],
      ['interrupção', 'running', 'ready', 'M430 150 Q 350 95 270 150', [350, 108]],
      ['esperar E/S ou evento', 'running', 'waiting', 'M470 200 Q 460 270 405 293', [500, 262]],
      ['E/S concluída', 'waiting', 'ready', 'M298 293 Q 240 270 232 200', [205, 262]],
      ['sair (exit)', 'running', 'terminated', 'M500 148 Q 560 90 595 78', [585, 120]]
    ];
    let cur = 'created';
    b.innerHTML = `<div class="fsm"><svg viewBox="0 0 700 350" role="img" aria-label="Diagrama de estados de um processo">
      <defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" fill="var(--ink-faint)"/></marker></defs>
      ${edges.map((e, i) => `<path class="edge" id="fe${i}" d="${e[3]}" marker-end="url(#arr)"/><text class="elabel" x="${e[4][0]}" y="${e[4][1]}">${e[0]}</text>`).join('')}
      ${Object.entries(nodes).map(([k, n]) => `<g class="node" data-n="${k}"><ellipse cx="${n[0]}" cy="${n[1]}" rx="62" ry="27"/><text x="${n[0]}" y="${n[1]}">${n[2]}</text></g>`).join('')}
    </svg></div>
    <div class="row">${edges.map((e, i) => `<button class="btn sm" data-ev="${i}">${e[0]}</button>`).join('')}<button class="btn sm" id="fsm-r">↺ novo processo</button></div>
    <div class="anat-info" id="fsm-info" style="margin-top:10px"></div>`;
    function render(msg) {
      $$('.node', b).forEach(n => n.classList.toggle('active', n.dataset.n === cur));
      $('#fsm-info', b).innerHTML = msg || `Estado atual: <b>${nodes[cur][2]}</b>.`;
    }
    b.addEventListener('click', ev => {
      const x = ev.target.closest('[data-ev]'); if (!x) return;
      const e = edges[+x.dataset.ev];
      if (e[1] !== cur) {
        render(`<span style="color:var(--bad)"><b>Transição inválida!</b></span> "${e[0]}" só acontece a partir de <b>${nodes[e[1]][2]}</b>, e o processo está em <b>${nodes[cur][2]}</b>.${cur === 'waiting' && e[2] === 'running' ? ' Lembre: de Espera ele nunca vai direto para Executando.' : ''}`);
        $('.fsm', b).animate([{ transform: 'translateX(-5px)' }, { transform: 'translateX(5px)' }, { transform: 'none' }], { duration: 280 });
        return;
      }
      cur = e[2];
      const p = $('#fe' + x.dataset.ev, b); p.classList.add('flash'); setTimeout(() => p.classList.remove('flash'), 700);
      const why = {
        'admitir': 'O SO terminou de criar o PCB e colocou o processo na fila de prontos.',
        'despachar (escalonador)': 'O escalonador escolheu este processo: o contexto dele foi carregado na CPU.',
        'interrupção': 'Acabou a fatia de tempo (ou chegou alguém mais prioritário). Contexto salvo no PCB, volta para a fila.',
        'esperar E/S ou evento': 'Pediu algo lento (ler disco, esperar tecla, uma hora marcada). Sai da CPU para não desperdiçá-la.',
        'E/S concluída': 'O que ele esperava chegou. Volta para a fila de prontos (não direto para a CPU!).',
        'sair (exit)': 'Terminou: recursos desalocados e PCB removido.'
      };
      render(`<b>${nodes[e[1]][2]} → ${nodes[e[2]][2]}</b>: ${why[e[0]]}`);
    });
    $('#fsm-r', b).addEventListener('click', () => { cur = 'created'; render('Novo processo: o SO criou o PCB e alocou memória, mas ele ainda <b>não</b> está na fila de prontos.'); });
    render();
  });

  /* ---------------- Load average ---------------- */
  widget('loadavg', (el, b) => {
    b.innerHTML = `<div class="row">load average: <input type="number" step="0.01" id="la1" value="2.92" style="width:90px">
      <input type="number" step="0.01" id="la5" value="4.48" style="width:90px"><input type="number" step="0.01" id="la15" value="5.20" style="width:90px">
      <label>CPUs <input type="number" id="lac" value="4" min="1" style="width:70px"></label></div>
      <div class="error-msg" id="la-err"></div><div id="la-out"></div>`;
    function upd() {
      const v = ['la1', 'la5', 'la15'].map(id => +$('#' + id, b).value), c = Math.floor(+$('#lac', b).value);
      if (v.some(x => isNaN(x) || x < 0) || !(c >= 1)) { $('#la-err', b).textContent = 'Use números ≥ 0 e pelo menos 1 CPU'; return; }
      $('#la-err', b).textContent = '';
      const per = v.map(x => x / c);
      const lab = ['último 1 min', 'últimos 5 min', 'últimos 15 min'];
      const rows = per.map((p, i) => {
        const txt = p === 0 ? 'fila ociosa' : p < 1 ? `CPUs ocupadas ~${Math.round(p * 100)}% do tempo` : p === 1 ? 'exatamente no limite' : `sobrecarga de ~${Math.round((p - 1) * 100)}%`;
        return `<tr><td>${lab[i]}</td><td class="mono">${v[i]} ÷ ${c} = <b>${p.toFixed(2)}</b></td><td style="color:${p > 1 ? 'var(--bad)' : 'var(--ok)'}">${txt}</td></tr>`;
      }).join('');
      const trend = per[0] < per[2] ? 'A carga está <b>diminuindo</b> (1 min menor que 15 min).' : per[0] > per[2] ? 'A carga está <b>aumentando</b> (1 min maior que 15 min).' : 'A carga está estável.';
      $('#la-out', b).innerHTML = `<div class="tbl-wrap" style="margin:.6em 0"><table class="nb"><thead><tr><th>Janela</th><th>Por CPU</th><th>Leitura</th></tr></thead><tbody>${rows}</tbody></table></div><p>${trend}</p>`;
    }
    b.addEventListener('input', upd); upd();
  });

  /* ---------------- Paginação ---------------- */
  widget('paging', (el, b) => {
    const table = { 0: 5, 1: 9, 2: 2, 3: 14, 1027: 7, 1028: 11 };
    b.innerHTML = `<div class="row"><label>Endereço virtual (hex) <input type="text" class="mono" id="pg-in" value="0x00403A7C" style="width:150px"></label><button class="btn sm" id="pg-rnd">Sortear</button></div>
      <div class="error-msg" id="pg-err"></div><div id="pg-out"></div>
      <p class="widget-help">Tabela de páginas deste processo (página → quadro): ${Object.entries(table).map(([p, f]) => `<code>${p}→${f}</code>`).join(' ')}</p>`;
    function upd() {
      let s = $('#pg-in', b).value.trim().replace(/^0x/i, '');
      if (!/^[0-9a-f]{1,8}$/i.test(s)) { $('#pg-err', b).textContent = 'Digite um hexadecimal de até 8 dígitos (32 bits)'; return; }
      $('#pg-err', b).textContent = '';
      const a = parseInt(s, 16) >>> 0, page = a >>> 12, off = a & 0xfff;
      const bin = a.toString(2).padStart(32, '0');
      const fr = table[page];
      let res;
      if (fr === undefined) res = `<p><b style="color:var(--bad)">Falta de página (page fault)!</b> A página ${page} não está na RAM. O SO a carrega do disco <b>sob demanda</b>, escolhe um quadro e atualiza a tabela.</p>`;
      else {
        const phys = (fr * 4096 + off) >>> 0;
        res = `<p>Página <b>${page}</b> está no quadro <b>${fr}</b> → endereço físico = ${fr} × 4096 + ${off} = <b style="color:var(--accent)">0x${phys.toString(16).toUpperCase().padStart(8, '0')}</b></p>`;
      }
      $('#pg-out', b).innerHTML = `<div class="out" style="font-size:.9rem;word-break:break-all"><span style="background:color-mix(in srgb,var(--t9) 25%,transparent)">${bin.slice(0, 20)}</span><span style="background:color-mix(in srgb,var(--tp) 30%,transparent)">${bin.slice(20)}</span><br>
        <span style="color:var(--t9)">20 bits = nº da página = ${page}</span> · <span style="color:var(--tp)">12 bits = offset = ${off} (0x${off.toString(16).toUpperCase()})</span></div>${res}`;
    }
    $('#pg-in', b).addEventListener('input', upd);
    $('#pg-rnd', b).addEventListener('click', () => {
      const pages = Object.keys(table).map(Number).concat([42, 5000]);
      const p = pages[Math.floor(Math.random() * pages.length)], o = Math.floor(Math.random() * 4096);
      $('#pg-in', b).value = '0x' + ((p * 4096 + o) >>> 0).toString(16).toUpperCase().padStart(8, '0'); upd();
    });
    upd();
  });

  widget('segment', (el, b) => {
    const seg = [[1400, 1000], [6300, 400], [4300, 400], [3200, 1100], [4700, 1000]];
    b.innerHTML = `<div class="tbl-wrap" style="margin:0 0 10px"><table class="nb"><thead><tr><th>Segmento</th><th>Base</th><th>Limite</th></tr></thead><tbody>${seg.map((s, i) => `<tr><td>${i}</td><td class="mono">${s[0]}</td><td class="mono">${s[1]}</td></tr>`).join('')}</tbody></table></div>
      <div class="row"><label>Segmento <select id="sg-s">${seg.map((s, i) => `<option>${i}</option>`).join('')}</select></label><label>Offset <input type="number" id="sg-o" value="53" min="0" style="width:100px"></label></div>
      <div class="out" id="sg-out" style="font-family:var(--font-body)"></div>`;
    function upd() {
      const s = +$('#sg-s', b).value, o = Math.floor(+$('#sg-o', b).value);
      const [base, lim] = seg[s];
      if (isNaN(o) || o < 0) { $('#sg-out', b).innerHTML = 'Offset precisa ser ≥ 0'; return; }
      $('#sg-out', b).innerHTML = o < lim
        ? `offset ${o} &lt; limite ${lim} ✔ → físico = base + offset = ${base} + ${o} = <b style="color:var(--accent)">${base + o}</b>`
        : `offset ${o} ≥ limite ${lim} ✘ → <b style="color:var(--bad)">TRAP: erro de endereçamento!</b> O processo tentou sair do próprio segmento.`;
    }
    b.addEventListener('input', upd); b.addEventListener('change', upd); upd();
  });
})();
