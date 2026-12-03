/* Terminal simulado com um mini filesystem baseado em inodes */
(function () {
  const { widget, esc, $, $$ } = SISOP;

  const USERS = { tux: { uid: 1000, groups: [1000, 27, 1001] }, root: { uid: 0, groups: [0] } };
  const UNAME = { 0: 'root', 1000: 'tux' };
  const GNAME = { 0: 'root', 27: 'sudo', 1000: 'tux', 1001: 'penguins' };
  const NAMEU = { root: 0, tux: 1000, nobody: 65534 }; UNAME[65534] = 'nobody';
  const NAMEG = { root: 0, sudo: 27, tux: 1000, penguins: 1001, nogroup: 65534 }; GNAME[65534] = 'nogroup';

  const PRESETS = {
    perm: {
      cwd: '~', viz: false,
      files: [
        ['notas.txt', 0o644, 1000, 1000, 'Prova 2: estudar chmod e chown!'],
        ['script.sh', 0o755, 1000, 1000, '#!/bin/bash\necho "olá do script"'],
        ['segredo.txt', 0o600, 0, 0, 'senha do wifi: pinguim123'],
        ['grupo.txt', 0o640, 0, 1001, 'só o grupo penguins lê isto']
      ],
      chips: ['ls -l', 'cat notas.txt', 'chmod 000 notas.txt', 'cat segredo.txt', 'sudo cat segredo.txt', 'cat grupo.txt', 'chmod u+x notas.txt', 'chown root notas.txt', 'sudo chown root:penguins notas.txt', 'id', 'help']
    },
    links: {
      cwd: '~/aula', viz: true,
      files: [['2001.bib', 0o664, 1000, 1000, '@proceedings{DBLP:conf/alsc/2001, year={2001}}']],
      chips: ['ln 2001.bib 2002.bib', 'ln -s 2001.bib 2003.bib', 'ls -li', 'cat 2003.bib', 'rm 2001.bib', 'cat 2002.bib', 'cat 2003.bib', 'mv 2002.bib 2005.bib', 'stat 2002.bib', 'help']
    }
  };

  function makeShell(el, b) {
    const P = PRESETS[el.dataset.preset || 'perm'];
    let ino = 7615420, blk = 13664276, minute = 0;
    const inodes = {}, dir = {};
    const hist = []; let hi = -1;
    const MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
    const now = () => { const d = new Date(2026, 10, 16, 10, minute); return `${MES[d.getMonth()]} ${d.getDate()} ${d.toTimeString().slice(0, 5)}`; };
    function newInode(o) { const n = ino++; inodes[n] = Object.assign({ nlink: 1, mtime: now(), atime: now(), ctime: now(), blocks: [blk++] }, o); return n; }
    P.files.forEach(([name, mode, uid, gid, data]) => { dir[name] = newInode({ type: 'f', mode, uid, gid, data }); });

    b.innerHTML = `<div class="shell">
      <div class="shell-bar"><i style="background:#ff5f56"></i><i style="background:#ffbd2e"></i><i style="background:#27c93f"></i><span style="margin-left:8px">${esc(el.querySelector('.widget-title').textContent)} — terminal de treino (não é um Linux de verdade)</span></div>
      <div class="shell-out" aria-live="polite"></div>
      <div class="shell-line"><span class="ps1"></span><input type="text" spellcheck="false" autocomplete="off" autocapitalize="off" aria-label="Comando"></div>
      <div class="shell-chips">${P.chips.map(c => `<button data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div>
    </div>${P.viz ? '<div class="inode-viz"></div>' : ''}`;
    const out = $('.shell-out', b), input = $('.shell-line input', b), ps1 = $('.ps1', b);
    const user = { name: 'tux' };
    function setPs1() { ps1.textContent = `${user.name}@linux:${P.cwd}${user.name === 'root' ? '#' : '$'}`; ps1.classList.toggle('root', user.name === 'root'); }
    setPs1();
    function print(html, cls) { const d = document.createElement('div'); if (cls) d.className = cls; d.innerHTML = html; out.appendChild(d); out.scrollTop = out.scrollHeight; }
    print(`<span class="dim">Digite <span class="hi">help</span> ou clique nos botões abaixo. Você é o usuário <span class="hi">tux</span> (UID 1000).</span>`);

    const modeStr = (n) => { const i = inodes[n]; if (i.type === 'l') return 'lrwxrwxrwx'; let s = '-'; for (let k = 8; k >= 0; k--) s += (i.mode >> k) & 1 ? 'rwx'[(8 - k) % 3] : '-'; return s; };
    const size = n => { const i = inodes[n]; return i.type === 'l' ? i.target.length : i.data.length; };
    function can(n, perm, uid) {
      if (uid === 0) return true;
      const i = inodes[n]; const groups = USERS[UNAME[uid]].groups;
      const shift = i.uid === uid ? 6 : groups.includes(i.gid) ? 3 : 0;
      return (i.mode >> (shift + { r: 2, w: 1, x: 0 }[perm])) & 1;
    }
    function resolve(name) { // segue symlink
      let n = dir[name], hops = 0;
      while (n !== undefined && inodes[n].type === 'l' && hops++ < 8) n = dir[inodes[n].target];
      return n;
    }
    function parseMode(spec, cur) {
      if (/^[0-7]{3}$/.test(spec)) return parseInt(spec, 8);
      let m = cur;
      for (const part of spec.split(',')) {
        const r = part.match(/^([ugoa]*)([+\-=])([rwxX]*)$/); if (!r) return null;
        let who = r[1] || 'a'; if (who.includes('a')) who = 'ugo';
        for (const w of who) {
          const sh = { u: 6, g: 3, o: 0 }[w];
          let bits = 0; if (r[3].includes('r')) bits |= 4; if (r[3].includes('w')) bits |= 2; if (r[3].includes('x') || (r[3].includes('X') && (m & 0o111))) bits |= 1;
          if (r[2] === '+') m |= bits << sh; else if (r[2] === '-') m &= ~(bits << sh); else m = (m & ~(7 << sh)) | (bits << sh);
        }
      }
      return m;
    }

    const CMDS = {
      help() {
        return `Comandos: <span class="hi">ls</span> [-l -i -a] · <span class="hi">cat</span> · <span class="hi">echo</span> txt &gt; arq · <span class="hi">touch</span> · <span class="hi">chmod</span> (octal ou u+x) · <span class="hi">chown</span> dono[:grupo] · <span class="hi">ln</span> [-s] · <span class="hi">rm</span> · <span class="hi">mv</span> · <span class="hi">stat</span> · <span class="hi">whoami</span> · <span class="hi">id</span> · <span class="hi">groups</span> · <span class="hi">sudo</span> cmd · <span class="hi">df -h</span> · <span class="hi">lsblk</span> · <span class="hi">uptime</span> · <span class="hi">clear</span>`;
      },
      clear() { out.innerHTML = ''; return null; },
      whoami(a, uid) { return UNAME[uid]; },
      id(a, uid) { const u = USERS[UNAME[uid]]; return `uid=${uid}(${UNAME[uid]}) gid=${u.groups[0]}(${GNAME[u.groups[0]]}) grupos=${u.groups.map(g => `${g}(${GNAME[g]})`).join(',')}`; },
      groups(a, uid) { return USERS[UNAME[uid]].groups.map(g => GNAME[g]).join(' '); },
      ls(args) {
        const flags = args.filter(x => x.startsWith('-')).join('');
        let names = args.filter(x => !x.startsWith('-'));
        if (!names.length) names = Object.keys(dir).sort();
        const L = flags.includes('l'), I = flags.includes('i');
        const lines = [];
        for (const nm of names) {
          const n = dir[nm];
          if (n === undefined) { lines.push(`<span class="err">ls: não foi possível acessar '${esc(nm)}': Arquivo ou diretório inexistente</span>`); continue; }
          const i = inodes[n];
          const broken = i.type === 'l' && resolve(nm) === undefined;
          const exe = i.type === 'f' && (i.mode & 0o111);
          let shown = `<span class="${i.type === 'l' ? (broken ? 'err' : 'lnk') : exe ? 'exe' : ''}">${esc(nm)}</span>`;
          if (L && i.type === 'l') shown += ` -&gt; ${esc(i.target)}${broken ? ' <span class="err">(quebrado)</span>' : ''}`;
          const pre = I ? `<span class="hi">${n}</span> ` : '';
          if (L) lines.push(`${pre}${modeStr(n)} ${i.nlink} ${UNAME[i.uid]} ${GNAME[i.gid]} ${String(size(n)).padStart(4)} ${flags.includes('u') ? i.atime : i.mtime} ${shown}`);
          else lines.push(pre + shown);
        }
        return L ? `total ${lines.length * 4}\n` + lines.join('\n') : lines.join('  ');
      },
      cat(args, uid) {
        if (!args.length) return '<span class="err">cat: falta o nome do arquivo</span>';
        return args.map(nm => {
          if (dir[nm] === undefined) return `<span class="err">cat: ${esc(nm)}: Arquivo ou diretório inexistente</span>`;
          const n = resolve(nm);
          if (n === undefined) return `<span class="err">cat: ${esc(nm)}: Arquivo ou diretório inexistente</span> <span class="dim">(soft link quebrado: aponta para "${esc(inodes[dir[nm]].target)}", que não existe mais)</span>`;
          if (!can(n, 'r', uid)) return `<span class="err">cat: ${esc(nm)}: Permissão negada</span> <span class="dim">(${UNAME[uid]} não tem "r" em ${modeStr(n)})</span>`;
          inodes[n].atime = now();
          return esc(inodes[n].data);
        }).join('\n');
      },
      touch(args, uid) {
        for (const nm of args) {
          if (dir[nm] === undefined) dir[nm] = newInode({ type: 'f', mode: 0o644, uid, gid: USERS[UNAME[uid]].groups[0], data: '' });
          else { const n = resolve(nm); if (n !== undefined) { const t = now(); Object.assign(inodes[n], { mtime: t, atime: t, ctime: t }); } }
        }
        return args.length ? '' : '<span class="err">touch: falta o nome do arquivo</span>';
      },
      echo(args, uid, raw) {
        const m = raw.match(/^echo\s+(.*?)\s*(>>?)\s*(\S+)\s*$/);
        if (!m) return esc(args.join(' ').replace(/^["']|["']$/g, ''));
        const txt = m[1].replace(/^["']|["']$/g, ''), nm = m[3];
        let n = dir[nm] !== undefined ? resolve(nm) : undefined;
        if (dir[nm] === undefined) { dir[nm] = newInode({ type: 'f', mode: 0o644, uid, gid: USERS[UNAME[uid]].groups[0], data: '' }); n = dir[nm]; }
        if (n === undefined) return `<span class="err">bash: ${esc(nm)}: link quebrado</span>`;
        if (!can(n, 'w', uid)) return `<span class="err">bash: ${esc(nm)}: Permissão negada</span> <span class="dim">(sem "w")</span>`;
        inodes[n].data = m[2] === '>>' && inodes[n].data ? inodes[n].data + '\n' + txt : txt;
        inodes[n].mtime = inodes[n].ctime = now();
        return '';
      },
      chmod(args, uid) {
        if (args.length < 2) return '<span class="err">uso: chmod MODO arquivo (ex.: chmod 755 script.sh ou chmod u+x script.sh)</span>';
        const recursive = args[0] === '-R'; if (recursive) args = args.slice(1);
        const spec = args[0];
        return args.slice(1).map(nm => {
          if (dir[nm] === undefined) return `<span class="err">chmod: '${esc(nm)}': Arquivo ou diretório inexistente</span>`;
          const n = resolve(nm); if (n === undefined) return `<span class="err">chmod: '${esc(nm)}': link quebrado</span>`;
          if (uid !== 0 && inodes[n].uid !== uid) return `<span class="err">chmod: alterando as permissões de '${esc(nm)}': Operação não permitida</span> <span class="dim">(só o dono ou o root)</span>`;
          const m = parseMode(spec, inodes[n].mode);
          if (m === null) return `<span class="err">chmod: modo inválido: '${esc(spec)}'</span>`;
          inodes[n].mode = m; inodes[n].ctime = now();
          return `<span class="dim">${esc(nm)} agora é ${modeStr(n)} (${m.toString(8).padStart(3, '0')})</span>`;
        }).join('\n');
      },
      chown(args, uid) {
        if (args[0] === '-R') args = args.slice(1);
        if (args.length < 2) return '<span class="err">uso: chown dono[:grupo] arquivo</span>';
        const m = args[0].match(/^([a-z]*)(?:[:.]([a-z]*))?$/);
        if (!m) return '<span class="err">chown: formato inválido</span>';
        const [, u, g] = m;
        if (u && NAMEU[u] === undefined) return `<span class="err">chown: usuário inválido: '${esc(u)}'</span>`;
        if (g && NAMEG[g] === undefined) return `<span class="err">chown: grupo inválido: '${esc(g)}'</span>`;
        return args.slice(1).map(nm => {
          if (dir[nm] === undefined) return `<span class="err">chown: '${esc(nm)}': Arquivo inexistente</span>`;
          const n = resolve(nm);
          if (uid !== 0) return `<span class="err">chown: alterando o dono de '${esc(nm)}': Operação não permitida</span> <span class="dim">(dica: use sudo)</span>`;
          if (u) inodes[n].uid = NAMEU[u]; if (g) inodes[n].gid = NAMEG[g]; inodes[n].ctime = now();
          return `<span class="dim">${esc(nm)}: dono=${UNAME[inodes[n].uid]} grupo=${GNAME[inodes[n].gid]}${!u ? ' (só o grupo mudou)' : !g ? ' (só o dono mudou)' : ''}</span>`;
        }).join('\n');
      },
      ln(args, uid) {
        const soft = args[0] === '-s'; if (soft) args = args.slice(1);
        if (args.length !== 2) return '<span class="err">uso: ln [-s] original novo</span>';
        const [src, dst] = args;
        if (dir[dst] !== undefined) return `<span class="err">ln: falha ao criar '${esc(dst)}': Arquivo existe</span>`;
        if (soft) { dir[dst] = newInode({ type: 'l', target: src, mode: 0o777, uid, gid: USERS[UNAME[uid]].groups[0] }); return `<span class="dim">soft link: novo inode ${dir[dst]} que guarda o caminho "${esc(src)}"</span>`; }
        if (dir[src] === undefined) return `<span class="err">ln: falha ao acessar '${esc(src)}': Arquivo inexistente</span>`;
        dir[dst] = dir[src]; inodes[dir[src]].nlink++; inodes[dir[src]].ctime = now();
        return `<span class="dim">hard link: "${esc(dst)}" é mais um nome para o inode ${dir[src]} (agora com ${inodes[dir[src]].nlink} links)</span>`;
      },
      rm(args, uid) {
        args = args.filter(a => !a.startsWith('-'));
        return args.map(nm => {
          const n = dir[nm];
          if (n === undefined) return `<span class="err">rm: não foi possível remover '${esc(nm)}': Arquivo inexistente</span>`;
          delete dir[nm]; inodes[n].nlink--;
          if (inodes[n].nlink <= 0) { delete inodes[n]; return `<span class="dim">removido. Contador chegou a 0 → inode ${n} liberado e blocos marcados como livres.</span>`; }
          inodes[n].ctime = now();
          return `<span class="dim">removido o nome "${esc(nm)}". O inode ${n} continua vivo (ainda tem ${inodes[n].nlink} link).</span>`;
        }).join('\n');
      },
      mv(args) {
        if (args.length !== 2) return '<span class="err">uso: mv origem destino</span>';
        const [a, c] = args; if (dir[a] === undefined) return `<span class="err">mv: '${esc(a)}': Arquivo inexistente</span>`;
        dir[c] = dir[a]; delete dir[a]; inodes[dir[c]].ctime = now();
        return `<span class="dim">mesmo inode ${dir[c]}, só o nome no diretório mudou.</span>`;
      },
      stat(args) {
        const nm = args[0]; const n = dir[nm]; if (n === undefined) return `<span class="err">stat: '${esc(nm || '')}': Arquivo inexistente</span>`;
        const i = inodes[n];
        return `  Arquivo: ${esc(nm)}${i.type === 'l' ? ' -> ' + esc(i.target) : ''}\n  Tamanho: ${size(n)}  Blocos: ${i.blocks.join(',')}  ${i.type === 'l' ? 'link simbólico' : 'arquivo comum'}\n    Inode: <span class="hi">${n}</span>  Links: <span class="hi">${i.nlink}</span>\n   Acesso: (${i.mode.toString(8).padStart(4, '0')}/${modeStr(n)})  Uid: ${UNAME[i.uid]}  Gid: ${GNAME[i.gid]}\n   Acesso (atime): ${i.atime}\nModificação (mtime): ${i.mtime}\n Alteração (ctime): ${i.ctime}`;
      },
      df(args) { return args.includes('-T') ? 'Sist. Arq.  Tipo  Tam.  Usado Disp. Uso% Montado em\n/dev/sda2   ext4  238G  138G  85G   58%  /\n/dev/sda1   vfat  511M  6,1M  505M  1%   /boot/efi' : 'Sist. Arq.  Tam.  Usado Disp. Uso% Montado em\n/dev/sda2   238G  138G  85G   58%  /\n/dev/sda1   511M  6,1M  505M  1%   /boot/efi\n/dev/sdb    3,6G  3,6G  31M   99%  /media/tux/DISK'; },
      lsblk(args) { return args.some(a => a.includes('f')) ? 'NAME   FSTYPE LABEL UUID         MOUNTPOINT\nsda\n├─sda1 vfat         C6E0-9B61    /boot/efi\n└─sda2 ext4         7f669e0f-... /\nsdb    vfat   DISK  103B-E5B5    /media/tux/DISK' : 'NAME   MAJ:MIN RM   SIZE RO TYPE MOUNTPOINT\nsda      8:0    0 238,5G  0 disk\n├─sda1   8:1    0   512M  0 part /boot/efi\n└─sda2   8:2    0   238G  0 part /\nsdb      8:16   1   3,6G  0 disk /media/tux/DISK'; },
      uptime() { return ' 15:29:03 up 14 min,  2 users,  load average: 2.92, 4.48, 5.20'; },
      lscpu() { return 'Architecture:  x86_64\nCPU(s):        4'; },
      pgrep(args) { return args[0] ? String(1000 + (args[0].length * 1373) % 9000) : '<span class="err">pgrep: falta o padrão</span>'; },
      sudo(args, uid, raw) {
        if (!args.length) return '<span class="err">uso: sudo comando</span>';
        if (args[0] === '-i' || (args[0] === 'su' && args.length === 1)) { user.name = 'root'; setPs1(); return '<span class="dim">[sudo] senha para tux: ****  → agora você está num shell de root. Digite exit para voltar.</span>'; }
        const r = run(raw.replace(/^sudo\s+/, ''), 0);
        return `<span class="dim">[sudo] senha para tux: ****</span>` + (r ? '\n' + r : '');
      },
      exit() { if (user.name === 'root') { user.name = 'tux'; setPs1(); return '<span class="dim">voltou para tux</span>'; } return '<span class="dim">(aqui o exit não fecha nada)</span>'; },
      mkdir() { return '<span class="dim">diretórios não estão neste simulador — foque em arquivos e links.</span>'; },
      cd() { return '<span class="dim">este simulador tem só um diretório.</span>'; },
      pwd() { return P.cwd.replace('~', '/home/tux'); }
    };
    function run(raw, uid) {
      const parts = raw.trim().split(/\s+/); const cmd = parts[0], args = parts.slice(1);
      if (!CMDS[cmd]) return `<span class="err">${esc(cmd)}: comando não encontrado</span> <span class="dim">(digite help)</span>`;
      return CMDS[cmd](args, uid, raw.trim());
    }
    function exec(raw) {
      if (!raw.trim()) return;
      minute += 3;
      hist.push(raw); hi = hist.length;
      print(`<span class="${user.name === 'root' ? 'err' : 'hi'}" style="color:${user.name === 'root' ? '#ff8f7a' : '#8be38f'}">${esc(ps1.textContent)}</span> ${esc(raw)}`);
      const r = run(raw, USERS[user.name].uid);
      if (r) print(r);
      if (P.viz) drawViz();
    }
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') { exec(input.value); input.value = ''; }
      else if (e.key === 'ArrowUp') { if (hi > 0) { hi--; input.value = hist[hi]; } e.preventDefault(); }
      else if (e.key === 'ArrowDown') { if (hi < hist.length - 1) { hi++; input.value = hist[hi]; } else { hi = hist.length; input.value = ''; } }
    });
    $('.shell-chips', b).addEventListener('click', e => { const c = e.target.closest('[data-c]'); if (c) { exec(c.dataset.c); input.focus({ preventScroll: true }); } });
    $('.shell-out', b).addEventListener('click', () => input.focus({ preventScroll: true }));

    /* desenho nomes → inodes → blocos */
    function drawViz() {
      const v = $('.inode-viz', b);
      const names = Object.keys(dir).sort();
      const used = Object.keys(inodes);
      v.innerHTML = `<div class="col"><h5>Diretório (nomes)</h5>${names.map(n => `<div class="box" data-name="${esc(n)}">${esc(n)}</div>`).join('') || '<p class="pen">vazio</p>'}</div>
        <div class="col"><h5>Inodes</h5>${used.map(n => { const i = inodes[n]; return `<div class="box" data-ino="${n}">#${n}<br><small>${i.type === 'l' ? 'soft → ' + esc(i.target) : 'arquivo'} · links: ${i.nlink}</small></div>`; }).join('')}</div>
        <div class="col"><h5>Blocos de dados</h5>${used.map(n => { const i = inodes[n]; return `<div class="box" data-blk="${n}">bloco ${i.blocks[0]}<br><small>${esc((i.type === 'l' ? '"' + i.target + '"' : i.data).slice(0, 22))}…</small></div>`; }).join('')}</div>
        <svg></svg>`;
      requestAnimationFrame(() => {
        const svg = $('svg', v), R = v.getBoundingClientRect();
        if (!R.width || getComputedStyle(v).gridTemplateColumns.split(' ').length < 3) { svg.innerHTML = ''; return; }
        const pt = (elx, side) => { const r = elx.getBoundingClientRect(); return [side === 'r' ? r.right - R.left : r.left - R.left, r.top - R.top + r.height / 2]; };
        let paths = '';
        names.forEach(nm => {
          const a = $(`[data-name="${CSS.escape(nm)}"]`, v), c = $(`[data-ino="${dir[nm]}"]`, v);
          if (a && c) { const [x1, y1] = pt(a, 'r'), [x2, y2] = pt(c, 'l'); paths += `<path d="M${x1} ${y1} C ${x1 + 30} ${y1}, ${x2 - 30} ${y2}, ${x2} ${y2}" stroke="var(--t9)" stroke-width="2" fill="none"/>`; }
        });
        used.forEach(n => {
          const a = $(`[data-ino="${n}"]`, v), c = $(`[data-blk="${n}"]`, v);
          if (a && c) { const [x1, y1] = pt(a, 'r'), [x2, y2] = pt(c, 'l'); paths += `<path d="M${x1} ${y1} L ${x2} ${y2}" stroke="var(--ink-faint)" stroke-width="2" fill="none"/>`; }
          const i = inodes[n];
          if (i.type === 'l') {
            const t = $(`[data-name="${CSS.escape(i.target)}"]`, v);
            if (t) { const [x1, y1] = pt(a, 'l'), [x2, y2] = pt(t, 'r'); paths += `<path d="M${x1} ${y1} C ${x1 - 40} ${y1 - 30}, ${x2 + 40} ${y2 - 30}, ${x2 + 4} ${y2}" stroke="var(--red-pen)" stroke-width="2" stroke-dasharray="5 4" fill="none" marker-end="url(#ah)"/>`; }
            else a.classList.add('broken');
          }
        });
        svg.setAttribute('width', R.width); svg.setAttribute('height', R.height);
        svg.innerHTML = `<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--red-pen)"/></marker></defs>${paths}`;
      });
    }
    if (P.viz) { drawViz(); window.addEventListener('resize', () => el.isConnected && drawViz()); }
  }
  widget('shell', makeShell);
})();
