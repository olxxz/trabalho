# Narração da videoaula 1 — uma entrada por cena de roteiro_t1.SCENES (mesma ordem).
# str = fala no 1º passo · lista = uma fala por passo com transição · None = sem fala.
SAY = [
    # 0 cover
    'Oi! Esta é a videoaula 1 de Sistemas Operacionais: UNIX, GNU e Linux. É história, e prova de história cobra três coisas: quem fez, quando fez e o que fez. Fica de olho nisso.',
    # 1 roteiro de hoje
    ['O roteiro de hoje começa no Bell Labs, com a ideia de time sharing e o CTSS.',
     'Depois, o MULTICS vira UNIX, o UNIX sai do Assembly para o C, e aparecem os pipes e o BSD.',
     'Aí entram Stallman, o software livre, o projeto GNU e o kernel Linux.',
     'E no meio tem perguntas de prova. Quando aparecer uma, tente responder antes do tempo acabar.'],
    # 2 chapter 1
    'Parte 1: antes do UNIX. Vamos conhecer os personagens.',
    # 3 timeline Bell Labs
    ['Em 1840, Morse patenteia o telégrafo.',
     'Em 1876, Graham Bell ganha a corrida do telefone.',
     'Com o dinheiro do Prêmio Volta, Bell monta o Volta Lab, que em 1925 vira o Bell Labs, da AT&T. Guarde esse nome: o UNIX nasce lá.',
     'Em 1947, o transistor é inventado no Bell Labs.',
     'E em 1957, John Backus, da IBM, cria o FORTRAN, a primeira linguagem de alto nível.'],
    # 4 IBM e GE
    ['A IBM nasce dos cartões perfurados. A série 700 usava válvulas, e a 7000, transistores.',
     'A General Electric era a maior cliente de mainframes da IBM, e decidiu fabricar os próprios: a série GE 600.'],
    # 5 box trinca
    'Por que isso importa? Porque esses são os três atores do MULTICS: o MIT, com o Projeto MAC, o Bell Labs, da AT&T, e a GE, com o computador GE 645. MIT, Bell Labs e GE. Guarde a trinca.',
    # 6 chapter 2
    'Parte 2: time sharing e CTSS.',
    # 7 box time sharing
    'Time sharing é dividir um computador entre vários usuários ao mesmo tempo. Pense num professor corrigindo a prova de 30 alunos, um pedacinho de cada vez, tão rápido que cada aluno acha que o professor é só dele.',
    # 8 quem teve a ideia
    ['Em 1959, Christopher Strachey imagina depurar um programa enquanto outro roda, e passa a ideia para Licklider.',
     'No mesmo ano, John McCarthy escreve um memorando sobre time sharing no MIT.',
     'E Licklider vira chefe de programas da ARPA em 1962. A visão dele levou à ARPANet, a avó da internet.'],
    # 9 CTSS
    ['Atenção, que isso cai na prova. O CTSS foi criado por Fernando Corbató, no MIT, em 1961, num IBM 709.',
     'Foi no CTSS que apareceram as senhas para proteger arquivos, pela primeira vez.',
     'E o termo daemon também vem daí.',
     'O Projeto MAC, proposto por Licklider, recebeu 2 milhões de dólares da DARPA. Em seis meses, o CTSS tinha 200 usuários.'],
    # 10 daemon
    'Daemon é um programa que roda em segundo plano, esperando alguma coisa acontecer, como um servidor esperando conexões. O nome vem do demônio de Maxwell, de um experimento de física. Por isso o mascote do BSD é um diabinho.',
    # 11 quiz senhas
    ['Pergunta: o primeiro uso de senhas para proteger arquivos aconteceu em qual sistema? Pense um pouco.',
     'Resposta: CTSS, de Fernando Corbató, no MIT, em 1961. O UNIX e o MULTICS vieram depois, e o Minix é de 1986.'],
    # 12 chapter 3
    'Parte 3: do MULTICS ao UNIX. Um projeto gigante que não decolou, e um projeto pessoal que mudou tudo.',
    # 13 MULTICS
    ['MULTICS quer dizer Multiplexed Information and Computing Service.',
     'Era a parceria da trinca: Projeto MAC do MIT, Bell Labs e GE. O Bell Labs comprou um GE 645 em 1965.',
     'O MULTICS chegou a ser vendido em 1969, e só foi cancelado em 1985.'],
    # 14 Nasce o UNIX
    ['Ken Thompson, do Bell Labs, escreve um jogo chamado Space Travel, em 1969.',
     'Thompson e Dennis Ritchie fazem um projeto pessoal: o UNICS, um trocadilho, tipo um MULTICS modesto.',
     'Em 1970, o nome vira UNIX. E atenção: ele foi escrito primeiro em Assembly.',
     'O UNIX trouxe as ideias de sistema de arquivos e de kernel, que a gente usa até hoje.'],
    # 15 Assembly ao C
    ['Essa tabela cai na prova. Em 1971, Thompson tenta passar o UNIX para alto nível, primeiro com Fortran.',
     'Depois, Thompson cria a linguagem B, uma simplificação do BCPL.',
     'Sai uma versão do UNIX em B, mas ficou lenta.',
     'Então Ritchie melhora o B, faz o New B, e daí nasce o C.',
     'Em 1973, os dois reescrevem o UNIX inteiro em C. E isso deixa o UNIX portável: dá para levar para outras máquinas.'],
    # 16 pegadinha
    'Pegadinha clássica: quem criou o B foi o Thompson. Quem criou o C foi o Ritchie. E o UNIX nasceu em Assembly, não em C.',
    # 17 quiz linguagem
    ['Pergunta: em que linguagem o UNIX foi escrito originalmente, em 1970? Pense um pouco.',
     'Resposta: Assembly. Fortran e B foram tentativas depois, e o C só veio na reescrita de 1973.'],
    # 18 chapter 4
    'Parte 4: a filosofia UNIX e o BSD. Programas pequenos, que fazem uma coisa bem feita, ligados por pipes.',
    # 19 filosofia
    ['A filosofia UNIX é código simples, compacto, claro e modular, fácil de manter até por quem não o escreveu.',
     'Em vez de um programa gigante, você junta várias peças pequenas.',
     'Os microsserviços de hoje são essa mesma filosofia, aplicada à internet.'],
    # 20 term
    ['Olha a filosofia num comando só. cat lê o arquivo barra etc barra passwd, cut recorta o primeiro campo, sort ordena, e head mostra só os três primeiros.',
     'Cada programa faz uma coisa. O pipe, aquela barra em pé, liga a saída de um na entrada do outro. Você vai usar muito isso no tópico 6.'],
    # 21 pipes e BSD
    ['A ideia dos pipes é de Douglas McIlroy. E Thompson implementou tudo em uma noite.',
     'Em 1975, Thompson ensina o UNIX versão 6 em Berkeley. Daí nasce o BSD, Berkeley Software Distribution, o UNIX acadêmico.',
     'Depois da versão 6, o UNIX fica fechado, vendido por Sun, HP, IBM, Microsoft e outras.'],
    # 22 quiz pipes
    ['Pergunta: a ideia dos pipes no UNIX é atribuída a quem? Pense um pouco.',
     'Resposta: Douglas McIlroy. Thompson só implementou. Ritchie criou o C, Linus o kernel Linux, e Brian Fox é do bash.'],
    # 23 chapter 5
    'Parte 5: Stallman e o software livre. Tudo começa com uma impressora.',
    # 24 timeline Stallman
    ['Em 1971, Richard Stallman trabalha no laboratório de inteligência artificial do MIT.',
     'Em 1980, a Xerox se recusa a dar o código do driver da impressora. Stallman fica revoltado.',
     'Em 1983, ele anuncia o projeto GNU: um sistema operacional inteiro, livre.',
     'Em 1984, sai do MIT para que o MIT não interfira no projeto, e lança o GNU Emacs.',
     'Em 1985, cria a Free Software Foundation, a FSF, para arrecadar dinheiro.',
     'Em 1986, sai o GDB, o depurador do GNU.',
     'E em 1989, a GPL, a licença que define se um software é livre. GNU 83, FSF 85, GPL 89.'],
    # 25 4 liberdades
    ['As quatro liberdades caem na prova. Primeira: executar o programa, para qualquer propósito.',
     'Segunda: modificar o programa. Para isso você precisa do código-fonte.',
     'Terceira: redistribuir cópias, de graça ou cobrando.',
     'Quarta: distribuir as suas versões modificadas, para ajudar a comunidade.'],
    # 26 livre x freeware
    ['Software livre: o free do inglês quer dizer livre, não grátis.',
     'Ele vem com o código-fonte.',
     'Pode ser alterado.',
     'E pode ser redistribuído, até vendido.',
     'Já o freeware é só grátis.',
     'Não vem com código-fonte.',
     'Não pode ser alterado.',
     'Você só pode usar.'],
    # 27 exemplo
    'Num exemplo: freeware é amostra grátis de perfume. Você leva de graça, mas não sabe a fórmula. Software livre é receita de família: dá para cozinhar, mudar o tempero, passar para os amigos e até vender o bolo.',
    # 28 licenças
    ['EULA é o contrato de licença do software proprietário, aquele que todo mundo aceita sem ler.',
     'GPL é a General Public License, de Stallman, de 1989. É ela que diz se um software é livre.',
     'CDDL é uma licença de código aberto, baseada na da Mozilla.',
     'E a licença BSD também é de código aberto, usada primeiro nos sistemas BSD.'],
    # 29 10 critérios
    'Esses são os dez critérios do Open Source. Os mais cobrados: redistribuição livre, código-fonte incluído e trabalhos derivados permitidos. E a licença não pode discriminar pessoas nem áreas de uso.',
    # 30 quiz liberdades
    ['Pergunta: qual destas não é uma das quatro liberdades do software livre? Pense um pouco.',
     'Resposta: usar sem nunca pagar. Free é livre, não grátis. Dá até para cobrar pela redistribuição. Executar, modificar e redistribuir são liberdades de verdade.'],
    # 31 chapter 6
    'Parte 6: o projeto GNU. Um sistema operacional livre, peça por peça. Só faltou uma.',
    # 32 GNU
    ['GNU quer dizer GNU is Not Unix. É um acrônimo recursivo: a sigla aparece dentro dela mesma. E também é um bicho africano.',
     'Stallman pediu a Tanenbaum para usar o compilador dele. Ouviu que a universidade era livre, mas o compilador não. Revoltado, criou o gcc.',
     'Também são do GNU o editor Emacs, de 1984, e o depurador GDB, de 1986.',
     'A FSF, de 1985, arrecadava dinheiro, por muito tempo vendendo CDs.',
     'Mas faltava o kernel. O kernel do GNU, o Hurd, foi lançado mas nunca ficou pronto.'],
    # 33 quiz Hurd
    ['Pergunta: o kernel oficial do projeto GNU, que não ficou pronto, se chama? Pense um pouco.',
     'Resposta: Hurd. Minix é do Tanenbaum, e Tux é o pinguim mascote do Linux.'],
    # 34 chapter 7
    'Parte 7: Minix, POSIX e Linux. A peça que faltava veio de um estudante da Finlândia.',
    # 35 timeline Linux
    ['Até a versão 6, de 1976, o código do UNIX era estudado nas universidades.',
     'Em 1978, a versão 7 proíbe o estudo do código.',
     'Então, em 1986, Andrew Tanenbaum cria o Minix, um mini UNIX em C, para os alunos.',
     'Em 1988, sai o POSIX, uma norma do IEEE que diz como um sistema tem que se comportar para ser um UNIX.',
     'E em 1991, Linus Torvalds anuncia o kernel Linux.'],
    # 36 Linus
    ['Isso cai na prova. Linus Torvalds tinha 21 anos e estudava na Universidade de Helsinque.',
     'Ele anunciou o kernel no grupo de discussão comp ponto os ponto minix. O aniversário do Linux é comemorado em 5 de outubro.',
     'O primeiro nome que ele pensou foi Freix, de Free Unix.',
     'A FSF começou pelos aplicativos e não terminou o kernel. Linus começou pelo kernel e não fez os aplicativos. Junta os dois: GNU barra Linux.'],
    # 37 de quem é o código
    ['De quem é o código de uma distribuição? Uns 28 por cento são componentes do GNU.',
     'O kernel Linux é só uns 3 por cento.',
     'E o resto, 69 por cento, vem de outros projetos.',
     'Resumo: Linux é só o kernel. Se o nome fosse pela quantidade de código, o sistema se chamaria GNU.'],
    # 38 mascote
    ['O mascote é o Tux: de Torvalds e UniX.',
     'Linus pediu um pinguim um pouco gordo.',
     'E quem desenhou foi Larry Ewing, no GIMP, um programa do projeto GNU.'],
    # 39 quiz newsgroup
    ['Pergunta: em 1991, Linus anunciou o kernel Linux em qual grupo de discussão? Pense um pouco.',
     'Resposta: comp ponto os ponto minix. Faz sentido: ele usava o Minix. E o aniversário é 5 de outubro.'],
    # 40 chapter 8
    'Parte 8: distribuições e instituições. Kernel mais compiladores mais aplicativos é igual a uma distribuição.',
    # 41 primeiras distros
    ['Hoje existem mais de 350 distribuições.',
     'As primeiras foram a MCC Interim Linux, de Manchester, em 1992, sem interface gráfica, a SLS, que deu origem ao Slackware, e a TAMU.',
     'Debian e Red Hat são distribuições puras. O Fedora é baseado na Red Hat.'],
    # 42 instituições
    ['A Linux International é de 1995, nos Estados Unidos, presidida por Jon maddog Hall.',
     'A Linux Foundation, de 2000, mantém o kernel.',
     'Dois projetos dela: o LSB, que cuida da portabilidade, e o FHS, que padroniza a hierarquia de diretórios.',
     'E mais de 90 por cento dos sistemas de hoje foram influenciados pelo UNIX: portabilidade, multitarefa e multiusuário.'],
    # 43 pais
    ['Os pais do GNU barra Linux: Ken Thompson e Dennis Ritchie criaram o UNIX, a base de tudo.',
     'Richard Stallman e a FSF fizeram os aplicativos, no projeto GNU.',
     'E Linus Torvalds criou o kernel Linux.'],
    # 44 quiz FHS
    ['Pergunta: o FHS, projeto da Linux Foundation, padroniza o quê? Pense um pouco.',
     'Resposta: a hierarquia de diretórios. FHS é Filesystem Hierarchy Standard. Quem cuida da portabilidade é o LSB.'],
    # 45 chapter resumão
    'Resumão. Se só der para lembrar uma coisa de cada parte, que seja isto.',
    # 46 resumão
    ['CTSS, de Corbató, 1961: primeira senha e o termo daemon.',
     'MULTICS: MIT com o Projeto MAC, Bell Labs e GE.',
     'UNIX em 1970, em Assembly. Reescrito em C em 1973, e por isso ficou portável.',
     'B é do Thompson, C é do Ritchie, pipes são do McIlroy.',
     'GNU 1983, FSF 1985, GPL 1989. E o kernel do GNU é o Hurd.',
     'As quatro liberdades: executar, modificar, redistribuir e distribuir versões novas.',
     'Minix 1986, POSIX 1988, Linux 1991, anunciado no comp ponto os ponto minix.',
     'GNU tem uns 28 por cento do código e o kernel uns 3 por cento. Por isso, GNU barra Linux.'],
    # 47 cover fim
    'Fim da videoaula 1. A próxima é Apple contra Microsoft. Agora treine a linha do tempo e as questões do tópico 1. Bons estudos!',
]
