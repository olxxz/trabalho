# Videoaula 3: Distribuições GNU/Linux

Vídeo: `SISOP_03_Distribuicoes.mp4` · Transcrição da narração, com o conteúdo de cada slide.

> Dica: os tempos `[mm:ss]` mostram onde cada slide começa no vídeo. As perguntas de prova estão marcadas com 📝.

_Sistemas Operacionais · Videoaula 3 de 6_ `[00:00]`

Mesmo kernel, mesmos componentes GNU, e mesmo assim centenas de "Linux" diferentes.

O que muda entre elas, quem veio de quem, e por que o curso usa o Debian.

🎙️ **Narração:**

> Videoaula 3: distribuições GNU barra Linux. Todas usam o mesmo kernel e os mesmos componentes GNU, e mesmo assim existem centenas de Linux diferentes. Hoje você vai ver o que muda entre elas, quem veio de quem, e por que o curso usa o Debian.

### O roteiro de hoje `[00:18]`

- O que é igual e o que muda numa **distro**
- As primeiras: **MCC, TAMU, SLS, Slackware, SUSE**
- **Debian** e as filhas: Ubuntu, Mint, Zorin, Kali
- **Gentoo**, **Arch** e a família **Red Hat**
- Pausas com **perguntas de prova**

🎙️ **Narração:**

> Primeiro: o que é igual e o que muda numa distro.
>
> Depois, as primeiras: MCC, TAMU, SLS, Slackware e SUSE.
>
> Aí o Debian e as filhas dele: Ubuntu, Mint, Zorin e Kali.
>
> Depois o Gentoo, o Arch e a família Red Hat.
>
> E perguntas de prova no meio.

---

## Parte 1: O que é uma distribuição `[00:44]`

Kernel + componentes GNU + aplicativos, empacotados de um jeito.

🎙️ **Narração:**

> Parte 1: o que é uma distribuição. É o kernel, mais os componentes GNU, mais os aplicativos, empacotados de um jeito.

### Liberdade de escolher `[00:54]`

- O GNU/Linux é voltado para a **liberdade**, inclusive a de escolher a distro. Não dá para dizer que uma é melhor que a outra.
- As distros são agrupadas pela **distribuição principal** de que derivam, ou pelo **gerenciador de pacotes**.
- A maioria segue o **LSB** (Linux Standard Base): mais compatibilidade, os apps rodam em qualquer distro.

🎙️ **Narração:**

> O GNU barra Linux é sobre liberdade, inclusive a de escolher a distro. Não dá para dizer que uma é melhor que a outra.
>
> As distros são agrupadas pela distribuição mãe de onde vieram, ou pelo gerenciador de pacotes que usam.
>
> E a maioria segue o LSB, o Linux Standard Base. Isso dá compatibilidade: o mesmo aplicativo roda em qualquer distro.

### O que é igual e o que muda `[01:21]`

**= Iguais**
- O **kernel Linux**
- Os **componentes GNU**
- Os comandos UNIX: `cd`, `ls`…

**≠ Diferentes**
- O **gerenciador de pacotes**: apt, rpm/dnf, pacman, portage
- O **desktop**: GNOME, KDE, Xfce…
- `apt` no Debian não funciona no Red Hat


🎙️ **Narração:**

> O que é igual em todas: o kernel Linux.
>
> Os componentes GNU.
>
> E os comandos UNIX, como cd e ls.
>
> O que muda: o gerenciador de pacotes. apt, rpm e dnf, pacman, portage.
>
> O ambiente de desktop: GNOME, KDE, Xfce.
>
> Por isso, o comando apt do Debian não funciona no Red Hat.

### 📝 Pergunta de prova `[01:53]`

**Pergunta:** O que costuma ser IGUAL entre as distribuições GNU/Linux?

- A) O gerenciador de pacotes
- B) O kernel Linux e os componentes GNU  ✅
- C) O ambiente de desktop
- D) O nome das versões

**Resposta: B.** Kernel e GNU são iguais. Mudam o **gerenciador de pacotes** e o **desktop**.

🎙️ **Narração:**

> Pergunta: o que costuma ser igual entre as distribuições? Pense um pouco.
>
> Resposta: o kernel Linux e os componentes GNU. O gerenciador de pacotes e o desktop mudam de uma para outra.

---

## Parte 2: As primeiras distros `[02:16]`

Três "primeiras" diferentes: decore qual é qual.

🎙️ **Narração:**

> Parte 2: as primeiras distros. Tem três primeiras diferentes, então decore qual é qual.

### Do MCC ao SUSE `[02:23]`

- **fev/1992**, MCC Interim: 1ª distro oficial. Owen Le Blanc, Manchester. Sem interface gráfica.
- **mai/1992**, TAMU: Texas A&M: a 1ª a oferecer o X Window System (ambiente gráfico).
- **mai/1992**, SLS: Softlanding: kernel, GNU, X Window e TCP/IP num pacote inteligível.
- **1993**, Slackware: Uma limpeza profunda do SLS. A mais antiga ainda mantida.
- **1994**, SUSE: Alemanha. Começou com disquetes do Slackware; adotou o RPM; famosa pelo YaST.

🎙️ **Narração:**

> Fevereiro de 1992: a MCC Interim, de Owen Le Blanc, em Manchester. É a primeira distro oficial, e não tinha interface gráfica.
>
> Maio de 1992: a TAMU, da universidade Texas A and M. Foi a primeira com o X Window System, o ambiente gráfico.
>
> Também em maio de 1992, a SLS, Softlanding: kernel, GNU, X Window e rede TCP IP, tudo num pacote fácil de entender.
>
> Em 1993, o Slackware, uma faxina geral no SLS. É a distro mais antiga ainda mantida.
>
> E em 1994, o SUSE, da Alemanha. Começou com disquetes do Slackware, depois adotou o RPM, e ficou famoso pelo YaST.

### Pegadinha clássica `[03:19]`

A **1ª distro** é a **MCC Interim**.

A 1ª com **X Window** é a **TAMU**.

A **mais antiga ainda viva** é a **Slackware**.

🎙️ **Narração:**

> Pegadinha clássica. A primeira distro é a MCC Interim. A primeira com X Window é a TAMU. E a mais antiga ainda viva é a Slackware.

### 📝 Pergunta de prova `[03:30]`

**Pergunta:** A distribuição mais antiga ainda mantida é a:

- A) Debian
- B) Slackware  ✅
- C) Red Hat
- D) SLS

**Resposta: B.** **Slackware**, criada em 1993 a partir de uma limpeza do SLS.

🎙️ **Narração:**

> Pergunta: qual é a distribuição mais antiga ainda mantida? Pense um pouco.
>
> Resposta: Slackware, de 1993, que veio de uma limpeza do SLS. O SLS é mais antigo, mas não é mais mantido. Debian também é de 93, mas veio depois.

### 📝 Pergunta de prova `[03:56]`

**Pergunta:** O SUSE é conhecido pela ferramenta de configuração e instalação:

- A) Pacman
- B) Portage
- C) YaST  ✅
- D) Synaptic

**Resposta: C.** **YaST**. O SUSE é alemão (1994) e adotou o RPM.

🎙️ **Narração:**

> Pergunta: o SUSE é conhecido por qual ferramenta de configuração e instalação? Pense um pouco.
>
> Resposta: YaST. Pacman é do Arch, Portage é do Gentoo, e o Synaptic é um front-end do apt, no Debian.

---

## Parte 3: Debian `[04:17]`

A distro didática, usada no curso.

🎙️ **Narração:**

> Parte 3: Debian, a distro didática, que a gente usa no curso.

### Debian · _muito importante_ `[04:23]`

- Criado em **1993** por **Ian Murdock**. Nome: **Debra** (a noiva) + **Ian**.
- Pacotes **.deb**, gerenciador **dpkg**, com os front-ends **apt** ou synaptic.
- Único projeto com **constituição** e **contrato social**. Em 1997 nasce a **SPI** para receber doações.
- Versões com nomes do **Toy Story**. O logo **Swirl** talvez seja o queixo do Buzz Lightyear.
- Cerca de 2.000 voluntários: o maior projeto de software livre.

🎙️ **Narração:**

> Isso é muito importante. O Debian foi criado em 1993 por Ian Murdock. O nome junta Debra, a noiva dele, com Ian.
>
> Os pacotes são ponto deb. O gerenciador é o dpkg, e os front-ends são o apt e o synaptic.
>
> É o único projeto com constituição e contrato social. E em 1997 nasce a SPI, para receber doações.
>
> As versões têm nomes de personagens do Toy Story. E o logo, o Swirl, talvez seja o queixo do Buzz Lightyear.
>
> São uns 2 mil voluntários: o maior projeto de software livre.

### As três seções do Debian · _cai na prova_ `[05:05]`

- **Livres** (`main`): Os pacotes principais e livres. É a seção padrão no sources.list.
- **Livres, mas…** (`contrib`): Pacotes livres que **dependem** de pacotes não livres.
- **Não livres** (`non-free`): Pacotes com **restrições** de licença.

🎙️ **Narração:**

> As três seções do Debian caem na prova. main: os pacotes principais e livres. É a seção padrão.
>
> contrib: pacotes livres, mas que dependem de pacotes não livres.
>
> E non-free: pacotes não livres, com restrições de licença.

### Onde as seções aparecem `[05:26]`

```
$ cat /etc/apt/sources.list
deb http://ftp.us.debian.org/debian/ squeeze main contrib
deb http://security.debian.org/ squeeze/updates main
# tipo · endereço · distribuição · seções
```
Você volta a esse arquivo no tópico 5, de pacotes.

🎙️ **Narração:**

> As seções aparecem no arquivo barra etc barra apt barra sources ponto list. Cada linha tem o tipo, o endereço, a distribuição e as seções.
>
> Repare no main e no contrib no fim das linhas. Você volta a esse arquivo na aula 5, de pacotes.

### Os 10 motivos para usar o Debian (1 a 5) `[05:59]`

| Motivo | Em uma linha |
|---|---|
| Maturidade | Anos de trabalho: confiável. |
| Idioma | Disponível em várias línguas. |
| APT | A "verdadeira revolução": **resolve as dependências**. |
| Versões | Sem data fixa: "**só fica pronto quando está pronto**". |
| Descendentes | A distro com mais distribuições derivadas. |

🎙️ **Narração:**

> Os 10 motivos para usar o Debian. Um: maturidade. São anos de trabalho, então é confiável.
>
> Dois: está disponível em várias línguas.
>
> Três: o APT, a verdadeira revolução, porque resolve as dependências sozinho.
>
> Quatro: as versões não têm data fixa. O lema é: só fica pronto quando está pronto.
>
> Cinco: é a distro com mais distribuições derivadas.

### Os 10 motivos para usar o Debian (6 a 10) `[06:32]`

| Motivo | Em uma linha |
|---|---|
| Referências | Muitas fontes de consulta. |
| Pouco disco | Instalação básica ~500 MB, sem interface gráfica. |
| Multiplataforma | O Squeeze suportava 9 arquiteturas. |
| Segurança | Equipes reagem rápido a incidentes. |
| Kernel | Além do Linux, roda com **GNU Hurd, NetBSD e FreeBSD**. |

🎙️ **Narração:**

> Seis: tem muita fonte de consulta.
>
> Sete: ocupa pouco disco. A instalação básica tem uns 500 megas, sem interface gráfica.
>
> Oito: é multiplataforma. O Squeeze suportava 9 arquiteturas.
>
> Nove: segurança. As equipes reagem rápido aos problemas.
>
> E dez: além do Linux, o Debian roda com outros kernels: GNU Hurd, NetBSD e FreeBSD.

### 📝 Pergunta de prova `[07:08]`

**Pergunta:** Na Debian, a seção "contrib" contém:

- A) Os pacotes principais e livres
- B) Pacotes livres que dependem de pacotes não livres  ✅
- C) Pacotes com restrições de licença
- D) Pacotes pagos de terceiros

**Resposta: B.** main = livres (padrão) · **contrib** = livres que dependem de não livres · non-free = com restrição.

🎙️ **Narração:**

> Pergunta: na Debian, o que tem na seção contrib? Pense um pouco.
>
> Resposta: pacotes livres que dependem de pacotes não livres. Os principais e livres ficam na main. Os com restrição de licença ficam na non-free.

### 📝 Pergunta de prova `[07:33]`

**Pergunta:** As versões do Debian recebem nomes de:

- A) Pinguins
- B) Planetas
- C) Personagens do Toy Story  ✅
- D) Animais africanos

**Resposta: C.** **Toy Story**. E o logo Swirl pode ser o queixo do Buzz Lightyear.

🎙️ **Narração:**

> Pergunta: as versões do Debian recebem nomes de quê? Pense um pouco.
>
> Resposta: personagens do Toy Story. E o logo Swirl pode ser o queixo do Buzz Lightyear.

---

## Parte 4: As filhas do Debian `[07:51]`

Ubuntu, Mint, Zorin e Kali.

🎙️ **Narração:**

> Parte 4: as filhas do Debian. Ubuntu, Mint, Zorin e Kali.

### Filhas e netas do Debian `[07:57]`

- **Ubuntu**: 2004, **Mark Shuttleworth** (sul-africano). A baseada em Debian mais popular.
- **Linux Mint**: 2006, irlandesa, baseada no Ubuntu. Traz **drivers e codecs proprietários**.
- **Zorin**: Baseada no Ubuntu, para quem vem do **Windows**. 3 edições grátis e uma Pro paga.
- **Kali Linux**: Baseada no Debian: **auditoria e segurança**. Offensive Security. Apareceu em Mr. Robot.

🎙️ **Narração:**

> O Ubuntu é de 2004, de Mark Shuttleworth, um sul-africano. É a distro baseada em Debian mais popular.
>
> O Linux Mint é de 2006, irlandês, baseado no Ubuntu. Já vem com drivers e codecs proprietários.
>
> O Zorin também é baseado no Ubuntu, e é feito para quem vem do Windows. Tem três edições grátis e uma Pro, paga.
>
> E o Kali Linux é baseado direto no Debian, para auditoria e segurança. É da Offensive Security, e apareceu na série Mr. Robot.

### 📝 Pergunta de prova `[08:33]`

**Pergunta:** Qual distro é baseada no Debian e voltada para auditoria e segurança?

- A) Fedora
- B) Kali Linux  ✅
- C) Manjaro
- D) Zorin

**Resposta: B.** **Kali**, da Offensive Security, com ferramentas de pentest pré-instaladas.

🎙️ **Narração:**

> Pergunta: qual distro é baseada no Debian e voltada para auditoria e segurança? Pense um pouco.
>
> Resposta: Kali Linux, da Offensive Security. O Fedora é da família Red Hat, o Manjaro é do Arch, e o Zorin é para quem vem do Windows.

---

## Parte 5: Gentoo e Arch `[08:56]`

Para quem quer entender (e montar) o sistema.

🎙️ **Narração:**

> Parte 5: Gentoo e Arch. Para quem quer entender, e montar, o próprio sistema.

### Gentoo e Arch `[09:03]`

- **Gentoo** (2002, Daniel Robbins): **compila tudo do código-fonte**. Gerenciador **Portage**, parecido com os ports do BSD.
- **Arch** (2002, fork da CRUX): minimalismo e simplicidade; o usuário tem que entender o sistema.
- O Arch usa o **Pacman** e é **rolling release**.
- Filhas do Arch: **Manjaro** (2011, nome do Kilimanjaro) e **EndeavourOS** (2019).

🎙️ **Narração:**

> O Gentoo, de 2002, de Daniel Robbins, compila tudo a partir do código-fonte. O gerenciador dele é o Portage, parecido com os ports do BSD.
>
> O Arch, também de 2002, veio de um fork da CRUX. A ideia é minimalismo e simplicidade, e o usuário precisa entender o sistema.
>
> O Arch usa o Pacman, e é rolling release.
>
> As filhas do Arch são o Manjaro, de 2011, com nome que vem do Kilimanjaro, e o EndeavourOS, de 2019.

### O que é rolling release? `[09:38]`

Em vez de lançar "a versão 12" e depois "a 13", a distro **atualiza continuamente**: você instala uma vez e vai recebendo tudo aos poucos.

É o oposto do lema do Debian: "só fica pronto quando está pronto".

🎙️ **Narração:**

> Rolling release quer dizer que a distro não lança a versão 12 e depois a 13. Ela atualiza o tempo todo: você instala uma vez e vai recebendo tudo aos poucos. É o contrário do Debian, que só lança quando está pronto.

### 📝 Pergunta de prova `[09:53]`

**Pergunta:** O Arch Linux usa o gerenciador de pacotes:

- A) APT
- B) YUM
- C) Pacman, com modelo rolling release  ✅
- D) Portage

**Resposta: C.** **Pacman**, rolling release. Portage é do Gentoo.

🎙️ **Narração:**

> Pergunta: qual gerenciador de pacotes o Arch Linux usa? Pense um pouco.
>
> Resposta: Pacman, com modelo rolling release. APT é do Debian, YUM é da Red Hat, e Portage é do Gentoo.

---

## Parte 6: A família Red Hat `[10:14]`

Do "lançamento do Halloween" a Wall Street.

🎙️ **Narração:**

> Parte 6: a família Red Hat. Do lançamento do Halloween até Wall Street.

### Red Hat `[10:21]`

- **1993**, ACC Corporation: Bob Young vende acessórios de software Linux/Unix.
- **1994**, Red Hat Linux: Marc Ewing cria o Red Hat: o "lançamento do Halloween".
- **1995**, Red Hat Software: Young compra o negócio e os dois se juntam.
- **1999**, Wall Street: Abre o capital: 8º maior ganho no 1º dia da história.
- **2002**, RHEL: Red Hat Enterprise Linux, foco em empresas.
- **2003**, Fedora e CentOS: O desktop pessoal vira o Fedora (comunitário). Nasce o CentOS.

🎙️ **Narração:**

> Em 1993, Bob Young tem a ACC Corporation, que vende acessórios de software para Linux e Unix.
>
> Em 1994, Marc Ewing cria o Red Hat Linux. Ficou conhecido como o lançamento do Halloween.
>
> Em 1995, Young compra o negócio e os dois se juntam na Red Hat Software.
>
> Em 1999, a Red Hat abre o capital na bolsa: o oitavo maior ganho num primeiro dia da história.
>
> Em 2002 vem o RHEL, Red Hat Enterprise Linux, para empresas.
>
> E em 2003, a versão para desktop pessoal vira o Fedora, comunitário. Nasce também o CentOS.

### O que lembrar da Red Hat `[11:11]`

- Pacotes **.rpm**, gerenciados por **yum/dnf**.
- **Fedora**: comunitário, patrocinado pela Red Hat, atualiza mais rápido.
- Debian e Red Hat são distros **puras**; o Fedora é derivado da Red Hat.
- **Red Hat Academy**: cursos e certificações gratuitas para instituições de ensino.

🎙️ **Narração:**

> Da Red Hat, lembre: pacotes ponto rpm, gerenciados pelo yum ou pelo dnf.
>
> O Fedora é comunitário, patrocinado pela Red Hat, e atualiza mais rápido.
>
> Debian e Red Hat são distros puras. O Fedora é derivado da Red Hat.
>
> E a Red Hat Academy oferece cursos e certificações grátis para escolas e universidades.

### 📝 Pergunta de prova `[11:40]`

**Pergunta:** Em 2003, o Red Hat para desktop pessoal foi substituído por:

- A) RHEL
- B) Fedora  ✅
- C) CentOS
- D) SUSE

**Resposta: B.** **Fedora**. O RHEL (2002) é a versão para empresas.

🎙️ **Narração:**

> Pergunta: em 2003, o Red Hat para desktop pessoal foi substituído por qual distro? Pense um pouco.
>
> Resposta: Fedora. O RHEL, de 2002, é a versão para empresas. O CentOS nasceu na mesma época, mas não substituiu o desktop. E o SUSE é alemão, de outra família.

### 📝 Pergunta de prova `[12:07]`

**Pergunta:** O comando apt-get funciona no Red Hat?

- A) Sim, em todas as distros
- B) Não: o apt é das distros baseadas em Debian  ✅
- C) Só com o kernel 5
- D) Só como root

**Resposta: B.** Os comandos UNIX básicos funcionam igual; os de **pacote** mudam (no Red Hat: rpm, yum, dnf).

🎙️ **Narração:**

> Pergunta: o comando apt-get funciona no Red Hat? Pense um pouco.
>
> Resposta: não. O apt é das distros baseadas em Debian. Os comandos UNIX básicos funcionam igual em todas, mas os de pacote mudam. No Red Hat são rpm, yum e dnf.

---

## Parte 7: Resumão `[12:33]`

Quem é filha de quem, e qual gerenciador usa.

🎙️ **Narração:**

> Resumão: quem é filha de quem, e qual gerenciador usa.

### A tabela que resolve a prova `[12:38]`

| Distro | Mãe · pacotes · marca |
|---|---|
| Slackware | SLS · a mais antiga viva |
| SUSE | RPM · YaST |
| Debian | pura · .deb, dpkg, apt · Toy Story |
| Ubuntu/Mint/Kali | Debian · apt |
| Red Hat/Fedora | pura / Red Hat · RPM, yum/dnf |
| Gentoo | própria · Portage, compila |
| Arch/Manjaro | CRUX / Arch · Pacman, rolling |

🎙️ **Narração:**

> Slackware: veio do SLS, e é a mais antiga ainda viva.
>
> SUSE: usa RPM, e é famoso pelo YaST.
>
> Debian: pura. ponto deb, dpkg e apt. Versões com nomes do Toy Story.
>
> Ubuntu, Mint e Kali: vêm do Debian, e usam apt.
>
> Red Hat é pura, e o Fedora vem dela. Usam RPM, com yum ou dnf.
>
> Gentoo: própria. Usa Portage e compila tudo.
>
> Arch vem da CRUX, e o Manjaro vem do Arch. Pacman e rolling release.

---

## Fim da videoaula 3 `[13:21]`

**Próximo: Terminal**

Treine no fichário: a árvore de distros e o jogo dos gerenciadores de pacotes.

Bons estudos!

🎙️ **Narração:**

> Fim da videoaula 3. A próxima é sobre o terminal. Treine a árvore de distros e o jogo dos gerenciadores de pacotes. Bons estudos!
