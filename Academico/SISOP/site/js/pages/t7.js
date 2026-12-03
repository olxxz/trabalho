(function () {
  const { H } = SISOP;
  SISOP.page({
    id: 't7', num: '7', short: 'Permissões', title: 'Usuários, grupos, poderes e permissões', color: 'var(--t7)',
    render() {
      return `
      <span class="kicker">Tópico 7</span>
      <h1>Usuários, grupos, poderes e permissões</h1>
      <p class="lead">Quem é quem no Linux (UID/GID), onde ficam as contas e senhas, como o <code>sudo</code> te dá poder de root e como ler e mudar as permissões <code>rwx</code>.</p>
      <nav class="page-toc" data-toc></nav>

      ${H.sec('t7-ids', 'Grupos (GID) e usuários (UID)', `
        ${H.tldr([
          'Todo <b>grupo</b> tem um número: <b>GID</b> (Group IDentifier).',
          'Todo <b>usuário</b> tem um número: <b>UID</b> (User IDentifier).',
          'Faixas do slide: <b>0 = root</b> · 0 a 99 kernel · <b>100 a 999 admins/sistema</b> · <b>1000 a 59999 usuários comuns</b>.',
          'Cada usuário tem um <b>grupo primário</b> (padrão) e pode estar em vários <b>grupos secundários</b>.'
        ])}
        <p>O Linux não pensa em nomes, pensa em <span class="hl">números</span>. "tux" é só um apelido para o UID 1000. Quando você cria um usuário com <code>adduser</code>, ele ganha um UID livre a partir de 1000 e um grupo com o mesmo nome (o grupo primário dele).</p>
        ${H.note('root é SEMPRE UID 0. É o número que dá o poder, não o nome "root".')}
        <h3>Comandos de grupo</h3>
        ${H.term(`# addgroup penguins
Adding group 'penguins' (GID 1001) ...
Done.
// o grupo nasce vazio (sem usuários)
$ groups
tux adm cdrom sudo dip plugdev lpadmin lxd sambashare
$ groups root
root : root`)}
        ${H.table(['Comando', 'O que faz'], [
          ['<code>addgroup penguins</code>', 'Cria o grupo <b>sem usuários</b>.'],
          ['<code>groups</code>', 'Mostra os grupos do usuário atual.'],
          ['<code>groups root</code>', 'Mostra os grupos de outro usuário.'],
          ['<code>grep penguins /etc/group</code>', 'Procura o grupo no arquivo de grupos → <code>penguins:x:1001:</code>']
        ])}
        ${H.eli5('Explica como se eu tivesse 5 anos', `<p>Imagine uma escola. Cada aluno tem um <b>número de matrícula</b> (UID) e está em uma <b>turma principal</b> (grupo primário). Mas ele também pode estar no time de futebol e no coral (grupos secundários). O diretor (root) tem a matrícula número 0 e entra em qualquer sala.</p>`)}
      `)}

      ${H.sec('t7-files', 'Os 3 arquivos: /etc/passwd, /etc/group e /etc/shadow', `
        ${H.tldr([
          '<code>/etc/passwd</code>: lista de usuários e o <b>mapeamento nome ↔ UID</b> (todos podem ler).',
          '<code>/etc/group</code>: lista de grupos → <code>nome:x:GID:membros</code>.',
          '<code>/etc/shadow</code>: <b>senhas criptografadas</b> (hash). Só root/grupo shadow lê.',
          'O <b>x</b> no passwd/group significa "a senha não está aqui, está no shadow / gshadow".'
        ])}
        <p>Passe o mouse (ou toque) em cada pedaço das linhas abaixo:</p>
        ${H.widget('anatomy', 'anatomia_/etc/passwd', '', 'data-kind="passwd"')}
        ${H.widget('anatomy', 'anatomia_/etc/shadow', '', 'data-kind="shadow"')}
        <h3>Formato da senha: <code>$id$salt$hash</code> <span class="stamp">cai na prova</span></h3>
        ${H.table(['$id$', 'Algoritmo'], [
          ['<code>$1$</code>', 'MD5'],
          ['<code>$2a$</code>', 'Blowfish'],
          ['<code>$5$</code>', 'SHA-256'],
          ['<code>$6$</code>', 'SHA-512']
        ])}
        <ul>
          <li><b>hash</b>: operação <span class="hl">irreversível</span> (de mão única). Da senha você chega no hash, mas do hash não volta para a senha. Tem tamanho fixo, em hexadecimal, e mudar 1 bit muda o hash inteiro.</li>
          <li><b>salt</b>: um valor aleatório misturado à senha antes do hash. Serve para que <span class="hl">duas senhas iguais não gerem hashes iguais</span> e para dificultar ataques de <b>rainbow table</b> (tabelas de hashes vazados).</li>
        </ul>
        ${H.widget('hash', 'laboratorio_de_hash', 'Digite uma senha. Mude uma letra e veja o hash mudar todo. Depois troque o salt: mesma senha, hash diferente.')}
        ${H.eli5('Por que não guardar a senha "normal"?', `<p>Se alguém roubar o arquivo, teria todas as senhas. Com hash, o sistema faz assim: quando você digita sua senha, ele calcula o hash do que você digitou (com o mesmo salt) e <b>compara</b> com o hash guardado. Se bater, entra. Ninguém precisa saber a senha real — nem o root.</p>`)}
      `, { stamp: 'muito importante' })}

      ${H.sec('t7-cmds', 'Criar, alterar e apagar contas', `
        ${H.tldr([
          '<code>adduser tux</code> cria usuário + grupo primário + <code>/home/tux</code> (copia de <code>/etc/skel</code>) e pede senha.',
          '<code>adduser tux penguins</code> põe o tux no grupo penguins.',
          '<code>passwd tux</code> troca senha · <code>-l</code> bloqueia (lock) · <code>-u</code> desbloqueia (unlock).',
          '<code>deluser tux penguins</code> tira do grupo · <code>deluser tux</code> apaga usuário · <code>deluser --group penguins</code> apaga grupo.'
        ])}
        ${H.term(`# adduser tux
Adding user 'tux' ...
Adding new group 'tux' (1001) ...
Adding new user 'tux' (1001) with group 'tux' ...
Creating home directory '/home/tux' ...
Copying files from '/etc/skel' ...
Enter new UNIX password:
Retype new UNIX password:
passwd: password updated successfully`)}
        ${H.table(['Opção do adduser', 'Função'], [
          ['<code>--home DIR</code>', 'Define o diretório home.'],
          ['<code>--uid UID</code>', 'Escolhe o UID do novo usuário.'],
          ['<code>--gid GID</code>', 'GID do grupo primário.'],
          ['<code>--shell SHELL</code>', 'Shell padrão (ex.: <code>/bin/bash</code>).'],
          ['<code>--ingroup GROUP</code>', 'Usa GROUP como grupo primário.']
        ])}
        <p class="pen">No Red Hat o comando é useradd: -g (grupo), -d (home), -p (senha criptografada).</p>
        ${H.table(['Comando', 'Resultado'], [
          ['<code>passwd tux</code>', 'Root muda a senha de qualquer um. Usuário comum só muda a <b>própria</b>.'],
          ['<code>passwd -l tux</code>', 'Bloqueia (lock) a conta.'],
          ['<code>passwd -u tux</code>', 'Desbloqueia (unlock).'],
          ['<code>deluser tux penguins</code>', 'Remove o tux <b>do grupo</b> (o usuário continua existindo).'],
          ['<code>deluser tux</code>', 'Remove o usuário.'],
          ['<code>deluser --remove-home tux</code>', 'Remove também o diretório pessoal.'],
          ['<code>deluser --remove-all-files tux</code>', 'Remove todos os arquivos que ele é dono.'],
          ['<code>deluser --group penguins</code>', 'Remove o grupo.']
        ])}
        ${H.callout('', `<b>Curiosidade que pode virar pegadinha:</b> <code>deluser</code> é um <b>script Perl</b> (<code>file $(which deluser)</code> mostra "Perl script") que por baixo chama o <code>userdel</code>.`)}
      `)}

      ${H.sec('t7-sudo', 'sudo: poder de root sem ser root', `
        ${H.tldr([
          '<code>sudo</code> = super-user do. Dá privilégios extras <b>temporariamente</b>.',
          'Pede a senha <b>do seu usuário</b>, NÃO a do root.',
          'Funciona porque <code>/usr/bin/sudo</code> tem o bit <b>setuid</b>: roda com as permissões do dono (root).',
          'Quem pode usar está em <code>/etc/sudoers</code>. A 1ª conta criada na instalação entra no grupo <b>sudo</b>.',
          '<code>sudo -i</code> ≈ <code>sudo su</code> → abre um shell de root.'
        ])}
        <h3>O que o sudo faz, em 3 passos <span class="stamp">cai na prova</span></h3>
        <ol>
          <li>Pede <b>sua</b> senha e compara com o <code>/etc/shadow</code>.</li>
          <li>Verifica se seu usuário ou grupo está no <code>/etc/sudoers</code>.</li>
          <li>Faz <code>exec</code> do comando que você pediu, como root.</li>
        </ol>
        ${H.widget('anatomy', 'anatomia_/etc/sudoers', '', 'data-kind="sudoers"')}
        ${H.term(`# User privilege specification
root    ALL=(ALL:ALL) ALL
# Members of the admin group may gain root privileges
%admin  ALL=(ALL) ALL
# Allow members of group sudo to execute any command
%sudo   ALL=(ALL:ALL) ALL`)}
        <ul>
          <li><code>%</code> na frente = é um <b>grupo</b>, não usuário.</li>
          <li>Comandos à direita de <code>NOPASSWD:</code> rodam <b>sem pedir senha</b>.</li>
          <li><code>ALL</code> no fim = todos os comandos. Pode listar caminhos separados por vírgula (<code>/bin/ls</code>).</li>
          <li><code>!</code> exclui: <code>!/usr/bin/passwd</code> proíbe esse comando.</li>
          <li><code>(ALL:ALL)</code>: pode rodar como qualquer usuário (<code>sudo -u user</code>) e qualquer grupo (<code>sudo -g grupo</code>).</li>
        </ul>
        <h3>sudo × su</h3>
        ${H.table(['', '<code>su</code> (substitute user)', '<code>sudo</code>'], [
          ['Senha pedida', 'A do usuário <b>destino</b> (ex.: senha do root)', 'A do usuário <b>que está chamando</b> (a sua)'],
          ['Ideia', 'Vira outro usuário de verdade', 'Executa um comando com poder de root'],
          ['Segurança', 'Todo mundo precisa saber a senha do root', 'Ninguém precisa saber a senha do root (+ seguro)'],
          ['Variações', '<code>su -</code> carrega o ambiente; <code>su -c "cmd" user</code>', '<code>sudo -i</code>, <code>sudo -u</code>, <code>sudo -g</code>']
        ])}
        ${H.eli5('"Eu virei root?" — as perguntas do slide', `<ul>
          <li><b>Eu pensei que estava mudando para o root.</b> Não: você ganha poderes de root por causa do setuid do <code>/usr/bin/sudo</code>.</li>
          <li><b>Existe um usuário root?</b> Sim, uma conta separada da sua.</li>
          <li><b>Eu sou root?</b> Não. Você só tem privilégios iguais.</li>
          <li><b>Por que digitar minha senha se já estou logado?</b> Segurança: confirmar que é você mesmo na frente do teclado.</li>
        </ul>`)}
      `)}

      ${H.sec('t7-perm', 'Lendo permissões: os 10 caracteres do ls -l', `
        ${H.tldr([
          '3 permissões: <b>r</b> (read/ler) · <b>w</b> (write/escrever) · <b>x</b> (execute/executar).',
          '3 classes: <b>dono (u)</b> · <b>grupo (g)</b> · <b>outros (o)</b>.',
          '1º caractere = tipo: <code>-</code> arquivo · <code>d</code> diretório · <code>l</code> link.',
          'Em <b>diretório</b>: r = listar conteúdo · w = criar/apagar/renomear dentro · x = <b>entrar/acessar</b>.',
          'O root pode tudo com todos os arquivos.'
        ])}
        ${H.term(`# cd /etc; ls -l
drwxr-xr-x 6 root root   4096 Feb  9  2021 kernel
-rw-r--r-- 1 root root   2842 Mar 21 18:48 passwd
lrwxrwxrwx 1 root root     13 Mar 15 09:59 rmt -> /usr/sbin/rmt
-rw-r----- 1 root shadow 1584 Mar 21 18:48 shadow
-r--r----- 1 root root    755 Feb  3  2020 sudoers`)}
        ${H.note('Repare: shadow tem grupo "shadow" e outros = --- . Ninguém de fora lê as senhas!')}
        ${H.table(['Posição', 'Valores', 'Refere-se a', 'Em arquivo', 'Em diretório'], [
          ['1ª', '<code>-</code> <code>d</code> <code>l</code>', 'tipo', 'regular (-), link (l)', 'diretório (d)'],
          ['2ª, 5ª, 8ª', '<code>r</code> ou <code>-</code>', 'dono, grupo, outros', 'pode ser lido', 'conteúdo pode ser listado'],
          ['3ª, 6ª, 9ª', '<code>w</code> ou <code>-</code>', 'dono, grupo, outros', 'pode ser alterado', 'criar/apagar/renomear dentro'],
          ['4ª, 7ª, 10ª', '<code>x</code> ou <code>-</code>', 'dono, grupo, outros', 'executável', 'acesso (entrar com cd)']
        ])}
        <p>Depois das permissões, o <code>ls -l</code> mostra: <b>nº de hard links</b>, <b>dono</b>, <b>grupo dono</b>, <b>tamanho</b>, <b>data da última modificação</b> e <b>nome</b>.</p>
        ${H.widget('permdecode', 'decodificador_ls_-l', 'Digite (ou clique num exemplo) uma string de 10 caracteres e veja ela traduzida.')}
      `, { stamp: 'cai na prova' })}

      ${H.sec('t7-chmod', 'chmod: mudando permissões (octal e simbólico)', `
        ${H.tldr([
          'Octal: <b>r = 4, w = 2, x = 1</b>. Some para cada classe. Ordem: <b>dono, grupo, outros</b>.',
          '7 = rwx · 6 = rw- · 5 = r-x · 4 = r-- · 3 = -wx · 2 = -w- · 1 = --x · 0 = ---',
          'Ex.: <code>chmod 754 arq</code> = rwx r-x r--.',
          'Simbólico: <b>quem</b> (u g o a) + <b>operador</b> (+ − =) + <b>permissão</b> (r w x X).',
          '<code>-R</code> = recursivo (aplica em tudo dentro do diretório).'
        ])}
        ${H.widget('chmod', 'calculadora_chmod', 'Clique nos quadradinhos para ligar/desligar cada permissão — ou digite um número octal.')}
        ${H.table(['Octal', 'Binário', 'rwx', 'Significado'], [
          ['0', '000', '<code>---</code>', 'Nenhuma permissão'],
          ['1', '001', '<code>--x</code>', 'Só executar'],
          ['2', '010', '<code>-w-</code>', 'Só escrever'],
          ['3', '011', '<code>-wx</code>', 'Escrever e executar'],
          ['4', '100', '<code>r--</code>', 'Só ler'],
          ['5', '101', '<code>r-x</code>', 'Ler e executar'],
          ['6', '110', '<code>rw-</code>', 'Ler e escrever'],
          ['7', '111', '<code>rwx</code>', 'Ler, escrever e executar']
        ])}
        ${H.eli5('Por que 4, 2 e 1?', `<p>Cada trio <code>rwx</code> é um número binário de 3 bits. O bit da esquerda vale 4, o do meio vale 2 e o da direita vale 1. Ligou o r e o x? 4 + 1 = 5. É só somar! Nenhuma soma dá repetido, então cada número de 0 a 7 é uma combinação única.</p>`)}
        <h3>Modo simbólico</h3>
        ${H.table(['Parte', 'Opções'], [
          ['<b>Who</b> (quem)', '<code>u</code> dono · <code>g</code> grupo · <code>o</code> outros · <code>a</code> todos (all)'],
          ['<b>What</b> (operador)', '<code>+</code> adiciona · <code>-</code> remove · <code>=</code> define exatamente'],
          ['<b>Which</b> (permissão)', '<code>r</code> <code>w</code> <code>x</code> <code>X</code>']
        ])}
        ${H.term(`$ chmod u=rwx simbolic1     // dono fica com exatamente rwx
$ chmod go-rw simbolic2     // tira r e w do grupo e dos outros
$ chmod a+x simbolic3       // dá x para todo mundo
$ chmod -R 764 /dir         // recursivo em octal
$ chmod -R g+rwx ./dir      // recursivo simbólico`)}
        <p>Vantagem do simbólico: você <b>altera só um pedaço</b> sem precisar redefinir todas as permissões. Com octal você sempre define as três classes de uma vez.</p>
        ${H.widget('chmodsym', 'treino_chmod_simbólico', 'Arquivo começa com rw-r--r-- (644). Aplique comandos e veja o resultado.')}
      `, { stamp: 'cai na prova' })}

      ${H.sec('t7-chown', 'chown: mudando dono e grupo', `
        ${H.tldr([
          'Todo arquivo/diretório/link pertence a <b>um usuário</b> e <b>um grupo</b>.',
          '<code>chown dono:grupo arq</code> — separador pode ser <b>:</b> ou <b>.</b>',
          '<code>chown dono arq</code> = só o dono · <code>chown :grupo arq</code> ou <code>chown .grupo arq</code> = só o grupo.',
          '<code>nobody</code> / <code>nogroup</code> torna o arquivo "público".',
          '<code>chown -R</code> = recursivo.'
        ])}
        ${H.table(['Comando', 'Resultado'], [
          ['<code>chown linus:fsf /etc/xwz</code>', 'Altera o dono (linus) <b>e</b> o grupo (fsf).'],
          ['<code>chown linus.fsf /etc/xwz</code>', 'Mesmo efeito do anterior (ponto no lugar de dois-pontos).'],
          ['<code>chown linus /etc/xwz</code>', 'Altera <b>somente o dono</b>.'],
          ['<code>chown .games /etc/xwz</code>', 'Altera <b>somente o grupo</b>.'],
          ['<code>chown nobody.nogroup /dir</code>', 'Dono nobody, grupo nogroup.'],
          ['<code>chown -R linus ./dir</code>', 'Altera o dono de tudo dentro de dir.']
        ])}
        ${H.callout('warn', `<b>Atenção:</b> no slide do professor a coluna "Resultado" dessa tabela aparece desalinhada. A regra correta é: <b>nome sozinho = só dono</b>; <b>começa com . ou : = só grupo</b>.`)}
        <h3>Teste no terminal de mentira</h3>
        <p>Você é o usuário <code>tux</code>. Experimente <code>ls -l</code>, <code>chmod 000 notas.txt</code>, <code>cat notas.txt</code> (vai negar!), <code>sudo cat notas.txt</code>, <code>chown root notas.txt</code>…</p>
        ${H.widget('shell', 'tux@linux: ~', '', 'data-preset="perm"')}
      `)}

      <div class="pager"><a class="btn" href="#/inicio">← Início</a><a class="btn primary" href="#/t8">Tópico 8: Discos →</a></div>`;
    }
  });
})();
