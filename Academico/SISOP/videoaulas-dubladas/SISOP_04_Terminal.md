# Videoaula 4: Terminal, shell e diretórios

Vídeo: `SISOP_04_Terminal.mp4` · Transcrição da narração, com o conteúdo de cada slide.

> Dica: os tempos `[mm:ss]` mostram onde cada slide começa no vídeo. As perguntas de prova estão marcadas com 📝.

_Sistemas Operacionais · Videoaula 4 de 6_ `[00:00]`

O vocabulário, os tty, os shells, os atalhos, a árvore de diretórios, o `cd`, o `su` e o emacs.

Esta aula tem muita coisa para decorar: use as pausas.

🎙️ **Narração:**

> Videoaula 4: terminal, shell e diretórios. Vamos ver o vocabulário, os tty, os shells, os atalhos, a árvore de diretórios, o cd, o su e o emacs. Essa aula tem muita coisa para decorar, então aproveite as pausas.

---

## Parte 1: O vocabulário `[00:16]`

Console, terminal, CLI, prompt e shell não são a mesma coisa.

🎙️ **Narração:**

> Parte 1: o vocabulário. Console, terminal, CLI, prompt e shell não são a mesma coisa.

### Cinco palavras · _cai na prova_ `[00:24]`

- **Shell**: Concha/casca: a camada mais externa do SO. É o **interpretador de linha de comando**.
- **Console**: O terminal **físico**, que reconhece as teclas pressionadas.
- **Terminal**: O ambiente de **texto** (entrada e saída).
- **CLI**: Command Line Interface: interagir com programas por **linhas de comando**.
- **Prompt**: Mostra que o shell está **pronto** para receber comandos.

🎙️ **Narração:**

> Cinco palavras que caem na prova. Shell quer dizer concha, ou casca: é a camada mais de fora do sistema. É o interpretador de linha de comando.
>
> Console é o terminal físico, o que reconhece as teclas que você aperta.
>
> Terminal é o ambiente de texto, com entrada e saída.
>
> CLI é Command Line Interface: conversar com os programas por linhas de comando.
>
> E o prompt é aquele texto que mostra que o shell está pronto para receber comandos.

### O prompt: # ou $ `[00:59]`

```
root@mac:~# whoami
root
# termina em # → você é o root
```
Para qualquer outro usuário, o prompt termina em **$**, como `linus@mac:~/aula$`: usuário @ máquina : diretório atual.

🎙️ **Narração:**

> Olha esse prompt: root arroba mac, dois-pontos, til, e termina em cerquilha. Quando termina em cerquilha, você é o root. O whoami confirma.
>
> Para qualquer outro usuário, o prompt termina em cifrão. A leitura é: usuário, arroba, máquina, dois-pontos, diretório atual.

---

## Parte 2: Pseudo-terminais e tty `[01:25]`

No Linux, até o terminal é um arquivo.

🎙️ **Narração:**

> Parte 2: pseudo-terminais e tty. No Linux, até o terminal é um arquivo.

### Pseudo-terminal e tty `[01:33]`

- **Pseudo-terminal** = emulador de terminal (a janela). Abre com Ctrl+Alt+T, fecha com Ctrl+D.
- Cada pseudo-terminal ganha um **arquivo de dispositivo**; o comando `tty` mostra qual.
- **tty** = _teletypewriter_. Hoje são os **consoles virtuais**: shell puro, tela cheia. Troca com Ctrl+Alt+F3.
- Uso multiusuário **local** (na máquina) ou **remoto** (pela rede, via **SSH** ou Telnet).

🎙️ **Narração:**

> Pseudo-terminal é o emulador de terminal, aquela janela. Abre com control alt T, e fecha com control D.
>
> Cada pseudo-terminal ganha um arquivo de dispositivo. O comando tty mostra qual é.
>
> tty vem de teletypewriter. Hoje são os consoles virtuais: shell puro, em tela cheia. Você troca com control alt F3.
>
> E dá para usar vários usuários ao mesmo tempo: no local, na própria máquina, ou remoto, pela rede, com SSH ou Telnet.

### Escrevendo em outro terminal `[02:09]`

```
$ tty
/dev/pts/0
$ echo Hello World > /dev/pts/1
# a frase aparece no OUTRO terminal, o pts/1
```
"Tudo é arquivo": escrever em `/dev/pts/1` = aparecer na tela daquele terminal. Igual ao disco, que é `/dev/sda` (tópico 8).

🎙️ **Narração:**

> Vamos ver isso. O tty responde barra dev barra pts barra zero. Depois, um echo Hello World com sinal de maior para barra dev barra pts barra um.
>
> A frase aparece na tela do outro terminal. Isso é o tudo é arquivo: escrever em barra dev barra pts barra um é aparecer naquele terminal. Igual o disco, que é barra dev barra sda, no tópico 8.

### 📝 Pergunta de prova `[02:44]`

**Pergunta:** O comando tty, num pseudo-terminal, mostra algo como:

- A) /proc/tty
- B) /dev/pts/0  ✅
- C) /etc/tty
- D) /home/tty1

**Resposta: B.** Cada pseudo-terminal tem um arquivo em `/dev/pts/`.

🎙️ **Narração:**

> Pergunta: num pseudo-terminal, o comando tty mostra algo parecido com o quê? Pense um pouco.
>
> Resposta: barra dev barra pts barra zero. Os pseudo-terminais ficam em barra dev barra pts. Não é proc, nem etc, nem home.

---

## Parte 3: Os shells `[03:07]`

sh, BASH e Zsh.

🎙️ **Narração:**

> Parte 3: os shells. sh, BASH e Zsh.

### A família dos shells `[03:13]`

- **1977**, sh: Bourne shell: Stephen Bourne, AT&T, padrão do UNIX versão 7.
- **1989**, BASH: Bourne-Again SHell: Brian Fox, FSF, projeto GNU. Padrão no Debian.
- **2019**, Zsh no macOS: O macOS troca o BASH pelo Zsh como shell padrão.

🎙️ **Narração:**

> Em 1977, o sh, o Bourne shell, de Stephen Bourne, na AT&T. Foi o padrão do UNIX versão 7.
>
> Em 1989, o BASH, Bourne-Again SHell, de Brian Fox, na FSF, para o projeto GNU. É o padrão no Debian.
>
> E em 2019, o macOS troca o BASH pelo Zsh como shell padrão.

### O que lembrar dos shells `[03:40]`

- BASH é trocadilho com _born again_. A sintaxe é um superconjunto do Bourne shell.
- É o shell padrão no **Debian**, nas filhas dele e na maioria das distros.
- **Zsh** + **oh-my-zsh**: temas e autocompletar com Tab.
- Trocar o shell padrão: `chsh -s /bin/zsh` (vale depois de sair da sessão).

🎙️ **Narração:**

> BASH é um trocadilho com born again, nascido de novo. E ele aceita tudo do Bourne shell, e mais um pouco.
>
> É o shell padrão no Debian, nas filhas dele e na maioria das distros.
>
> O Zsh com o oh-my-zsh traz temas e um autocompletar melhor com a tecla Tab.
>
> Para trocar o shell padrão: chsh traço s barra bin barra zsh. Só vale depois de sair e entrar de novo.

### 📝 Pergunta de prova `[04:12]`

**Pergunta:** O BASH (Bourne-Again SHell) foi escrito por:

- A) Stephen Bourne, em 1977
- B) Brian Fox, na FSF, em 1989  ✅
- C) Linus Torvalds, em 1991
- D) Ken Thompson, em 1970

**Resposta: B.** **Brian Fox**, FSF, 1989. Bourne escreveu o **sh** (1977).

🎙️ **Narração:**

> Pergunta: quem escreveu o BASH? Pense um pouco.
>
> Resposta: Brian Fox, na FSF, em 1989. Stephen Bourne escreveu o sh, em 1977. Linus fez o kernel, e Thompson o UNIX.

---

## Parte 4: Atalhos do terminal `[04:38]`

Seis pares para decorar.

🎙️ **Narração:**

> Parte 4: atalhos do terminal. São seis pares para decorar.

### Atalhos `[04:45]`

| Atalho | Faz |
|---|---|
| Ctrl+C | Mata o comando que está rodando |
| Ctrl+D · Ctrl+L | Log off / fecha · limpa a tela |
| Ctrl+U · Ctrl+K | Apaga a linha para a **esquerda** · para a **direita** |
| Ctrl+A · Ctrl+E | Vai para o início · para o fim da linha |
| Ctrl+Y · Ctrl+_ | Cola o que o U/K recortou · desfaz |
| Ctrl+R · Ctrl+G | Busca no histórico · cancela a busca |

🎙️ **Narração:**

> Control C mata o comando que está rodando.
>
> Control D faz log off e fecha. Control L limpa a tela.
>
> Control U apaga a linha para a esquerda do cursor. Control K apaga para a direita.
>
> Control A vai para o início da linha. Control E vai para o fim.
>
> Control Y cola o que o U ou o K recortou. E control underline desfaz.
>
> Control R busca no histórico de comandos. Control G cancela a busca.

### 📝 Pergunta de prova `[05:20]`

**Pergunta:** Qual atalho apaga a linha à esquerda do cursor?

- A) Ctrl+K
- B) Ctrl+U  ✅
- C) Ctrl+L
- D) Ctrl+D

**Resposta: B.** **Ctrl+U** apaga à esquerda; Ctrl+K à direita; Ctrl+Y cola.

🎙️ **Narração:**

> Pergunta: qual atalho apaga a linha à esquerda do cursor? Pense um pouco.
>
> Resposta: control U. O control K apaga para a direita, o control L limpa a tela e o control D fecha.

### 📝 Pergunta de prova `[05:38]`

**Pergunta:** Qual atalho busca no histórico de comandos?

- A) Ctrl+G
- B) Ctrl+E
- C) Ctrl+R  ✅
- D) Ctrl+A

**Resposta: C.** **Ctrl+R** busca; Ctrl+G cancela a busca.

🎙️ **Narração:**

> Pergunta: qual atalho busca no histórico de comandos? Pense um pouco.
>
> Resposta: control R. O control G cancela a busca, e o A e o E vão para o início e o fim da linha.

---

## Parte 5: A árvore de diretórios `[05:57]`

Tudo pendura na raiz /. O padrão é o FHS.

🎙️ **Narração:**

> Parte 5: a árvore de diretórios. Tudo pendura na raiz, a barra. E o padrão que organiza isso é o FHS.

### Diretórios (1 de 3) · _muito importante_ `[06:07]`

| Pasta | O que tem |
|---|---|
| /bin | Executáveis essenciais (hoje, link para /usr/bin). |
| /boot | Arquivos do **GRUB** e imagens do kernel. |
| /dev | Arquivos que ligam o SO aos dispositivos de hardware. |
| /etc | A maioria dos arquivos de **configuração**. |
| /home | Arquivos e configurações de cada usuário. |
| /lib | Bibliotecas, módulos do kernel e drivers. |

🎙️ **Narração:**

> Muito importante. barra bin: os executáveis essenciais. Hoje é um link para barra usr barra bin.
>
> barra boot: os arquivos do GRUB e as imagens do kernel.
>
> barra dev: arquivos que ligam o sistema aos dispositivos de hardware.
>
> barra etc: a maioria dos arquivos de configuração. Esse cai muito.
>
> barra home: os arquivos e configurações de cada usuário.
>
> barra lib: bibliotecas, módulos do kernel e drivers.

### Diretórios (2 de 3) · _muito importante_ `[06:44]`

| Pasta | O que tem |
|---|---|
| /lost+found | Arquivos que perderam o vínculo com os inodes, recuperados pelo `fsck`. |
| /media | Montagem **automática** de mídias removíveis (pendrive, CD). |
| /mnt | Montagem **manual**, pelo administrador. |
| /opt | Programas fora do sistema de pacotes da distro (ex.: Chrome). |
| /proc | Filesystem **virtual** gerado pelo kernel (memória, processos). |
| /root | Home do root, na partição raiz. |

🎙️ **Narração:**

> barra lost mais found: arquivos que perderam o vínculo com os inodes, recuperados pelo fsck.
>
> barra media: onde pendrives e CDs são montados automaticamente.
>
> barra mnt: montagem manual, feita pelo administrador.
>
> barra opt: programas que não vêm do sistema de pacotes da distro, como o Chrome.
>
> barra proc: um sistema de arquivos virtual, que o kernel gera, com memória e processos.
>
> barra root: a pasta pessoal do root. Fica na partição raiz.

### Diretórios (3 de 3) · _muito importante_ `[07:24]`

| Pasta | O que tem |
|---|---|
| /sbin | Como /bin, mas para **administração** (link para /usr/sbin). |
| /srv | Dados de serviços: servidor web, FTP… |
| /sys | Interface com o kernel e o hardware (também virtual). |
| /tmp | Temporários; apagado a cada boot. |
| /usr | _Unix shared resources_: a maior parte dos programas. |
| /var | Conteúdo **variável**: logs, spool, bancos de dados. |

🎙️ **Narração:**

> barra sbin: como o bin, mas para administração. Link para barra usr barra sbin.
>
> barra srv: dados de serviços, como servidor web e FTP.
>
> barra sys: interface com o kernel e o hardware. Também é virtual.
>
> barra tmp: arquivos temporários, apagados a cada boot.
>
> barra usr: Unix shared resources, onde está a maior parte dos programas.
>
> E barra var: conteúdo que varia, como logs, filas de impressão e bancos de dados.

### Pares que confundem `[08:03]`

`/media` monta **sozinho** · `/mnt` é **manual**.

`/proc` e `/sys` são **virtuais** (o kernel gera).

`/bin` e `/sbin` são **links** para `/usr/bin` e `/usr/sbin`.

🎙️ **Narração:**

> Pares que confundem. barra media monta sozinho, barra mnt é manual. barra proc e barra sys são virtuais, o kernel gera. E barra bin e barra sbin são links para dentro do barra usr.

### 📝 Pergunta de prova `[08:17]`

**Pergunta:** Onde ficam a maioria dos arquivos de configuração do sistema?

- A) /var
- B) /opt
- C) /etc  ✅
- D) /usr

**Resposta: C.** `/etc`: passwd, shadow, fstab, apt/sources.list…

🎙️ **Narração:**

> Pergunta: onde fica a maioria dos arquivos de configuração do sistema? Pense um pouco.
>
> Resposta: barra etc. Lá estão o passwd, o shadow, o fstab e o sources ponto list. O barra var tem logs, o barra opt tem programas de fora, e o barra usr tem os programas.

### 📝 Pergunta de prova `[08:42]`

**Pergunta:** O diretório /lost+found guarda:

- A) Arquivos apagados pelo usuário
- B) Arquivos que perderam o vínculo com os inodes, recuperados pelo fsck  ✅
- C) Pendrives montados
- D) Backups automáticos

**Resposta: B.** Depois de uma falha de energia, por exemplo, o `fsck` coloca ali o que recuperou.

🎙️ **Narração:**

> Pergunta: o que o diretório lost mais found guarda? Pense um pouco.
>
> Resposta: arquivos que perderam o vínculo com os inodes, recuperados pelo fsck. Por exemplo, depois de uma queda de energia. Não é lixeira de arquivos apagados.

### 📝 Pergunta de prova `[09:08]`

**Pergunta:** Programas como o Chrome, fora do sistema de pacotes da distro, ficam em:

- A) /usr/bin
- B) /srv
- C) /opt  ✅
- D) /lib

**Resposta: C.** `/opt`: instalação e desinstalação não gerenciadas pelos pacotes.

🎙️ **Narração:**

> Pergunta: onde ficam programas como o Chrome, que não vêm do sistema de pacotes da distro? Pense um pouco.
>
> Resposta: barra opt. Ali a instalação e a desinstalação não são controladas pelos pacotes.

---

## Parte 6: Navegando com cd `[09:28]`

Absoluto, relativo, home e o anterior.

🎙️ **Narração:**

> Parte 6: navegando com cd. Caminho absoluto, relativo, a home e o diretório anterior.

### As regras do cd · _cai na prova_ `[09:36]`

- `cd /bin`: **com** barra = caminho **absoluto** (a partir da raiz).
- `cd bin`: **sem** barra = caminho **relativo** (a partir de onde você está).
- `cd ..` sobe um nível · `cd ../etc` sobe e entra em etc.
- `cd` sozinho vai para o **home** · `cd -` volta ao diretório anterior (**OLDPWD**).
- Subir a partir da raiz não dá erro: você continua em `/`.

🎙️ **Narração:**

> Isso cai na prova. cd barra bin: com barra no começo, o caminho é absoluto, a partir da raiz.
>
> cd bin, sem barra: o caminho é relativo, a partir de onde você está.
>
> cd ponto ponto sobe um nível. cd ponto ponto barra etc sobe e entra no etc.
>
> cd sozinho vai para a sua home. E cd traço volta para o diretório anterior, que fica guardado no OLDPWD.
>
> E subir a partir da raiz não dá erro. Você continua na raiz.

### Acompanhe o pwd `[10:13]`

```
$ pwd
/usr
$ cd bin; pwd
/usr/bin
$ cd ../../etc; pwd
/etc
$ cd -
/usr/bin
$ cd; pwd
/home/linus
```

🎙️ **Narração:**

> Acompanhe com o pwd, que mostra onde você está. Começamos em barra usr. cd bin vai para barra usr barra bin, porque é relativo. Depois subimos dois níveis e entramos no etc. O cd traço volta para o anterior. E o cd sozinho leva para a home.

### 📝 Pergunta de prova `[10:44]`

**Pergunta:** Estando em /usr, o comando "cd bin" leva a:

- A) /bin
- B) /usr/bin  ✅
- C) /home/bin
- D) erro

**Resposta: B.** Sem a barra, o caminho é **relativo** ao diretório atual: `/usr/bin`.

🎙️ **Narração:**

> Pergunta: estando em barra usr, o comando cd bin leva para onde? Pense um pouco.
>
> Resposta: barra usr barra bin. Sem a barra no começo, o caminho é relativo ao diretório atual. Para ir para barra bin, teria que ser cd barra bin.

### 📝 Pergunta de prova `[11:06]`

**Pergunta:** Estando na raiz, "cd .." resulta em:

- A) Erro: não existe nada acima
- B) Continua na raiz /  ✅
- C) Vai para /home
- D) Vai para /root

**Resposta: B.** A raiz não tem pai: você continua em `/`.

🎙️ **Narração:**

> Pergunta: estando na raiz, o que acontece com cd ponto ponto? Pense um pouco.
>
> Resposta: você continua na raiz. A raiz não tem pai, e isso não dá erro.

---

## Parte 7: su: trocar de usuário `[11:25]`

Virar outro usuário, com ou sem o ambiente dele.

🎙️ **Narração:**

> Parte 7: su, para trocar de usuário, com ou sem o ambiente dele.

### su `[11:31]`

| Comando | Faz |
|---|---|
| su linus | Vira o usuário linus, mantendo o **seu** ambiente. |
| su - | Vira **root** carregando o **ambiente dele**. |
| su - linus | Vira linus com o ambiente dele. |
| su -c "cmd" root | Executa **um comando** com os privilégios do outro usuário. |

O su pede a senha do usuário **de destino** (o root não precisa). "Ambiente" = variáveis como HOME, PATH e SHELL.

🎙️ **Narração:**

> su linus: você vira o usuário linus, mas mantém o seu ambiente.
>
> su traço: você vira root, carregando o ambiente do root.
>
> su traço linus: vira linus, com o ambiente dele.
>
> su traço c, um comando entre aspas, e root: executa só aquele comando com os privilégios do outro usuário.
>
> Detalhe importante: o su pede a senha do usuário de destino. O root não precisa de senha. E ambiente quer dizer variáveis como HOME, PATH e SHELL.

### 📝 Pergunta de prova `[12:07]`

**Pergunta:** Quando um usuário comum usa su para virar outro usuário, ele informa:

- A) A própria senha
- B) A senha do usuário de destino  ✅
- C) Nenhuma senha
- D) A senha do grupo

**Resposta: B.** A senha do **destino**. (O `sudo`, do tópico 7, pede a **sua** senha.)

🎙️ **Narração:**

> Pergunta: quando um usuário comum usa su para virar outro usuário, que senha ele digita? Pense um pouco.
>
> Resposta: a senha do usuário de destino. Cuidado para não confundir: o sudo, do tópico 7, pede a sua própria senha.

---

## Parte 8: Editores: vi, nano e emacs `[12:29]`

C = Ctrl, M = Alt. Espaço = um depois do outro.

🎙️ **Narração:**

> Parte 8: os editores vi, nano e emacs. No emacs, C é control e M é alt.

### Editores no shell `[12:37]`

- **vi** e **nano** vêm instalados em quase todas as distros.
- **Emacs**: 1ª versão em **1976**, por **Richard Stallman**. Abre no terminal com `emacs -nw arquivo`.
- Notação: **C** = Ctrl, **M** = Alt (Meta). Hífen = ao mesmo tempo; espaço = em sequência.
- `C-x C-s` = Ctrl+x, **depois** Ctrl+s.

🎙️ **Narração:**

> O vi e o nano vêm instalados em quase todas as distros.
>
> O Emacs teve a primeira versão em 1976, de Richard Stallman. No terminal, abre com emacs traço nw e o nome do arquivo.
>
> A notação: C é control, M é alt, de Meta. Hífen quer dizer ao mesmo tempo. Espaço quer dizer um depois do outro.
>
> Então control x, control s é: aperta control x, solta, e depois control s.

### Atalhos do emacs `[13:11]`

| Atalho | Faz |
|---|---|
| C-x C-f · C-x C-s | Abrir arquivo · **salvar** |
| C-x C-w · C-x C-c | Salvar como · fechar |
| C-a · C-e | Início · fim da linha |
| C-SPACE | Marcar o início da seleção |
| M-w · C-w · C-y | **Copiar** · recortar · colar |
| C-_ · C-s | Desfazer · buscar |

🎙️ **Narração:**

> Control x control f abre um arquivo. Control x control s salva.
>
> Control x control w salva como. Control x control c fecha.
>
> Control a e control e vão para o início e o fim da linha, igual no terminal.
>
> Control espaço marca o início da seleção.
>
> Alt w copia, control w recorta e control y cola.
>
> Control underline desfaz e control s busca.

### 📝 Pergunta de prova `[13:45]`

**Pergunta:** No emacs, para copiar uma região marcada usa-se:

- A) C-w
- B) M-w  ✅
- C) C-y
- D) C-c

**Resposta: B.** **M-w** (Alt+w) copia; C-w recorta; C-y cola.

🎙️ **Narração:**

> Pergunta: no emacs, qual atalho copia uma região marcada? Pense um pouco.
>
> Resposta: alt w. O control w recorta, o control y cola, e o control c sozinho não copia nada.

---

## Parte 9: Resumão `[14:05]`

O mínimo do tópico 4.

🎙️ **Narração:**

> Resumão: o mínimo do tópico 4.

### Para levar para a prova `[14:10]`

- Shell = interpretador · console = físico · **#** root, **$** comum
- `tty` → /dev/pts/0 · consoles virtuais com Ctrl+Alt+F3
- sh 1977 (Bourne) · **BASH 1989 (Brian Fox, FSF)** · Zsh no macOS desde 2019
- Ctrl+U esquerda · Ctrl+K direita · Ctrl+Y cola · Ctrl+R busca
- /etc config · /var logs · /opt fora dos pacotes · /media auto, /mnt manual
- `cd` home · `cd -` anterior · sem barra = relativo
- `su -` com o ambiente · senha do destino
- emacs: C-x C-s salva · M-w copia · C-y cola

🎙️ **Narração:**

> Shell é o interpretador, console é o físico. Prompt com cerquilha é root, com cifrão é usuário comum.
>
> tty mostra barra dev barra pts barra zero. Consoles virtuais com control alt F3.
>
> sh de 1977, do Bourne. BASH de 1989, de Brian Fox, na FSF. Zsh no macOS desde 2019.
>
> Control U apaga à esquerda, control K à direita, control Y cola, control R busca.
>
> barra etc é configuração, barra var é log, barra opt é programa de fora, barra media é automático e barra mnt é manual.
>
> cd sozinho vai para a home, cd traço volta para o anterior, e sem barra é relativo.
>
> su traço carrega o ambiente, e pede a senha do destino.
>
> No emacs, control x control s salva, alt w copia e control y cola.

---

## Fim da videoaula 4 `[15:16]`

**Próximo: Pacotes**

Treine no fichário: a árvore de diretórios em modo treino, o navegador de cd e o treino de atalhos.

Bons estudos!

🎙️ **Narração:**

> Fim da videoaula 4. A próxima é sobre pacotes. Treine a árvore de diretórios, o navegador de cd e os atalhos. Bons estudos!
