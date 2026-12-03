# Videoaula 5: Gerenciamento de pacotes

Vídeo: `SISOP_05_Pacotes.mp4` · Transcrição da narração, com o conteúdo de cada slide.

> Dica: os tempos `[mm:ss]` mostram onde cada slide começa no vídeo. As perguntas de prova estão marcadas com 📝.

_Sistemas Operacionais · Videoaula 5 de 6_ `[00:00]`

Instalar programas no Linux funciona como a loja de apps do celular.

dpkg, apt, sources.list, rpm, yum/dnf, Snap e Flatpak.

🎙️ **Narração:**

> Videoaula 5: gerenciamento de pacotes. Instalar programas no Linux funciona como a loja de apps do celular. Hoje: dpkg, apt, sources ponto list, rpm, yum e dnf, Snap e Flatpak.

---

## Parte 1: A ideia `[00:16]`

Pacote, dependência e repositório.

🎙️ **Narração:**

> Parte 1: a ideia. Três palavras: pacote, dependência e repositório.

### Três palavras `[00:23]`

- **Pacote**: o programa pronto + informações (versão, **dependências**, scripts). No Debian, **.deb**; na Red Hat, **.rpm**.
- **Dependência**: outro pacote que precisa estar instalado antes (ex.: o figlet depende da libc6).
- **Repositório**: servidor com milhares de pacotes. O Debian tem quase **450** espelhos no mundo.

🎙️ **Narração:**

> Pacote é o programa pronto, mais informações: versão, dependências e scripts. No Debian é ponto deb. Na Red Hat, ponto rpm.
>
> Dependência é outro pacote que precisa estar instalado antes. Por exemplo, o figlet depende da libc6.
>
> E repositório é um servidor com milhares de pacotes. O Debian tem quase 450 espelhos pelo mundo.

### Os dois níveis `[00:51]`

**Baixo nível**
- Instala **um arquivo** que você já tem
- **Não resolve** dependências
- Debian: **dpkg**
- Red Hat: **rpm**

**Alto nível**
- Baixa do **repositório**
- **Resolve** as dependências
- Debian: **apt** (synaptic gráfico)
- Red Hat: **yum → dnf**


O **apt** usa o **dpkg** por baixo para instalar o que baixou.

🎙️ **Narração:**

> Existem dois níveis. O baixo nível instala um arquivo que você já tem no computador.
>
> Ele não resolve as dependências.
>
> No Debian, o baixo nível é o dpkg.
>
> Na Red Hat, é o rpm.
>
> Já o alto nível baixa o pacote do repositório.
>
> E resolve as dependências sozinho.
>
> No Debian, é o apt. O synaptic é a versão gráfica.
>
> Na Red Hat, era o yum, que virou dnf.
>
> E por baixo dos panos, o apt usa o dpkg para instalar o que baixou.

---

## Parte 2: dpkg `[01:36]`

O gerenciador nativo do Debian.

🎙️ **Narração:**

> Parte 2: dpkg, o gerenciador nativo do Debian.

### dpkg `[01:42]`

- **DPKG** (Debian PacKaGe): criado por **Ian Jackson em 1994**. Começou em Perl (Ian Murdock) e foi reescrito em C.
- Instala um **.deb que você baixou**: verifica as dependências, mas **não as resolve**. Se faltar alguma, falha.
- Antes de baixar, confira a arquitetura com `uname -m`: `x86_64` (amd64) ou `aarch64` (arm64).

🎙️ **Narração:**

> DPKG vem de Debian Package. Foi criado por Ian Jackson, em 1994. Começou em Perl, com Ian Murdock, e depois foi reescrito em C.
>
> Ele instala um ponto deb que você baixou. Ele verifica as dependências, mas não resolve. Se faltar alguma, falha.
>
> Antes de baixar, confira a arquitetura com uname traço m. x86 64 é amd64, e aarch64 é arm64.

### As chaves do dpkg · _cai na prova_ `[02:15]`

| Comando | Faz |
|---|---|
| dpkg -i pac.deb | **I**nstala um pacote .deb. |
| dpkg -r pac | **R**emove, **mantendo** os arquivos de configuração. |
| dpkg -P pac | **P**urge: remove com **toda** a configuração. |
| dpkg -L pac | Lista os **arquivos** instalados por **um** pacote. |
| dpkg -l | **l**ista **todos** os pacotes. |

🎙️ **Narração:**

> As chaves do dpkg caem na prova. dpkg traço i instala um pacote ponto deb. i de install.
>
> dpkg traço r minúsculo remove, mas mantém os arquivos de configuração.
>
> dpkg traço P maiúsculo é purge: remove com toda a configuração.
>
> dpkg traço L maiúsculo lista os arquivos instalados por um pacote.
>
> E dpkg traço l minúsculo lista todos os pacotes.

### Instalando um .deb `[02:49]`

```
# uname -m
x86_64
# dpkg -i figlet_2.2.5-3_amd64.deb
# figlet Oi
  ___  _ 
 / _ \(_)
| | | | |
| |_| | |
 \___/|_|
```

🎙️ **Narração:**

> Na prática: primeiro uname traço m, para ver a arquitetura. Depois dpkg traço i com o arquivo do figlet. E o figlet escreve Oi com letras grandes, feitas de caracteres.

### 📝 Pergunta de prova `[03:16]`

**Pergunta:** Qual comando desinstala um pacote mantendo os arquivos de configuração?

- A) dpkg -P
- B) dpkg -r  ✅
- C) dpkg -L
- D) dpkg -i

**Resposta: B.** `-r` remove e mantém a config; `-P` (purge) apaga a config também.

🎙️ **Narração:**

> Pergunta: qual comando desinstala um pacote mantendo os arquivos de configuração? Pense um pouco.
>
> Resposta: dpkg traço r minúsculo. O traço P maiúsculo apaga a configuração também. O traço L lista arquivos, e o traço i instala.

### 📝 Pergunta de prova `[03:39]`

**Pergunta:** O dpkg, ao instalar um .deb:

- A) Baixa e instala todas as dependências
- B) Verifica as dependências, mas não as resolve sozinho  ✅
- C) Compila o pacote do código-fonte
- D) Só funciona na Red Hat

**Resposta: B.** Quem **resolve** as dependências é o APT.

🎙️ **Narração:**

> Pergunta: o que o dpkg faz com as dependências quando instala um ponto deb? Pense um pouco.
>
> Resposta: ele verifica, mas não resolve sozinho. Quem baixa e resolve as dependências é o APT. E o dpkg não compila nada, nem é da Red Hat.

---

## Parte 3: APT `[04:05]`

Advanced Package Tool: usado por todas as distros Debian desde 1998.

🎙️ **Narração:**

> Parte 3: APT, Advanced Package Tool. Todas as distros Debian usam desde 1998.

### Os comandos do apt · _muito importante_ `[04:14]`

| Comando | Faz |
|---|---|
| apt update | Atualiza só a **lista** de pacotes. Não instala nada. |
| apt upgrade | Atualiza os pacotes **instalados**. Não instala nem remove pacotes. |
| apt dist-upgrade | Atualiza **podendo** instalar ou remover pacotes. |
| apt install a b | Instala (ou atualiza, se já tiver) com as dependências. |
| apt remove pac | Remove, **mantendo** a configuração. |
| apt purge pac | Remove com a configuração do sistema. A do **/home fica**. |

`apt` e `apt-get` só podem ser executados pelo **root**.

🎙️ **Narração:**

> Muito importante. apt update atualiza só a lista de pacotes. Não instala nada.
>
> apt upgrade atualiza os pacotes que já estão instalados. Não instala pacote novo nem remove.
>
> apt dist-upgrade atualiza, e pode instalar ou remover pacotes se precisar.
>
> apt install instala um ou mais pacotes, com as dependências. Se já tiver, atualiza.
>
> apt remove remove o pacote, mas mantém a configuração.
>
> apt purge remove junto com a configuração do sistema. Mas a configuração que está na home do usuário fica.
>
> E atenção: apt e apt-get só podem ser executados pelo root.

### Na prática `[05:03]`

```
# apt update
# só baixou a lista nova
# apt install lolcat
# figlet "OPEN SOURCE" | lolcat
# o | manda a saída do figlet para o lolcat colorir
```

🎙️ **Narração:**

> Na prática: apt update baixa a lista nova. apt install lolcat instala o lolcat. E aí o figlet escreve OPEN SOURCE, e o pipe manda essa saída para o lolcat, que pinta tudo de arco-íris.

### Pegadinha `[05:29]`

`update` = atualiza a **lista**. `upgrade` = atualiza os **programas**.

Os nomes parecem iguais, mas o `update` **não instala nada**.

🎙️ **Narração:**

> Pegadinha: update atualiza a lista. Upgrade atualiza os programas. Os nomes parecem iguais, mas o update não instala nada.

### 📝 Pergunta de prova `[05:39]`

**Pergunta:** O comando apt update:

- A) Atualiza todos os pacotes instalados
- B) Atualiza a lista de pacotes disponíveis, sem instalar nada  ✅
- C) Instala as atualizações de segurança
- D) Remove pacotes antigos

**Resposta: B.** Só a **lista**. Quem atualiza os instalados é o `upgrade`.

🎙️ **Narração:**

> Pergunta: o que o comando apt update faz? Pense um pouco.
>
> Resposta: atualiza a lista de pacotes disponíveis, sem instalar nada. Quem atualiza os programas instalados é o upgrade.

### 📝 Pergunta de prova `[06:02]`

**Pergunta:** apt purge pacote:

- A) Remove o pacote e mantém a configuração
- B) Remove o pacote e a configuração do sistema, mas mantém a do /home  ✅
- C) Remove o pacote e tudo do /home
- D) Limpa o cache de downloads

**Resposta: B.** O purge apaga a config do sistema; a do usuário, no /home, fica.

🎙️ **Narração:**

> Pergunta: o que faz o apt purge? Pense um pouco.
>
> Resposta: remove o pacote e a configuração do sistema, mas mantém a do barra home. Quem mantém toda a configuração é o remove.

---

## Parte 4: Pesquisar e repositórios `[06:27]`

apt-cache, sources.list e PPA.

🎙️ **Narração:**

> Parte 4: pesquisar e repositórios. apt-cache, sources ponto list e PPA.

### apt-cache `[06:34]`

- `apt-cache search expressão`: procura na **descrição** dos pacotes, localmente, na lista baixada pelo update.
- `apt-cache showpkg pacote`: versões, **dependências** e **dependências reversas** (quem depende dele).
- Os dados mais importantes vêm de `show`, `depends` e `rdepends`.

🎙️ **Narração:**

> apt-cache search procura uma palavra na descrição dos pacotes. Procura localmente, na lista que o update baixou.
>
> apt-cache showpkg mostra as versões, as dependências e as dependências reversas, ou seja, quem depende daquele pacote.
>
> E as informações mais importantes vêm do show, do depends e do rdepends.

### Uma linha do sources.list · _cai na prova_ `[06:58]`

- **Tipo** (`deb`): `deb` = binários · `deb-src` = código-fonte
- **Endereço** (`URL`): O espelho, ex.: ftp.debian.org/debian
- **Distribuição** (`squeeze`): stable, testing, unstable ou o codinome
- **Seções** (`main`): main, contrib, non-free

Arquivo: `/etc/apt/sources.list`. Configurações globais (ex.: proxy): `/etc/apt/apt.conf`.

🎙️ **Narração:**

> Uma linha do sources ponto list cai na prova. Primeiro, o tipo: deb para programas prontos, deb-src para código-fonte.
>
> Depois, o endereço do espelho, como ftp ponto debian ponto org.
>
> Depois, a distribuição: stable, testing, unstable, ou o codinome, como squeeze.
>
> E por fim, as seções: main, contrib e non-free.
>
> O arquivo é barra etc barra apt barra sources ponto list. E as configurações gerais, como proxy, ficam no barra etc barra apt barra apt ponto conf.

### PPA e add-apt-repository `[07:39]`

- **add-apt-repository**: script Python que adiciona um repositório, para softwares fora da distro.
- **PPA** (Personal Package Archive): repositórios de usuários do Ubuntu, no **Launchpad** (Canonical).

🎙️ **Narração:**

> O add-apt-repository é um script em Python que adiciona um repositório, para instalar programas que não vêm na distro.
>
> PPA é Personal Package Archive: repositórios de usuários do Ubuntu, hospedados no Launchpad, da Canonical.

### Adicionando um PPA `[07:57]`

```
# add-apt-repository ppa:gnome-terminator
# apt update
# apt install terminator
```

🎙️ **Narração:**

> Na prática são três passos. Adiciona o PPA com add-apt-repository. Roda o apt update, para baixar a lista nova. E instala com apt install.

### 📝 Pergunta de prova `[08:15]`

**Pergunta:** Em "deb http://ftp.debian.org/debian/ squeeze main contrib", o "squeeze" é:

- A) A seção
- B) A distribuição (codinome da versão)  ✅
- C) O tipo de repositório
- D) O nome do pacote

**Resposta: B.** Tipo · endereço · **distribuição** · seções.

🎙️ **Narração:**

> Pergunta: na linha deb, endereço, squeeze, main, contrib, o que é o squeeze? Pense um pouco.
>
> Resposta: a distribuição, o codinome da versão. A ordem é: tipo, endereço, distribuição e seções. main e contrib são as seções.

### 📝 Pergunta de prova `[08:39]`

**Pergunta:** apt-cache search expressão procura a expressão:

- A) Dentro dos arquivos instalados
- B) No sources.list
- C) Na descrição dos pacotes  ✅
- D) Na Internet, em tempo real

**Resposta: C.** Na **descrição**, localmente, na lista baixada pelo update.

🎙️ **Narração:**

> Pergunta: o apt-cache search procura a palavra onde? Pense um pouco.
>
> Resposta: na descrição dos pacotes, localmente, na lista baixada pelo update. Não é na internet em tempo real.

---

## Parte 5: A família Red Hat `[09:01]`

rpm, yum, dnf e COPR.

🎙️ **Narração:**

> Parte 5: a família Red Hat. rpm, yum, dnf e COPR.

### Do rpm ao dnf `[09:07]`

- **RPM** (Red Hat Package Manager): o "dpkg da Red Hat", para pacotes **.rpm**.
- **YUM**: adotado pelo Fedora Core. Como o APT, **resolve dependências**. Config em `/etc/yum.conf`.
- **DNF** (Dandified Yum): a partir do **Fedora 18**, o yum virou atalho do dnf.
- **COPR**: repositórios de terceiros no Fedora: `dnf copr enable user/projeto`.

🎙️ **Narração:**

> RPM é o Red Hat Package Manager. É o dpkg da Red Hat, para pacotes ponto rpm.
>
> O YUM foi adotado pelo Fedora Core. Como o APT, ele resolve dependências. A configuração fica em barra etc barra yum ponto conf.
>
> O DNF, Dandified Yum, chegou no Fedora 18. Desde então, o yum virou um atalho para o dnf.
>
> E o COPR são repositórios de terceiros no Fedora. Ativa com dnf copr enable.

### As chaves do rpm · _cai na prova_ `[09:43]`

| Comando | Faz |
|---|---|
| rpm -iv arq.rpm | Instala (v mostra mensagens). |
| rpm -qa | Lista os instalados (query all). |
| rpm -e pac | Desinstala (erase). |
| rpm -F pac | Atualiza um pacote **já instalado** (freshen). |
| rpm -U pac | Atualiza; se **não** estiver instalado, **instala**. |

🎙️ **Narração:**

> As chaves do rpm caem na prova. rpm traço iv instala. O v mostra as mensagens.
>
> rpm traço qa lista todos os instalados. q de query, a de all.
>
> rpm traço e desinstala. e de erase.
>
> rpm traço F maiúsculo atualiza um pacote que já está instalado. F de freshen.
>
> E rpm traço U maiúsculo atualiza, e se o pacote não estiver instalado, ele instala.

### -F × -U `[10:18]`

Os dois atualizam. A diferença é quando o pacote **não** está instalado:

`-F` não faz nada · `-U` instala.

🎙️ **Narração:**

> A diferença entre traço F e traço U: os dois atualizam. Mas se o pacote não estiver instalado, o traço F não faz nada, e o traço U instala.

### 📝 Pergunta de prova `[10:29]`

**Pergunta:** Qual a diferença entre rpm -F e rpm -U?

- A) O -F instala e o -U remove
- B) Se o pacote não estiver instalado, o -U instala; o -F não  ✅
- C) São idênticos
- D) O -U só lista

**Resposta: B.** Os dois atualizam um pacote instalado; só o **-U** instala o que não existe.

🎙️ **Narração:**

> Pergunta: qual a diferença entre rpm traço F e rpm traço U? Pense um pouco.
>
> Resposta: se o pacote não estiver instalado, o traço U instala, e o traço F não. Eles não são idênticos, e nenhum dos dois remove ou só lista.

### 📝 Pergunta de prova `[10:53]`

**Pergunta:** A partir do Fedora 18, o yum virou atalho do:

- A) APT
- B) DNF (Dandified Yum)  ✅
- C) Pacman
- D) Snap

**Resposta: B.** **DNF**: melhor desempenho e resolução de dependências.

🎙️ **Narração:**

> Pergunta: a partir do Fedora 18, o yum virou atalho de quê? Pense um pouco.
>
> Resposta: do DNF, Dandified Yum. APT é do Debian, Pacman é do Arch, e Snap é outra coisa.

---

## Parte 6: Snap, Flatpak e make `[11:13]`

Aplicativos isolados, que não interferem uns nos outros.

🎙️ **Narração:**

> Parte 6: Snap, Flatpak e make. Aplicativos isolados, que não interferem uns nos outros.

### Snap × Flatpak `[11:21]`

**Snap**
- **Canonical**, **2016**
- Usa **contêiner**: o app fica isolado
- Pré-instalado no Ubuntu, Manjaro, Zorin
- Loja: Snap Store

**Flatpak**
- **2015**, Alexander Larsson (Red Hat)
- Isolado, só com as bibliotecas necessárias
- **Descentralizado**: várias lojas
- A mais popular: **Flathub**


**make**: automatiza a **compilação** de arquivos, com qualquer linguagem.

🎙️ **Narração:**

> O Snap é da Canonical, de 2016.
>
> Ele usa contêiner: o aplicativo fica isolado do resto.
>
> Vem instalado no Ubuntu, no Manjaro e no Zorin.
>
> E a loja é a Snap Store.
>
> O Flatpak é de 2015, de Alexander Larsson, da Red Hat.
>
> Também é isolado, e leva só as bibliotecas necessárias.
>
> Ele é descentralizado: tem várias lojas.
>
> E a mais popular é o Flathub.
>
> E o make serve para automatizar a compilação de arquivos, em qualquer linguagem.

### 📝 Pergunta de prova `[12:06]`

**Pergunta:** O Snap (Canonical, 2016) se caracteriza por:

- A) Compilar do código-fonte
- B) Usar contêiner: o aplicativo fica isolado  ✅
- C) Ser exclusivo do Fedora
- D) Não ter dependências

**Resposta: B.** **Contêiner**: o app não interfere nos outros.

🎙️ **Narração:**

> Pergunta: o que caracteriza o Snap, da Canonical, de 2016? Pense um pouco.
>
> Resposta: ele usa contêiner, e o aplicativo fica isolado. Não compila do código-fonte, não é exclusivo do Fedora, e tem dependências, sim.

---

## Parte 7: Resumão `[12:30]`

O mínimo do tópico 5.

🎙️ **Narração:**

> Resumão: o mínimo do tópico 5.

### Para levar para a prova `[12:34]`

- dpkg/rpm = baixo nível, **não resolvem** dependências · apt/yum/dnf resolvem
- `dpkg -r` mantém a config · `-P` apaga · `-L` arquivos · `-l` lista
- `apt update` = lista · `upgrade` = instalados · `dist-upgrade` pode instalar/remover
- `remove` mantém a config · `purge` apaga (menos o /home)
- sources.list: **tipo · URL · distribuição · seções** · PPA no Launchpad
- `rpm -qa` lista · `-e` remove · `-F` só atualiza · `-U` atualiza ou instala
- yum → dnf (Fedora 18) · COPR
- Snap: Canonical 2016, contêiner · Flatpak: 2015, Flathub

🎙️ **Narração:**

> dpkg e rpm são baixo nível e não resolvem dependências. apt, yum e dnf resolvem.
>
> dpkg traço r mantém a configuração, traço P apaga, traço L maiúsculo mostra os arquivos, e traço l minúsculo lista.
>
> apt update é a lista. upgrade são os instalados. dist-upgrade pode instalar e remover.
>
> remove mantém a configuração. purge apaga, menos o que está na home.
>
> sources ponto list: tipo, endereço, distribuição e seções. E os PPA ficam no Launchpad.
>
> rpm traço qa lista, traço e remove, traço F só atualiza, traço U atualiza ou instala.
>
> yum virou dnf no Fedora 18. E tem o COPR.
>
> Snap: Canonical, 2016, contêiner. Flatpak: 2015, Flathub.

---

## Fim da videoaula 5 `[13:36]`

**Próximo: Comandos**

Treine no fichário: o simulador de apt e as equivalências Debian × Red Hat.

Bons estudos!

🎙️ **Narração:**

> Fim da videoaula 5. A próxima, a última, é sobre comandos. Treine o simulador de apt e as equivalências entre Debian e Red Hat. Bons estudos!
