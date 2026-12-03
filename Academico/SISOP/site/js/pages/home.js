(function () {
  const { H } = SISOP;
  SISOP.page({
    id: 'inicio', num: '★', short: 'Início', title: 'Missão 9,4', color: 'var(--th)',
    render() {
      return `
      <div class="hero">
        <div>
          <span class="kicker">Sistemas Operacionais · 2ª prova</span>
          <h1>Bora tirar <span class="scribble">esse 9,4<svg viewBox="0 0 200 20" preserveAspectRatio="none"><path d="M3 14 C 40 4, 80 18, 120 9 S 180 6, 197 12"/></svg></span></h1>
          <p class="lead">Tudo dos tópicos <b>7, 8, 9 e Processos</b> explicado do zero, em pedaços curtos, com coisas para clicar. No final, um banco de questões de múltipla escolha com respostas escondidas.</p>
          <div class="row" style="margin-top:14px">
            <a class="btn primary" href="#/t7">Começar pelo tópico 7 →</a>
            <a class="btn" href="#/atividades">Ir direto para as questões</a>
          </div>
        </div>
        <div class="hero-art" id="hero-art" aria-hidden="true"></div>
      </div>

      <section class="sec" id="nota">
        <h2>Quanto eu preciso tirar?</h2>
        <p>Sua média final = (nota do 1º bimestre + nota do 2º bimestre) ÷ 2. Com <b>4,6</b> no 1º, você precisa somar <b>9,4</b> no 2º. O 2º bimestre = <b>prova (vale 7)</b> + <b>atividade (vale 3)</b>.</p>
        ${H.widget('grade', 'calculadora_de_nota.sh', 'Arraste para a nota que você acha que vai tirar na atividade. A calculadora mostra quanto precisa acertar na prova.')}
      </section>

      <section class="sec" id="plano">
        <h2>Plano de menos de 1 semana</h2>
        <p>Cada dia tem blocos de <b>25 minutos</b> (use o pomodoro lá em cima). Marque o que já fez — fica salvo neste navegador.</p>
        ${H.widget('plan', 'plano_de_estudo.txt')}
        ${H.callout('tip', `<b>Por que essa ordem?</b> Permissões (tópico 7) é o assunto mais "matemático" (chmod, octal) — são pontos quase garantidos se você treinar. Depois vem disco (8) e filesystem (9), que se conectam. Processos fecha.`)}
      </section>

      <section class="sec" id="mapa">
        <h2>Mapa da matéria</h2>
        <div class="topic-grid" id="topic-grid"></div>
      </section>

      <section class="sec" id="como">
        <h2>Como usar este site (feito para cabeça TDAH)</h2>
        <div class="cards">
          <div class="card" style="--c:var(--t7)"><h4>Fichas TL;DR</h4><p>Toda seção começa com uma ficha pautada: o mínimo que você precisa decorar. Se o tempo estiver curto, leia só elas.</p></div>
          <div class="card" style="--c:var(--t8)"><h4>Carimbo vermelho</h4><p><span class="stamp">cai na prova</span> marca o que tem mais cara de questão.</p></div>
          <div class="card" style="--c:var(--t9)"><h4>Caixas azuis</h4><p>"Explica como se eu tivesse 5 anos" — abra quando a explicação técnica não entrar.</p></div>
          <div class="card" style="--c:var(--tp)"><h4>Modo foco</h4><p>Botão <b>Foco</b> no topo: esconde o resto e apaga tudo que não é a seção atual.</p></div>
          <div class="card" style="--c:var(--tq)"><h4>Mexa nas coisas</h4><p>Os quadros com borda preta são interativos. Clicar ensina mais rápido que ler.</p></div>
          <div class="card" style="--c:var(--tr)"><h4>Folha de cola</h4><p>Na aba <b>Cola</b> está tudo numa tela só, para revisar no ônibus antes da prova.</p></div>
        </div>
      </section>`;
    }
  });
})();
