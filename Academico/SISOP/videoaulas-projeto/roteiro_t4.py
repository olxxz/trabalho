G = {'kicker': 'SISOP · Tópico 4 · Terminal', 'color': '#2f7d4f', 'file': 'SISOP_04_Terminal.mp4'}

K = lambda *ks: '+'.join(f'<kbd>{k}</kbd>' for k in ks)

SCENES = [
    {'type': 'cover', 'num': '04', 'kick': 'Sistemas Operacionais · Videoaula 4 de 6', 'title': 'Terminal, shell e diretórios',
     'sub': 'O vocabulário, os tty, os shells, os atalhos, a árvore de diretórios, o <code>cd</code>, o <code>su</code> e o emacs.',
     'pen': 'Esta aula tem muita coisa para decorar: use as pausas.'},

    {'type': 'chapter', 'n': 1, 'title': 'O vocabulário', 'short': 'Vocabulário', 'sub': 'Console, terminal, CLI, prompt e shell não são a mesma coisa.'},
    {'type': 'cards', 'title': 'Cinco palavras', 'stamp': 'cai na prova', 'cols': 3, 'cards': [
        ['', 'Shell', 'Concha/casca: a camada mais externa do SO. É o <b>interpretador de linha de comando</b>.'],
        ['', 'Console', 'O terminal <b>físico</b>, que reconhece as teclas pressionadas.'],
        ['', 'Terminal', 'O ambiente de <b>texto</b> (entrada e saída).'],
        ['', 'CLI', 'Command Line Interface: interagir com programas por <b>linhas de comando</b>.'],
        ['', 'Prompt', 'Mostra que o shell está <b>pronto</b> para receber comandos.']]},
    {'type': 'term', 'title': 'O prompt: # ou $', 'ps': 'root@mac:~# ', 'lines': [
        ('cmd', 'whoami'), ('out', 'root'), ('cm', '# termina em # → você é o root')],
     'cap': 'Para qualquer outro usuário, o prompt termina em <b>$</b>, como <code>linus@mac:~/aula$</code>: usuário @ máquina : diretório atual.'},

    {'type': 'chapter', 'n': 2, 'title': 'Pseudo-terminais e tty', 'short': 'tty', 'sub': 'No Linux, até o terminal é um arquivo.'},
    {'type': 'bullets', 'title': 'Pseudo-terminal e tty', 'items': [
        '<b>Pseudo-terminal</b> = emulador de terminal (a janela). Abre com ' + K('Ctrl', 'Alt', 'T') + ', fecha com ' + K('Ctrl', 'D') + '.',
        'Cada pseudo-terminal ganha um <b>arquivo de dispositivo</b>; o comando <code>tty</code> mostra qual.',
        '<b>tty</b> = <i>teletypewriter</i>. Hoje são os <b>consoles virtuais</b>: shell puro, tela cheia. Troca com ' + K('Ctrl', 'Alt', 'F3') + '.',
        'Uso multiusuário <b>local</b> (na máquina) ou <b>remoto</b> (pela rede, via <b>SSH</b> ou Telnet).']},
    {'type': 'term', 'title': 'Escrevendo em outro terminal', 'lines': [
        ('cmd', 'tty'), ('out', '/dev/pts/0'),
        ('cmd', 'echo Hello World > /dev/pts/1'),
        ('cm', '# a frase aparece no OUTRO terminal, o pts/1')],
     'cap': '"Tudo é arquivo": escrever em <code>/dev/pts/1</code> = aparecer na tela daquele terminal. Igual ao disco, que é <code>/dev/sda</code> (tópico 8).'},
    {'type': 'quiz', 'q': 'O comando tty, num pseudo-terminal, mostra algo como:',
     'o': ['/proc/tty', '/dev/pts/0', '/etc/tty', '/home/tty1'], 'a': 1,
     'e': 'Cada pseudo-terminal tem um arquivo em <code>/dev/pts/</code>.'},

    {'type': 'chapter', 'n': 3, 'title': 'Os shells', 'short': 'Shells', 'sub': 'sh, BASH e Zsh.'},
    {'type': 'timeline', 'title': 'A família dos shells', 'events': [
        ['1977', 'sh', 'Bourne shell: Stephen Bourne, AT&T, padrão do UNIX versão 7.'],
        ['1989', 'BASH', 'Bourne-Again SHell: Brian Fox, FSF, projeto GNU. Padrão no Debian.'],
        ['2019', 'Zsh no macOS', 'O macOS troca o BASH pelo Zsh como shell padrão.']]},
    {'type': 'bullets', 'title': 'O que lembrar dos shells', 'items': [
        'BASH é trocadilho com <i>born again</i>. A sintaxe é um superconjunto do Bourne shell.',
        'É o shell padrão no <b>Debian</b>, nas filhas dele e na maioria das distros.',
        '<b>Zsh</b> + <b>oh-my-zsh</b>: temas e autocompletar com <kbd>Tab</kbd>.',
        'Trocar o shell padrão: <code>chsh -s /bin/zsh</code> (vale depois de sair da sessão).']},
    {'type': 'quiz', 'q': 'O BASH (Bourne-Again SHell) foi escrito por:',
     'o': ['Stephen Bourne, em 1977', 'Brian Fox, na FSF, em 1989', 'Linus Torvalds, em 1991', 'Ken Thompson, em 1970'], 'a': 1,
     'e': '<b>Brian Fox</b>, FSF, 1989. Bourne escreveu o <b>sh</b> (1977).'},

    {'type': 'chapter', 'n': 4, 'title': 'Atalhos do terminal', 'short': 'Atalhos', 'sub': 'Seis pares para decorar.'},
    {'type': 'table', 'title': 'Atalhos', 'head': ['Atalho', 'Faz'], 'rows': [
        [K('Ctrl', 'C'), 'Mata o comando que está rodando'],
        [K('Ctrl', 'D') + ' · ' + K('Ctrl', 'L'), 'Log off / fecha · limpa a tela'],
        [K('Ctrl', 'U') + ' · ' + K('Ctrl', 'K'), 'Apaga a linha para a <b>esquerda</b> · para a <b>direita</b>'],
        [K('Ctrl', 'A') + ' · ' + K('Ctrl', 'E'), 'Vai para o início · para o fim da linha'],
        [K('Ctrl', 'Y') + ' · ' + K('Ctrl', '_'), 'Cola o que o U/K recortou · desfaz'],
        [K('Ctrl', 'R') + ' · ' + K('Ctrl', 'G'), 'Busca no histórico · cancela a busca']]},
    {'type': 'quiz', 'q': 'Qual atalho apaga a linha à esquerda do cursor?',
     'o': ['Ctrl+K', 'Ctrl+U', 'Ctrl+L', 'Ctrl+D'], 'a': 1,
     'e': '<b>Ctrl+U</b> apaga à esquerda; Ctrl+K à direita; Ctrl+Y cola.'},
    {'type': 'quiz', 'q': 'Qual atalho busca no histórico de comandos?',
     'o': ['Ctrl+G', 'Ctrl+E', 'Ctrl+R', 'Ctrl+A'], 'a': 2,
     'e': '<b>Ctrl+R</b> busca; Ctrl+G cancela a busca.'},

    {'type': 'chapter', 'n': 5, 'title': 'A árvore de diretórios', 'short': 'Diretórios (FHS)', 'sub': 'Tudo pendura na raiz /. O padrão é o FHS.'},
    {'type': 'table', 'title': 'Diretórios (1 de 3)', 'stamp': 'muito importante', 'head': ['Pasta', 'O que tem'], 'rows': [
        ['/bin', 'Executáveis essenciais (hoje, link para /usr/bin).'],
        ['/boot', 'Arquivos do <b>GRUB</b> e imagens do kernel.'],
        ['/dev', 'Arquivos que ligam o SO aos dispositivos de hardware.'],
        ['/etc', 'A maioria dos arquivos de <b>configuração</b>.'],
        ['/home', 'Arquivos e configurações de cada usuário.'],
        ['/lib', 'Bibliotecas, módulos do kernel e drivers.']]},
    {'type': 'table', 'title': 'Diretórios (2 de 3)', 'stamp': 'muito importante', 'head': ['Pasta', 'O que tem'], 'rows': [
        ['/lost+found', 'Arquivos que perderam o vínculo com os inodes, recuperados pelo <code>fsck</code>.'],
        ['/media', 'Montagem <b>automática</b> de mídias removíveis (pendrive, CD).'],
        ['/mnt', 'Montagem <b>manual</b>, pelo administrador.'],
        ['/opt', 'Programas fora do sistema de pacotes da distro (ex.: Chrome).'],
        ['/proc', 'Filesystem <b>virtual</b> gerado pelo kernel (memória, processos).'],
        ['/root', 'Home do root, na partição raiz.']]},
    {'type': 'table', 'title': 'Diretórios (3 de 3)', 'stamp': 'muito importante', 'head': ['Pasta', 'O que tem'], 'rows': [
        ['/sbin', 'Como /bin, mas para <b>administração</b> (link para /usr/sbin).'],
        ['/srv', 'Dados de serviços: servidor web, FTP…'],
        ['/sys', 'Interface com o kernel e o hardware (também virtual).'],
        ['/tmp', 'Temporários; apagado a cada boot.'],
        ['/usr', '<i>Unix shared resources</i>: a maior parte dos programas.'],
        ['/var', 'Conteúdo <b>variável</b>: logs, spool, bancos de dados.']]},
    {'type': 'box', 'kind': 'warn', 'label': 'Pares que confundem', 'body': [
        '<code>/media</code> monta <b>sozinho</b> · <code>/mnt</code> é <b>manual</b>.',
        '<code>/proc</code> e <code>/sys</code> são <b>virtuais</b> (o kernel gera).',
        '<code>/bin</code> e <code>/sbin</code> são <b>links</b> para <code>/usr/bin</code> e <code>/usr/sbin</code>.']},
    {'type': 'quiz', 'q': 'Onde ficam a maioria dos arquivos de configuração do sistema?',
     'o': ['/var', '/opt', '/etc', '/usr'], 'a': 2,
     'e': '<code>/etc</code>: passwd, shadow, fstab, apt/sources.list…'},
    {'type': 'quiz', 'q': 'O diretório /lost+found guarda:',
     'o': ['Arquivos apagados pelo usuário', 'Arquivos que perderam o vínculo com os inodes, recuperados pelo fsck', 'Pendrives montados', 'Backups automáticos'], 'a': 1,
     'e': 'Depois de uma falha de energia, por exemplo, o <code>fsck</code> coloca ali o que recuperou.'},
    {'type': 'quiz', 'q': 'Programas como o Chrome, fora do sistema de pacotes da distro, ficam em:',
     'o': ['/usr/bin', '/srv', '/opt', '/lib'], 'a': 2,
     'e': '<code>/opt</code>: instalação e desinstalação não gerenciadas pelos pacotes.'},

    {'type': 'chapter', 'n': 6, 'title': 'Navegando com cd', 'short': 'cd', 'sub': 'Absoluto, relativo, home e o anterior.'},
    {'type': 'bullets', 'title': 'As regras do cd', 'stamp': 'cai na prova', 'items': [
        '<code>cd /bin</code>: <b>com</b> barra = caminho <b>absoluto</b> (a partir da raiz).',
        '<code>cd bin</code>: <b>sem</b> barra = caminho <b>relativo</b> (a partir de onde você está).',
        '<code>cd ..</code> sobe um nível · <code>cd ../etc</code> sobe e entra em etc.',
        '<code>cd</code> sozinho vai para o <b>home</b> · <code>cd -</code> volta ao diretório anterior (<b>OLDPWD</b>).',
        'Subir a partir da raiz não dá erro: você continua em <code>/</code>.']},
    {'type': 'term', 'title': 'Acompanhe o pwd', 'lines': [
        ('cmd', 'pwd'), ('out', '/usr'),
        ('cmd', 'cd bin; pwd'), ('out', '/usr/bin'),
        ('cmd', 'cd ../../etc; pwd'), ('out', '/etc'),
        ('cmd', 'cd -'), ('out', '/usr/bin'),
        ('cmd', 'cd; pwd'), ('out', '/home/linus')]},
    {'type': 'quiz', 'q': 'Estando em /usr, o comando "cd bin" leva a:',
     'o': ['/bin', '/usr/bin', '/home/bin', 'erro'], 'a': 1,
     'e': 'Sem a barra, o caminho é <b>relativo</b> ao diretório atual: <code>/usr/bin</code>.'},
    {'type': 'quiz', 'q': 'Estando na raiz, "cd .." resulta em:',
     'o': ['Erro: não existe nada acima', 'Continua na raiz /', 'Vai para /home', 'Vai para /root'], 'a': 1,
     'e': 'A raiz não tem pai: você continua em <code>/</code>.'},

    {'type': 'chapter', 'n': 7, 'title': 'su: trocar de usuário', 'short': 'su', 'sub': 'Virar outro usuário, com ou sem o ambiente dele.'},
    {'type': 'table', 'title': 'su', 'head': ['Comando', 'Faz'], 'rows': [
        ['su linus', 'Vira o usuário linus, mantendo o <b>seu</b> ambiente.'],
        ['su -', 'Vira <b>root</b> carregando o <b>ambiente dele</b>.'],
        ['su - linus', 'Vira linus com o ambiente dele.'],
        ['su -c "cmd" root', 'Executa <b>um comando</b> com os privilégios do outro usuário.']],
     'foot': 'O su pede a senha do usuário <b>de destino</b> (o root não precisa). "Ambiente" = variáveis como HOME, PATH e SHELL.'},
    {'type': 'quiz', 'q': 'Quando um usuário comum usa su para virar outro usuário, ele informa:',
     'o': ['A própria senha', 'A senha do usuário de destino', 'Nenhuma senha', 'A senha do grupo'], 'a': 1,
     'e': 'A senha do <b>destino</b>. (O <code>sudo</code>, do tópico 7, pede a <b>sua</b> senha.)'},

    {'type': 'chapter', 'n': 8, 'title': 'Editores: vi, nano e emacs', 'short': 'emacs', 'sub': 'C = Ctrl, M = Alt. Espaço = um depois do outro.'},
    {'type': 'bullets', 'title': 'Editores no shell', 'items': [
        '<b>vi</b> e <b>nano</b> vêm instalados em quase todas as distros.',
        '<b>Emacs</b>: 1ª versão em <b>1976</b>, por <b>Richard Stallman</b>. Abre no terminal com <code>emacs -nw arquivo</code>.',
        'Notação: <b>C</b> = Ctrl, <b>M</b> = Alt (Meta). Hífen = ao mesmo tempo; espaço = em sequência.',
        '<code>C-x C-s</code> = Ctrl+x, <b>depois</b> Ctrl+s.']},
    {'type': 'table', 'title': 'Atalhos do emacs', 'head': ['Atalho', 'Faz'], 'rows': [
        ['C-x C-f · C-x C-s', 'Abrir arquivo · <b>salvar</b>'],
        ['C-x C-w · C-x C-c', 'Salvar como · fechar'],
        ['C-a · C-e', 'Início · fim da linha'],
        ['C-SPACE', 'Marcar o início da seleção'],
        ['M-w · C-w · C-y', '<b>Copiar</b> · recortar · colar'],
        ['C-_ · C-s', 'Desfazer · buscar']]},
    {'type': 'quiz', 'q': 'No emacs, para copiar uma região marcada usa-se:',
     'o': ['C-w', 'M-w', 'C-y', 'C-c'], 'a': 1,
     'e': '<b>M-w</b> (Alt+w) copia; C-w recorta; C-y cola.'},

    {'type': 'chapter', 'n': 9, 'title': 'Resumão', 'short': 'Resumão', 'sub': 'O mínimo do tópico 4.'},
    {'type': 'bullets', 'title': 'Para levar para a prova', 'small': True, 'hold': 3, 'items': [
        'Shell = interpretador · console = físico · <b>#</b> root, <b>$</b> comum',
        '<code>tty</code> → /dev/pts/0 · consoles virtuais com Ctrl+Alt+F3',
        'sh 1977 (Bourne) · <b>BASH 1989 (Brian Fox, FSF)</b> · Zsh no macOS desde 2019',
        'Ctrl+U esquerda · Ctrl+K direita · Ctrl+Y cola · Ctrl+R busca',
        '/etc config · /var logs · /opt fora dos pacotes · /media auto, /mnt manual',
        '<code>cd</code> home · <code>cd -</code> anterior · sem barra = relativo',
        '<code>su -</code> com o ambiente · senha do destino',
        'emacs: C-x C-s salva · M-w copia · C-y cola']},
    {'type': 'cover', 'num': '05', 'kick': 'Fim da videoaula 4', 'title': 'Próximo: Pacotes',
     'sub': 'Treine no fichário: a árvore de diretórios em modo treino, o navegador de cd e o treino de atalhos.', 'pen': 'Bons estudos!'},
]
