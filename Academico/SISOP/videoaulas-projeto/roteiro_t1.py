G = {'kicker': 'SISOP · Tópico 1 · UNIX, GNU e Linux', 'color': '#9c5b2e', 'file': 'SISOP_01_UNIX_GNU_Linux.mp4'}

SCENES = [
    {'type': 'cover', 'num': '01', 'kick': 'Sistemas Operacionais · Videoaula 1 de 6', 'title': 'UNIX, GNU e Linux',
     'sub': 'A história que explica por que o sistema se chama <b>GNU/Linux</b>.',
     'pen': 'Prova de história cobra três coisas: quem, quando e o quê.'},
    {'type': 'bullets', 'title': 'O roteiro de hoje', 'small': True, 'items': [
        'Bell Labs, <b>time sharing</b> e CTSS',
        '<b>MULTICS</b> → <b>UNIX</b>, Assembly → <b>C</b>, pipes e BSD',
        '<b>Stallman</b>, software livre, <b>GNU</b> e o kernel <b>Linux</b>',
        'Pausas com <b>perguntas de prova</b>: responda antes do tempo acabar']},

    # ---------------- 1
    {'type': 'chapter', 'n': 1, 'title': 'Antes do UNIX', 'short': 'Antes do UNIX', 'sub': 'Quem são os personagens que vão criar o MULTICS e, depois, o UNIX.'},
    {'type': 'timeline', 'title': 'Do telégrafo ao Bell Labs', 'events': [
        ['1840', 'Telégrafo', 'Morse patenteia o telégrafo.'],
        ['1876', 'Telefone', 'Bell ganha a corrida do telefone.'],
        ['1925', 'Bell Labs', 'O Prêmio Volta (1880) financiou o Volta Lab, que vira o Bell Labs da AT&T.'],
        ['1947', 'Transistor', 'Inventado no Bell Labs por Bardeen, Brattain e Shockley.'],
        ['1957', 'FORTRAN', 'John Backus (IBM): a 1ª linguagem de alto nível, para o IBM 704.']]},
    {'type': 'bullets', 'title': 'IBM e General Electric', 'items': [
        '<b>IBM</b>: nasce dos cartões perfurados Hollerith. Série <b>700</b> com válvulas (anos 50), <b>7000</b> com transistores (anos 60).',
        '<b>GE</b>: era a maior usuária de mainframes IBM e resolveu fabricar os seus: a série <b>GE 600</b>.']},
    {'type': 'box', 'kind': 'tip', 'label': 'Guarde a trinca', 'title': 'Por que isso importa?', 'body': [
        'Esses são os três atores do <b>MULTICS</b>:',
        'o <b>MIT</b> (Projeto MAC), o <b>Bell Labs</b> (AT&T) e a <b>GE</b> (o hardware GE-645).']},

    # ---------------- 2
    {'type': 'chapter', 'n': 2, 'title': 'Time sharing e CTSS', 'short': 'Time sharing', 'sub': 'A ideia de dividir um computador grande entre muita gente ao mesmo tempo.'},
    {'type': 'box', 'kind': 'eli5', 'label': 'Explica como se eu tivesse 5 anos', 'title': 'O que é time sharing?', 'body': [
        '<b>Time sharing</b> = compartilhar um recurso computacional entre <b>vários usuários ao mesmo tempo</b> (multiprogramação e multitarefa).',
        'Imagine um único professor corrigindo a prova de 30 alunos, um pouquinho de cada vez, tão rápido que cada aluno acha que tem o professor só para ele.']},
    {'type': 'bullets', 'title': 'Quem teve a ideia', 'items': [
        '<b>1959</b>: <b>Christopher Strachey</b> imagina depurar um programa num teletipo enquanto outro roda, e passa a ideia a Licklider.',
        'No mesmo ano, <b>John McCarthy</b> escreve um memorando sobre time sharing no MIT.',
        '<b>J.C.R. Licklider</b>: chefe de programas da <b>ARPA</b> (1962), visão que levou à <b>ARPANet</b>. Dirigiu o Projeto MAC até 1971.']},
    {'type': 'bullets', 'title': 'CTSS e Projeto MAC', 'stamp': 'cai na prova', 'items': [
        '<b>CTSS</b> (Compatible Time-Sharing System): <b>Fernando J. Corbató</b>, MIT, <b>1961</b>, num IBM 709.',
        'Foi o <b>1º uso de senhas</b> para proteger arquivos.',
        'Herdou o termo <b>daemon</b>.',
        '<b>Projeto MAC</b> (1962/63): proposto por Licklider; a DARPA doa <b>US$ 2 milhões</b>. Em 6 meses, 200 usuários no CTSS.']},
    {'type': 'box', 'kind': 'eli5', 'label': 'De onde vem "daemon"?', 'body': [
        '<b>Daemon</b> é um programa que roda <b>em segundo plano</b>, esperando algo acontecer (por exemplo, um servidor aguardando conexões).',
        'O nome vem do <b>demônio de Maxwell</b>, um ser imaginário de um experimento de termodinâmica. Por isso os sistemas derivados do BSD usam um diabinho como mascote.']},
    {'type': 'quiz', 'q': 'O primeiro uso de senhas para proteger o acesso a arquivos aconteceu no:',
     'o': ['UNIX, de Ken Thompson', 'CTSS, de Fernando Corbató', 'MULTICS, da GE', 'Minix, de Tanenbaum'], 'a': 1,
     'e': '<b>CTSS</b>, MIT, 1961, num IBM 709. O mesmo sistema que herdou o termo daemon.'},

    # ---------------- 3
    {'type': 'chapter', 'n': 3, 'title': 'Do MULTICS ao UNIX', 'short': 'MULTICS → UNIX', 'sub': 'Um projeto gigante que não decolou, e um projeto pessoal que mudou tudo.'},
    {'type': 'bullets', 'title': 'MULTICS', 'items': [
        '<b>MULTICS</b> = MULTiplexed Information & Computing Service.',
        'Parceria: <b>Projeto MAC (MIT) + Bell Labs + GE</b>. O Bell Labs comprou um <b>GE-645</b> em 1965.',
        'Foi comercializado em 1969 (GE, Ford, US Air Force) e só foi cancelado em <b>1985</b>.']},
    {'type': 'bullets', 'title': 'Nasce o UNIX', 'items': [
        '<b>Ken Thompson</b> (Bell Labs) escreve o jogo <b>Space Travel</b> (1969).',
        'Thompson e <b>Dennis Ritchie</b> fazem um projeto pessoal: o <b>UNICS</b>, um trocadilho, um "MULTICS modesto".',
        '<b>1970</b>: o nome vira <b>UNIX</b>. Escrito primeiro em <b>Assembly</b>.',
        'Blocos do UNIX: sistema operacional, editor de texto, shell e compilação. Trouxe as ideias de <b>filesystem</b> e de <b>kernel</b>.']},
    {'type': 'table', 'title': 'Do Assembly ao C', 'stamp': 'cai na prova', 'head': ['Quando', 'O que aconteceu'], 'rows': [
        ['1971', 'Thompson tenta levar o UNIX para alto nível, primeiro com <b>Fortran</b>.'],
        ['depois', 'Thompson cria a linguagem <b>B</b>, uma simplificação do <b>BCPL</b>.'],
        ['1971', 'Primeira versão do UNIX em B. Problema: <b>lentidão</b>.'],
        ['depois', '<b>Ritchie</b> melhora o B → <b>NB</b> (New B) → nasce o <b>C</b>.'],
        ['1973', 'Os dois <b>reescrevem todo o UNIX em C</b>. Isso o torna <b>portável</b>.']]},
    {'type': 'box', 'kind': 'warn', 'label': 'Pegadinha', 'body': [
        'Quem criou o <b>B</b> foi <b>Thompson</b>. Quem criou o <b>C</b> foi <b>Ritchie</b>.',
        'E o UNIX nasceu em <b>Assembly</b>, não em C.']},
    {'type': 'quiz', 'q': 'Em que linguagem o UNIX foi escrito originalmente, em 1970?',
     'o': ['C', 'Assembly', 'B', 'Fortran'], 'a': 1,
     'e': 'Primeiro em <b>Assembly</b>. Depois houve tentativas com Fortran e B, e em <b>1973</b> veio a reescrita em C.'},

    # ---------------- 4
    {'type': 'chapter', 'n': 4, 'title': 'Filosofia UNIX e BSD', 'short': 'Filosofia e BSD', 'sub': 'Programas pequenos que fazem uma coisa bem feita, ligados por pipes.'},
    {'type': 'bullets', 'title': 'A filosofia UNIX', 'items': [
        'Código <b>simples, compacto, claro e modular</b>, fácil de manter por quem não o criou.',
        'Favorece a <b>composição</b> de peças pequenas em vez de um programa monolítico.',
        'Os <b>microsserviços</b> são a filosofia UNIX aplicada à Internet.']},
    {'type': 'term', 'title': 'A filosofia em um comando', 'lines': [
        ('cmd', 'cat /etc/passwd | cut -d: -f1 | sort | head -3'),
        ('out', '_apt'), ('out', 'backup'), ('out', 'bin')],
     'cap': '<code>cat</code> lê, <code>cut</code> recorta, <code>sort</code> ordena, <code>head</code> limita. O <code>|</code> (pipe) liga as peças. Você vai usar isso no tópico 6.'},
    {'type': 'bullets', 'title': 'Pipes e BSD', 'items': [
        '<b>Douglas McIlroy</b>: pioneiro do software em componentes. A grande ideia dele: os <b>pipes</b>. Thompson implementou "tudo em uma noite".',
        '<b>1975</b>: Thompson ensina o UNIX versão 6 em <b>Berkeley</b>. Nasce o <b>BSD</b> (Berkeley Software Distribution), o "UNIX acadêmico".',
        'Depois da versão 6, vieram versões <b>fechadas</b>, vendidas por Sun, HP, IBM, Microsoft e outras.']},
    {'type': 'quiz', 'q': 'A ideia dos pipes no UNIX é atribuída a:',
     'o': ['Linus Torvalds', 'Dennis Ritchie', 'Douglas McIlroy', 'Brian Fox'], 'a': 2,
     'e': '<b>Douglas McIlroy</b> teve a ideia; Thompson implementou "tudo em uma noite".'},

    # ---------------- 5
    {'type': 'chapter', 'n': 5, 'title': 'Stallman e o software livre', 'short': 'Software livre', 'sub': 'Uma impressora, um código negado e o começo de um movimento.'},
    {'type': 'timeline', 'title': 'A linha do tempo de Stallman', 'events': [
        ['1971', 'MIT', 'Stallman trabalha no laboratório de IA do MIT, no ITS.'],
        ['1980', 'A impressora', 'A Xerox nega o código do driver a Stallman e ao MIT.'],
        ['1983', 'Projeto GNU', 'Stallman anuncia o GNU: um sistema operacional livre.'],
        ['1984', 'Sai do MIT', 'Para o MIT não interferir no sistema livre. Lança o GNU Emacs.'],
        ['1985', 'FSF', 'Free Software Foundation, para arrecadar fundos.'],
        ['1986', 'GDB', 'O GNU Debugger.'],
        ['1989', 'GPL', 'A licença que diz se um software é livre.']]},
    {'type': 'cards', 'title': 'As 4 liberdades', 'stamp': 'cai na prova', 'cards': [
        ['1', 'Executar', 'o programa, seja qual for o propósito.'],
        ['2', 'Modificar', 'o programa, com acesso ao código-fonte.'],
        ['3', 'Redistribuir', 'cópias, de graça ou cobrando.'],
        ['4', 'Distribuir versões novas', 'para beneficiar a comunidade.']]},
    {'type': 'vs', 'title': 'Software livre × freeware', 'a': ['Software livre', [
        '"Free" = <b>livre</b>, não grátis', 'Vem com o <b>código-fonte</b>', 'Pode ser alterado', 'Pode ser redistribuído (até vendido)']],
     'b': ['Freeware', ['É <b>grátis</b>', '<b>Sem</b> código-fonte', 'Não pode ser alterado', 'Só pode ser usado']]},
    {'type': 'box', 'kind': 'eli5', 'label': 'Num exemplo', 'body': [
        'Um <b>freeware</b> é como amostra grátis de perfume: você leva de graça, mas não sabe a fórmula.',
        'Um <b>software livre</b> é como uma receita de família compartilhada: dá para cozinhar, mudar o tempero, dar para os amigos e até vender o bolo, e quem recebe também ganha a receita.']},
    {'type': 'table', 'title': 'Tipos de licença', 'head': ['Sigla', 'O que é'], 'rows': [
        ['EULA', 'End-User License Agreement: contrato de licença do software <b>proprietário</b>.'],
        ['GPL', 'General Public License: de Stallman, <b>1989</b>, na FSF. Diz se um software é livre.'],
        ['CDDL', 'Código aberto, baseada na Mozilla Public License.'],
        ['BSD', 'Código aberto, usada primeiro nos sistemas BSD.']]},
    {'type': 'box', 'kind': 'tip', 'label': 'Os 10 critérios do Open Source', 'wide': True, 'body': [
        '<ol class="two"><li>Redistribuição livre (vender ou dar)</li><li>Código-fonte incluído</li><li>Trabalhos derivados permitidos</li><li>Integridade do código do autor</li><li>Não discriminar pessoas ou grupos</li><li>Não discriminar áreas de uso</li><li>Distribuição da licença sem renovar</li><li>Licença não específica de um produto</li><li>Não restringe outro software</li><li>Neutra em tecnologia</li></ol>']},
    {'type': 'quiz', 'q': 'Qual destas NÃO é uma das 4 liberdades do software livre?',
     'o': ['Executar o programa', 'Usar o software sem nunca pagar', 'Modificar o programa', 'Redistribuir cópias'], 'a': 1,
     'e': '"Free" é <b>livre</b>, não grátis: pode-se até cobrar pela redistribuição.'},

    # ---------------- 6
    {'type': 'chapter', 'n': 6, 'title': 'O Projeto GNU', 'short': 'Projeto GNU', 'sub': 'Um sistema operacional livre inteiro, peça por peça. Só faltou uma.'},
    {'type': 'bullets', 'title': 'GNU', 'items': [
        '<b>GNU</b> = "GNU\'s Not Unix": um <b>acrônimo recursivo</b>. Também é um mamífero africano.',
        'Stallman pediu a <b>Tanenbaum</b> para usar o compilador dele: "a universidade é free, o compilador não". Revoltado, criou o <b>gcc</b>.',
        'Também do GNU: o editor <b>Emacs</b> (1984) e o depurador <b>GDB</b> (1986).',
        '<b>FSF</b> (1985): arrecadava fundos, por muito tempo vendendo CD-ROMs.',
        'Faltava o <b>kernel</b>: o <b>Hurd</b> foi lançado, mas não ficou pronto.']},
    {'type': 'quiz', 'q': 'O kernel oficial do projeto GNU, que não ficou pronto, se chama:',
     'o': ['Minix', 'Hurd', 'Mach', 'Tux'], 'a': 1,
     'e': 'A FSF começou pelos aplicativos e não terminou o kernel: o <b>Hurd</b>.'},

    # ---------------- 7
    {'type': 'chapter', 'n': 7, 'title': 'Minix, POSIX e Linux', 'short': 'Linux', 'sub': 'O pedaço que faltava veio de um estudante finlandês.'},
    {'type': 'timeline', 'title': 'Do código fechado ao Linux', 'events': [
        ['1976', 'Versão 6', 'Até aqui o código do UNIX era estudado nas universidades.'],
        ['1978', 'Versão VII', 'Passa a proibir o estudo do UNIX.'],
        ['1986', 'Minix', 'Andrew Tanenbaum cria um "mini-UNIX" em C para os alunos.'],
        ['1988', 'POSIX', 'Norma do IEEE: como um SO deve se comportar para ser um UNIX.'],
        ['1991', 'Linux', 'Linus Torvalds anuncia o kernel no comp.os.minix.']]},
    {'type': 'bullets', 'title': 'Linus e o kernel', 'stamp': 'cai na prova', 'items': [
        '<b>Linus Torvalds</b>, 21 anos, Universidade de Helsinque.',
        'Anunciou o kernel no newsgroup <code>comp.os.minix</code>. Aniversário comemorado em <b>5 de outubro</b>.',
        'O nome que ele pensou primeiro: <b>Freix</b> (Free Unix).',
        'A FSF começou pelos aplicativos e não terminou o kernel; Linus começou pelo kernel e não fez os aplicativos. Juntos: <b>GNU/Linux</b>.']},
    {'type': 'share', 'title': 'De quem é o código?', 'stamp': 'cai na prova', 'parts': [
        ['componentes GNU', 28, '#c94f84'], ['kernel Linux', 3, '#23998b'], ['outros projetos', 69, '#c7bba3']],
     'foot': '<b>Linux é só o kernel.</b> Se fosse escolher o nome pela quantidade de código, seria GNU!'},
    {'type': 'bullets', 'title': 'O mascote', 'items': [
        '<b>Tux</b> = Torvalds + UniX.',
        'Linus pediu um pinguim "um pouco gordo".',
        '<b>Larry Ewing</b> desenhou no <b>GIMP</b> (GNU Image Manipulation Program).']},
    {'type': 'quiz', 'q': 'Linus Torvalds anunciou o kernel Linux, em 1991, no newsgroup:',
     'o': ['alt.linux', 'comp.os.minix', 'comp.unix.gnu', 'sci.computers'], 'a': 1,
     'e': '<code>comp.os.minix</code>. Aniversário: <b>5 de outubro</b>.'},

    # ---------------- 8
    {'type': 'chapter', 'n': 8, 'title': 'Distribuições e instituições', 'short': 'Distros e legado', 'sub': 'Kernel + compiladores + aplicativos = distribuição.'},
    {'type': 'bullets', 'title': 'As primeiras distros', 'items': [
        'Existem mais de <b>350</b> distribuições.',
        '<b>MCC Interim Linux</b> (Manchester, 1992, sem interface gráfica), <b>SLS</b> (que deu origem ao <b>Slackware</b>) e <b>TAMU</b>.',
        'Debian e Red Hat são distros <b>puras</b>; o Fedora Core é baseado na Red Hat.']},
    {'type': 'bullets', 'title': 'Instituições', 'items': [
        '<b>Linux International</b> (1995, EUA), presidida por Jon "maddog" Hall.',
        '<b>Linux Foundation</b> (2000): mantém o <b>kernel</b>.',
        'Projetos da Linux Foundation: <b>LSB</b> (portabilidade) e <b>FHS</b> (hierarquia de diretórios).',
        'Mais de <b>90%</b> dos SOs atuais foram influenciados pelo UNIX: portabilidade, multitarefa e multiusuário.']},
    {'type': 'cards', 'title': 'Os "pais" do GNU/Linux', 'cols': 3, 'cards': [
        ['', 'Ken e Dennis', 'Thompson e Ritchie criaram o <b>UNIX</b>, a base de tudo.'],
        ['', 'Richard', 'Stallman e a FSF fizeram os aplicativos no projeto <b>GNU</b>.'],
        ['', 'Linus', 'Torvalds criou o <b>kernel Linux</b>.']]},
    {'type': 'quiz', 'q': 'O FHS, projeto da Linux Foundation, padroniza:',
     'o': ['O formato dos pacotes', 'A hierarquia de diretórios', 'A licença dos programas', 'Os atalhos do terminal'], 'a': 1,
     'e': '<b>FHS</b> = Filesystem Hierarchy Standard. O <b>LSB</b> cuida da portabilidade.'},

    # ---------------- revisão
    {'type': 'chapter', 'n': 9, 'title': 'Resumão', 'short': 'Resumão', 'sub': 'Se só der tempo de lembrar uma coisa de cada parte, que seja isto.'},
    {'type': 'bullets', 'title': 'Para levar para a prova', 'small': True, 'hold': 3, 'items': [
        '<b>CTSS</b> (Corbató, 1961): 1ª senha, termo daemon',
        '<b>MULTICS</b> = MIT (Projeto MAC) + Bell Labs + GE',
        '<b>UNIX</b> 1970 em Assembly; reescrito em <b>C</b> em 1973 → portabilidade',
        '<b>B</b> é do Thompson; <b>C</b> é do Ritchie; <b>pipes</b> são do McIlroy',
        'GNU 1983 · FSF 1985 · <b>GPL 1989</b> · kernel GNU = <b>Hurd</b>',
        '4 liberdades: executar, modificar, redistribuir, distribuir versões novas',
        'Minix 1986 · POSIX 1988 · <b>Linux 1991</b>, comp.os.minix',
        'GNU ≈ 28% do código, kernel ≈ 3% → <b>GNU/Linux</b>']},
    {'type': 'cover', 'num': '02', 'kick': 'Fim da videoaula 1', 'title': 'Próximo: Apple × Microsoft',
     'sub': 'Agora treine no fichário: a linha do tempo em modo treino e as questões do tópico 1.', 'pen': 'Bons estudos!'},
]
