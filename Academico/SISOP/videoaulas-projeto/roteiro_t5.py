G = {'kicker': 'SISOP · Tópico 5 · Pacotes', 'color': '#7d5ba6', 'file': 'SISOP_05_Pacotes.mp4'}

SCENES = [
    {'type': 'cover', 'num': '05', 'kick': 'Sistemas Operacionais · Videoaula 5 de 6', 'title': 'Gerenciamento de pacotes',
     'sub': 'Instalar programas no Linux funciona como a loja de apps do celular.',
     'pen': 'dpkg, apt, sources.list, rpm, yum/dnf, Snap e Flatpak.'},

    {'type': 'chapter', 'n': 1, 'title': 'A ideia', 'short': 'A ideia', 'sub': 'Pacote, dependência e repositório.'},
    {'type': 'bullets', 'title': 'Três palavras', 'items': [
        '<b>Pacote</b>: o programa pronto + informações (versão, <b>dependências</b>, scripts). No Debian, <b>.deb</b>; na Red Hat, <b>.rpm</b>.',
        '<b>Dependência</b>: outro pacote que precisa estar instalado antes (ex.: o figlet depende da libc6).',
        '<b>Repositório</b>: servidor com milhares de pacotes. O Debian tem quase <b>450</b> espelhos no mundo.']},
    {'type': 'vs', 'title': 'Os dois níveis', 'a': ['Baixo nível', [
        'Instala <b>um arquivo</b> que você já tem', '<b>Não resolve</b> dependências', 'Debian: <b>dpkg</b>', 'Red Hat: <b>rpm</b>']],
     'b': ['Alto nível', ['Baixa do <b>repositório</b>', '<b>Resolve</b> as dependências', 'Debian: <b>apt</b> (synaptic gráfico)', 'Red Hat: <b>yum → dnf</b>']],
     'foot': 'O <b>apt</b> usa o <b>dpkg</b> por baixo para instalar o que baixou.'},

    {'type': 'chapter', 'n': 2, 'title': 'dpkg', 'short': 'dpkg', 'sub': 'O gerenciador nativo do Debian.'},
    {'type': 'bullets', 'title': 'dpkg', 'items': [
        '<b>DPKG</b> (Debian PacKaGe): criado por <b>Ian Jackson em 1994</b>. Começou em Perl (Ian Murdock) e foi reescrito em C.',
        'Instala um <b>.deb que você baixou</b>: verifica as dependências, mas <b>não as resolve</b>. Se faltar alguma, falha.',
        'Antes de baixar, confira a arquitetura com <code>uname -m</code>: <code>x86_64</code> (amd64) ou <code>aarch64</code> (arm64).']},
    {'type': 'table', 'title': 'As chaves do dpkg', 'stamp': 'cai na prova', 'head': ['Comando', 'Faz'], 'rows': [
        ['dpkg -i pac.deb', '<b>I</b>nstala um pacote .deb.'],
        ['dpkg -r pac', '<b>R</b>emove, <b>mantendo</b> os arquivos de configuração.'],
        ['dpkg -P pac', '<b>P</b>urge: remove com <b>toda</b> a configuração.'],
        ['dpkg -L pac', 'Lista os <b>arquivos</b> instalados por <b>um</b> pacote.'],
        ['dpkg -l', '<b>l</b>ista <b>todos</b> os pacotes.']]},
    {'type': 'term', 'title': 'Instalando um .deb', 'ps': '# ', 'lines': [
        ('cmd', 'uname -m'), ('out', 'x86_64'),
        ('cmd', 'dpkg -i figlet_2.2.5-3_amd64.deb'),
        ('cmd', 'figlet Oi'),
        ('out', '  ___  _ '), ('out', ' / _ \\(_)'), ('out', '| | | | |'), ('out', '| |_| | |'), ('out', ' \\___/|_|')]},
    {'type': 'quiz', 'q': 'Qual comando desinstala um pacote mantendo os arquivos de configuração?',
     'o': ['dpkg -P', 'dpkg -r', 'dpkg -L', 'dpkg -i'], 'a': 1,
     'e': '<code>-r</code> remove e mantém a config; <code>-P</code> (purge) apaga a config também.'},
    {'type': 'quiz', 'q': 'O dpkg, ao instalar um .deb:',
     'o': ['Baixa e instala todas as dependências', 'Verifica as dependências, mas não as resolve sozinho', 'Compila o pacote do código-fonte', 'Só funciona na Red Hat'], 'a': 1,
     'e': 'Quem <b>resolve</b> as dependências é o APT.'},

    {'type': 'chapter', 'n': 3, 'title': 'APT', 'short': 'APT', 'sub': 'Advanced Package Tool: usado por todas as distros Debian desde 1998.'},
    {'type': 'table', 'title': 'Os comandos do apt', 'stamp': 'muito importante', 'head': ['Comando', 'Faz'], 'rows': [
        ['apt update', 'Atualiza só a <b>lista</b> de pacotes. Não instala nada.'],
        ['apt upgrade', 'Atualiza os pacotes <b>instalados</b>. Não instala nem remove pacotes.'],
        ['apt dist-upgrade', 'Atualiza <b>podendo</b> instalar ou remover pacotes.'],
        ['apt install a b', 'Instala (ou atualiza, se já tiver) com as dependências.'],
        ['apt remove pac', 'Remove, <b>mantendo</b> a configuração.'],
        ['apt purge pac', 'Remove com a configuração do sistema. A do <b>/home fica</b>.']],
     'foot': '<code>apt</code> e <code>apt-get</code> só podem ser executados pelo <b>root</b>.'},
    {'type': 'term', 'title': 'Na prática', 'ps': '# ', 'lines': [
        ('cmd', 'apt update'), ('cm', '# só baixou a lista nova'),
        ('cmd', 'apt install lolcat'),
        ('cmd', 'figlet "OPEN SOURCE" | lolcat'),
        ('cm', '# o | manda a saída do figlet para o lolcat colorir')]},
    {'type': 'box', 'kind': 'warn', 'label': 'Pegadinha', 'body': [
        '<code>update</code> = atualiza a <b>lista</b>. <code>upgrade</code> = atualiza os <b>programas</b>.',
        'Os nomes parecem iguais, mas o <code>update</code> <b>não instala nada</b>.']},
    {'type': 'quiz', 'q': 'O comando apt update:',
     'o': ['Atualiza todos os pacotes instalados', 'Atualiza a lista de pacotes disponíveis, sem instalar nada', 'Instala as atualizações de segurança', 'Remove pacotes antigos'], 'a': 1,
     'e': 'Só a <b>lista</b>. Quem atualiza os instalados é o <code>upgrade</code>.'},
    {'type': 'quiz', 'q': 'apt purge pacote:',
     'o': ['Remove o pacote e mantém a configuração', 'Remove o pacote e a configuração do sistema, mas mantém a do /home', 'Remove o pacote e tudo do /home', 'Limpa o cache de downloads'], 'a': 1,
     'e': 'O purge apaga a config do sistema; a do usuário, no /home, fica.'},

    {'type': 'chapter', 'n': 4, 'title': 'Pesquisar e repositórios', 'short': 'Repositórios', 'sub': 'apt-cache, sources.list e PPA.'},
    {'type': 'bullets', 'title': 'apt-cache', 'items': [
        '<code>apt-cache search expressão</code>: procura na <b>descrição</b> dos pacotes, localmente, na lista baixada pelo update.',
        '<code>apt-cache showpkg pacote</code>: versões, <b>dependências</b> e <b>dependências reversas</b> (quem depende dele).',
        'Os dados mais importantes vêm de <code>show</code>, <code>depends</code> e <code>rdepends</code>.']},
    {'type': 'cards', 'title': 'Uma linha do sources.list', 'stamp': 'cai na prova', 'cols': 4, 'cards': [
        ['deb', 'Tipo', '<code>deb</code> = binários · <code>deb-src</code> = código-fonte'],
        ['URL', 'Endereço', 'O espelho, ex.: ftp.debian.org/debian'],
        ['squeeze', 'Distribuição', 'stable, testing, unstable ou o codinome'],
        ['main', 'Seções', 'main, contrib, non-free']],
     'foot': 'Arquivo: <code>/etc/apt/sources.list</code>. Configurações globais (ex.: proxy): <code>/etc/apt/apt.conf</code>.'},
    {'type': 'bullets', 'title': 'PPA e add-apt-repository', 'items': [
        '<b>add-apt-repository</b>: script Python que adiciona um repositório, para softwares fora da distro.',
        '<b>PPA</b> (Personal Package Archive): repositórios de usuários do Ubuntu, no <b>Launchpad</b> (Canonical).']},
    {'type': 'term', 'title': 'Adicionando um PPA', 'ps': '# ', 'lines': [
        ('cmd', 'add-apt-repository ppa:gnome-terminator'),
        ('cmd', 'apt update'),
        ('cmd', 'apt install terminator')]},
    {'type': 'quiz', 'q': 'Em "deb http://ftp.debian.org/debian/ squeeze main contrib", o "squeeze" é:',
     'o': ['A seção', 'A distribuição (codinome da versão)', 'O tipo de repositório', 'O nome do pacote'], 'a': 1,
     'e': 'Tipo · endereço · <b>distribuição</b> · seções.'},
    {'type': 'quiz', 'q': 'apt-cache search expressão procura a expressão:',
     'o': ['Dentro dos arquivos instalados', 'No sources.list', 'Na descrição dos pacotes', 'Na Internet, em tempo real'], 'a': 2,
     'e': 'Na <b>descrição</b>, localmente, na lista baixada pelo update.'},

    {'type': 'chapter', 'n': 5, 'title': 'A família Red Hat', 'short': 'rpm, yum, dnf', 'sub': 'rpm, yum, dnf e COPR.'},
    {'type': 'bullets', 'title': 'Do rpm ao dnf', 'items': [
        '<b>RPM</b> (Red Hat Package Manager): o "dpkg da Red Hat", para pacotes <b>.rpm</b>.',
        '<b>YUM</b>: adotado pelo Fedora Core. Como o APT, <b>resolve dependências</b>. Config em <code>/etc/yum.conf</code>.',
        '<b>DNF</b> (Dandified Yum): a partir do <b>Fedora 18</b>, o yum virou atalho do dnf.',
        '<b>COPR</b>: repositórios de terceiros no Fedora: <code>dnf copr enable user/projeto</code>.']},
    {'type': 'table', 'title': 'As chaves do rpm', 'stamp': 'cai na prova', 'head': ['Comando', 'Faz'], 'rows': [
        ['rpm -iv arq.rpm', 'Instala (v mostra mensagens).'],
        ['rpm -qa', 'Lista os instalados (query all).'],
        ['rpm -e pac', 'Desinstala (erase).'],
        ['rpm -F pac', 'Atualiza um pacote <b>já instalado</b> (freshen).'],
        ['rpm -U pac', 'Atualiza; se <b>não</b> estiver instalado, <b>instala</b>.']]},
    {'type': 'box', 'kind': 'warn', 'label': '-F × -U', 'body': [
        'Os dois atualizam. A diferença é quando o pacote <b>não</b> está instalado:',
        '<code>-F</code> não faz nada · <code>-U</code> instala.']},
    {'type': 'quiz', 'q': 'Qual a diferença entre rpm -F e rpm -U?',
     'o': ['O -F instala e o -U remove', 'Se o pacote não estiver instalado, o -U instala; o -F não', 'São idênticos', 'O -U só lista'], 'a': 1,
     'e': 'Os dois atualizam um pacote instalado; só o <b>-U</b> instala o que não existe.'},
    {'type': 'quiz', 'q': 'A partir do Fedora 18, o yum virou atalho do:',
     'o': ['APT', 'DNF (Dandified Yum)', 'Pacman', 'Snap'], 'a': 1,
     'e': '<b>DNF</b>: melhor desempenho e resolução de dependências.'},

    {'type': 'chapter', 'n': 6, 'title': 'Snap, Flatpak e make', 'short': 'Snap e Flatpak', 'sub': 'Aplicativos isolados, que não interferem uns nos outros.'},
    {'type': 'vs', 'title': 'Snap × Flatpak', 'a': ['Snap', [
        '<b>Canonical</b>, <b>2016</b>', 'Usa <b>contêiner</b>: o app fica isolado', 'Pré-instalado no Ubuntu, Manjaro, Zorin', 'Loja: Snap Store']],
     'b': ['Flatpak', ['<b>2015</b>, Alexander Larsson (Red Hat)', 'Isolado, só com as bibliotecas necessárias', '<b>Descentralizado</b>: várias lojas', 'A mais popular: <b>Flathub</b>']],
     'foot': '<b>make</b>: automatiza a <b>compilação</b> de arquivos, com qualquer linguagem.'},
    {'type': 'quiz', 'q': 'O Snap (Canonical, 2016) se caracteriza por:',
     'o': ['Compilar do código-fonte', 'Usar contêiner: o aplicativo fica isolado', 'Ser exclusivo do Fedora', 'Não ter dependências'], 'a': 1,
     'e': '<b>Contêiner</b>: o app não interfere nos outros.'},

    {'type': 'chapter', 'n': 7, 'title': 'Resumão', 'short': 'Resumão', 'sub': 'O mínimo do tópico 5.'},
    {'type': 'bullets', 'title': 'Para levar para a prova', 'small': True, 'hold': 3, 'items': [
        'dpkg/rpm = baixo nível, <b>não resolvem</b> dependências · apt/yum/dnf resolvem',
        '<code>dpkg -r</code> mantém a config · <code>-P</code> apaga · <code>-L</code> arquivos · <code>-l</code> lista',
        '<code>apt update</code> = lista · <code>upgrade</code> = instalados · <code>dist-upgrade</code> pode instalar/remover',
        '<code>remove</code> mantém a config · <code>purge</code> apaga (menos o /home)',
        'sources.list: <b>tipo · URL · distribuição · seções</b> · PPA no Launchpad',
        '<code>rpm -qa</code> lista · <code>-e</code> remove · <code>-F</code> só atualiza · <code>-U</code> atualiza ou instala',
        'yum → dnf (Fedora 18) · COPR',
        'Snap: Canonical 2016, contêiner · Flatpak: 2015, Flathub']},
    {'type': 'cover', 'num': '06', 'kick': 'Fim da videoaula 5', 'title': 'Próximo: Comandos',
     'sub': 'Treine no fichário: o simulador de apt e as equivalências Debian × Red Hat.', 'pen': 'Bons estudos!'},
]
