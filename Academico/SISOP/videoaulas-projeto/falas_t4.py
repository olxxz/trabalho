# Narração da videoaula 4 — uma entrada por cena de roteiro_t4.SCENES (mesma ordem).
SAY = [
    # 0 cover
    'Videoaula 4: terminal, shell e diretórios. Vamos ver o vocabulário, os tty, os shells, os atalhos, a árvore de diretórios, o cd, o su e o emacs. Essa aula tem muita coisa para decorar, então aproveite as pausas.',
    # 1 chapter
    'Parte 1: o vocabulário. Console, terminal, CLI, prompt e shell não são a mesma coisa.',
    # 2 cards
    ['Cinco palavras que caem na prova. Shell quer dizer concha, ou casca: é a camada mais de fora do sistema. É o interpretador de linha de comando.',
     'Console é o terminal físico, o que reconhece as teclas que você aperta.',
     'Terminal é o ambiente de texto, com entrada e saída.',
     'CLI é Command Line Interface: conversar com os programas por linhas de comando.',
     'E o prompt é aquele texto que mostra que o shell está pronto para receber comandos.'],
    # 3 term prompt
    ['Olha esse prompt: root arroba mac, dois-pontos, til, e termina em cerquilha. Quando termina em cerquilha, você é o root. O whoami confirma.',
     'Para qualquer outro usuário, o prompt termina em cifrão. A leitura é: usuário, arroba, máquina, dois-pontos, diretório atual.'],
    # 4 chapter tty
    'Parte 2: pseudo-terminais e tty. No Linux, até o terminal é um arquivo.',
    # 5 bullets tty
    ['Pseudo-terminal é o emulador de terminal, aquela janela. Abre com control alt T, e fecha com control D.',
     'Cada pseudo-terminal ganha um arquivo de dispositivo. O comando tty mostra qual é.',
     'tty vem de teletypewriter. Hoje são os consoles virtuais: shell puro, em tela cheia. Você troca com control alt F3.',
     'E dá para usar vários usuários ao mesmo tempo: no local, na própria máquina, ou remoto, pela rede, com SSH ou Telnet.'],
    # 6 term pts
    ['Vamos ver isso. O tty responde barra dev barra pts barra zero. Depois, um echo Hello World com sinal de maior para barra dev barra pts barra um.',
     'A frase aparece na tela do outro terminal. Isso é o tudo é arquivo: escrever em barra dev barra pts barra um é aparecer naquele terminal. Igual o disco, que é barra dev barra sda, no tópico 8.'],
    # 7 quiz tty
    ['Pergunta: num pseudo-terminal, o comando tty mostra algo parecido com o quê? Pense um pouco.',
     'Resposta: barra dev barra pts barra zero. Os pseudo-terminais ficam em barra dev barra pts. Não é proc, nem etc, nem home.'],
    # 8 chapter shells
    'Parte 3: os shells. sh, BASH e Zsh.',
    # 9 timeline shells
    ['Em 1977, o sh, o Bourne shell, de Stephen Bourne, na AT&T. Foi o padrão do UNIX versão 7.',
     'Em 1989, o BASH, Bourne-Again SHell, de Brian Fox, na FSF, para o projeto GNU. É o padrão no Debian.',
     'E em 2019, o macOS troca o BASH pelo Zsh como shell padrão.'],
    # 10 lembrar shells
    ['BASH é um trocadilho com born again, nascido de novo. E ele aceita tudo do Bourne shell, e mais um pouco.',
     'É o shell padrão no Debian, nas filhas dele e na maioria das distros.',
     'O Zsh com o oh-my-zsh traz temas e um autocompletar melhor com a tecla Tab.',
     'Para trocar o shell padrão: chsh traço s barra bin barra zsh. Só vale depois de sair e entrar de novo.'],
    # 11 quiz BASH
    ['Pergunta: quem escreveu o BASH? Pense um pouco.',
     'Resposta: Brian Fox, na FSF, em 1989. Stephen Bourne escreveu o sh, em 1977. Linus fez o kernel, e Thompson o UNIX.'],
    # 12 chapter atalhos
    'Parte 4: atalhos do terminal. São seis pares para decorar.',
    # 13 tabela atalhos
    ['Control C mata o comando que está rodando.',
     'Control D faz log off e fecha. Control L limpa a tela.',
     'Control U apaga a linha para a esquerda do cursor. Control K apaga para a direita.',
     'Control A vai para o início da linha. Control E vai para o fim.',
     'Control Y cola o que o U ou o K recortou. E control underline desfaz.',
     'Control R busca no histórico de comandos. Control G cancela a busca.'],
    # 14 quiz Ctrl+U
    ['Pergunta: qual atalho apaga a linha à esquerda do cursor? Pense um pouco.',
     'Resposta: control U. O control K apaga para a direita, o control L limpa a tela e o control D fecha.'],
    # 15 quiz Ctrl+R
    ['Pergunta: qual atalho busca no histórico de comandos? Pense um pouco.',
     'Resposta: control R. O control G cancela a busca, e o A e o E vão para o início e o fim da linha.'],
    # 16 chapter FHS
    'Parte 5: a árvore de diretórios. Tudo pendura na raiz, a barra. E o padrão que organiza isso é o FHS.',
    # 17 dirs 1
    ['Muito importante. barra bin: os executáveis essenciais. Hoje é um link para barra usr barra bin.',
     'barra boot: os arquivos do GRUB e as imagens do kernel.',
     'barra dev: arquivos que ligam o sistema aos dispositivos de hardware.',
     'barra etc: a maioria dos arquivos de configuração. Esse cai muito.',
     'barra home: os arquivos e configurações de cada usuário.',
     'barra lib: bibliotecas, módulos do kernel e drivers.'],
    # 18 dirs 2
    ['barra lost mais found: arquivos que perderam o vínculo com os inodes, recuperados pelo fsck.',
     'barra media: onde pendrives e CDs são montados automaticamente.',
     'barra mnt: montagem manual, feita pelo administrador.',
     'barra opt: programas que não vêm do sistema de pacotes da distro, como o Chrome.',
     'barra proc: um sistema de arquivos virtual, que o kernel gera, com memória e processos.',
     'barra root: a pasta pessoal do root. Fica na partição raiz.'],
    # 19 dirs 3
    ['barra sbin: como o bin, mas para administração. Link para barra usr barra sbin.',
     'barra srv: dados de serviços, como servidor web e FTP.',
     'barra sys: interface com o kernel e o hardware. Também é virtual.',
     'barra tmp: arquivos temporários, apagados a cada boot.',
     'barra usr: Unix shared resources, onde está a maior parte dos programas.',
     'E barra var: conteúdo que varia, como logs, filas de impressão e bancos de dados.'],
    # 20 pares que confundem
    'Pares que confundem. barra media monta sozinho, barra mnt é manual. barra proc e barra sys são virtuais, o kernel gera. E barra bin e barra sbin são links para dentro do barra usr.',
    # 21 quiz /etc
    ['Pergunta: onde fica a maioria dos arquivos de configuração do sistema? Pense um pouco.',
     'Resposta: barra etc. Lá estão o passwd, o shadow, o fstab e o sources ponto list. O barra var tem logs, o barra opt tem programas de fora, e o barra usr tem os programas.'],
    # 22 quiz lost+found
    ['Pergunta: o que o diretório lost mais found guarda? Pense um pouco.',
     'Resposta: arquivos que perderam o vínculo com os inodes, recuperados pelo fsck. Por exemplo, depois de uma queda de energia. Não é lixeira de arquivos apagados.'],
    # 23 quiz /opt
    ['Pergunta: onde ficam programas como o Chrome, que não vêm do sistema de pacotes da distro? Pense um pouco.',
     'Resposta: barra opt. Ali a instalação e a desinstalação não são controladas pelos pacotes.'],
    # 24 chapter cd
    'Parte 6: navegando com cd. Caminho absoluto, relativo, a home e o diretório anterior.',
    # 25 regras cd
    ['Isso cai na prova. cd barra bin: com barra no começo, o caminho é absoluto, a partir da raiz.',
     'cd bin, sem barra: o caminho é relativo, a partir de onde você está.',
     'cd ponto ponto sobe um nível. cd ponto ponto barra etc sobe e entra no etc.',
     'cd sozinho vai para a sua home. E cd traço volta para o diretório anterior, que fica guardado no OLDPWD.',
     'E subir a partir da raiz não dá erro. Você continua na raiz.'],
    # 26 term pwd
    'Acompanhe com o pwd, que mostra onde você está. Começamos em barra usr. cd bin vai para barra usr barra bin, porque é relativo. Depois subimos dois níveis e entramos no etc. O cd traço volta para o anterior. E o cd sozinho leva para a home.',
    # 27 quiz cd bin
    ['Pergunta: estando em barra usr, o comando cd bin leva para onde? Pense um pouco.',
     'Resposta: barra usr barra bin. Sem a barra no começo, o caminho é relativo ao diretório atual. Para ir para barra bin, teria que ser cd barra bin.'],
    # 28 quiz cd .. na raiz
    ['Pergunta: estando na raiz, o que acontece com cd ponto ponto? Pense um pouco.',
     'Resposta: você continua na raiz. A raiz não tem pai, e isso não dá erro.'],
    # 29 chapter su
    'Parte 7: su, para trocar de usuário, com ou sem o ambiente dele.',
    # 30 tabela su
    ['su linus: você vira o usuário linus, mas mantém o seu ambiente.',
     'su traço: você vira root, carregando o ambiente do root.',
     'su traço linus: vira linus, com o ambiente dele.',
     'su traço c, um comando entre aspas, e root: executa só aquele comando com os privilégios do outro usuário.',
     'Detalhe importante: o su pede a senha do usuário de destino. O root não precisa de senha. E ambiente quer dizer variáveis como HOME, PATH e SHELL.'],
    # 31 quiz su senha
    ['Pergunta: quando um usuário comum usa su para virar outro usuário, que senha ele digita? Pense um pouco.',
     'Resposta: a senha do usuário de destino. Cuidado para não confundir: o sudo, do tópico 7, pede a sua própria senha.'],
    # 32 chapter emacs
    'Parte 8: os editores vi, nano e emacs. No emacs, C é control e M é alt.',
    # 33 editores
    ['O vi e o nano vêm instalados em quase todas as distros.',
     'O Emacs teve a primeira versão em 1976, de Richard Stallman. No terminal, abre com emacs traço nw e o nome do arquivo.',
     'A notação: C é control, M é alt, de Meta. Hífen quer dizer ao mesmo tempo. Espaço quer dizer um depois do outro.',
     'Então control x, control s é: aperta control x, solta, e depois control s.'],
    # 34 atalhos emacs
    ['Control x control f abre um arquivo. Control x control s salva.',
     'Control x control w salva como. Control x control c fecha.',
     'Control a e control e vão para o início e o fim da linha, igual no terminal.',
     'Control espaço marca o início da seleção.',
     'Alt w copia, control w recorta e control y cola.',
     'Control underline desfaz e control s busca.'],
    # 35 quiz M-w
    ['Pergunta: no emacs, qual atalho copia uma região marcada? Pense um pouco.',
     'Resposta: alt w. O control w recorta, o control y cola, e o control c sozinho não copia nada.'],
    # 36 chapter resumão
    'Resumão: o mínimo do tópico 4.',
    # 37 resumão
    ['Shell é o interpretador, console é o físico. Prompt com cerquilha é root, com cifrão é usuário comum.',
     'tty mostra barra dev barra pts barra zero. Consoles virtuais com control alt F3.',
     'sh de 1977, do Bourne. BASH de 1989, de Brian Fox, na FSF. Zsh no macOS desde 2019.',
     'Control U apaga à esquerda, control K à direita, control Y cola, control R busca.',
     'barra etc é configuração, barra var é log, barra opt é programa de fora, barra media é automático e barra mnt é manual.',
     'cd sozinho vai para a home, cd traço volta para o anterior, e sem barra é relativo.',
     'su traço carrega o ambiente, e pede a senha do destino.',
     'No emacs, control x control s salva, alt w copia e control y cola.'],
    # 38 cover fim
    'Fim da videoaula 4. A próxima é sobre pacotes. Treine a árvore de diretórios, o navegador de cd e os atalhos. Bons estudos!',
]
