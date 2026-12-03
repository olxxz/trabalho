# Videoaula 6: Comandos

Vídeo: `SISOP_06_Comandos.mp4` · Transcrição da narração, com o conteúdo de cada slide.

> Dica: os tempos `[mm:ss]` mostram onde cada slide começa no vídeo. As perguntas de prova estão marcadas com 📝.

_Sistemas Operacionais · Videoaula 6 de 6_ `[00:00]`

Arquivos, variáveis, cron, tar, globbing, find, grep, os filtros que parecem SQL e como ligar tudo.

O tópico com mais coisa para decorar. Pause sempre que precisar.

🎙️ **Narração:**

> Videoaula 6, a última: comandos. Arquivos, variáveis, cron, tar, globbing, find, grep, os filtros que parecem SQL, e como ligar tudo. É o tópico com mais coisa para decorar. Pause sempre que precisar.

---

## Parte 1: which, file e $( ) `[00:15]`

Onde está o comando, e que tipo de arquivo ele é.

🎙️ **Narração:**

> Parte 1: which, file e cifrão parênteses. Onde está o comando, e que tipo de arquivo ele é.

### which e file `[00:23]`

- `which cmd`: mostra o **caminho completo** de um comando (aceita vários).
- `file arq`: identifica o **tipo** do arquivo. `-b` tira o nome; `--mime-type` mostra o MIME (**tipo/subtipo**).
- **Command substitution** `$(cmd)`: a **saída** de um comando vira **argumento** de outro. Surgiu no Bourne shell em 1979.

🎙️ **Narração:**

> which mostra o caminho completo de um comando. E aceita vários de uma vez.
>
> file identifica o tipo do arquivo. traço b tira o nome do arquivo da resposta, e traço traço mime-type mostra o tipo MIME, no formato tipo barra subtipo.
>
> E o command substitution, cifrão abre parênteses: a saída de um comando vira argumento de outro. Isso surgiu no Bourne shell, em 1979.

### Na prática `[00:53]`

```
$ which su adduser
/usr/bin/su
/usr/sbin/adduser
$ file --mime-type $(which su adduser)
/usr/bin/su:        application/x-sharedlib
/usr/sbin/adduser:  text/x-perl
```
O shell roda primeiro o que está dentro de `$( )` e cola o resultado no lugar.

🎙️ **Narração:**

> Na prática: which su adduser mostra os dois caminhos. Depois, file traço traço mime-type com cifrão parênteses which su adduser.
>
> O shell roda primeiro o que está dentro do cifrão parênteses, e cola o resultado no lugar. Então o file recebe os dois caminhos e diz o tipo de cada um.

---

## Parte 2: ls e man `[01:28]`

Chaves podem ser fundidas e vir em qualquer ordem.

🎙️ **Narração:**

> Parte 2: ls e man. As chaves podem ser juntadas e vir em qualquer ordem.

### As chaves do ls · _cai na prova_ `[01:35]`

| Chave | Faz |
|---|---|
| -l · -h | Detalhes · tamanhos legíveis (K, M, G) |
| -a | Todos, inclusive os **ocultos** (que começam com ponto) |
| -S · -t | Ordena por tamanho · por data |
| -u | Mostra a data do último **acesso** (o atime do tópico 9) |
| -r · -R | **Inverte** a ordem · **recursivo** |

`ls -lh` = `ls -hl` = `ls -l -h`: a ordem das chaves não muda o resultado.

🎙️ **Narração:**

> As chaves do ls caem na prova. traço l mostra detalhes. traço h deixa os tamanhos legíveis, em K, M e G.
>
> traço a mostra todos, inclusive os arquivos ocultos, que começam com ponto.
>
> traço S maiúsculo ordena por tamanho. traço t ordena por data.
>
> traço u mostra a data do último acesso. É o atime, do tópico 9.
>
> traço r minúsculo inverte a ordem. traço R maiúsculo é recursivo.
>
> E ls traço lh é o mesmo que ls traço hl, ou ls traço l traço h. A ordem das chaves não muda nada.

### Pegadinha `[02:21]`

`-r` minúsculo **inverte** a ordem. `-R` maiúsculo é **recursivo**.

🎙️ **Narração:**

> Pegadinha: traço r minúsculo inverte a ordem. traço R maiúsculo é recursivo, entra nas subpastas.

### man `[02:30]`

- `man comando`: o manual on-line.
- `/expressão` busca · n próxima · Shift+n anterior · q sai.

🎙️ **Narração:**

> man e o nome do comando abre o manual.
>
> Dentro dele, barra e uma palavra busca. n vai para a próxima, shift n para a anterior, e q sai.

---

## Parte 3: Barra invertida e variáveis `[02:42]`

Ambiente passa para os filhos; shell não.

🎙️ **Narração:**

> Parte 3: barra invertida e variáveis. Variável de ambiente passa para os filhos. Variável de shell, não.

### As duas funções da \ · _cai na prova_ `[02:51]`

- A barra comum `/` separa diretórios.
- A barra invertida `\` só faz duas coisas: **continuar o comando na próxima linha**…
- …e **proteger um caractere especial**, como em `\$`.

🎙️ **Narração:**

> Isso cai na prova. A barra comum separa diretórios.
>
> A barra invertida só faz duas coisas. Primeira: continuar o comando na linha de baixo.
>
> Segunda: proteger um caractere especial, como o cifrão.

### Vendo a \ funcionar `[03:09]`

```
$ echo $OLDPWD
/usr
$ echo \$OLDPWD
$OLDPWD
# a barra protegeu o $: saiu o texto literal
```

🎙️ **Narração:**

> Veja: echo cifrão OLDPWD mostra o valor da variável, barra usr. Mas echo barra invertida cifrão OLDPWD mostra o texto cifrão OLDPWD, literal. A barra protegeu o cifrão.

### Variáveis de ambiente × de shell `[03:31]`

**Ambiente**
- Valem no shell atual **e nos filhos**
- Cria: `export VAR=valor`
- Lista: `printenv`
- Ex.: HOME, USER, **PATH**

**Shell**
- Só no shell atual
- Cria: `VAR=valor` (sem export)
- Lista: `set`
- Apaga (as duas): `unset VAR`


**PATH**: os diretórios onde o shell procura executáveis, separados por `:`.

🎙️ **Narração:**

> Variáveis de ambiente valem no shell atual e nos processos filhos.
>
> Você cria com export, nome igual valor.
>
> Lista com printenv.
>
> Exemplos: HOME, USER e PATH.
>
> Variáveis de shell valem só no shell atual.
>
> Você cria só com nome igual valor, sem export.
>
> Lista com set.
>
> E para apagar qualquer uma das duas, unset.
>
> O PATH é a lista de pastas onde o shell procura os programas, separadas por dois-pontos.

### 📝 Pergunta de prova `[04:13]`

**Pergunta:** Variáveis de ambiente, diferente das de shell:

- A) Só existem no shell atual
- B) São passadas para os processos filhos  ✅
- C) São permanentes
- D) Não podem ser apagadas

**Resposta: B.** `export` cria, e os **filhos herdam**.

🎙️ **Narração:**

> Pergunta: o que as variáveis de ambiente têm de diferente das de shell? Pense um pouco.
>
> Resposta: elas são passadas para os processos filhos. Quem só existe no shell atual é a de shell. E nenhuma das duas é permanente, as duas podem ser apagadas com unset.

---

## Parte 4: crontab `[04:38]`

Agendar tarefas.

🎙️ **Narração:**

> Parte 4: crontab, para agendar tarefas.

### Os 5 campos da crontab · _cai na prova_ `[04:43]`

- **minuto** (`1`): 0–59
- **hora** (`2`): 0–23
- **dia do mês** (`3`): 1–31
- **mês** (`4`): 1–12
- **dia da semana** (`5`): 0–6

Depois vem o comando. `*` = qualquer valor · `*/5` = a cada 5.

🎙️ **Narração:**

> Os cinco campos da crontab caem na prova. Primeiro: o minuto, de 0 a 59.
>
> Segundo: a hora, de 0 a 23.
>
> Terceiro: o dia do mês, de 1 a 31.
>
> Quarto: o mês, de 1 a 12.
>
> Quinto: o dia da semana, de 0 a 6.
>
> Depois vem o comando. Asterisco quer dizer qualquer valor. Asterisco barra 5 quer dizer a cada 5.

### Lendo uma crontab `[05:18]`

| Linha | Roda |
|---|---|
| \* \* \* \* \* cmd | A cada minuto |
| \*/5 \* \* \* \* cmd | A cada 5 minutos |
| 30 18 \* \* \* cmd | Todo dia às 18:30 |
| 0 7 \* \* 1-5 cmd | De segunda a sexta, às 7h |

`crontab -e` edita · `-l` lista · `-r` remove **todas**.

🎙️ **Narração:**

> Cinco asteriscos: roda a cada minuto.
>
> Asterisco barra 5 no primeiro campo: a cada 5 minutos.
>
> 30, 18, e o resto asterisco: todo dia às 18 e 30.
>
> 0, 7, asterisco, asterisco, 1 traço 5: de segunda a sexta, às 7 da manhã.
>
> crontab traço e edita, traço l lista, e traço r remove todas as tarefas. Cuidado com esse.

### 📝 Pergunta de prova `[05:51]`

**Pergunta:** Na crontab, "\*/5 \* \* \* \* bash backup.sh" roda:

- A) Às 5 horas
- B) A cada 5 minutos  ✅
- C) No dia 5 de cada mês
- D) 5 vezes por dia

**Resposta: B.** O 1º campo é o **minuto**: `*/5` = a cada 5 minutos.

🎙️ **Narração:**

> Pergunta: na crontab, asterisco barra 5 e mais quatro asteriscos, bash backup ponto sh, roda quando? Pense um pouco.
>
> Resposta: a cada 5 minutos. O primeiro campo é o minuto. Para ser às 5 horas, o 5 teria que estar no segundo campo.

---

## Parte 5: Arquivos e diretórios `[06:15]`

cat, alias, mkdir, cp, mv e rm.

🎙️ **Narração:**

> Parte 5: arquivos e diretórios. cat, alias, mkdir, cp, mv e rm.

### cat, alias, mkdir, rm `[06:24]`

- `cat -n` numera as linhas · `-s` não repete linhas em branco.
- `alias cat="batcat"` vale **só na sessão**. Permanente: no `~/.bashrc` ou `~/.zshrc`.
- `mkdir -p avo/pai/neto`: `-p` cria os intermediários que não existem.
- `rm -r` remove diretórios · `-i` pergunta · `-f` não pergunta. cp e mv **sobrescrevem** o destino.

🎙️ **Narração:**

> cat traço n numera as linhas. cat traço s não repete linhas em branco.
>
> Um alias, como alias cat igual batcat, vale só na sessão atual. Para ficar permanente, coloque no ponto bashrc ou no ponto zshrc, na sua home.
>
> mkdir traço p avô barra pai barra neto: o traço p cria as pastas do meio que ainda não existem.
>
> rm traço r remove diretórios, traço i pergunta antes, traço f não pergunta. E cuidado: cp e mv sobrescrevem o destino sem avisar.

### O "se existe" do cp e do mv · _cai na prova_ `[07:01]`

| Comando | Resultado |
|---|---|
| cp -r dir dir2 | dir2 **não existe**: cria a cópia dir2. |
| cp -r dir dir2 | dir2 **já existe**: copia dir para **dentro** de dir2. |
| mv file file2 | **Renomeia** no mesmo diretório. |
| mv dir dir2 | Não existe: renomeia. Existe: move para dentro. |

🎙️ **Narração:**

> Essa tabela cai na prova. cp traço r dir dir2, quando dir2 não existe: cria a cópia com o nome dir2.
>
> O mesmo comando, quando dir2 já existe: copia dir para dentro de dir2.
>
> mv file file2, no mesmo diretório: só renomeia.
>
> E mv dir dir2: se dir2 não existe, renomeia. Se existe, move para dentro.

### 📝 Pergunta de prova `[07:31]`

**Pergunta:** cp -r dir dir2, quando dir2 JÁ existe:

- A) Sobrescreve dir2 com o conteúdo de dir
- B) Copia dir para dentro de dir2  ✅
- C) Dá erro
- D) Renomeia dir para dir2

**Resposta: B.** Se dir2 existe, a cópia vai para **dentro** dele.

🎙️ **Narração:**

> Pergunta: cp traço r dir dir2, quando dir2 já existe. O que acontece? Pense um pouco.
>
> Resposta: copia dir para dentro de dir2. Não sobrescreve, não dá erro e não renomeia.

---

## Parte 6: tar `[07:51]`

Empacotar não é compactar.

🎙️ **Narração:**

> Parte 6: tar. Empacotar não é compactar.

### Empacotar × compactar `[07:57]`

**Empacotar**
- Junta vários arquivos **em um**
- `tar` (tape archiving)

**Compactar**
- **Reduz** o espaço ocupado
- Com `z`, o tar usa o gzip


🎙️ **Narração:**

> Empacotar é juntar vários arquivos em um só.
>
> Quem faz isso é o tar, de tape archiving.
>
> Compactar é diminuir o espaço que o arquivo ocupa.
>
> Com a letra z, o tar usa o gzip para compactar.

### As letras do tar · _cai na prova_ `[08:15]`

- **criar** (`c`): Cria o pacote
- **listar** (`t`): Mostra o conteúdo
- **extrair** (`x`): Tira os arquivos
- **gzip** (`z`): Compacta / descompacta
- **verbose** (`v`): Mostra mensagens
- **file** (`f`): Define o nome do arquivo

`-C /caminho` extrai em outro diretório.

🎙️ **Narração:**

> As letras do tar caem na prova. c cria o pacote.
>
> t lista o conteúdo.
>
> x extrai os arquivos.
>
> z compacta ou descompacta com gzip.
>
> v mostra as mensagens. É o verbose.
>
> f define o nome do arquivo.
>
> E traço C maiúsculo com um caminho extrai em outra pasta.

### tar na prática `[08:46]`

```
$ tar czvf col.tar.gz t*
t1.txt
t2.txt
$ tar tvf col.tar.gz
-rw-r--r-- linus/linus 12 2026-11-30 10:00 t1.txt
-rw-r--r-- linus/linus 20 2026-11-30 10:02 t2.txt
$ tar xvf col.tar.gz -C /tmp
```

🎙️ **Narração:**

> Na prática: tar czvf col ponto tar ponto gz t asterisco cria um pacote compactado com os arquivos que começam com t. Depois, tar tvf lista o que tem dentro. E tar xvf com traço C barra tmp extrai na pasta barra tmp.

### 📝 Pergunta de prova `[09:19]`

**Pergunta:** tar tvf col.tar:

- A) Extrai o pacote
- B) Lista o conteúdo do pacote  ✅
- C) Cria o pacote
- D) Testa a compactação

**Resposta: B.** **t** lista · **x** extrai · **c** cria.

🎙️ **Narração:**

> Pergunta: o que faz tar tvf col ponto tar? Pense um pouco.
>
> Resposta: lista o conteúdo do pacote. t lista, x extrai e c cria.

---

## Parte 7: Globbing `[09:36]`

Padrões para casar nomes de arquivos. Quem expande é o shell.

🎙️ **Narração:**

> Parte 7: globbing. Padrões para casar nomes de arquivos. E quem expande o padrão é o shell.

### Os curingas · _muito importante_ `[09:44]`

- **exatamente 1** (`?`): caractere qualquer
- **0 ou mais** (`\*`): caracteres
- **um destes** (`[Tt]`): T ou t; `[a-z]` = intervalo
- **qualquer um** (`[^t]`): **menos** t (ou `[!t]`)

O `*` **não** casa arquivos ocultos (que começam com ponto).

🎙️ **Narração:**

> Muito importante. Interrogação casa exatamente um caractere qualquer.
>
> Asterisco casa zero ou mais caracteres.
>
> Colchetes com T maiúsculo e t minúsculo casam um destes: T ou t. E a traço z, entre colchetes, é um intervalo.
>
> Colchetes com circunflexo antes do t casam qualquer caractere, menos o t. Também pode ser com exclamação.
>
> E atenção: o asterisco não casa arquivos ocultos, que começam com ponto.

### Treine a leitura `[10:19]`

| Padrão | Casa com |
|---|---|
| \*.txt | Termina em .txt |
| test?.txt | test + 1 caractere + .txt → test1.txt |
| test.??? | test. + exatamente 3 caracteres → test.abc |
| [Tt]este | Teste ou teste |
| [^Tt]este | reste, peste… (qualquer letra menos T/t) |
| t[0-9][0-9] | t + 2 dígitos → t42 |

🎙️ **Narração:**

> Asterisco ponto txt: tudo que termina em ponto txt.
>
> test, interrogação, ponto txt: test, mais um caractere, mais ponto txt. Casa com test1 ponto txt.
>
> test ponto e três interrogações: test ponto e exatamente três caracteres. Casa com test ponto abc.
>
> Colchetes T t, este: casa com Teste maiúsculo ou teste minúsculo.
>
> Colchetes circunflexo T t, este: qualquer letra menos T, como reste ou peste.
>
> t, colchetes 0 a 9, colchetes 0 a 9: t seguido de dois dígitos, como t42.

### 📝 Pergunta de prova `[11:05]`

**Pergunta:** Qual padrão casa com "teste" e "Teste", mas não com "reste"?

- A) [^Tt]este
- B) [Tt]este  ✅
- C) ?este
- D) \*este

**Resposta: B.** `[Tt]este`. O `[^Tt]este` casaria justamente o reste.

🎙️ **Narração:**

> Pergunta: qual padrão casa com teste e Teste, mas não com reste? Pense um pouco.
>
> Resposta: colchetes T t, este. O com circunflexo casaria justamente o reste. E interrogação este ou asterisco este também casariam o reste.

---

## Parte 8: find e locate `[11:28]`

Buscar no disco, ou num índice.

🎙️ **Narração:**

> Parte 8: find e locate. Buscar no disco, ou num índice.

### find · _muito importante_ `[11:34]`

- O **caminho vem antes** das opções: `find /usr -name 'x'`.
- `-name` diferencia maiúsculas · `-iname` não diferencia.
- `-type f` arquivo · `d` diretório · `l` link. Também `-size +1G`, `-user`, `-perm 755`, `-links 3`, `-empty`.
- `-mtime`, `-atime`, `-ctime` em **dias**; `-mmin`, `-amin`, `-cmin` em **minutos**.

🎙️ **Narração:**

> Muito importante. No find, o caminho vem antes das opções. Por exemplo: find barra usr traço name, e o nome.
>
> traço name diferencia maiúsculas de minúsculas. traço iname não diferencia.
>
> traço type f é arquivo, d é diretório, l é link. Também tem traço size mais 1G, traço user, traço perm 755, traço links 3 e traço empty.
>
> traço mtime, traço atime e traço ctime contam em dias. traço mmin, traço amin e traço cmin contam em minutos.

### O sinal muda tudo · _cai na prova_ `[12:12]`

- **mais de** (`+90`): `-atime +90`: não acessado há **mais** de 90 dias
- **menos de** (`-10`): `-mtime -10`: modificado há **menos** de 10 dias
- **exatamente** (`5`): `-mtime 5`: há **exatamente** 5 dias

🎙️ **Narração:**

> O sinal muda tudo, e isso cai na prova. Mais 90: traço atime mais 90 é não acessado há mais de 90 dias.
>
> Menos 10: traço mtime menos 10 é modificado há menos de 10 dias.
>
> E sem sinal: traço mtime 5 é há exatamente 5 dias.

### -exec: agir sobre o que achou `[12:34]`

| Forma | Executa |
|---|---|
| -exec cmd {} \; | Uma vez **por arquivo** encontrado |
| -exec cmd {} + | Uma vez só, para **todos** juntos |
| find / -atime +90 -exec rm {} \; | Remove os não acessados há mais de 90 dias |
| find / -perm 755 -exec chmod 750 {} + | Troca a permissão de todos de uma vez |

O `{}` é trocado pelos arquivos encontrados.

🎙️ **Narração:**

> traço exec, comando, chaves, barra invertida ponto e vírgula: executa o comando uma vez para cada arquivo encontrado.
>
> traço exec, comando, chaves, mais: executa uma vez só, com todos os arquivos juntos.
>
> Exemplo: find barra traço atime mais 90 traço exec rm remove os arquivos não acessados há mais de 90 dias.
>
> E find com traço perm 755 traço exec chmod 750, terminando em mais, troca a permissão de todos de uma vez.
>
> As chaves são trocadas pelos arquivos que o find encontrou.

### find × locate `[13:16]`

**find**
- Percorre o disco **na hora**
- Mais lento
- Sempre atualizado
- Muitos critérios

**locate**
- Consulta um **índice**
- Muito mais rápido
- Só até o último `updatedb`
- Basicamente o nome


O índice fica em `/var/lib/mlocate/mlocate.db`.

🎙️ **Narração:**

> O find percorre o disco na hora.
>
> Por isso é mais lento.
>
> Mas está sempre atualizado.
>
> E tem muitos critérios de busca.
>
> O locate consulta um índice.
>
> Por isso é muito mais rápido.
>
> Mas só sabe o que existia até o último updatedb.
>
> E busca basicamente pelo nome.
>
> O índice fica em barra var barra lib barra mlocate barra mlocate ponto db.

### 📝 Pergunta de prova `[13:53]`

**Pergunta:** find /usr -mtime -100 encontra:

- A) Alterados há exatamente 100 dias
- B) Conteúdo alterado há menos de 100 dias  ✅
- C) Alterados há mais de 100 dias
- D) Acessados há menos de 100 dias

**Resposta: B.** **-** = menos de · **+** = mais de · sem sinal = exatamente. E **m**time = modificação.

🎙️ **Narração:**

> Pergunta: o que find barra usr traço mtime menos 100 encontra? Pense um pouco.
>
> Resposta: arquivos com conteúdo alterado há menos de 100 dias. Menos é menos de, mais é mais de, sem sinal é exatamente. E o m de mtime é modificação, não acesso.

---

## Parte 9: grep `[14:20]`

Filtrar linhas por texto ou expressão regular.

🎙️ **Narração:**

> Parte 9: grep. Filtrar linhas por texto ou por expressão regular.

### As chaves do grep · _muito importante_ `[14:26]`

| Chave | Faz |
|---|---|
| -v | **Inverte**: as linhas que NÃO casam |
| -i | Ignora maiúsculas/minúsculas |
| -n · -c | Número da linha · só **conta** |
| -l · -r | Só o nome do arquivo · recursivo |
| -F · -E | **fgrep** (texto fixo) · **egrep** (regex estendida) |

🎙️ **Narração:**

> Muito importante. grep traço v inverte: mostra as linhas que não casam.
>
> traço i ignora maiúsculas e minúsculas.
>
> traço n mostra o número da linha. traço c só conta.
>
> traço l mostra só o nome do arquivo. traço r é recursivo.
>
> traço F maiúsculo é o fgrep, texto fixo. traço E maiúsculo é o egrep, expressão regular estendida.

### Regex básica `[14:57]`

- **início** (`^`): da linha
- **fim** (`$`): da linha
- **1 caractere** (`.`): qualquer
- **linha** (`^$`): vazia

Para o ponto literal: `\.` ou `fgrep`.

🎙️ **Narração:**

> Na expressão regular, o circunflexo marca o início da linha.
>
> O cifrão marca o fim da linha.
>
> O ponto casa um caractere qualquer.
>
> E circunflexo cifrão, juntos, é uma linha vazia.
>
> Para buscar um ponto de verdade, use barra invertida ponto, ou o fgrep.

### grep no backup.sh do fichário `[15:21]`

```
$ grep -v '^#' backup.sh | grep -c ftp
1
# tira os comentários e conta as linhas com ftp
$ grep -n '^$' backup.sh
4:
8:
11:
# números das linhas vazias
```

🎙️ **Narração:**

> No backup ponto sh do fichário: grep traço v circunflexo cerquilha tira as linhas de comentário, e o pipe manda para grep traço c ftp, que conta as linhas com ftp. Depois, grep traço n circunflexo cifrão mostra os números das linhas vazias.

### 📝 Pergunta de prova `[15:55]`

**Pergunta:** grep -i 'ftp.' backup.sh casa com:

- A) Só "ftp." com ponto literal
- B) "ftp" seguido de qualquer caractere  ✅
- C) Só linhas que terminam com ftp
- D) Nada, é inválido

**Resposta: B.** O `.` é "qualquer caractere". Para o ponto literal: `'ftp\.'` ou fgrep.

🎙️ **Narração:**

> Pergunta: grep traço i, ftp ponto, entre aspas, casa com o quê? Pense um pouco.
>
> Resposta: ftp seguido de qualquer caractere. O ponto é qualquer caractere. Para o ponto literal, seria ftp barra invertida ponto, ou o fgrep.

---

## Parte 10: Filtros que parecem SQL `[16:19]`

cut, sort, uniq, head, tail e wc.

🎙️ **Narração:**

> Parte 10: filtros que parecem SQL. cut, sort, uniq, head, tail e wc.

### Cada filtro, uma cláusula · _muito importante_ `[16:27]`

| Filtro | SQL · chaves |
|---|---|
| cut | **SELECT** · `-d` delimitador, `-f` campos |
| sort | **ORDER BY** · `-t` delim., `-k` coluna, `-n` numérico, `-r` decrescente |
| uniq | **DISTINCT** · `-c` conta, `-d` repetidas, `-u` únicas |
| head | **LIMIT** · 10 primeiras; `-5` |
| tail | **OFFSET** · 10 últimas; `-f` acompanha o arquivo |
| wc | **COUNT** · `-l` linhas, `-w` palavras, `-c` caracteres |

🎙️ **Narração:**

> Muito importante. cut é o SELECT do SQL. traço d define o delimitador, traço f os campos.
>
> sort é o ORDER BY. traço t é o delimitador, traço k a coluna, traço n ordena como número, e traço r em ordem decrescente.
>
> uniq é o DISTINCT. traço c conta, traço d mostra só as repetidas, traço u só as únicas.
>
> head é o LIMIT. Mostra as 10 primeiras linhas, ou quantas você pedir, como traço 5.
>
> tail é o OFFSET. Mostra as 10 últimas. E tail traço f fica acompanhando o arquivo crescer.
>
> E wc é o COUNT. traço l conta linhas, traço w palavras, traço c caracteres.

### Pipes com filtros `[17:18]`

```
$ cut -d: -f1 /etc/passwd | head -3
root
daemon
bin
$ cut -d: -f7 /etc/passwd | sort | uniq -c
      3 /bin/bash
      1 /bin/zsh
      8 /usr/sbin/nologin
```
O `uniq` só junta linhas **vizinhas**: por isso vem depois do `sort`.

🎙️ **Narração:**

> Primeiro: cut traço d dois-pontos traço f1 no barra etc barra passwd, com pipe para head traço 3. Mostra os três primeiros nomes de usuário. Depois, o sétimo campo, o shell de cada usuário, com sort e uniq traço c, para contar quantos usam cada shell.
>
> O uniq só junta linhas repetidas que estão vizinhas. Por isso ele vem depois do sort.

### 📝 Pergunta de prova `[17:59]`

**Pergunta:** Por que costuma-se usar sort antes do uniq?

- A) Para economizar memória
- B) O uniq só junta linhas repetidas vizinhas  ✅
- C) O uniq só funciona em arquivos de texto
- D) Não é necessário

**Resposta: B.** `sort | uniq -c` conta cada linha certinho.

🎙️ **Narração:**

> Pergunta: por que se usa sort antes do uniq? Pense um pouco.
>
> Resposta: porque o uniq só junta linhas repetidas vizinhas. Não tem a ver com memória nem com tipo de arquivo. Então sort, pipe, uniq traço c conta cada linha certinho.

---

## Parte 11: Ligando comandos `[18:26]`

;, |, >, >>, 2>, tee e xargs.

🎙️ **Narração:**

> Parte 11: ligando comandos. Ponto e vírgula, pipe, maior, dois maiores, 2 maior, tee e xargs.

### ; × | `[18:35]`

**; concatena**
- Roda um **depois** do outro
- Independentes
- `cd /etc ; cat hosts`

**| conecta (pipe)**
- A **saída** de um vira a **entrada** do outro
- `ls -R /usr | grep README`


🎙️ **Narração:**

> O ponto e vírgula concatena: roda um comando depois do outro.
>
> Eles são independentes.
>
> Exemplo: cd barra etc, ponto e vírgula, cat hosts.
>
> O pipe conecta: a saída de um vira a entrada do outro.
>
> Exemplo: ls traço R barra usr, pipe, grep README.

### Os três fluxos · _cai na prova_ `[19:01]`

- **stdin** (`0`): Entrada padrão
- **stdout** (`1`): Saída normal
- **stderr** (`2`): Erros

🎙️ **Narração:**

> Os três fluxos caem na prova. Zero é o stdin, a entrada padrão.
>
> Um é o stdout, a saída normal.
>
> Dois é o stderr, os erros.

### Redirecionar `[19:16]`

| Operador | Faz |
|---|---|
| >  (ou 1>) | Manda a saída para o arquivo, **sobrescrevendo** |
| >> | **Acrescenta** no final do arquivo |
| 2> | Manda os **erros** para o arquivo |
| \| tee arq | Mostra na tela **e** grava (`-a` acrescenta) |
| \| xargs cmd | A entrada vira **argumentos** do comando |

🎙️ **Narração:**

> Maior, ou 1 maior, manda a saída para um arquivo, sobrescrevendo.
>
> Dois maiores acrescenta no final do arquivo.
>
> 2 maior manda os erros para o arquivo.
>
> Pipe tee mostra na tela e grava no arquivo ao mesmo tempo. tee traço a acrescenta.
>
> E pipe xargs transforma a entrada em argumentos do comando.

### Erros para um lado, saída para o outro `[19:43]`

```
$ ls notas.txt /ghost > saida.txt
ls: não foi possível acessar '/ghost': Arquivo ou diretório inexistente
# o erro (stderr) continua na tela; o notas.txt foi para o arquivo
$ ls /ghost 2> erros.txt
# agora nada aparece: o erro foi para erros.txt
```

🎙️ **Narração:**

> Veja: ls notas ponto txt barra ghost, maior saida ponto txt. O erro sobre o ghost continua aparecendo na tela, porque é stderr. Só a saída normal foi para o arquivo. Depois, ls barra ghost 2 maior erros ponto txt: agora não aparece nada, porque o erro foi para o arquivo.

### Pipe × xargs `[20:21]`

`ls | cat` mostra a **lista de nomes**: o cat recebe texto pela entrada. É igual a `ls`.

`ls | xargs cat` mostra o **conteúdo** dos arquivos: o xargs passa os nomes como argumentos.

🎙️ **Narração:**

> Pipe contra xargs. ls pipe cat mostra a lista de nomes, porque o cat recebe texto pela entrada. É igual ao ls sozinho. Já ls pipe xargs cat mostra o conteúdo dos arquivos, porque o xargs passa os nomes como argumentos.

### 📝 Pergunta de prova `[20:39]`

**Pergunta:** ls > arq × ls >> arq:

- A) > acrescenta; >> sobrescreve
- B) > sobrescreve o arquivo; >> acrescenta no final  ✅
- C) São iguais
- D) >> redireciona os erros

**Resposta: B.** `>` sobrescreve · `>>` acrescenta · `2>` erros.

🎙️ **Narração:**

> Pergunta: qual a diferença entre ls maior arq e ls dois maiores arq? Pense um pouco.
>
> Resposta: maior sobrescreve o arquivo, e dois maiores acrescenta no final. Não são iguais, e quem redireciona erros é o 2 maior.

### 📝 Pergunta de prova `[21:01]`

**Pergunta:** Qual o número do fluxo de erros (stderr)?

- A) 0
- B) 1
- C) 2  ✅
- D) 3

**Resposta: C.** stdin 0 · stdout 1 · **stderr 2**.

🎙️ **Narração:**

> Pergunta: qual é o número do fluxo de erros, o stderr? Pense um pouco.
>
> Resposta: 2. stdin é 0, stdout é 1, e stderr é 2.

---

## Parte 12: ftp e o backup `[21:18]`

A atividade que junta tudo.

🎙️ **Narração:**

> Parte 12: ftp e o backup. A atividade que junta tudo.

### ftp `[21:24]`

```
$ ftp
ftp> open ftp.dlptest.com
ftp> get backup.tar.gz
# baixa um
ftp> mput backup.???
# envia vários (aceita glob)
ftp> quit
```
`get`/`put` um arquivo · `mget`/`mput` vários · `lcd` muda o diretório local.

🎙️ **Narração:**

> No ftp: abre o programa, conecta com open e o endereço do servidor. get baixa um arquivo. mput com interrogações envia vários, porque aceita glob. E quit sai.
>
> get e put mexem com um arquivo. mget e mput, com vários. E lcd muda a pasta do seu computador.

### O backup.sh da atividade `[21:56]`

Empacota com `tar`, envia por `ftp` e roda a cada 5 minutos pelo `crontab`:

`*/5 * * * * bash /path/to/backup.sh`

🎙️ **Narração:**

> O backup ponto sh da atividade junta tudo: empacota com tar, envia por ftp, e roda a cada 5 minutos pela crontab, com asterisco barra 5 e quatro asteriscos.

### 📝 Pergunta de prova `[22:09]`

**Pergunta:** No ftp, qual comando baixa vários arquivos de uma vez?

- A) get
- B) mget  ✅
- C) mput
- D) lcd

**Resposta: B.** **mget** baixa vários; get baixa um; put e mput enviam.

🎙️ **Narração:**

> Pergunta: no ftp, qual comando baixa vários arquivos de uma vez? Pense um pouco.
>
> Resposta: mget. get baixa só um. put e mput enviam. E lcd muda a pasta local.

---

## Parte 13: Resumão `[22:29]`

O mínimo do tópico 6.

🎙️ **Narração:**

> Resumão: o mínimo do tópico 6.

### Para levar para a prova (1/2) `[22:34]`

- `which` caminho · `file --mime-type` · `$( )` saída vira argumento
- `ls -r` inverte · `-R` recursivo · `-u` acesso · `-a` ocultos
- `\`: continua a linha / protege caractere
- `export` = ambiente (filhos herdam) · sem export = shell
- crontab: **min hora dia mês dia-sem** · `-e -l -r`
- `cp -r` para dentro se o destino existe · `mv` renomeia

🎙️ **Narração:**

> which mostra o caminho, file traço traço mime-type mostra o tipo, e cifrão parênteses transforma a saída em argumento.
>
> ls traço r minúsculo inverte, traço R maiúsculo é recursivo, traço u mostra acesso, e traço a mostra os ocultos.
>
> Barra invertida: continua a linha, ou protege um caractere.
>
> export cria variável de ambiente, que os filhos herdam. Sem export, é de shell.
>
> crontab: minuto, hora, dia, mês e dia da semana. traço e edita, traço l lista, traço r remove.
>
> cp traço r copia para dentro se o destino existe. E mv renomeia.

### Para levar para a prova (2/2) `[23:22]`

- tar **c**ria **t**lista e**x**trai · z gzip · v · f nome
- Glob: `?` 1 · `*` 0+ · `[Tt]` · `[^t]`
- find `+5` mais · `-5` menos · `5` exato · `\;` por arquivo · `+` todos
- grep `-v -i -n -c` · `^` início · `$` fim · `.` 1 char
- cut SELECT · sort ORDER BY · uniq DISTINCT · head LIMIT · tail OFFSET · wc COUNT
- `>` sobrescreve · `>>` acrescenta · `2>` erros · 0/1/2

🎙️ **Narração:**

> tar: c cria, t lista, x extrai. z é gzip, v mostra mensagens, f dá o nome.
>
> Glob: interrogação é um caractere, asterisco é zero ou mais, colchetes é um da lista, e circunflexo nega.
>
> find: mais é mais de, menos é menos de, sem sinal é exato. Barra invertida ponto e vírgula roda por arquivo, e mais roda para todos.
>
> grep: traço v inverte, traço i ignora maiúsculas, traço n numera e traço c conta. Circunflexo é início, cifrão é fim, e ponto é um caractere.
>
> cut é SELECT, sort é ORDER BY, uniq é DISTINCT, head é LIMIT, tail é OFFSET e wc é COUNT.
>
> Maior sobrescreve, dois maiores acrescenta, 2 maior manda os erros. E os fluxos são 0, 1 e 2.

---

## Fim da série de videoaulas 1 a 6 `[24:19]`

**Agora é treinar**

No fichário: os laboratórios de glob, find, grep, pipes e redirecionamento, e o simulado com a matéria toda.

Boa prova!

🎙️ **Narração:**

> Fim da série de videoaulas 1 a 6. Agora é treinar: os laboratórios de glob, find, grep, pipes e redirecionamento, e o simulado com a matéria toda. Boa prova!
