# Narração da videoaula 2 — uma entrada por cena de roteiro_t2.SCENES (mesma ordem).
SAY = [
    # 0 cover
    'Videoaula 2: Apple contra Microsoft. O UNIX nasceu para computadores grandes. Agora vem a outra metade da história: o computador pessoal. São duas empresas correndo lado a lado, que se cruzam várias vezes.',
    # 1 roteiro
    ['Primeiro a Apple, do Apple I até o Mac OS X e o iOS.',
     'Depois a Microsoft, do BASIC e do QDOS até o Windows NT e o WSL.',
     'Aí o Android, e as famílias de sistemas que existem hoje.',
     'E, claro, perguntas de prova no caminho.'],
    # 2 chapter Apple
    'Parte 1: Apple. Computadores para o dia a dia, e um sistema feito do zero.',
    # 3 começo
    ['Isso cai na prova. A Apple foi fundada por três pessoas: Steve Jobs, Steve Wozniak e Ronald Wayne.',
     'O Apple I, de 1976, foi um dos primeiros computadores pessoais. Teclado fácil e uma mini TV como monitor.',
     'Ele rodava o Integer BASIC, do Wozniak: o primeiro BASIC num computador doméstico.',
     'E o ponto principal: Jobs fez questão de criar o sistema do zero, sem se basear no UNIX.'],
    # 4 DOS
    'Uma palavra que vai aparecer muito: DOS, de Disk Operating System, sistema operacional em disco. É o programa que cuida dos disquetes. Não tem janelas: você digita comandos.',
    # 5 timeline Apple
    ['1976, Apple I.',
     '1977, Apple II, um sucesso de vendas. Ele usou o Apple DOS de 1978 a 1983.',
     'Em 1979, Jobs visita a Xerox e vê o Xerox Alto, com interface gráfica. Daí ele cria o Lisa.',
     'Em 1984 vem o Macintosh, com área de trabalho, ícones e pastas. Mas vende mal, e Jobs é demitido da própria empresa.',
     'Em 1989, na NeXT, a empresa nova de Jobs, sai o NEXTSTEP, derivado do UNIX BSD.',
     'Em 1996, a Apple compra a NeXT, e Jobs volta.',
     'Em 2000 sai o Mac OS X: o Mac OS reescrito com o UNIX como base.',
     'E em 2007, o iOS: parecido com UNIX, e só roda em aparelhos da Apple.'],
    # 6 NeXT
    ['Demitido, Jobs funda a NeXT. O sistema dela, o NEXTSTEP, de 1989, é derivado do UNIX BSD.',
     'Curiosidade boa de prova: o primeiro navegador e o primeiro servidor web foram feitos num NEXTSTEP.',
     'A NeXT se junta com a Sun e sai o OpenStep, que deu origem ao Mac OS X.',
     'Em 1996, a Apple compra a NeXT e Jobs volta. Pelo material da aula, a Apple foi salva vendendo 40 por cento das ações para a Microsoft.'],
    # 7 pegadinha
    'Pegadinha: o Mac dos anos 80 não era UNIX. Jobs criou o sistema do zero. A base UNIX só chega no Mac OS X, em 2000, herdada do NEXTSTEP.',
    # 8 quiz Xerox
    ['Pergunta: a interface gráfica que inspirou Jobs em 1979 era de qual computador? Pense um pouco.',
     'Resposta: Xerox Alto. Daí vieram o Lisa e o Macintosh. O NeXT é posterior, e o IBM PC e o Altair não tinham interface gráfica.'],
    # 9 quiz Mac OS X
    ['Pergunta: qual foi a principal novidade do Mac OS X, em 2000? Pense um pouco.',
     'Resposta: o Mac OS foi reescrito com base UNIX, herdada do NEXTSTEP. A interface gráfica a Apple já tinha desde o Lisa, e kernel NT é coisa da Microsoft.'],
    # 10 chapter MS
    'Parte 2: Microsoft. Um sistema comprado pronto, uma interface copiada e, depois, o NT.',
    # 11 começo MS
    ['Também cai na prova. Em 1975, Bill Gates e Paul Allen fundam a Microsoft e fazem um interpretador BASIC para o Altair 8800.',
     'Em 1979, a Microsoft fecha contrato com a IBM. Só que ela não tinha um sistema operacional de verdade.',
     'Então, em 1980, ela compra o 86-DOS, que antes se chamava QDOS, Quick and Dirty OS, da Seattle Computer Products, por 50 mil dólares.',
     'Em 1982, ele vira o MS-DOS, em modo texto, parecido com o UNIX.'],
    # 12 pegadinha
    'Pegadinha: o MS-DOS não foi escrito do zero pela Microsoft. Ela comprou o QDOS, também chamado 86-DOS.',
    # 13 IBM PC
    ['O IBM PC, de 1981, tinha a planilha VisiCalc, o aplicativo que fazia as pessoas comprarem o computador.',
     'Era confiável para empresas, mas fracassou nas casas.'],
    # 14 Windows 1 a 95
    ['Em 1985 sai o Windows 1.0. Gates tinha participado do projeto do Macintosh, e copiou a ideia da interface gráfica.',
     'Em 1987, o Windows 2.0, com melhorias visuais e de memória.',
     'Em 1990 e 92, o Windows 3.0 e 3.1, com painel de controle e gerenciador de arquivos.',
     'E em 1995, o Windows 95: barra de tarefas, botão Iniciar, Explorer, Internet Explorer e USB. O botão Iniciar é o que mais cai.'],
    # 15 NT
    ['O Windows NT cai na prova. Ele foi inspirado na filosofia UNIX: multiusuário, multitarefa e multiprocessador.',
     'O sistema de arquivos dele é o NTFS, que controla o acesso por arquivo e por usuário.',
     'O kernel foi escrito em C, e a parte do usuário em C mais mais, fugindo do Assembly.',
     'Por quê? Porque Assembly é de um processador só, e isso impede a portabilidade. É a mesma lição do UNIX em 1973.'],
    # 16 XP a WSL
    ['Em 1998 vazam os Documentos de Halloween: estratégias secretas da Microsoft contra o software livre e o Linux. Quem vazou foi Eric Raymond.',
     'Em 2001, o Windows XP usa o kernel NT e exclui o MS-DOS de vez. E separa as permissões de administrador e de usuário.',
     'Em 2007 vem o Vista, pesado, que decepcionou.',
     'Em 2019 aparece o WSL, Windows Subsystem for Linux: o Windows 10 rodando um kernel Linux.',
     'E hoje temos o Windows 11, o último da família NT.'],
    # 17 campo minado
    'Curiosidade: o Campo Minado foi feito em 1989 por Wes Cherry, um estagiário. E ele não ganhou nada de royalties.',
    # 18 quiz primeiro SO
    ['Pergunta: como a Microsoft conseguiu o seu primeiro sistema operacional? Pense um pouco.',
     'Resposta: comprando o 86-DOS, o QDOS, por 50 mil dólares. Ele virou o MS-DOS em 1982. Ela não escreveu do zero, nem licenciou o UNIX.'],
    # 19 quiz Win 95
    ['Pergunta: qual novidade veio com o Windows 95? Pense um pouco.',
     'Resposta: a barra de tarefas e o botão Iniciar. Kernel NT e NTFS são da linha NT, e o WSL só aparece em 2019.'],
    # 20 quiz XP
    ['Pergunta: por que o Windows XP, de 2001, foi um marco? Pense um pouco.',
     'Resposta: ele excluiu totalmente o MS-DOS e passou a usar o kernel NT. Não foi o primeiro com interface gráfica, não é UNIX e não era grátis.'],
    # 21 quiz Halloween
    ['Pergunta: o que eram os documentos de Halloween, de 1998? Pense um pouco.',
     'Resposta: notas confidenciais da Microsoft contra o software livre e o Linux, vazadas por Eric Raymond. Cuidado para não confundir com o lançamento do Halloween, que é o Red Hat, na aula 3.'],
    # 22 chapter Android
    'Parte 3: Android e as famílias. Hoje, quase todo celular roda algo que descende do UNIX.',
    # 23 Android
    ['O Android é um sistema para celular baseado no núcleo Linux. Ele é do consórcio Open Handset Alliance, e o principal membro é o Google.',
     'Começou a ser desenvolvido em 2003, e a primeira versão saiu em 2008.',
     'Atenção: ele usa um fork do kernel Linux, uma cópia modificada. Não é o mesmo kernel das distros.',
     'E tem a geopolítica: governos trocam de sistema por soberania e custo. O material cita Munique e o LiMux.'],
    # 24 famílias
    ['Cada um na sua família. macOS e iOS vêm do NEXTSTEP, que vem do BSD: família Unix-like.',
     'O Android usa um fork do kernel Linux: família Linux.',
     'O Windows, do NT ao 11, tem kernel NT. É inspirado no UNIX, mas não é UNIX.',
     'O MS-DOS vem do QDOS: família DOS.',
     'E Debian, Ubuntu e companhia são kernel Linux mais GNU: GNU barra Linux.'],
    # 25 quiz Android
    ['Pergunta: qual frase sobre o Android está certa? Pense um pouco.',
     'Resposta: ele usa um fork do kernel Linux e é da Open Handset Alliance. Não é BSD, não é o kernel das distros sem mudanças, e não é da Apple.'],
    # 26 quiz WSL
    ['Pergunta: o que significa WSL? Pense um pouco.',
     'Resposta: Windows Subsystem for Linux, de 2019. É o Windows 10 rodando um kernel Linux.'],
    # 27 chapter resumão
    'Resumão: as duas histórias lado a lado.',
    # 28 vs
    ['Apple: 1976, Apple I, com sistema feito do zero.',
     '1979, Xerox Alto, e daí o Lisa.',
     '1984, Macintosh.',
     '1989, NEXTSTEP, baseado no BSD.',
     '2000, Mac OS X, com base UNIX.',
     '2007, iOS.',
     'Microsoft: 1975, BASIC para o Altair.',
     '1980, compra o QDOS.',
     '1982, MS-DOS. 1985, Windows 1.0.',
     '1995, Windows 95, com o botão Iniciar.',
     'NT: NTFS, escrito em C e C mais mais. E em 2001 o XP, sem DOS.',
     '2019, WSL.',
     'E o Android: fork do kernel Linux, Open Handset Alliance, 2008.'],
    # 29 cover fim
    'Fim da videoaula 2. A próxima é sobre distribuições. Treine a linha do tempo Apple contra Microsoft e o jogo de que família é. Bons estudos!',
]
