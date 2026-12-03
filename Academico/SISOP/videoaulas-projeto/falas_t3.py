# Narração da videoaula 3 — uma entrada por cena de roteiro_t3.SCENES (mesma ordem).
SAY = [
    # 0 cover
    'Videoaula 3: distribuições GNU barra Linux. Todas usam o mesmo kernel e os mesmos componentes GNU, e mesmo assim existem centenas de Linux diferentes. Hoje você vai ver o que muda entre elas, quem veio de quem, e por que o curso usa o Debian.',
    # 1 roteiro
    ['Primeiro: o que é igual e o que muda numa distro.',
     'Depois, as primeiras: MCC, TAMU, SLS, Slackware e SUSE.',
     'Aí o Debian e as filhas dele: Ubuntu, Mint, Zorin e Kali.',
     'Depois o Gentoo, o Arch e a família Red Hat.',
     'E perguntas de prova no meio.'],
    # 2 chapter
    'Parte 1: o que é uma distribuição. É o kernel, mais os componentes GNU, mais os aplicativos, empacotados de um jeito.',
    # 3 liberdade
    ['O GNU barra Linux é sobre liberdade, inclusive a de escolher a distro. Não dá para dizer que uma é melhor que a outra.',
     'As distros são agrupadas pela distribuição mãe de onde vieram, ou pelo gerenciador de pacotes que usam.',
     'E a maioria segue o LSB, o Linux Standard Base. Isso dá compatibilidade: o mesmo aplicativo roda em qualquer distro.'],
    # 4 vs igual x muda
    ['O que é igual em todas: o kernel Linux.',
     'Os componentes GNU.',
     'E os comandos UNIX, como cd e ls.',
     'O que muda: o gerenciador de pacotes. apt, rpm e dnf, pacman, portage.',
     'O ambiente de desktop: GNOME, KDE, Xfce.',
     'Por isso, o comando apt do Debian não funciona no Red Hat.'],
    # 5 quiz igual
    ['Pergunta: o que costuma ser igual entre as distribuições? Pense um pouco.',
     'Resposta: o kernel Linux e os componentes GNU. O gerenciador de pacotes e o desktop mudam de uma para outra.'],
    # 6 chapter primeiras
    'Parte 2: as primeiras distros. Tem três primeiras diferentes, então decore qual é qual.',
    # 7 timeline
    ['Fevereiro de 1992: a MCC Interim, de Owen Le Blanc, em Manchester. É a primeira distro oficial, e não tinha interface gráfica.',
     'Maio de 1992: a TAMU, da universidade Texas A and M. Foi a primeira com o X Window System, o ambiente gráfico.',
     'Também em maio de 1992, a SLS, Softlanding: kernel, GNU, X Window e rede TCP IP, tudo num pacote fácil de entender.',
     'Em 1993, o Slackware, uma faxina geral no SLS. É a distro mais antiga ainda mantida.',
     'E em 1994, o SUSE, da Alemanha. Começou com disquetes do Slackware, depois adotou o RPM, e ficou famoso pelo YaST.'],
    # 8 pegadinha
    'Pegadinha clássica. A primeira distro é a MCC Interim. A primeira com X Window é a TAMU. E a mais antiga ainda viva é a Slackware.',
    # 9 quiz slackware
    ['Pergunta: qual é a distribuição mais antiga ainda mantida? Pense um pouco.',
     'Resposta: Slackware, de 1993, que veio de uma limpeza do SLS. O SLS é mais antigo, mas não é mais mantido. Debian também é de 93, mas veio depois.'],
    # 10 quiz YaST
    ['Pergunta: o SUSE é conhecido por qual ferramenta de configuração e instalação? Pense um pouco.',
     'Resposta: YaST. Pacman é do Arch, Portage é do Gentoo, e o Synaptic é um front-end do apt, no Debian.'],
    # 11 chapter Debian
    'Parte 3: Debian, a distro didática, que a gente usa no curso.',
    # 12 Debian
    ['Isso é muito importante. O Debian foi criado em 1993 por Ian Murdock. O nome junta Debra, a noiva dele, com Ian.',
     'Os pacotes são ponto deb. O gerenciador é o dpkg, e os front-ends são o apt e o synaptic.',
     'É o único projeto com constituição e contrato social. E em 1997 nasce a SPI, para receber doações.',
     'As versões têm nomes de personagens do Toy Story. E o logo, o Swirl, talvez seja o queixo do Buzz Lightyear.',
     'São uns 2 mil voluntários: o maior projeto de software livre.'],
    # 13 seções
    ['As três seções do Debian caem na prova. main: os pacotes principais e livres. É a seção padrão.',
     'contrib: pacotes livres, mas que dependem de pacotes não livres.',
     'E non-free: pacotes não livres, com restrições de licença.'],
    # 14 term sources.list
    ['As seções aparecem no arquivo barra etc barra apt barra sources ponto list. Cada linha tem o tipo, o endereço, a distribuição e as seções.',
     'Repare no main e no contrib no fim das linhas. Você volta a esse arquivo na aula 5, de pacotes.'],
    # 15 motivos 1-5
    ['Os 10 motivos para usar o Debian. Um: maturidade. São anos de trabalho, então é confiável.',
     'Dois: está disponível em várias línguas.',
     'Três: o APT, a verdadeira revolução, porque resolve as dependências sozinho.',
     'Quatro: as versões não têm data fixa. O lema é: só fica pronto quando está pronto.',
     'Cinco: é a distro com mais distribuições derivadas.'],
    # 16 motivos 6-10
    ['Seis: tem muita fonte de consulta.',
     'Sete: ocupa pouco disco. A instalação básica tem uns 500 megas, sem interface gráfica.',
     'Oito: é multiplataforma. O Squeeze suportava 9 arquiteturas.',
     'Nove: segurança. As equipes reagem rápido aos problemas.',
     'E dez: além do Linux, o Debian roda com outros kernels: GNU Hurd, NetBSD e FreeBSD.'],
    # 17 quiz contrib
    ['Pergunta: na Debian, o que tem na seção contrib? Pense um pouco.',
     'Resposta: pacotes livres que dependem de pacotes não livres. Os principais e livres ficam na main. Os com restrição de licença ficam na non-free.'],
    # 18 quiz Toy Story
    ['Pergunta: as versões do Debian recebem nomes de quê? Pense um pouco.',
     'Resposta: personagens do Toy Story. E o logo Swirl pode ser o queixo do Buzz Lightyear.'],
    # 19 chapter filhas
    'Parte 4: as filhas do Debian. Ubuntu, Mint, Zorin e Kali.',
    # 20 cards filhas
    ['O Ubuntu é de 2004, de Mark Shuttleworth, um sul-africano. É a distro baseada em Debian mais popular.',
     'O Linux Mint é de 2006, irlandês, baseado no Ubuntu. Já vem com drivers e codecs proprietários.',
     'O Zorin também é baseado no Ubuntu, e é feito para quem vem do Windows. Tem três edições grátis e uma Pro, paga.',
     'E o Kali Linux é baseado direto no Debian, para auditoria e segurança. É da Offensive Security, e apareceu na série Mr. Robot.'],
    # 21 quiz Kali
    ['Pergunta: qual distro é baseada no Debian e voltada para auditoria e segurança? Pense um pouco.',
     'Resposta: Kali Linux, da Offensive Security. O Fedora é da família Red Hat, o Manjaro é do Arch, e o Zorin é para quem vem do Windows.'],
    # 22 chapter Gentoo Arch
    'Parte 5: Gentoo e Arch. Para quem quer entender, e montar, o próprio sistema.',
    # 23 Gentoo e Arch
    ['O Gentoo, de 2002, de Daniel Robbins, compila tudo a partir do código-fonte. O gerenciador dele é o Portage, parecido com os ports do BSD.',
     'O Arch, também de 2002, veio de um fork da CRUX. A ideia é minimalismo e simplicidade, e o usuário precisa entender o sistema.',
     'O Arch usa o Pacman, e é rolling release.',
     'As filhas do Arch são o Manjaro, de 2011, com nome que vem do Kilimanjaro, e o EndeavourOS, de 2019.'],
    # 24 rolling release
    'Rolling release quer dizer que a distro não lança a versão 12 e depois a 13. Ela atualiza o tempo todo: você instala uma vez e vai recebendo tudo aos poucos. É o contrário do Debian, que só lança quando está pronto.',
    # 25 quiz pacman
    ['Pergunta: qual gerenciador de pacotes o Arch Linux usa? Pense um pouco.',
     'Resposta: Pacman, com modelo rolling release. APT é do Debian, YUM é da Red Hat, e Portage é do Gentoo.'],
    # 26 chapter Red Hat
    'Parte 6: a família Red Hat. Do lançamento do Halloween até Wall Street.',
    # 27 timeline Red Hat
    ['Em 1993, Bob Young tem a ACC Corporation, que vende acessórios de software para Linux e Unix.',
     'Em 1994, Marc Ewing cria o Red Hat Linux. Ficou conhecido como o lançamento do Halloween.',
     'Em 1995, Young compra o negócio e os dois se juntam na Red Hat Software.',
     'Em 1999, a Red Hat abre o capital na bolsa: o oitavo maior ganho num primeiro dia da história.',
     'Em 2002 vem o RHEL, Red Hat Enterprise Linux, para empresas.',
     'E em 2003, a versão para desktop pessoal vira o Fedora, comunitário. Nasce também o CentOS.'],
    # 28 lembrar Red Hat
    ['Da Red Hat, lembre: pacotes ponto rpm, gerenciados pelo yum ou pelo dnf.',
     'O Fedora é comunitário, patrocinado pela Red Hat, e atualiza mais rápido.',
     'Debian e Red Hat são distros puras. O Fedora é derivado da Red Hat.',
     'E a Red Hat Academy oferece cursos e certificações grátis para escolas e universidades.'],
    # 29 quiz Fedora
    ['Pergunta: em 2003, o Red Hat para desktop pessoal foi substituído por qual distro? Pense um pouco.',
     'Resposta: Fedora. O RHEL, de 2002, é a versão para empresas. O CentOS nasceu na mesma época, mas não substituiu o desktop. E o SUSE é alemão, de outra família.'],
    # 30 quiz apt no Red Hat
    ['Pergunta: o comando apt-get funciona no Red Hat? Pense um pouco.',
     'Resposta: não. O apt é das distros baseadas em Debian. Os comandos UNIX básicos funcionam igual em todas, mas os de pacote mudam. No Red Hat são rpm, yum e dnf.'],
    # 31 chapter resumão
    'Resumão: quem é filha de quem, e qual gerenciador usa.',
    # 32 tabela resumo
    ['Slackware: veio do SLS, e é a mais antiga ainda viva.',
     'SUSE: usa RPM, e é famoso pelo YaST.',
     'Debian: pura. ponto deb, dpkg e apt. Versões com nomes do Toy Story.',
     'Ubuntu, Mint e Kali: vêm do Debian, e usam apt.',
     'Red Hat é pura, e o Fedora vem dela. Usam RPM, com yum ou dnf.',
     'Gentoo: própria. Usa Portage e compila tudo.',
     'Arch vem da CRUX, e o Manjaro vem do Arch. Pacman e rolling release.'],
    # 33 cover fim
    'Fim da videoaula 3. A próxima é sobre o terminal. Treine a árvore de distros e o jogo dos gerenciadores de pacotes. Bons estudos!',
]
