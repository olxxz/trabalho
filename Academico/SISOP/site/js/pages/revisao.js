(function () {
  const { H } = SISOP;
  SISOP.page({
    id: 'revisao', num: '1–6', short: 'Revisão', title: 'Revisão rápida dos tópicos 1 a 6', color: 'var(--tr)',
    render() {
      return `
      <span class="kicker">Tópicos 1 a 6 · revisão</span>
      <h1>Revisão rápida (1 a 6)</h1>
      <p class="lead">Isso foi da 1ª prova, mas aparece como base nos tópicos novos (comandos, terminal, diretórios). Leia por cima — o foco agora é 7, 8, 9 e Processos.</p>
      <nav class="page-toc" data-toc></nav>

      ${H.sec('r-unix', '1. UNIX, GNU e Linux', `
        ${H.tldr([
          '<b>Time sharing</b>: McCarthy (1959), CTSS de Corbató no MIT (1961) — 1º uso de senhas; termo <b>daemon</b>.',
          '<b>MULTICS</b> (1969): MIT (Projeto MAC) + Bell Labs + GE. Ken Thompson e Dennis Ritchie fazem o <b>UNICS</b> → <b>UNIX</b> (1970), primeiro em Assembly.',
          'Thompson cria a linguagem <b>B</b>; Ritchie cria o <b>C</b> (NB → C) e o UNIX é reescrito em C (1973). Pipes: ideia de <b>Douglas McIlroy</b>.',
          'Berkeley → <b>BSD</b> (UNIX acadêmico). Depois da versão 7, o UNIX fecha o código.',
          '<b>Richard Stallman</b>: projeto <b>GNU</b> (1983, "GNU\'s Not Unix"), <b>FSF</b> (1985), licença <b>GPL</b> (1989), gcc, Emacs, GDB. Kernel GNU = Hurd (não terminou).',
          '4 liberdades do software livre: <b>executar, modificar, redistribuir, distribuir versões novas</b>. "Free" = livre, não grátis.',
          '<b>Minix</b> (Tanenbaum, 1986). <b>POSIX</b> (1988, IEEE). <b>Linus Torvalds</b> anuncia o kernel Linux em 1991 (aniversário 5 de outubro). Mascote <b>Tux</b>.',
          'O SO certo é <b>GNU/Linux</b>: GNU é ~28% do código, o kernel Linux ~3%.'
        ])}
      `)}

      ${H.sec('r-apple', '2. Apple × Microsoft', `
        ${H.tldr([
          'Apple: Jobs, Wozniak e Wayne. Apple I (1976), Apple II. Jobs vê o <b>Xerox Alto</b> (interface gráfica) → Lisa e Macintosh.',
          'Microsoft: Bill Gates e Paul Allen (1975), BASIC para o Altair. Compraram o <b>QDOS/86-DOS</b> por US$ 50 mil → <b>MS-DOS</b> (1982).',
          'Windows 1.0 (1985) · 3.0/3.1 · 95 (menu Iniciar, barra de tarefas) · <b>NT</b> (multiusuário, NTFS, C/C++) · XP (2001, kernel NT, sem DOS).',
          'iOS é Unix-like. <b>Android</b> usa um fork do kernel Linux. <b>WSL</b> = Windows Subsystem for Linux (2019).'
        ])}
      `)}

      ${H.sec('r-distro', '3. Distribuições', `
        ${H.tldr([
          'Distro = kernel Linux + componentes GNU + gerenciador de pacotes + interface. Muda o <b>gerenciador de pacotes</b> e o <b>desktop</b>.',
          'Primeiras: MCC Interim (1992), TAMU (1º com X Window), SLS → <b>Slackware</b> (1993, a mais antiga ainda mantida).',
          '<b>Debian</b> (1993, Ian Murdock; Debra + Ian): .deb, dpkg, apt; seções <b>main, contrib, non-free</b>; versões com nomes do Toy Story.',
          'Baseadas no Debian: <b>Ubuntu</b> (2004, Shuttleworth) → Mint, Zorin; <b>Kali</b> (segurança).',
          'Red Hat (1994) → <b>Fedora</b>, <b>RHEL</b>, CentOS; usam <b>RPM</b>. SUSE (YaST). <b>Arch</b> (pacman, rolling release) → Manjaro, EndeavourOS. <b>Gentoo</b> (compila do fonte, Portage).'
        ])}
      `)}

      ${H.sec('r-term', '4. Terminal e estrutura de diretórios', `
        ${H.tldr([
          '<b>Shell</b> = interpretador de comandos (a "casca" do SO). sh (Bourne, 1977) → <b>BASH</b> (Bourne-Again SHell, Brian Fox, 1989). zsh é padrão no macOS.',
          'Pseudo-terminal = emulador (<kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>T</kbd>), vira <code>/dev/pts/N</code>. <code>tty</code> = teletypewriter, consoles virtuais (<kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>F3</kbd>).',
          'Prompt <code>#</code> = root · <code>$</code> = usuário comum.',
          '<code>cd ..</code> sobe · <code>cd</code> vai para o home · <code>cd -</code> volta ao anterior (OLDPWD).',
          '<code>su linus</code> troca de usuário · <code>su -</code> vira root carregando o ambiente · <code>su -c "cmd" user</code>.'
        ])}
        ${H.table(['Diretório', 'Conteúdo'], [
          ['<code>/bin</code>, <code>/sbin</code>', 'Executáveis essenciais (sbin = administração). Hoje são links para <code>/usr/bin</code> e <code>/usr/sbin</code>.'],
          ['<code>/boot</code>', 'Arquivos do GRUB e imagens do kernel.'],
          ['<code>/dev</code>', 'Arquivos de dispositivos (hardware).'],
          ['<code>/etc</code>', 'Arquivos de configuração (passwd, group, shadow, fstab, sudoers…).'],
          ['<code>/home</code>', 'Pastas dos usuários.'],
          ['<code>/lib</code>', 'Bibliotecas, módulos do kernel, drivers.'],
          ['<code>/lost+found</code>', 'Arquivos que perderam o vínculo com inodes (recuperados pelo <code>fsck</code>).'],
          ['<code>/media</code> · <code>/mnt</code>', 'Montagem automática de mídias removíveis · montagem manual.'],
          ['<code>/opt</code>', 'Programas fora da distro (Chrome).'],
          ['<code>/proc</code> · <code>/sys</code>', 'Filesystems virtuais do kernel (processos / hardware).'],
          ['<code>/root</code>', 'Home do root (disponível mesmo em crise).'],
          ['<code>/tmp</code>', 'Temporários, apagados no boot.'],
          ['<code>/usr</code>', 'Unix shared resources: maior parte dos programas.'],
          ['<code>/var</code>', 'Conteúdo variável: logs, spool, bancos de dados.']
        ])}
      `)}

      ${H.sec('r-pac', '5. Pacotes', `
        ${H.table(['Comando', 'Faz'], [
          ['<code>dpkg -i pac.deb</code>', 'Instala .deb (não resolve dependências).'],
          ['<code>dpkg -r</code> / <code>-P</code>', 'Remove mantendo config / remove tudo (purge).'],
          ['<code>dpkg -L</code> / <code>-l</code>', 'Arquivos do pacote / lista pacotes.'],
          ['<code>apt update</code>', 'Atualiza a <b>lista</b> de pacotes (não instala nada).'],
          ['<code>apt upgrade</code>', 'Atualiza os pacotes instalados.'],
          ['<code>apt install</code> / <code>remove</code> / <code>purge</code>', 'Instala / remove mantendo config / remove com config.'],
          ['<code>apt-cache search</code> / <code>showpkg</code>', 'Procura / mostra dados do pacote.'],
          ['<code>/etc/apt/sources.list</code>', 'Repositórios: <code>deb url distribuição seção</code>.'],
          ['<code>rpm -iv</code>, <code>-qa</code>, <code>-e</code>, <code>-U</code>', 'Red Hat: instala, lista, remove, atualiza.'],
          ['<code>yum install</code> / <code>update</code>', 'Gerenciador RPM que resolve dependências (Fedora).']
        ])}
      `)}

      ${H.sec('r-cmd', '6. Comandos', `
        ${H.table(['Comando', 'Resumo'], [
          ['<code>which</code>', 'Caminho completo de um comando.'],
          ['<code>file</code>', 'Tipo do arquivo (MIME com <code>--mime-type</code>).'],
          ['<code>$(cmd)</code>', 'Command substitution: saída de um vira argumento de outro.'],
          ['<code>ls -l -h -a -i -u -S -t -r -R</code>', 'Detalhes, humano, ocultos, inode, atime, por tamanho, por data, inverte, recursivo.'],
          ['<code>man</code>', 'Manual (<code>/expressão</code> busca, <code>q</code> sai).'],
          ['<code>printenv</code> / <code>export</code> / <code>unset</code> / <code>set</code>', 'Variáveis de ambiente (passam para filhos) × variáveis de shell (só o shell atual).'],
          ['<code>crontab -e / -l / -r</code>', 'Agenda tarefas (<code>* * * * *</code> = minuto hora dia mês dia-semana).'],
          ['<code>cat -n</code>, <code>mkdir -p</code>, <code>cp -r</code>, <code>mv</code>, <code>rm -r</code>', 'Arquivos e diretórios.'],
          ['<code>tar cvf / czvf / tvf / xvf</code>', 'Cria, cria comprimido (gzip), lista, extrai.'],
          ['<code>?</code> <code>*</code> <code>[a-z]</code> <code>[^t]</code>', 'Globbing: 1 caractere, 0+ caracteres, conjunto, negação.'],
          ['<code>find / -name -type -mtime -size -user -perm -exec</code>', 'Busca no disco (por nome, tipo, MACtime, tamanho, dono, permissão).'],
          ['<code>locate</code> + <code>updatedb</code>', 'Busca rápida por índice.'],
          ['<code>grep -v -i -n -c -r -E -F</code>', 'Filtra linhas (inverte, ignora caixa, nº linha, conta, recursivo, regex estendida, fixa).'],
          ['<code>cut -d: -f1</code> · <code>sort -t: -k5 -n -r</code>', 'Seleciona campos · ordena.']
        ])}
        ${H.callout('tip', `<b>Ligação com o tópico 9:</b> <code>find -mtime/-atime/-ctime</code> usa exatamente o MACtime, e <code>find -links 3</code> conta hard links.`)}
      `)}

      <div class="pager"><a class="btn" href="#/tp">← Processos</a><a class="btn primary" href="#/cola">Folha de cola →</a></div>`;
    }
  });
})();
