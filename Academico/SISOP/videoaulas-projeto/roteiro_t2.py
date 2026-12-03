G = {'kicker': 'SISOP · Tópico 2 · Apple × Microsoft', 'color': '#5d7a8c', 'file': 'SISOP_02_Apple_x_Microsoft.mp4'}
A = '#7d8f99'
M = '#2a6fb0'

SCENES = [
    {'type': 'cover', 'num': '02', 'kick': 'Sistemas Operacionais · Videoaula 2 de 6', 'title': 'Apple × Microsoft',
     'sub': 'O UNIX nasceu para computadores grandes. Esta é a outra metade da história: o computador <b>pessoal</b>.',
     'pen': 'Duas empresas correndo em paralelo, que se cruzam várias vezes.'},
    {'type': 'bullets', 'title': 'O roteiro de hoje', 'small': True, 'items': [
        '<b>Apple</b>: do Apple I ao Mac OS X e ao iOS',
        '<b>Microsoft</b>: do BASIC e do QDOS ao Windows NT e ao WSL',
        '<b>Android</b> e as famílias de sistemas de hoje',
        'Pausas com <b>perguntas de prova</b>']},

    # ---------- Apple
    {'type': 'chapter', 'n': 1, 'title': 'Apple', 'short': 'Apple', 'sub': 'Computadores para o dia a dia, e um sistema feito do zero.'},
    {'type': 'bullets', 'title': 'O começo', 'stamp': 'cai na prova', 'items': [
        'Fundada por <b>Steve Jobs</b>, <b>Steve Wozniak</b> e <b>Ronald Wayne</b>.',
        '<b>Apple I (1976)</b>: um dos primeiros computadores pessoais, com teclado fácil e uma mini-TV como monitor.',
        '<b>Integer BASIC</b>, do Woz: o 1º BASIC num computador doméstico.',
        'Jobs fez questão de criar o sistema <b>do zero, sem se basear no UNIX</b>.']},
    {'type': 'box', 'kind': 'eli5', 'label': 'O que é um DOS?', 'body': [
        '<b>DOS</b> = <i>Disk Operating System</i>, sistema operacional em disco.',
        'É o software que gerencia o armazenamento em discos que giram (os disquetes). Não tem janelas: você digita comandos.']},
    {'type': 'timeline', 'title': 'A linha do tempo da Apple', 'events': [
        ['1976', 'Apple I', 'Um dos primeiros computadores pessoais. Integer BASIC.'],
        ['1977', 'Apple II', 'Sucesso de vendas (depois veio o III). Apple DOS de 1978 a 1983.'],
        ['1979', 'Xerox Alto', 'Jobs vê a interface gráfica (GUI) da Xerox e cria o Lisa.'],
        ['1984', 'Macintosh', 'Desktop, ícones e pastas. Fracassa, e Jobs é demitido.'],
        ['1989', 'NEXTSTEP', 'Da NeXT, empresa nova de Jobs. Derivado do UNIX BSD.'],
        ['1996', 'Jobs volta', 'A Apple compra a NeXT.'],
        ['2000', 'Mac OS X', 'O Mac OS reescrito usando o UNIX como base.'],
        ['2007', 'iOS', 'Unix-like, só roda em hardware da Apple.']]},
    {'type': 'bullets', 'title': 'NeXT: o desvio que salvou a Apple', 'items': [
        'Demitido, Jobs funda a <b>NeXT</b>: o <b>NEXTSTEP</b> (1989) é derivado do <b>UNIX BSD</b>.',
        'O <b>1º navegador</b> e o <b>1º servidor web</b> foram feitos no NEXTSTEP.',
        'NeXT + Sun → <b>OpenStep</b>, que deu origem ao <b>Mac OS X</b>.',
        '1996: a Apple compra a NeXT e Jobs volta. A Apple é salva vendendo <b>40% das ações para a Microsoft</b>.']},
    {'type': 'box', 'kind': 'warn', 'label': 'Pegadinha', 'body': [
        'O Mac dos anos 80 <b>não</b> era UNIX: Jobs criou o sistema do zero.',
        'A base UNIX só chega no <b>Mac OS X (2000)</b>, herdada do NEXTSTEP.']},
    {'type': 'quiz', 'q': 'A interface gráfica que inspirou Jobs em 1979 era a do:',
     'o': ['IBM PC', 'Xerox Alto', 'Altair 8800', 'NeXT'], 'a': 1,
     'e': '<b>Xerox Alto</b>. Daí vieram o Lisa e o Macintosh.'},
    {'type': 'quiz', 'q': 'O Mac OS X (2000) trouxe como principal novidade:',
     'o': ['A primeira interface gráfica da Apple', 'O kernel NT', 'O Mac OS reescrito usando o UNIX como base', 'O Integer BASIC'], 'a': 2,
     'e': 'O Mac OS foi <b>reescrito com base UNIX</b>, herdada do NEXTSTEP/OpenStep.'},

    # ---------- Microsoft
    {'type': 'chapter', 'n': 2, 'title': 'Microsoft', 'short': 'Microsoft', 'sub': 'Um sistema comprado pronto, uma interface copiada e, depois, o NT.'},
    {'type': 'bullets', 'title': 'O começo', 'stamp': 'cai na prova', 'items': [
        '<b>1975</b>: <b>Bill Gates</b> e <b>Paul Allen</b> fundam a Microsoft e fazem um interpretador <b>BASIC</b> para o Altair 8800.',
        '<b>1979</b>: contrato com a <b>IBM</b>, mas a Microsoft não tinha um sistema de verdade.',
        '<b>1980</b>: compra o <b>86-DOS</b> (antes chamado <b>QDOS</b>, "Quick and Dirty OS") da Seattle Computer Products por <b>US$ 50.000</b>.',
        '<b>1982</b>: vira o <b>MS-DOS</b>, com interface em <b>modo texto</b>, parecida com a do UNIX.']},
    {'type': 'box', 'kind': 'warn', 'label': 'Pegadinha', 'body': [
        'O MS-DOS <b>não</b> foi escrito do zero pela Microsoft: ela <b>comprou</b> o QDOS/86-DOS.']},
    {'type': 'bullets', 'title': 'O IBM PC', 'items': [
        '<b>IBM PC (1981)</b>: tinha a planilha <b>VisiCalc</b>, o "aplicativo matador".',
        'Era confiável para empresas, mas <b>fracassou</b> no mercado doméstico.']},
    {'type': 'table', 'title': 'Do Windows 1.0 ao 95', 'head': ['Ano', 'Windows'], 'rows': [
        ['1985', '<b>Windows 1.0</b>: Gates participou do Macintosh e copiou a ideia da interface gráfica.'],
        ['1987', 'Windows 2.0: melhorias visuais e de memória.'],
        ['1990/92', 'Windows 3.0 e 3.1: painel de controle e gerenciador de arquivos.'],
        ['1995', '<b>Windows 95</b>: barra de tarefas, botão <b>Iniciar</b>, Explorer, Internet Explorer e USB.']]},
    {'type': 'bullets', 'title': 'Windows NT', 'stamp': 'cai na prova', 'items': [
        'Inspirado na filosofia UNIX: <b>multiusuário, multitarefa e multiprocessador</b>.',
        'Sistema de arquivos <b>NTFS</b>: controla o acesso por arquivo e por usuário.',
        'Escrito em <b>C</b> (kernel) e <b>C++</b> (modo usuário), evitando Assembly.',
        'Por quê? Assembly é específico de cada processador e <b>impede a portabilidade</b>: a mesma lição do UNIX em 1973.']},
    {'type': 'table', 'title': 'Do XP ao WSL', 'head': ['Ano', 'Microsoft'], 'rows': [
        ['1998', '<b>Documentos de Halloween</b>: estratégias secretas contra o software livre e o Linux, vazadas por Eric Raymond.'],
        ['2001', '<b>Windows XP</b>: usa o kernel NT e <b>exclui o MS-DOS</b>. Separa permissões de admin e usuário.'],
        ['2007', 'Windows Vista: pesado, decepcionou.'],
        ['2019', '<b>WSL</b> (Windows Subsystem for Linux): Windows 10 com kernel Linux.'],
        ['hoje', 'Windows 11, o último da família NT.']]},
    {'type': 'box', 'kind': 'tip', 'label': 'Curiosidade', 'body': [
        'O <b>Campo Minado</b> foi feito em 1989 por <b>Wes Cherry</b>, um estagiário, que não recebeu royalties.']},
    {'type': 'quiz', 'q': 'A Microsoft conseguiu o seu primeiro sistema operacional:',
     'o': ['Escrevendo do zero em 1975', 'Comprando o 86-DOS (QDOS) por US$ 50.000', 'Licenciando o UNIX da AT&T', 'Copiando o Apple DOS'], 'a': 1,
     'e': 'Comprou o <b>86-DOS/QDOS</b> da Seattle Computer Products, que virou o <b>MS-DOS</b> (1982).'},
    {'type': 'quiz', 'q': 'Qual novidade veio com o Windows 95?',
     'o': ['Kernel NT', 'NTFS', 'Barra de tarefas e botão Iniciar', 'WSL'], 'a': 2,
     'e': 'Também Windows Explorer, Internet Explorer e leitura de USB.'},
    {'type': 'quiz', 'q': 'O Windows XP (2001) foi um marco porque:',
     'o': ['Foi o primeiro com interface gráfica', 'Excluiu totalmente o MS-DOS, usando o kernel NT', 'Era baseado em UNIX', 'Era gratuito'], 'a': 1,
     'e': 'O XP usa o <b>kernel NT</b>, sem MS-DOS, e separa permissões de admin e usuário.'},
    {'type': 'quiz', 'q': 'Os "documentos de Halloween" (1998) eram:',
     'o': ['O lançamento do Red Hat Linux', 'Notas confidenciais da Microsoft contra o software livre e o Linux', 'Os documentos do Projeto MAC', 'A licença GPL'], 'a': 1,
     'e': 'Estratégias secretas da Microsoft, vazadas por <b>Eric Raymond</b>.'},

    # ---------- Android
    {'type': 'chapter', 'n': 3, 'title': 'Android e as famílias', 'short': 'Android e famílias', 'sub': 'Hoje, quase todo celular roda algo que descende do UNIX.'},
    {'type': 'bullets', 'title': 'Android', 'items': [
        'SO mobile baseado no <b>núcleo Linux</b>, do consórcio <b>Open Handset Alliance</b> (principal membro: Google).',
        'Desenvolvido desde 2003; 1ª versão em <b>2008</b>.',
        'Usa um <b>fork</b> do kernel Linux: não é o mesmo kernel das distros.',
        'Geopolítica: governos trocam de sistema por soberania e custo (o slide cita Munique e o LiMux).']},
    {'type': 'table', 'title': 'Cada um na sua família', 'head': ['Sistema', 'Base → família'], 'rows': [
        ['macOS / iOS', 'NeXTSTEP → BSD → <b>Unix-like</b>'],
        ['Android', 'Fork do kernel Linux → <b>Linux</b>'],
        ['Windows NT a 11', 'Kernel NT, inspirado no UNIX, mas <b>não é UNIX</b>'],
        ['MS-DOS', 'QDOS/86-DOS → <b>DOS</b>'],
        ['Debian, Ubuntu…', 'Kernel Linux + GNU → <b>GNU/Linux</b>']]},
    {'type': 'quiz', 'q': 'O Android:',
     'o': ['É baseado no BSD', 'Usa um fork do kernel Linux e é da Open Handset Alliance', 'Usa o mesmo kernel das distros, sem mudanças', 'Foi criado pela Apple'], 'a': 1,
     'e': '<b>Fork do kernel Linux</b>, consórcio Open Handset Alliance (Google), 1ª versão em 2008.'},
    {'type': 'quiz', 'q': 'WSL significa:',
     'o': ['Windows Server Linux', 'Web Service Layer', 'Windows Subsystem for Linux', 'Wide System License'], 'a': 2,
     'e': '<b>Windows Subsystem for Linux</b>, de 2019: o Windows 10 rodando um kernel Linux.'},

    # ---------- resumo
    {'type': 'chapter', 'n': 4, 'title': 'Resumão', 'short': 'Resumão', 'sub': 'As duas histórias lado a lado.'},
    {'type': 'vs', 'title': 'Apple × Microsoft', 'a': ['Apple', [
        '1976 Apple I · sistema do zero', '1979 Xerox Alto → Lisa', '1984 Macintosh', '1989 NEXTSTEP (BSD)', '2000 Mac OS X: base UNIX', '2007 iOS']],
     'b': ['Microsoft', ['1975 BASIC p/ Altair', '1980 compra o QDOS', '1982 MS-DOS · 1985 Windows 1.0', '1995 Windows 95 (Iniciar)', 'NT: NTFS, C/C++ · 2001 XP sem DOS', '2019 WSL']],
     'foot': '<b>Android</b>: fork do kernel Linux, Open Handset Alliance, 2008.'},
    {'type': 'cover', 'num': '03', 'kick': 'Fim da videoaula 2', 'title': 'Próximo: Distribuições',
     'sub': 'Treine no fichário: a linha do tempo Apple × Microsoft e o jogo "de que família é".', 'pen': 'Bons estudos!'},
]
