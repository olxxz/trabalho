(function () {
  const { H } = SISOP;
  SISOP.page({
    id: 'tp', num: 'P', short: 'Processos', title: 'Processos', color: 'var(--tp)',
    render() {
      return `
      <span class="kicker">Processos</span>
      <h1>Processos</h1>
      <p class="lead">O conceito central de qualquer sistema operacional: um programa em execução. Como o SO divide uma CPU entre todos, o que ele guarda de cada processo e como a memória é organizada.</p>
      <nav class="page-toc" data-toc></nav>

      ${H.sec('tp-o-que', 'O que é um processo e o que o SO gerencia', `
        ${H.tldr([
          '<b>Processo</b> = instância <b>em execução</b> de um programa executável.',
          'O SO tem <b>5 gerenciamentos</b>: dispositivos de E/S (drivers) · arquivos · <b>processos</b> · <b>memória</b> · segurança.',
          '<b>Time sharing</b>: a CPU alterna entre processos a cada milissegundos → <b>pseudoparalelismo</b> (ilusão de paralelismo).',
          'Cada processo tem um <b>PID</b> (Process IDentifier). <code>pgrep nome</code> devolve o PID.',
          '<code>/proc</code> = filesystem virtual do kernel. Cada diretório numérico é o PID de um processo.'
        ])}
        ${H.table(['Gerenciamento', 'Função'], [
          ['1. Dispositivos de E/S', 'Drivers: recebe dos dispositivos de entrada, entrega aos de saída.'],
          ['2. Arquivos', 'Filesystem na memória secundária: criar/excluir arquivos e diretórios.'],
          ['3. Processos', 'Gerencia a CPU: <b>criar, agendar (escalonar) e encerrar</b> processos.'],
          ['4. Memória', 'Alocar e desalocar endereços de memória.'],
          ['5. Segurança', 'Antivírus e firewall: bloquear/permitir atividades.']
        ])}
        ${H.term(`$ pgrep find
11122
$ cd /proc/$(pgrep firefox)
$ cat status        // também: cmdline, oom_score...`)}
        ${H.widget('timeshare', 'time_sharing.sim', 'Uma CPU, quatro processos. Ajuste a velocidade da troca e veja a ilusão de que todos rodam juntos.')}
      `)}

      ${H.sec('tp-ctx', 'Mudança de contexto, PCB e tabela de processos', `
        ${H.tldr([
          'Só existe <b>um contador de programa físico</b>. Cada processo tem o seu "contador lógico", salvo/carregado na troca.',
          '<b>Mudança de contexto</b> = trocar um processo por outro. <b>Contexto</b> = conjunto de informações do processo.',
          '<b>PCB</b> (Bloco de Controle de Processo): guarda o contexto. Fica na <b>memória principal</b>, área exclusiva do SO.',
          '<b>Tabela de processos</b>: ponteiros para os PCBs. O <b>índice</b> da entrada é o <b>PID</b>.',
          'PCB = <b>contexto de hardware</b> + <b>contexto de software</b> + <b>espaço de endereçamento</b>.'
        ])}
        <div class="cards">
          <div class="card" style="--c:var(--tp)"><h4>Contexto de hardware</h4><p>Conteúdo dos <b>registradores</b> da CPU, carregados de volta antes do processo voltar a rodar.</p></div>
          <div class="card" style="--c:var(--t9)"><h4>Contexto de software</h4><p>Definido na criação: <b>privilégios</b> (o que pode acessar) e <b>quotas</b> (limites de recursos).</p></div>
          <div class="card" style="--c:var(--t8)"><h4>Espaço de endereçamento</h4><p>Área de memória <b>própria</b> do processo, protegida pelo SO contra os outros processos.</p></div>
        </div>
        <h3>Registradores do contexto de hardware <span class="stamp">cai na prova</span></h3>
        ${H.table(['Sigla', 'Nome', 'Guarda'], [
          ['<b>PC</b>', 'Program Counter', 'Endereço da <b>próxima</b> instrução.'],
          ['<b>IR</b>', 'Instruction Register', 'A instrução <b>atual</b> sendo executada.'],
          ['<b>SP</b>', 'Stack Pointer', 'Topo da <b>pilha</b> do processo.'],
          ['<b>MAR</b>', 'Memory Address Register', '<b>Endereço</b> do dado a ler/gravar na RAM.'],
          ['<b>MBR</b>', 'Memory Buffer Register', 'O <b>dado</b> sendo transferido de/para a RAM. (Não confundir com Master Boot Record!)'],
          ['<b>AC</b>', 'Acumulador', 'Resultados das operações lógicas e aritméticas.'],
          ['<b>PSW</b>', 'Program Status Word', '<b>Estado</b> da CPU e do programa.']
        ])}
        ${H.widget('regmatch', 'liga_os_pontos.reg', 'Clique numa sigla e depois na descrição certa.')}
        <h3>Quotas e uso atual</h3>
        <ul>
          <li>Exemplos de quota: máx. de arquivos abertos ao mesmo tempo; tamanho máx. de memória; máx. de operações de E/S pendentes; tamanho máx. de buffer de E/S.</li>
          <li><b>User CPU time</b>: tempo de CPU executando o próprio processo. <b>System CPU time</b>: tempo executando funções do <b>kernel</b> para ele.</li>
          <li><code>memstat</code> mostra o uso de memória por processo.</li>
        </ul>
      `, { stamp: 'muito importante' })}

      ${H.sec('tp-mem', 'Hierarquia de memória, cache e buffer', `
        ${H.tldr([
          '<b>DRAM</b>: carga vaza, precisa de <b>refresh</b> periódico. <b>SRAM</b>: estática, <b>não precisa</b> atualizar (mais rápida, usada em cache).',
          'Memória guarda <b>palavras</b> (32 ou 64 bits). CPU 32 bits → máx. <b>4 GB</b> (2³²) de RAM; 64 bits → <b>18,4 EB</b> (2⁶⁴).',
          'Transferência: secundária ↔ RAM por <b>páginas/segmentos</b>; DRAM ↔ cache por <b>blocos</b>; SRAM (cache) ↔ CPU por <b>palavras</b>.',
          '<b>Caching</b>: acelera o acesso a dados usados <b>repetidamente</b>. <b>Buffering</b>: agiliza o <b>fluxo</b> de dados de uma transmissão.'
        ])}
        ${H.widget('memhier', 'piramide_de_memoria', 'Passe o mouse em cada nível. Em cima: rápido, caro e pequeno. Embaixo: lento, barato e enorme.')}
        <p>Quando a CPU quer ler uma palavra: primeiro testa se ela está na <b>cache</b> (cache hit). Se não estiver, vai buscar na <b>memória principal</b>.</p>
      `)}

      ${H.sec('tp-states', 'Estados de um processo', `
        ${H.tldr([
          '3 estados ativos: <b>Execução (running)</b> · <b>Pronto (ready)</b> · <b>Espera (wait/blocked)</b>.',
          'Mais 2: <b>Criação (created/new)</b> e <b>Terminado (terminated)</b>.',
          'O SO decide a ordem de quem está <b>pronto</b> ganhar a CPU: <b>escalonamento</b>.',
          'Running → Ready: <b>interrupção</b> (acabou a fatia de tempo). Running → Wait: pediu <b>E/S ou evento</b>. Wait → Ready: E/S <b>concluída</b>.',
          '<span class="hl">Wait NUNCA vai direto para Running</span>: precisa passar por Ready.'
        ])}
        ${H.widget('fsm', 'maquina_de_estados', 'Clique nos eventos. Se a transição não existir, o simulador avisa.')}
        <h3>Criação e eliminação</h3>
        <ul>
          <li><b>Criação</b>: o SO cria um <b>novo PCB</b> e aloca espaço de endereçamento. A partir do PCB o SO já sabe que o processo existe, mas ainda <b>não</b> o colocou na lista de prontos.</li>
          <li><b>Eliminação</b>: desaloca os recursos e <b>remove o PCB</b>. Não pode ter mais nenhum recurso, mas o SO ainda mantém algumas informações dele na memória.</li>
          <li>Esperas típicas: terminar a gravação de um arquivo; esperar uma hora determinada para começar.</li>
        </ul>
      `, { stamp: 'cai na prova' })}

      ${H.sec('tp-load', 'Média de carga (load average)', `
        ${H.tldr([
          'Medida do kernel: quantas solicitações de recursos estão <b>pendentes</b> (processos esperando).',
          'Média móvel exponencial dos últimos <b>1, 5 e 15 minutos</b> (<code>uptime</code>, <code>top</code>).',
          '<b>Divida pelo número de CPUs</b> (<code>lscpu</code>) para interpretar.',
          'Por CPU: <b>&lt; 1</b> = uso satisfatório · <b>&gt; 1</b> = saturação · <b>0</b> = fila ociosa.'
        ])}
        ${H.term(`$ uptime
15:29:03 up 14 min, 2 users, load average: 2.92, 4.48, 5.20
$ lscpu | grep "CPU(s)"
CPU(s):  4
// 2.92/4 = 0.73   4.48/4 = 1.12   5.20/4 = 1.30
// agora: CPUs ocupadas ~73% · últimos 5 min: sobrecarga de ~12%
// últimos 15 min: sobrecarga de ~30% → a carga está DIMINUINDO`)}
        ${H.widget('loadavg', 'calculadora_load_average', 'Digite os 3 valores do uptime e o número de CPUs.')}
      `, { stamp: 'cai na prova' })}

      ${H.sec('tp-swap', 'Swapping', `
        ${H.tldr([
          'Pode haver mais processos ativos do que cabe na RAM → usa-se <b>memória virtual</b>.',
          'Swapping: tirar processos (que estão esperando) da RAM para o HD (<b>área de swap</b>) e trazer de volta depois.',
          'Swap é só um <b>ponto de espera</b>: qualquer dado a processar precisa <b>voltar para a RAM</b>.',
          'RAM é de <b>nanossegundos</b>, HD de <b>milissegundos</b> → swap é lento e indesejável (sinal de que falta RAM).'
        ])}
        ${H.callout('warn', `<b>Detalhe do slide:</b> ele escreve "HD (ms 10⁻⁶ s)". Mas mili = 10⁻³ s (10⁻⁶ é micro). Se cair na prova, entenda a ideia: RAM ≈ ns, HD ≈ ms, ou seja, o HD é ~1 milhão de vezes mais lento.`)}
        <p>Com swap, o diagrama de estados ganha dois estados extras: <b>suspenso-pronto</b> (swapped out and ready) e <b>suspenso-bloqueado</b> (swapped out and blocked), que ficam na memória secundária.</p>
      `)}

      ${H.sec('tp-paging', 'Paginação e segmentação', `
        ${H.tldr([
          'Ambas são técnicas de alocação de memória <b>não contígua</b>.',
          '<b>Endereço lógico</b> (virtual): gerado pela CPU; não existe fisicamente. É traduzido para o <b>endereço físico</b>.',
          '<b>Paginação</b>: pedaços de <b>tamanho fixo</b> (páginas). Elimina a <b>fragmentação externa</b>.',
          'Endereço de 32 bits = <b>20 bits nº da página</b> + <b>12 bits offset</b> → páginas de 2¹² = <b>4 KB</b>.',
          'Cada processo tem um <b>PTBR</b> (Page-Table Base Register) que aponta para sua tabela de páginas. Páginas carregadas <b>sob demanda</b>.',
          '<b>Segmentação</b>: pedaços de <b>tamanho variável</b> (segmentos), descritos na <b>tabela de segmentos</b> (base + limite, via <b>STBR</b>). Offset ≥ limite → <b>trap</b> (erro de endereçamento).'
        ])}
        ${H.widget('paging', 'tradutor_de_enderecos', 'Digite um endereço virtual e veja a MMU dividir em página + offset e achar o quadro na RAM.')}
        ${H.table(['', 'Paginação', 'Segmentação'], [
          ['Tamanho dos pedaços', '<b>Fixo</b> (páginas, 4 KB)', '<b>Variável</b> (segmentos)'],
          ['Tabela', 'Tabela de páginas (PTBR)', 'Tabela de segmentos (STBR): base + limite'],
          ['Endereço lógico', 'nº da página + offset', 'nº do segmento + offset'],
          ['Fragmentação', 'Sem externa (pode ter interna na última página)', 'Pode ter externa'],
          ['Proteção', 'Por página', 'Offset comparado ao limite → trap se passar']
        ])}
        ${H.eli5('Paginação × swapping (o slide compara os dois)', `<p><b>Swapping</b> tira o <b>processo inteiro</b> da RAM para o disco. <b>Paginação</b> trabalha com <b>pedacinhos</b>: só as páginas que o processo está usando ficam na RAM; o resto é carregado quando precisar (sob demanda). Por isso um programa enorme pode começar a rodar rápido: só a parte inicial é carregada.</p>`)}
        ${H.widget('segment', 'tradutor_segmentacao', 'Escolha um segmento e um offset. Se passar do limite: trap!')}
      `, { stamp: 'cai na prova' })}

      <div class="pager"><a class="btn" href="#/t9">← Tópico 9</a><a class="btn primary" href="#/atividades">Atividades →</a></div>`;
    }
  });
})();
