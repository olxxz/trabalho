/* Núcleo: registro de páginas, armazenamento, utilitários */
window.SISOP = (function () {
  const PAGES = [];
  const WIDGETS = {};

  const store = {
    get(k, def) {
      try { const v = localStorage.getItem('sisop-' + k); return v == null ? def : JSON.parse(v); }
      catch (e) { return def; }
    },
    set(k, v) { try { localStorage.setItem('sisop-' + k, JSON.stringify(v)); } catch (e) {} }
  };

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.from((root || document).querySelectorAll(sel)); }
  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

  let toastT;
  function toast(msg) {
    const t = $('#toast'); if (!t) return;
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2600);
  }

  /* Helpers para escrever conteúdo */
  const H = {
    sec(id, title, body, opts = {}) {
      return `<section class="sec" id="${id}" data-title="${esc(title)}">
        <h2>${title}${opts.stamp ? ` <span class="stamp">${opts.stamp}</span>` : ''}</h2>
        ${body}
        <div class="checkpoint" data-check="${id}"><label><input type="checkbox"> Entendi esta parte</label></div>
      </section>`;
    },
    tldr(items, title = 'TL;DR — o que decorar') {
      return `<div class="index-card rv"><span class="tape"></span><span class="card-title">${title}</span><ul>${items.map(i => `<li>${i}</li>`).join('')}</ul></div>`;
    },
    eli5(title, body) { return `<details class="eli5"><summary>${title}</summary>${body}</details>`; },
    term(lines) {
      // linhas começando com "$ " ou "# " viram prompt; "//" vira comentário
      const html = lines.split('\n').map(l => {
        if (/^\s*[$#] /.test(l)) return `<span class="p">${esc(l.slice(0, l.indexOf(' ') + 1))}</span>${esc(l.slice(l.indexOf(' ') + 1))}`;
        if (/^\s*\/\//.test(l)) return `<span class="c">${esc(l)}</span>`;
        return `<span class="o">${esc(l)}</span>`;
      }).join('\n');
      return `<div class="term rv">${html}</div>`;
    },
    table(head, rows) {
      return `<div class="tbl-wrap rv"><table class="nb"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    },
    widget(name, title, help = '', attrs = '') {
      return `<div class="widget rv" data-widget="${name}" ${attrs}><span class="widget-title">${title}</span>${help ? `<p class="widget-help">${help}</p>` : ''}<div class="w-body"></div></div>`;
    },
    callout(kind, html) { return `<div class="callout ${kind} rv">${html}</div>`; },
    note(html) { return `<aside class="margin-note">${html}</aside>`; }
  };

  return { PAGES, WIDGETS, store, $, $$, esc, toast, H, page(p) { PAGES.push(p); }, widget(n, fn) { WIDGETS[n] = fn; } };
})();
