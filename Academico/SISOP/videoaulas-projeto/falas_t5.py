# Narração da videoaula 5 — uma entrada por cena de roteiro_t5.SCENES (mesma ordem).
SAY = [
    # 0 cover
    'Videoaula 5: gerenciamento de pacotes. Instalar programas no Linux funciona como a loja de apps do celular. Hoje: dpkg, apt, sources ponto list, rpm, yum e dnf, Snap e Flatpak.',
    # 1 chapter
    'Parte 1: a ideia. Três palavras: pacote, dependência e repositório.',
    # 2 três palavras
    ['Pacote é o programa pronto, mais informações: versão, dependências e scripts. No Debian é ponto deb. Na Red Hat, ponto rpm.',
     'Dependência é outro pacote que precisa estar instalado antes. Por exemplo, o figlet depende da libc6.',
     'E repositório é um servidor com milhares de pacotes. O Debian tem quase 450 espelhos pelo mundo.'],
    # 3 vs níveis
    ['Existem dois níveis. O baixo nível instala um arquivo que você já tem no computador.',
     'Ele não resolve as dependências.',
     'No Debian, o baixo nível é o dpkg.',
     'Na Red Hat, é o rpm.',
     'Já o alto nível baixa o pacote do repositório.',
     'E resolve as dependências sozinho.',
     'No Debian, é o apt. O synaptic é a versão gráfica.',
     'Na Red Hat, era o yum, que virou dnf.',
     'E por baixo dos panos, o apt usa o dpkg para instalar o que baixou.'],
    # 4 chapter dpkg
    'Parte 2: dpkg, o gerenciador nativo do Debian.',
    # 5 dpkg
    ['DPKG vem de Debian Package. Foi criado por Ian Jackson, em 1994. Começou em Perl, com Ian Murdock, e depois foi reescrito em C.',
     'Ele instala um ponto deb que você baixou. Ele verifica as dependências, mas não resolve. Se faltar alguma, falha.',
     'Antes de baixar, confira a arquitetura com uname traço m. x86 64 é amd64, e aarch64 é arm64.'],
    # 6 chaves dpkg
    ['As chaves do dpkg caem na prova. dpkg traço i instala um pacote ponto deb. i de install.',
     'dpkg traço r minúsculo remove, mas mantém os arquivos de configuração.',
     'dpkg traço P maiúsculo é purge: remove com toda a configuração.',
     'dpkg traço L maiúsculo lista os arquivos instalados por um pacote.',
     'E dpkg traço l minúsculo lista todos os pacotes.'],
    # 7 term figlet
    'Na prática: primeiro uname traço m, para ver a arquitetura. Depois dpkg traço i com o arquivo do figlet. E o figlet escreve Oi com letras grandes, feitas de caracteres.',
    # 8 quiz dpkg -r
    ['Pergunta: qual comando desinstala um pacote mantendo os arquivos de configuração? Pense um pouco.',
     'Resposta: dpkg traço r minúsculo. O traço P maiúsculo apaga a configuração também. O traço L lista arquivos, e o traço i instala.'],
    # 9 quiz dpkg dependências
    ['Pergunta: o que o dpkg faz com as dependências quando instala um ponto deb? Pense um pouco.',
     'Resposta: ele verifica, mas não resolve sozinho. Quem baixa e resolve as dependências é o APT. E o dpkg não compila nada, nem é da Red Hat.'],
    # 10 chapter apt
    'Parte 3: APT, Advanced Package Tool. Todas as distros Debian usam desde 1998.',
    # 11 tabela apt
    ['Muito importante. apt update atualiza só a lista de pacotes. Não instala nada.',
     'apt upgrade atualiza os pacotes que já estão instalados. Não instala pacote novo nem remove.',
     'apt dist-upgrade atualiza, e pode instalar ou remover pacotes se precisar.',
     'apt install instala um ou mais pacotes, com as dependências. Se já tiver, atualiza.',
     'apt remove remove o pacote, mas mantém a configuração.',
     'apt purge remove junto com a configuração do sistema. Mas a configuração que está na home do usuário fica.',
     'E atenção: apt e apt-get só podem ser executados pelo root.'],
    # 12 term apt
    'Na prática: apt update baixa a lista nova. apt install lolcat instala o lolcat. E aí o figlet escreve OPEN SOURCE, e o pipe manda essa saída para o lolcat, que pinta tudo de arco-íris.',
    # 13 pegadinha update/upgrade
    'Pegadinha: update atualiza a lista. Upgrade atualiza os programas. Os nomes parecem iguais, mas o update não instala nada.',
    # 14 quiz update
    ['Pergunta: o que o comando apt update faz? Pense um pouco.',
     'Resposta: atualiza a lista de pacotes disponíveis, sem instalar nada. Quem atualiza os programas instalados é o upgrade.'],
    # 15 quiz purge
    ['Pergunta: o que faz o apt purge? Pense um pouco.',
     'Resposta: remove o pacote e a configuração do sistema, mas mantém a do barra home. Quem mantém toda a configuração é o remove.'],
    # 16 chapter repositórios
    'Parte 4: pesquisar e repositórios. apt-cache, sources ponto list e PPA.',
    # 17 apt-cache
    ['apt-cache search procura uma palavra na descrição dos pacotes. Procura localmente, na lista que o update baixou.',
     'apt-cache showpkg mostra as versões, as dependências e as dependências reversas, ou seja, quem depende daquele pacote.',
     'E as informações mais importantes vêm do show, do depends e do rdepends.'],
    # 18 cards sources.list
    ['Uma linha do sources ponto list cai na prova. Primeiro, o tipo: deb para programas prontos, deb-src para código-fonte.',
     'Depois, o endereço do espelho, como ftp ponto debian ponto org.',
     'Depois, a distribuição: stable, testing, unstable, ou o codinome, como squeeze.',
     'E por fim, as seções: main, contrib e non-free.',
     'O arquivo é barra etc barra apt barra sources ponto list. E as configurações gerais, como proxy, ficam no barra etc barra apt barra apt ponto conf.'],
    # 19 PPA
    ['O add-apt-repository é um script em Python que adiciona um repositório, para instalar programas que não vêm na distro.',
     'PPA é Personal Package Archive: repositórios de usuários do Ubuntu, hospedados no Launchpad, da Canonical.'],
    # 20 term PPA
    'Na prática são três passos. Adiciona o PPA com add-apt-repository. Roda o apt update, para baixar a lista nova. E instala com apt install.',
    # 21 quiz squeeze
    ['Pergunta: na linha deb, endereço, squeeze, main, contrib, o que é o squeeze? Pense um pouco.',
     'Resposta: a distribuição, o codinome da versão. A ordem é: tipo, endereço, distribuição e seções. main e contrib são as seções.'],
    # 22 quiz apt-cache search
    ['Pergunta: o apt-cache search procura a palavra onde? Pense um pouco.',
     'Resposta: na descrição dos pacotes, localmente, na lista baixada pelo update. Não é na internet em tempo real.'],
    # 23 chapter Red Hat
    'Parte 5: a família Red Hat. rpm, yum, dnf e COPR.',
    # 24 rpm a dnf
    ['RPM é o Red Hat Package Manager. É o dpkg da Red Hat, para pacotes ponto rpm.',
     'O YUM foi adotado pelo Fedora Core. Como o APT, ele resolve dependências. A configuração fica em barra etc barra yum ponto conf.',
     'O DNF, Dandified Yum, chegou no Fedora 18. Desde então, o yum virou um atalho para o dnf.',
     'E o COPR são repositórios de terceiros no Fedora. Ativa com dnf copr enable.'],
    # 25 chaves rpm
    ['As chaves do rpm caem na prova. rpm traço iv instala. O v mostra as mensagens.',
     'rpm traço qa lista todos os instalados. q de query, a de all.',
     'rpm traço e desinstala. e de erase.',
     'rpm traço F maiúsculo atualiza um pacote que já está instalado. F de freshen.',
     'E rpm traço U maiúsculo atualiza, e se o pacote não estiver instalado, ele instala.'],
    # 26 -F x -U
    'A diferença entre traço F e traço U: os dois atualizam. Mas se o pacote não estiver instalado, o traço F não faz nada, e o traço U instala.',
    # 27 quiz -F -U
    ['Pergunta: qual a diferença entre rpm traço F e rpm traço U? Pense um pouco.',
     'Resposta: se o pacote não estiver instalado, o traço U instala, e o traço F não. Eles não são idênticos, e nenhum dos dois remove ou só lista.'],
    # 28 quiz dnf
    ['Pergunta: a partir do Fedora 18, o yum virou atalho de quê? Pense um pouco.',
     'Resposta: do DNF, Dandified Yum. APT é do Debian, Pacman é do Arch, e Snap é outra coisa.'],
    # 29 chapter Snap
    'Parte 6: Snap, Flatpak e make. Aplicativos isolados, que não interferem uns nos outros.',
    # 30 vs Snap Flatpak
    ['O Snap é da Canonical, de 2016.',
     'Ele usa contêiner: o aplicativo fica isolado do resto.',
     'Vem instalado no Ubuntu, no Manjaro e no Zorin.',
     'E a loja é a Snap Store.',
     'O Flatpak é de 2015, de Alexander Larsson, da Red Hat.',
     'Também é isolado, e leva só as bibliotecas necessárias.',
     'Ele é descentralizado: tem várias lojas.',
     'E a mais popular é o Flathub.',
     'E o make serve para automatizar a compilação de arquivos, em qualquer linguagem.'],
    # 31 quiz Snap
    ['Pergunta: o que caracteriza o Snap, da Canonical, de 2016? Pense um pouco.',
     'Resposta: ele usa contêiner, e o aplicativo fica isolado. Não compila do código-fonte, não é exclusivo do Fedora, e tem dependências, sim.'],
    # 32 chapter resumão
    'Resumão: o mínimo do tópico 5.',
    # 33 resumão
    ['dpkg e rpm são baixo nível e não resolvem dependências. apt, yum e dnf resolvem.',
     'dpkg traço r mantém a configuração, traço P apaga, traço L maiúsculo mostra os arquivos, e traço l minúsculo lista.',
     'apt update é a lista. upgrade são os instalados. dist-upgrade pode instalar e remover.',
     'remove mantém a configuração. purge apaga, menos o que está na home.',
     'sources ponto list: tipo, endereço, distribuição e seções. E os PPA ficam no Launchpad.',
     'rpm traço qa lista, traço e remove, traço F só atualiza, traço U atualiza ou instala.',
     'yum virou dnf no Fedora 18. E tem o COPR.',
     'Snap: Canonical, 2016, contêiner. Flatpak: 2015, Flathub.'],
    # 34 cover fim
    'Fim da videoaula 5. A próxima, a última, é sobre comandos. Treine o simulador de apt e as equivalências entre Debian e Red Hat. Bons estudos!',
]
