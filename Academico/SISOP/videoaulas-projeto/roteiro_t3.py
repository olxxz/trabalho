G = {'kicker': 'SISOP · Tópico 3 · Distribuições', 'color': '#b5446e', 'file': 'SISOP_03_Distribuicoes.mp4'}

SCENES = [
    {'type': 'cover', 'num': '03', 'kick': 'Sistemas Operacionais · Videoaula 3 de 6', 'title': 'Distribuições GNU/Linux',
     'sub': 'Mesmo kernel, mesmos componentes GNU, e mesmo assim centenas de "Linux" diferentes.',
     'pen': 'O que muda entre elas, quem veio de quem, e por que o curso usa o Debian.'},
    {'type': 'bullets', 'title': 'O roteiro de hoje', 'small': True, 'items': [
        'O que é igual e o que muda numa <b>distro</b>',
        'As primeiras: <b>MCC, TAMU, SLS, Slackware, SUSE</b>',
        '<b>Debian</b> e as filhas: Ubuntu, Mint, Zorin, Kali',
        '<b>Gentoo</b>, <b>Arch</b> e a família <b>Red Hat</b>',
        'Pausas com <b>perguntas de prova</b>']},

    {'type': 'chapter', 'n': 1, 'title': 'O que é uma distribuição', 'short': 'O que é distro', 'sub': 'Kernel + componentes GNU + aplicativos, empacotados de um jeito.'},
    {'type': 'bullets', 'title': 'Liberdade de escolher', 'items': [
        'O GNU/Linux é voltado para a <b>liberdade</b>, inclusive a de escolher a distro. Não dá para dizer que uma é melhor que a outra.',
        'As distros são agrupadas pela <b>distribuição principal</b> de que derivam, ou pelo <b>gerenciador de pacotes</b>.',
        'A maioria segue o <b>LSB</b> (Linux Standard Base): mais compatibilidade, os apps rodam em qualquer distro.']},
    {'type': 'vs', 'title': 'O que é igual e o que muda', 'a': ['= Iguais', [
        'O <b>kernel Linux</b>', 'Os <b>componentes GNU</b>', 'Os comandos UNIX: <code>cd</code>, <code>ls</code>…']],
     'b': ['≠ Diferentes', ['O <b>gerenciador de pacotes</b>: apt, rpm/dnf, pacman, portage', 'O <b>desktop</b>: GNOME, KDE, Xfce…', '<code>apt</code> no Debian não funciona no Red Hat']]},
    {'type': 'quiz', 'q': 'O que costuma ser IGUAL entre as distribuições GNU/Linux?',
     'o': ['O gerenciador de pacotes', 'O kernel Linux e os componentes GNU', 'O ambiente de desktop', 'O nome das versões'], 'a': 1,
     'e': 'Kernel e GNU são iguais. Mudam o <b>gerenciador de pacotes</b> e o <b>desktop</b>.'},

    {'type': 'chapter', 'n': 2, 'title': 'As primeiras distros', 'short': 'As primeiras', 'sub': 'Três "primeiras" diferentes: decore qual é qual.'},
    {'type': 'timeline', 'title': 'Do MCC ao SUSE', 'events': [
        ['fev/1992', 'MCC Interim', '1ª distro oficial. Owen Le Blanc, Manchester. Sem interface gráfica.'],
        ['mai/1992', 'TAMU', 'Texas A&M: a 1ª a oferecer o X Window System (ambiente gráfico).'],
        ['mai/1992', 'SLS', 'Softlanding: kernel, GNU, X Window e TCP/IP num pacote inteligível.'],
        ['1993', 'Slackware', 'Uma limpeza profunda do SLS. A mais antiga ainda mantida.'],
        ['1994', 'SUSE', 'Alemanha. Começou com disquetes do Slackware; adotou o RPM; famosa pelo YaST.']]},
    {'type': 'box', 'kind': 'warn', 'label': 'Pegadinha clássica', 'body': [
        'A <b>1ª distro</b> é a <b>MCC Interim</b>.',
        'A 1ª com <b>X Window</b> é a <b>TAMU</b>.',
        'A <b>mais antiga ainda viva</b> é a <b>Slackware</b>.']},
    {'type': 'quiz', 'q': 'A distribuição mais antiga ainda mantida é a:',
     'o': ['Debian', 'Slackware', 'Red Hat', 'SLS'], 'a': 1,
     'e': '<b>Slackware</b>, criada em 1993 a partir de uma limpeza do SLS.'},
    {'type': 'quiz', 'q': 'O SUSE é conhecido pela ferramenta de configuração e instalação:',
     'o': ['Pacman', 'Portage', 'YaST', 'Synaptic'], 'a': 2,
     'e': '<b>YaST</b>. O SUSE é alemão (1994) e adotou o RPM.'},

    {'type': 'chapter', 'n': 3, 'title': 'Debian', 'short': 'Debian', 'sub': 'A distro didática, usada no curso.'},
    {'type': 'bullets', 'title': 'Debian', 'stamp': 'muito importante', 'items': [
        'Criado em <b>1993</b> por <b>Ian Murdock</b>. Nome: <b>Debra</b> (a noiva) + <b>Ian</b>.',
        'Pacotes <b>.deb</b>, gerenciador <b>dpkg</b>, com os front-ends <b>apt</b> ou synaptic.',
        'Único projeto com <b>constituição</b> e <b>contrato social</b>. Em 1997 nasce a <b>SPI</b> para receber doações.',
        'Versões com nomes do <b>Toy Story</b>. O logo <b>Swirl</b> talvez seja o queixo do Buzz Lightyear.',
        'Cerca de 2.000 voluntários: o maior projeto de software livre.']},
    {'type': 'cards', 'title': 'As três seções do Debian', 'stamp': 'cai na prova', 'cols': 3, 'cards': [
        ['main', 'Livres', 'Os pacotes principais e livres. É a seção padrão no sources.list.'],
        ['contrib', 'Livres, mas…', 'Pacotes livres que <b>dependem</b> de pacotes não livres.'],
        ['non-free', 'Não livres', 'Pacotes com <b>restrições</b> de licença.']]},
    {'type': 'term', 'title': 'Onde as seções aparecem', 'lines': [
        ('cmd', 'cat /etc/apt/sources.list'),
        ('out', 'deb http://ftp.us.debian.org/debian/ squeeze main contrib'),
        ('out', 'deb http://security.debian.org/ squeeze/updates main'),
        ('cm', '# tipo · endereço · distribuição · seções')],
     'cap': 'Você volta a esse arquivo no tópico 5, de pacotes.'},
    {'type': 'table', 'title': 'Os 10 motivos para usar o Debian (1 a 5)', 'head': ['Motivo', 'Em uma linha'], 'rows': [
        ['Maturidade', 'Anos de trabalho: confiável.'],
        ['Idioma', 'Disponível em várias línguas.'],
        ['APT', 'A "verdadeira revolução": <b>resolve as dependências</b>.'],
        ['Versões', 'Sem data fixa: "<b>só fica pronto quando está pronto</b>".'],
        ['Descendentes', 'A distro com mais distribuições derivadas.']]},
    {'type': 'table', 'title': 'Os 10 motivos para usar o Debian (6 a 10)', 'head': ['Motivo', 'Em uma linha'], 'rows': [
        ['Referências', 'Muitas fontes de consulta.'],
        ['Pouco disco', 'Instalação básica ~500 MB, sem interface gráfica.'],
        ['Multiplataforma', 'O Squeeze suportava 9 arquiteturas.'],
        ['Segurança', 'Equipes reagem rápido a incidentes.'],
        ['Kernel', 'Além do Linux, roda com <b>GNU Hurd, NetBSD e FreeBSD</b>.']]},
    {'type': 'quiz', 'q': 'Na Debian, a seção "contrib" contém:',
     'o': ['Os pacotes principais e livres', 'Pacotes livres que dependem de pacotes não livres', 'Pacotes com restrições de licença', 'Pacotes pagos de terceiros'], 'a': 1,
     'e': 'main = livres (padrão) · <b>contrib</b> = livres que dependem de não livres · non-free = com restrição.'},
    {'type': 'quiz', 'q': 'As versões do Debian recebem nomes de:',
     'o': ['Pinguins', 'Planetas', 'Personagens do Toy Story', 'Animais africanos'], 'a': 2,
     'e': '<b>Toy Story</b>. E o logo Swirl pode ser o queixo do Buzz Lightyear.'},

    {'type': 'chapter', 'n': 4, 'title': 'As filhas do Debian', 'short': 'Filhas do Debian', 'sub': 'Ubuntu, Mint, Zorin e Kali.'},
    {'type': 'cards', 'title': 'Filhas e netas do Debian', 'cols': 2, 'cards': [
        ['', 'Ubuntu', '2004, <b>Mark Shuttleworth</b> (sul-africano). A baseada em Debian mais popular.'],
        ['', 'Linux Mint', '2006, irlandesa, baseada no Ubuntu. Traz <b>drivers e codecs proprietários</b>.'],
        ['', 'Zorin', 'Baseada no Ubuntu, para quem vem do <b>Windows</b>. 3 edições grátis e uma Pro paga.'],
        ['', 'Kali Linux', 'Baseada no Debian: <b>auditoria e segurança</b>. Offensive Security. Apareceu em Mr. Robot.']]},
    {'type': 'quiz', 'q': 'Qual distro é baseada no Debian e voltada para auditoria e segurança?',
     'o': ['Fedora', 'Kali Linux', 'Manjaro', 'Zorin'], 'a': 1,
     'e': '<b>Kali</b>, da Offensive Security, com ferramentas de pentest pré-instaladas.'},

    {'type': 'chapter', 'n': 5, 'title': 'Gentoo e Arch', 'short': 'Gentoo e Arch', 'sub': 'Para quem quer entender (e montar) o sistema.'},
    {'type': 'bullets', 'title': 'Gentoo e Arch', 'items': [
        '<b>Gentoo</b> (2002, Daniel Robbins): <b>compila tudo do código-fonte</b>. Gerenciador <b>Portage</b>, parecido com os ports do BSD.',
        '<b>Arch</b> (2002, fork da CRUX): minimalismo e simplicidade; o usuário tem que entender o sistema.',
        'O Arch usa o <b>Pacman</b> e é <b>rolling release</b>.',
        'Filhas do Arch: <b>Manjaro</b> (2011, nome do Kilimanjaro) e <b>EndeavourOS</b> (2019).']},
    {'type': 'box', 'kind': 'eli5', 'label': 'O que é rolling release?', 'body': [
        'Em vez de lançar "a versão 12" e depois "a 13", a distro <b>atualiza continuamente</b>: você instala uma vez e vai recebendo tudo aos poucos.',
        'É o oposto do lema do Debian: "só fica pronto quando está pronto".']},
    {'type': 'quiz', 'q': 'O Arch Linux usa o gerenciador de pacotes:',
     'o': ['APT', 'YUM', 'Pacman, com modelo rolling release', 'Portage'], 'a': 2,
     'e': '<b>Pacman</b>, rolling release. Portage é do Gentoo.'},

    {'type': 'chapter', 'n': 6, 'title': 'A família Red Hat', 'short': 'Red Hat', 'sub': 'Do "lançamento do Halloween" a Wall Street.'},
    {'type': 'timeline', 'title': 'Red Hat', 'events': [
        ['1993', 'ACC Corporation', 'Bob Young vende acessórios de software Linux/Unix.'],
        ['1994', 'Red Hat Linux', 'Marc Ewing cria o Red Hat: o "lançamento do Halloween".'],
        ['1995', 'Red Hat Software', 'Young compra o negócio e os dois se juntam.'],
        ['1999', 'Wall Street', 'Abre o capital: 8º maior ganho no 1º dia da história.'],
        ['2002', 'RHEL', 'Red Hat Enterprise Linux, foco em empresas.'],
        ['2003', 'Fedora e CentOS', 'O desktop pessoal vira o Fedora (comunitário). Nasce o CentOS.']]},
    {'type': 'bullets', 'title': 'O que lembrar da Red Hat', 'items': [
        'Pacotes <b>.rpm</b>, gerenciados por <b>yum/dnf</b>.',
        '<b>Fedora</b>: comunitário, patrocinado pela Red Hat, atualiza mais rápido.',
        'Debian e Red Hat são distros <b>puras</b>; o Fedora é derivado da Red Hat.',
        '<b>Red Hat Academy</b>: cursos e certificações gratuitas para instituições de ensino.']},
    {'type': 'quiz', 'q': 'Em 2003, o Red Hat para desktop pessoal foi substituído por:',
     'o': ['RHEL', 'Fedora', 'CentOS', 'SUSE'], 'a': 1,
     'e': '<b>Fedora</b>. O RHEL (2002) é a versão para empresas.'},
    {'type': 'quiz', 'q': 'O comando apt-get funciona no Red Hat?',
     'o': ['Sim, em todas as distros', 'Não: o apt é das distros baseadas em Debian', 'Só com o kernel 5', 'Só como root'], 'a': 1,
     'e': 'Os comandos UNIX básicos funcionam igual; os de <b>pacote</b> mudam (no Red Hat: rpm, yum, dnf).'},

    {'type': 'chapter', 'n': 7, 'title': 'Resumão', 'short': 'Resumão', 'sub': 'Quem é filha de quem, e qual gerenciador usa.'},
    {'type': 'table', 'title': 'A tabela que resolve a prova', 'head': ['Distro', 'Mãe · pacotes · marca'], 'rows': [
        ['Slackware', 'SLS · a mais antiga viva'],
        ['SUSE', 'RPM · YaST'],
        ['Debian', 'pura · .deb, dpkg, apt · Toy Story'],
        ['Ubuntu/Mint/Kali', 'Debian · apt'],
        ['Red Hat/Fedora', 'pura / Red Hat · RPM, yum/dnf'],
        ['Gentoo', 'própria · Portage, compila'],
        ['Arch/Manjaro', 'CRUX / Arch · Pacman, rolling']]},
    {'type': 'cover', 'num': '04', 'kick': 'Fim da videoaula 3', 'title': 'Próximo: Terminal',
     'sub': 'Treine no fichário: a árvore de distros e o jogo dos gerenciadores de pacotes.', 'pen': 'Bons estudos!'},
]
