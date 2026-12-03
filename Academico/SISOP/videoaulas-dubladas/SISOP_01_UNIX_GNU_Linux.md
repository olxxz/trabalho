# Videoaula 1: UNIX, GNU e Linux

Vídeo: `SISOP_01_UNIX_GNU_Linux.mp4` · Transcrição da narração, com o conteúdo de cada slide.

> Dica: os tempos `[mm:ss]` mostram onde cada slide começa no vídeo. As perguntas de prova estão marcadas com 📝.

_Sistemas Operacionais · Videoaula 1 de 6_ `[00:00]`

A história que explica por que o sistema se chama **GNU/Linux**.

Prova de história cobra três coisas: quem, quando e o quê.

🎙️ **Narração:**

> Oi! Esta é a videoaula 1 de Sistemas Operacionais: UNIX, GNU e Linux. É história, e prova de história cobra três coisas: quem fez, quando fez e o que fez. Fica de olho nisso.

### O roteiro de hoje `[00:14]`

- Bell Labs, **time sharing** e CTSS
- **MULTICS** → **UNIX**, Assembly → **C**, pipes e BSD
- **Stallman**, software livre, **GNU** e o kernel **Linux**
- Pausas com **perguntas de prova**: responda antes do tempo acabar

🎙️ **Narração:**

> O roteiro de hoje começa no Bell Labs, com a ideia de time sharing e o CTSS.
>
> Depois, o MULTICS vira UNIX, o UNIX sai do Assembly para o C, e aparecem os pipes e o BSD.
>
> Aí entram Stallman, o software livre, o projeto GNU e o kernel Linux.
>
> E no meio tem perguntas de prova. Quando aparecer uma, tente responder antes do tempo acabar.

---

## Parte 1: Antes do UNIX `[00:43]`

Quem são os personagens que vão criar o MULTICS e, depois, o UNIX.

🎙️ **Narração:**

> Parte 1: antes do UNIX. Vamos conhecer os personagens.

### Do telégrafo ao Bell Labs `[00:50]`

- **1840**, Telégrafo: Morse patenteia o telégrafo.
- **1876**, Telefone: Bell ganha a corrida do telefone.
- **1925**, Bell Labs: O Prêmio Volta (1880) financiou o Volta Lab, que vira o Bell Labs da AT&T.
- **1947**, Transistor: Inventado no Bell Labs por Bardeen, Brattain e Shockley.
- **1957**, FORTRAN: John Backus (IBM): a 1ª linguagem de alto nível, para o IBM 704.

🎙️ **Narração:**

> Em 1840, Morse patenteia o telégrafo.
>
> Em 1876, Graham Bell ganha a corrida do telefone.
>
> Com o dinheiro do Prêmio Volta, Bell monta o Volta Lab, que em 1925 vira o Bell Labs, da AT&T. Guarde esse nome: o UNIX nasce lá.
>
> Em 1947, o transistor é inventado no Bell Labs.
>
> E em 1957, John Backus, da IBM, cria o FORTRAN, a primeira linguagem de alto nível.

### IBM e General Electric `[01:28]`

- **IBM**: nasce dos cartões perfurados Hollerith. Série **700** com válvulas (anos 50), **7000** com transistores (anos 60).
- **GE**: era a maior usuária de mainframes IBM e resolveu fabricar os seus: a série **GE 600**.

🎙️ **Narração:**

> A IBM nasce dos cartões perfurados. A série 700 usava válvulas, e a 7000, transistores.
>
> A General Electric era a maior cliente de mainframes da IBM, e decidiu fabricar os próprios: a série GE 600.

### Por que isso importa? `[01:46]`

_Guarde a trinca_

Esses são os três atores do **MULTICS**:

o **MIT** (Projeto MAC), o **Bell Labs** (AT&T) e a **GE** (o hardware GE-645).

🎙️ **Narração:**

> Por que isso importa? Porque esses são os três atores do MULTICS: o MIT, com o Projeto MAC, o Bell Labs, da AT&T, e a GE, com o computador GE 645. MIT, Bell Labs e GE. Guarde a trinca.

---

## Parte 2: Time sharing e CTSS `[02:02]`

A ideia de dividir um computador grande entre muita gente ao mesmo tempo.

🎙️ **Narração:**

> Parte 2: time sharing e CTSS.

### O que é time sharing? `[02:08]`

_Explica como se eu tivesse 5 anos_

**Time sharing** = compartilhar um recurso computacional entre **vários usuários ao mesmo tempo** (multiprogramação e multitarefa).

Imagine um único professor corrigindo a prova de 30 alunos, um pouquinho de cada vez, tão rápido que cada aluno acha que tem o professor só para ele.

🎙️ **Narração:**

> Time sharing é dividir um computador entre vários usuários ao mesmo tempo. Pense num professor corrigindo a prova de 30 alunos, um pedacinho de cada vez, tão rápido que cada aluno acha que o professor é só dele.

### Quem teve a ideia `[02:24]`

- **1959**: **Christopher Strachey** imagina depurar um programa num teletipo enquanto outro roda, e passa a ideia a Licklider.
- No mesmo ano, **John McCarthy** escreve um memorando sobre time sharing no MIT.
- **J.C.R. Licklider**: chefe de programas da **ARPA** (1962), visão que levou à **ARPANet**. Dirigiu o Projeto MAC até 1971.

🎙️ **Narração:**

> Em 1959, Christopher Strachey imagina depurar um programa enquanto outro roda, e passa a ideia para Licklider.
>
> No mesmo ano, John McCarthy escreve um memorando sobre time sharing no MIT.
>
> E Licklider vira chefe de programas da ARPA em 1962. A visão dele levou à ARPANet, a avó da internet.

### CTSS e Projeto MAC · _cai na prova_ `[02:51]`

- **CTSS** (Compatible Time-Sharing System): **Fernando J. Corbató**, MIT, **1961**, num IBM 709.
- Foi o **1º uso de senhas** para proteger arquivos.
- Herdou o termo **daemon**.
- **Projeto MAC** (1962/63): proposto por Licklider; a DARPA doa **US$ 2 milhões**. Em 6 meses, 200 usuários no CTSS.

🎙️ **Narração:**

> Atenção, que isso cai na prova. O CTSS foi criado por Fernando Corbató, no MIT, em 1961, num IBM 709.
>
> Foi no CTSS que apareceram as senhas para proteger arquivos, pela primeira vez.
>
> E o termo daemon também vem daí.
>
> O Projeto MAC, proposto por Licklider, recebeu 2 milhões de dólares da DARPA. Em seis meses, o CTSS tinha 200 usuários.

### De onde vem "daemon"? `[03:23]`

**Daemon** é um programa que roda **em segundo plano**, esperando algo acontecer (por exemplo, um servidor aguardando conexões).

O nome vem do **demônio de Maxwell**, um ser imaginário de um experimento de termodinâmica. Por isso os sistemas derivados do BSD usam um diabinho como mascote.

🎙️ **Narração:**

> Daemon é um programa que roda em segundo plano, esperando alguma coisa acontecer, como um servidor esperando conexões. O nome vem do demônio de Maxwell, de um experimento de física. Por isso o mascote do BSD é um diabinho.

### 📝 Pergunta de prova `[03:39]`

**Pergunta:** O primeiro uso de senhas para proteger o acesso a arquivos aconteceu no:

- A) UNIX, de Ken Thompson
- B) CTSS, de Fernando Corbató  ✅
- C) MULTICS, da GE
- D) Minix, de Tanenbaum

**Resposta: B.** **CTSS**, MIT, 1961, num IBM 709. O mesmo sistema que herdou o termo daemon.

🎙️ **Narração:**

> Pergunta: o primeiro uso de senhas para proteger arquivos aconteceu em qual sistema? Pense um pouco.
>
> Resposta: CTSS, de Fernando Corbató, no MIT, em 1961. O UNIX e o MULTICS vieram depois, e o Minix é de 1986.

---

## Parte 3: Do MULTICS ao UNIX `[04:05]`

Um projeto gigante que não decolou, e um projeto pessoal que mudou tudo.

🎙️ **Narração:**

> Parte 3: do MULTICS ao UNIX. Um projeto gigante que não decolou, e um projeto pessoal que mudou tudo.

### MULTICS `[04:14]`

- **MULTICS** = MULTiplexed Information & Computing Service.
- Parceria: **Projeto MAC (MIT) + Bell Labs + GE**. O Bell Labs comprou um **GE-645** em 1965.
- Foi comercializado em 1969 (GE, Ford, US Air Force) e só foi cancelado em **1985**.

🎙️ **Narração:**

> MULTICS quer dizer Multiplexed Information and Computing Service.
>
> Era a parceria da trinca: Projeto MAC do MIT, Bell Labs e GE. O Bell Labs comprou um GE 645 em 1965.
>
> O MULTICS chegou a ser vendido em 1969, e só foi cancelado em 1985.

### Nasce o UNIX `[04:40]`

- **Ken Thompson** (Bell Labs) escreve o jogo **Space Travel** (1969).
- Thompson e **Dennis Ritchie** fazem um projeto pessoal: o **UNICS**, um trocadilho, um "MULTICS modesto".
- **1970**: o nome vira **UNIX**. Escrito primeiro em **Assembly**.
- Blocos do UNIX: sistema operacional, editor de texto, shell e compilação. Trouxe as ideias de **filesystem** e de **kernel**.

🎙️ **Narração:**

> Ken Thompson, do Bell Labs, escreve um jogo chamado Space Travel, em 1969.
>
> Thompson e Dennis Ritchie fazem um projeto pessoal: o UNICS, um trocadilho, tipo um MULTICS modesto.
>
> Em 1970, o nome vira UNIX. E atenção: ele foi escrito primeiro em Assembly.
>
> O UNIX trouxe as ideias de sistema de arquivos e de kernel, que a gente usa até hoje.

### Do Assembly ao C · _cai na prova_ `[05:11]`

| Quando | O que aconteceu |
|---|---|
| 1971 | Thompson tenta levar o UNIX para alto nível, primeiro com **Fortran**. |
| depois | Thompson cria a linguagem **B**, uma simplificação do **BCPL**. |
| 1971 | Primeira versão do UNIX em B. Problema: **lentidão**. |
| depois | **Ritchie** melhora o B → **NB** (New B) → nasce o **C**. |
| 1973 | Os dois **reescrevem todo o UNIX em C**. Isso o torna **portável**. |

🎙️ **Narração:**

> Essa tabela cai na prova. Em 1971, Thompson tenta passar o UNIX para alto nível, primeiro com Fortran.
>
> Depois, Thompson cria a linguagem B, uma simplificação do BCPL.
>
> Sai uma versão do UNIX em B, mas ficou lenta.
>
> Então Ritchie melhora o B, faz o New B, e daí nasce o C.
>
> Em 1973, os dois reescrevem o UNIX inteiro em C. E isso deixa o UNIX portável: dá para levar para outras máquinas.

### Pegadinha `[05:49]`

Quem criou o **B** foi **Thompson**. Quem criou o **C** foi **Ritchie**.

E o UNIX nasceu em **Assembly**, não em C.

🎙️ **Narração:**

> Pegadinha clássica: quem criou o B foi o Thompson. Quem criou o C foi o Ritchie. E o UNIX nasceu em Assembly, não em C.

### 📝 Pergunta de prova `[05:58]`

**Pergunta:** Em que linguagem o UNIX foi escrito originalmente, em 1970?

- A) C
- B) Assembly  ✅
- C) B
- D) Fortran

**Resposta: B.** Primeiro em **Assembly**. Depois houve tentativas com Fortran e B, e em **1973** veio a reescrita em C.

🎙️ **Narração:**

> Pergunta: em que linguagem o UNIX foi escrito originalmente, em 1970? Pense um pouco.
>
> Resposta: Assembly. Fortran e B foram tentativas depois, e o C só veio na reescrita de 1973.

---

## Parte 4: Filosofia UNIX e BSD `[06:20]`

Programas pequenos que fazem uma coisa bem feita, ligados por pipes.

🎙️ **Narração:**

> Parte 4: a filosofia UNIX e o BSD. Programas pequenos, que fazem uma coisa bem feita, ligados por pipes.

### A filosofia UNIX `[06:30]`

- Código **simples, compacto, claro e modular**, fácil de manter por quem não o criou.
- Favorece a **composição** de peças pequenas em vez de um programa monolítico.
- Os **microsserviços** são a filosofia UNIX aplicada à Internet.

🎙️ **Narração:**

> A filosofia UNIX é código simples, compacto, claro e modular, fácil de manter até por quem não o escreveu.
>
> Em vez de um programa gigante, você junta várias peças pequenas.
>
> Os microsserviços de hoje são essa mesma filosofia, aplicada à internet.

### A filosofia em um comando `[06:51]`

```
$ cat /etc/passwd | cut -d: -f1 | sort | head -3
_apt
backup
bin
```
`cat` lê, `cut` recorta, `sort` ordena, `head` limita. O `|` (pipe) liga as peças. Você vai usar isso no tópico 6.

🎙️ **Narração:**

> Olha a filosofia num comando só. cat lê o arquivo barra etc barra passwd, cut recorta o primeiro campo, sort ordena, e head mostra só os três primeiros.
>
> Cada programa faz uma coisa. O pipe, aquela barra em pé, liga a saída de um na entrada do outro. Você vai usar muito isso no tópico 6.

### Pipes e BSD `[07:22]`

- **Douglas McIlroy**: pioneiro do software em componentes. A grande ideia dele: os **pipes**. Thompson implementou "tudo em uma noite".
- **1975**: Thompson ensina o UNIX versão 6 em **Berkeley**. Nasce o **BSD** (Berkeley Software Distribution), o "UNIX acadêmico".
- Depois da versão 6, vieram versões **fechadas**, vendidas por Sun, HP, IBM, Microsoft e outras.

🎙️ **Narração:**

> A ideia dos pipes é de Douglas McIlroy. E Thompson implementou tudo em uma noite.
>
> Em 1975, Thompson ensina o UNIX versão 6 em Berkeley. Daí nasce o BSD, Berkeley Software Distribution, o UNIX acadêmico.
>
> Depois da versão 6, o UNIX fica fechado, vendido por Sun, HP, IBM, Microsoft e outras.

### 📝 Pergunta de prova `[07:51]`

**Pergunta:** A ideia dos pipes no UNIX é atribuída a:

- A) Linus Torvalds
- B) Dennis Ritchie
- C) Douglas McIlroy  ✅
- D) Brian Fox

**Resposta: C.** **Douglas McIlroy** teve a ideia; Thompson implementou "tudo em uma noite".

🎙️ **Narração:**

> Pergunta: a ideia dos pipes no UNIX é atribuída a quem? Pense um pouco.
>
> Resposta: Douglas McIlroy. Thompson só implementou. Ritchie criou o C, Linus o kernel Linux, e Brian Fox é do bash.

---

## Parte 5: Stallman e o software livre `[08:12]`

Uma impressora, um código negado e o começo de um movimento.

🎙️ **Narração:**

> Parte 5: Stallman e o software livre. Tudo começa com uma impressora.

### A linha do tempo de Stallman `[08:19]`

- **1971**, MIT: Stallman trabalha no laboratório de IA do MIT, no ITS.
- **1980**, A impressora: A Xerox nega o código do driver a Stallman e ao MIT.
- **1983**, Projeto GNU: Stallman anuncia o GNU: um sistema operacional livre.
- **1984**, Sai do MIT: Para o MIT não interferir no sistema livre. Lança o GNU Emacs.
- **1985**, FSF: Free Software Foundation, para arrecadar fundos.
- **1986**, GDB: O GNU Debugger.
- **1989**, GPL: A licença que diz se um software é livre.

🎙️ **Narração:**

> Em 1971, Richard Stallman trabalha no laboratório de inteligência artificial do MIT.
>
> Em 1980, a Xerox se recusa a dar o código do driver da impressora. Stallman fica revoltado.
>
> Em 1983, ele anuncia o projeto GNU: um sistema operacional inteiro, livre.
>
> Em 1984, sai do MIT para que o MIT não interfira no projeto, e lança o GNU Emacs.
>
> Em 1985, cria a Free Software Foundation, a FSF, para arrecadar dinheiro.
>
> Em 1986, sai o GDB, o depurador do GNU.
>
> E em 1989, a GPL, a licença que define se um software é livre. GNU 83, FSF 85, GPL 89.

### As 4 liberdades · _cai na prova_ `[09:21]`

- **Executar** (`1`): o programa, seja qual for o propósito.
- **Modificar** (`2`): o programa, com acesso ao código-fonte.
- **Redistribuir** (`3`): cópias, de graça ou cobrando.
- **Distribuir versões novas** (`4`): para beneficiar a comunidade.

🎙️ **Narração:**

> As quatro liberdades caem na prova. Primeira: executar o programa, para qualquer propósito.
>
> Segunda: modificar o programa. Para isso você precisa do código-fonte.
>
> Terceira: redistribuir cópias, de graça ou cobrando.
>
> Quarta: distribuir as suas versões modificadas, para ajudar a comunidade.

### Software livre × freeware `[09:47]`

**Software livre**
- "Free" = **livre**, não grátis
- Vem com o **código-fonte**
- Pode ser alterado
- Pode ser redistribuído (até vendido)

**Freeware**
- É **grátis**
- **Sem** código-fonte
- Não pode ser alterado
- Só pode ser usado


🎙️ **Narração:**

> Software livre: o free do inglês quer dizer livre, não grátis.
>
> Ele vem com o código-fonte.
>
> Pode ser alterado.
>
> E pode ser redistribuído, até vendido.
>
> Já o freeware é só grátis.
>
> Não vem com código-fonte.
>
> Não pode ser alterado.
>
> Você só pode usar.

### Num exemplo `[10:18]`

Um **freeware** é como amostra grátis de perfume: você leva de graça, mas não sabe a fórmula.

Um **software livre** é como uma receita de família compartilhada: dá para cozinhar, mudar o tempero, dar para os amigos e até vender o bolo, e quem recebe também ganha a receita.

🎙️ **Narração:**

> Num exemplo: freeware é amostra grátis de perfume. Você leva de graça, mas não sabe a fórmula. Software livre é receita de família: dá para cozinhar, mudar o tempero, passar para os amigos e até vender o bolo.

### Tipos de licença `[10:33]`

| Sigla | O que é |
|---|---|
| EULA | End-User License Agreement: contrato de licença do software **proprietário**. |
| GPL | General Public License: de Stallman, **1989**, na FSF. Diz se um software é livre. |
| CDDL | Código aberto, baseada na Mozilla Public License. |
| BSD | Código aberto, usada primeiro nos sistemas BSD. |

🎙️ **Narração:**

> EULA é o contrato de licença do software proprietário, aquele que todo mundo aceita sem ler.
>
> GPL é a General Public License, de Stallman, de 1989. É ela que diz se um software é livre.
>
> CDDL é uma licença de código aberto, baseada na da Mozilla.
>
> E a licença BSD também é de código aberto, usada primeiro nos sistemas BSD.

### Os 10 critérios do Open Source `[11:03]`

- Redistribuição livre (vender ou dar)
- Código-fonte incluído
- Trabalhos derivados permitidos
- Integridade do código do autor
- Não discriminar pessoas ou grupos
- Não discriminar áreas de uso
- Distribuição da licença sem renovar
- Licença não específica de um produto
- Não restringe outro software
- Neutra em tecnologia

🎙️ **Narração:**

> Esses são os dez critérios do Open Source. Os mais cobrados: redistribuição livre, código-fonte incluído e trabalhos derivados permitidos. E a licença não pode discriminar pessoas nem áreas de uso.

### 📝 Pergunta de prova `[11:19]`

**Pergunta:** Qual destas NÃO é uma das 4 liberdades do software livre?

- A) Executar o programa
- B) Usar o software sem nunca pagar  ✅
- C) Modificar o programa
- D) Redistribuir cópias

**Resposta: B.** "Free" é **livre**, não grátis: pode-se até cobrar pela redistribuição.

🎙️ **Narração:**

> Pergunta: qual destas não é uma das quatro liberdades do software livre? Pense um pouco.
>
> Resposta: usar sem nunca pagar. Free é livre, não grátis. Dá até para cobrar pela redistribuição. Executar, modificar e redistribuir são liberdades de verdade.

---

## Parte 6: O Projeto GNU `[11:45]`

Um sistema operacional livre inteiro, peça por peça. Só faltou uma.

🎙️ **Narração:**

> Parte 6: o projeto GNU. Um sistema operacional livre, peça por peça. Só faltou uma.

### GNU `[11:53]`

- **GNU** = "GNU's Not Unix": um **acrônimo recursivo**. Também é um mamífero africano.
- Stallman pediu a **Tanenbaum** para usar o compilador dele: "a universidade é free, o compilador não". Revoltado, criou o **gcc**.
- Também do GNU: o editor **Emacs** (1984) e o depurador **GDB** (1986).
- **FSF** (1985): arrecadava fundos, por muito tempo vendendo CD-ROMs.
- Faltava o **kernel**: o **Hurd** foi lançado, mas não ficou pronto.

🎙️ **Narração:**

> GNU quer dizer GNU is Not Unix. É um acrônimo recursivo: a sigla aparece dentro dela mesma. E também é um bicho africano.
>
> Stallman pediu a Tanenbaum para usar o compilador dele. Ouviu que a universidade era livre, mas o compilador não. Revoltado, criou o gcc.
>
> Também são do GNU o editor Emacs, de 1984, e o depurador GDB, de 1986.
>
> A FSF, de 1985, arrecadava dinheiro, por muito tempo vendendo CDs.
>
> Mas faltava o kernel. O kernel do GNU, o Hurd, foi lançado mas nunca ficou pronto.

### 📝 Pergunta de prova `[12:40]`

**Pergunta:** O kernel oficial do projeto GNU, que não ficou pronto, se chama:

- A) Minix
- B) Hurd  ✅
- C) Mach
- D) Tux

**Resposta: B.** A FSF começou pelos aplicativos e não terminou o kernel: o **Hurd**.

🎙️ **Narração:**

> Pergunta: o kernel oficial do projeto GNU, que não ficou pronto, se chama? Pense um pouco.
>
> Resposta: Hurd. Minix é do Tanenbaum, e Tux é o pinguim mascote do Linux.

---

## Parte 7: Minix, POSIX e Linux `[13:00]`

O pedaço que faltava veio de um estudante finlandês.

🎙️ **Narração:**

> Parte 7: Minix, POSIX e Linux. A peça que faltava veio de um estudante da Finlândia.

### Do código fechado ao Linux `[13:07]`

- **1976**, Versão 6: Até aqui o código do UNIX era estudado nas universidades.
- **1978**, Versão VII: Passa a proibir o estudo do UNIX.
- **1986**, Minix: Andrew Tanenbaum cria um "mini-UNIX" em C para os alunos.
- **1988**, POSIX: Norma do IEEE: como um SO deve se comportar para ser um UNIX.
- **1991**, Linux: Linus Torvalds anuncia o kernel no comp.os.minix.

🎙️ **Narração:**

> Até a versão 6, de 1976, o código do UNIX era estudado nas universidades.
>
> Em 1978, a versão 7 proíbe o estudo do código.
>
> Então, em 1986, Andrew Tanenbaum cria o Minix, um mini UNIX em C, para os alunos.
>
> Em 1988, sai o POSIX, uma norma do IEEE que diz como um sistema tem que se comportar para ser um UNIX.
>
> E em 1991, Linus Torvalds anuncia o kernel Linux.

### Linus e o kernel · _cai na prova_ `[13:47]`

- **Linus Torvalds**, 21 anos, Universidade de Helsinque.
- Anunciou o kernel no newsgroup `comp.os.minix`. Aniversário comemorado em **5 de outubro**.
- O nome que ele pensou primeiro: **Freix** (Free Unix).
- A FSF começou pelos aplicativos e não terminou o kernel; Linus começou pelo kernel e não fez os aplicativos. Juntos: **GNU/Linux**.

🎙️ **Narração:**

> Isso cai na prova. Linus Torvalds tinha 21 anos e estudava na Universidade de Helsinque.
>
> Ele anunciou o kernel no grupo de discussão comp ponto os ponto minix. O aniversário do Linux é comemorado em 5 de outubro.
>
> O primeiro nome que ele pensou foi Freix, de Free Unix.
>
> A FSF começou pelos aplicativos e não terminou o kernel. Linus começou pelo kernel e não fez os aplicativos. Junta os dois: GNU barra Linux.

### De quem é o código? · _cai na prova_ `[14:22]`

- componentes GNU: 28%
- kernel Linux: 3%
- outros projetos: 69%

**Linux é só o kernel.** Se fosse escolher o nome pela quantidade de código, seria GNU!

🎙️ **Narração:**

> De quem é o código de uma distribuição? Uns 28 por cento são componentes do GNU.
>
> O kernel Linux é só uns 3 por cento.
>
> E o resto, 69 por cento, vem de outros projetos.
>
> Resumo: Linux é só o kernel. Se o nome fosse pela quantidade de código, o sistema se chamaria GNU.

### O mascote `[14:48]`

- **Tux** = Torvalds + UniX.
- Linus pediu um pinguim "um pouco gordo".
- **Larry Ewing** desenhou no **GIMP** (GNU Image Manipulation Program).

🎙️ **Narração:**

> O mascote é o Tux: de Torvalds e UniX.
>
> Linus pediu um pinguim um pouco gordo.
>
> E quem desenhou foi Larry Ewing, no GIMP, um programa do projeto GNU.

### 📝 Pergunta de prova `[15:03]`

**Pergunta:** Linus Torvalds anunciou o kernel Linux, em 1991, no newsgroup:

- A) alt.linux
- B) comp.os.minix  ✅
- C) comp.unix.gnu
- D) sci.computers

**Resposta: B.** `comp.os.minix`. Aniversário: **5 de outubro**.

🎙️ **Narração:**

> Pergunta: em 1991, Linus anunciou o kernel Linux em qual grupo de discussão? Pense um pouco.
>
> Resposta: comp ponto os ponto minix. Faz sentido: ele usava o Minix. E o aniversário é 5 de outubro.

---

## Parte 8: Distribuições e instituições `[15:26]`

Kernel + compiladores + aplicativos = distribuição.

🎙️ **Narração:**

> Parte 8: distribuições e instituições. Kernel mais compiladores mais aplicativos é igual a uma distribuição.

### As primeiras distros `[15:35]`

- Existem mais de **350** distribuições.
- **MCC Interim Linux** (Manchester, 1992, sem interface gráfica), **SLS** (que deu origem ao **Slackware**) e **TAMU**.
- Debian e Red Hat são distros **puras**; o Fedora Core é baseado na Red Hat.

🎙️ **Narração:**

> Hoje existem mais de 350 distribuições.
>
> As primeiras foram a MCC Interim Linux, de Manchester, em 1992, sem interface gráfica, a SLS, que deu origem ao Slackware, e a TAMU.
>
> Debian e Red Hat são distribuições puras. O Fedora é baseado na Red Hat.

### Instituições `[16:01]`

- **Linux International** (1995, EUA), presidida por Jon "maddog" Hall.
- **Linux Foundation** (2000): mantém o **kernel**.
- Projetos da Linux Foundation: **LSB** (portabilidade) e **FHS** (hierarquia de diretórios).
- Mais de **90%** dos SOs atuais foram influenciados pelo UNIX: portabilidade, multitarefa e multiusuário.

🎙️ **Narração:**

> A Linux International é de 1995, nos Estados Unidos, presidida por Jon maddog Hall.
>
> A Linux Foundation, de 2000, mantém o kernel.
>
> Dois projetos dela: o LSB, que cuida da portabilidade, e o FHS, que padroniza a hierarquia de diretórios.
>
> E mais de 90 por cento dos sistemas de hoje foram influenciados pelo UNIX: portabilidade, multitarefa e multiusuário.

### Os "pais" do GNU/Linux `[16:33]`

- **Ken e Dennis**: Thompson e Ritchie criaram o **UNIX**, a base de tudo.
- **Richard**: Stallman e a FSF fizeram os aplicativos no projeto **GNU**.
- **Linus**: Torvalds criou o **kernel Linux**.

🎙️ **Narração:**

> Os pais do GNU barra Linux: Ken Thompson e Dennis Ritchie criaram o UNIX, a base de tudo.
>
> Richard Stallman e a FSF fizeram os aplicativos, no projeto GNU.
>
> E Linus Torvalds criou o kernel Linux.

### 📝 Pergunta de prova `[16:53]`

**Pergunta:** O FHS, projeto da Linux Foundation, padroniza:

- A) O formato dos pacotes
- B) A hierarquia de diretórios  ✅
- C) A licença dos programas
- D) Os atalhos do terminal

**Resposta: B.** **FHS** = Filesystem Hierarchy Standard. O **LSB** cuida da portabilidade.

🎙️ **Narração:**

> Pergunta: o FHS, projeto da Linux Foundation, padroniza o quê? Pense um pouco.
>
> Resposta: a hierarquia de diretórios. FHS é Filesystem Hierarchy Standard. Quem cuida da portabilidade é o LSB.

---

## Parte 9: Resumão `[17:15]`

Se só der tempo de lembrar uma coisa de cada parte, que seja isto.

🎙️ **Narração:**

> Resumão. Se só der para lembrar uma coisa de cada parte, que seja isto.

### Para levar para a prova `[17:22]`

- **CTSS** (Corbató, 1961): 1ª senha, termo daemon
- **MULTICS** = MIT (Projeto MAC) + Bell Labs + GE
- **UNIX** 1970 em Assembly; reescrito em **C** em 1973 → portabilidade
- **B** é do Thompson; **C** é do Ritchie; **pipes** são do McIlroy
- GNU 1983 · FSF 1985 · **GPL 1989** · kernel GNU = **Hurd**
- 4 liberdades: executar, modificar, redistribuir, distribuir versões novas
- Minix 1986 · POSIX 1988 · **Linux 1991**, comp.os.minix
- GNU ≈ 28% do código, kernel ≈ 3% → **GNU/Linux**

🎙️ **Narração:**

> CTSS, de Corbató, 1961: primeira senha e o termo daemon.
>
> MULTICS: MIT com o Projeto MAC, Bell Labs e GE.
>
> UNIX em 1970, em Assembly. Reescrito em C em 1973, e por isso ficou portável.
>
> B é do Thompson, C é do Ritchie, pipes são do McIlroy.
>
> GNU 1983, FSF 1985, GPL 1989. E o kernel do GNU é o Hurd.
>
> As quatro liberdades: executar, modificar, redistribuir e distribuir versões novas.
>
> Minix 1986, POSIX 1988, Linux 1991, anunciado no comp ponto os ponto minix.
>
> GNU tem uns 28 por cento do código e o kernel uns 3 por cento. Por isso, GNU barra Linux.

---

## Fim da videoaula 1 `[18:30]`

**Próximo: Apple × Microsoft**

Agora treine no fichário: a linha do tempo em modo treino e as questões do tópico 1.

Bons estudos!

🎙️ **Narração:**

> Fim da videoaula 1. A próxima é Apple contra Microsoft. Agora treine a linha do tempo e as questões do tópico 1. Bons estudos!
