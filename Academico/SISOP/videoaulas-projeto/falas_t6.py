# Narração da videoaula 6 — uma entrada por cena de roteiro_t6.SCENES (mesma ordem).
SAY = [
    # 0 cover
    'Videoaula 6, a última: comandos. Arquivos, variáveis, cron, tar, globbing, find, grep, os filtros que parecem SQL, e como ligar tudo. É o tópico com mais coisa para decorar. Pause sempre que precisar.',
    # 1 chapter
    'Parte 1: which, file e cifrão parênteses. Onde está o comando, e que tipo de arquivo ele é.',
    # 2 which e file
    ['which mostra o caminho completo de um comando. E aceita vários de uma vez.',
     'file identifica o tipo do arquivo. traço b tira o nome do arquivo da resposta, e traço traço mime-type mostra o tipo MIME, no formato tipo barra subtipo.',
     'E o command substitution, cifrão abre parênteses: a saída de um comando vira argumento de outro. Isso surgiu no Bourne shell, em 1979.'],
    # 3 term which
    ['Na prática: which su adduser mostra os dois caminhos. Depois, file traço traço mime-type com cifrão parênteses which su adduser.',
     'O shell roda primeiro o que está dentro do cifrão parênteses, e cola o resultado no lugar. Então o file recebe os dois caminhos e diz o tipo de cada um.'],
    # 4 chapter ls man
    'Parte 2: ls e man. As chaves podem ser juntadas e vir em qualquer ordem.',
    # 5 chaves ls
    ['As chaves do ls caem na prova. traço l mostra detalhes. traço h deixa os tamanhos legíveis, em K, M e G.',
     'traço a mostra todos, inclusive os arquivos ocultos, que começam com ponto.',
     'traço S maiúsculo ordena por tamanho. traço t ordena por data.',
     'traço u mostra a data do último acesso. É o atime, do tópico 9.',
     'traço r minúsculo inverte a ordem. traço R maiúsculo é recursivo.',
     'E ls traço lh é o mesmo que ls traço hl, ou ls traço l traço h. A ordem das chaves não muda nada.'],
    # 6 pegadinha -r -R
    'Pegadinha: traço r minúsculo inverte a ordem. traço R maiúsculo é recursivo, entra nas subpastas.',
    # 7 man
    ['man e o nome do comando abre o manual.',
     'Dentro dele, barra e uma palavra busca. n vai para a próxima, shift n para a anterior, e q sai.'],
    # 8 chapter variáveis
    'Parte 3: barra invertida e variáveis. Variável de ambiente passa para os filhos. Variável de shell, não.',
    # 9 barra invertida
    ['Isso cai na prova. A barra comum separa diretórios.',
     'A barra invertida só faz duas coisas. Primeira: continuar o comando na linha de baixo.',
     'Segunda: proteger um caractere especial, como o cifrão.'],
    # 10 term barra invertida
    'Veja: echo cifrão OLDPWD mostra o valor da variável, barra usr. Mas echo barra invertida cifrão OLDPWD mostra o texto cifrão OLDPWD, literal. A barra protegeu o cifrão.',
    # 11 vs variáveis
    ['Variáveis de ambiente valem no shell atual e nos processos filhos.',
     'Você cria com export, nome igual valor.',
     'Lista com printenv.',
     'Exemplos: HOME, USER e PATH.',
     'Variáveis de shell valem só no shell atual.',
     'Você cria só com nome igual valor, sem export.',
     'Lista com set.',
     'E para apagar qualquer uma das duas, unset.',
     'O PATH é a lista de pastas onde o shell procura os programas, separadas por dois-pontos.'],
    # 12 quiz ambiente
    ['Pergunta: o que as variáveis de ambiente têm de diferente das de shell? Pense um pouco.',
     'Resposta: elas são passadas para os processos filhos. Quem só existe no shell atual é a de shell. E nenhuma das duas é permanente, as duas podem ser apagadas com unset.'],
    # 13 chapter crontab
    'Parte 4: crontab, para agendar tarefas.',
    # 14 cards crontab
    ['Os cinco campos da crontab caem na prova. Primeiro: o minuto, de 0 a 59.',
     'Segundo: a hora, de 0 a 23.',
     'Terceiro: o dia do mês, de 1 a 31.',
     'Quarto: o mês, de 1 a 12.',
     'Quinto: o dia da semana, de 0 a 6.',
     'Depois vem o comando. Asterisco quer dizer qualquer valor. Asterisco barra 5 quer dizer a cada 5.'],
    # 15 lendo crontab
    ['Cinco asteriscos: roda a cada minuto.',
     'Asterisco barra 5 no primeiro campo: a cada 5 minutos.',
     '30, 18, e o resto asterisco: todo dia às 18 e 30.',
     '0, 7, asterisco, asterisco, 1 traço 5: de segunda a sexta, às 7 da manhã.',
     'crontab traço e edita, traço l lista, e traço r remove todas as tarefas. Cuidado com esse.'],
    # 16 quiz */5
    ['Pergunta: na crontab, asterisco barra 5 e mais quatro asteriscos, bash backup ponto sh, roda quando? Pense um pouco.',
     'Resposta: a cada 5 minutos. O primeiro campo é o minuto. Para ser às 5 horas, o 5 teria que estar no segundo campo.'],
    # 17 chapter arquivos
    'Parte 5: arquivos e diretórios. cat, alias, mkdir, cp, mv e rm.',
    # 18 cat alias mkdir rm
    ['cat traço n numera as linhas. cat traço s não repete linhas em branco.',
     'Um alias, como alias cat igual batcat, vale só na sessão atual. Para ficar permanente, coloque no ponto bashrc ou no ponto zshrc, na sua home.',
     'mkdir traço p avô barra pai barra neto: o traço p cria as pastas do meio que ainda não existem.',
     'rm traço r remove diretórios, traço i pergunta antes, traço f não pergunta. E cuidado: cp e mv sobrescrevem o destino sem avisar.'],
    # 19 cp mv
    ['Essa tabela cai na prova. cp traço r dir dir2, quando dir2 não existe: cria a cópia com o nome dir2.',
     'O mesmo comando, quando dir2 já existe: copia dir para dentro de dir2.',
     'mv file file2, no mesmo diretório: só renomeia.',
     'E mv dir dir2: se dir2 não existe, renomeia. Se existe, move para dentro.'],
    # 20 quiz cp -r
    ['Pergunta: cp traço r dir dir2, quando dir2 já existe. O que acontece? Pense um pouco.',
     'Resposta: copia dir para dentro de dir2. Não sobrescreve, não dá erro e não renomeia.'],
    # 21 chapter tar
    'Parte 6: tar. Empacotar não é compactar.',
    # 22 vs empacotar
    ['Empacotar é juntar vários arquivos em um só.',
     'Quem faz isso é o tar, de tape archiving.',
     'Compactar é diminuir o espaço que o arquivo ocupa.',
     'Com a letra z, o tar usa o gzip para compactar.'],
    # 23 letras tar
    ['As letras do tar caem na prova. c cria o pacote.',
     't lista o conteúdo.',
     'x extrai os arquivos.',
     'z compacta ou descompacta com gzip.',
     'v mostra as mensagens. É o verbose.',
     'f define o nome do arquivo.',
     'E traço C maiúsculo com um caminho extrai em outra pasta.'],
    # 24 term tar
    'Na prática: tar czvf col ponto tar ponto gz t asterisco cria um pacote compactado com os arquivos que começam com t. Depois, tar tvf lista o que tem dentro. E tar xvf com traço C barra tmp extrai na pasta barra tmp.',
    # 25 quiz tar t
    ['Pergunta: o que faz tar tvf col ponto tar? Pense um pouco.',
     'Resposta: lista o conteúdo do pacote. t lista, x extrai e c cria.'],
    # 26 chapter globbing
    'Parte 7: globbing. Padrões para casar nomes de arquivos. E quem expande o padrão é o shell.',
    # 27 curingas
    ['Muito importante. Interrogação casa exatamente um caractere qualquer.',
     'Asterisco casa zero ou mais caracteres.',
     'Colchetes com T maiúsculo e t minúsculo casam um destes: T ou t. E a traço z, entre colchetes, é um intervalo.',
     'Colchetes com circunflexo antes do t casam qualquer caractere, menos o t. Também pode ser com exclamação.',
     'E atenção: o asterisco não casa arquivos ocultos, que começam com ponto.'],
    # 28 treine leitura
    ['Asterisco ponto txt: tudo que termina em ponto txt.',
     'test, interrogação, ponto txt: test, mais um caractere, mais ponto txt. Casa com test1 ponto txt.',
     'test ponto e três interrogações: test ponto e exatamente três caracteres. Casa com test ponto abc.',
     'Colchetes T t, este: casa com Teste maiúsculo ou teste minúsculo.',
     'Colchetes circunflexo T t, este: qualquer letra menos T, como reste ou peste.',
     't, colchetes 0 a 9, colchetes 0 a 9: t seguido de dois dígitos, como t42.'],
    # 29 quiz glob
    ['Pergunta: qual padrão casa com teste e Teste, mas não com reste? Pense um pouco.',
     'Resposta: colchetes T t, este. O com circunflexo casaria justamente o reste. E interrogação este ou asterisco este também casariam o reste.'],
    # 30 chapter find
    'Parte 8: find e locate. Buscar no disco, ou num índice.',
    # 31 find
    ['Muito importante. No find, o caminho vem antes das opções. Por exemplo: find barra usr traço name, e o nome.',
     'traço name diferencia maiúsculas de minúsculas. traço iname não diferencia.',
     'traço type f é arquivo, d é diretório, l é link. Também tem traço size mais 1G, traço user, traço perm 755, traço links 3 e traço empty.',
     'traço mtime, traço atime e traço ctime contam em dias. traço mmin, traço amin e traço cmin contam em minutos.'],
    # 32 sinal
    ['O sinal muda tudo, e isso cai na prova. Mais 90: traço atime mais 90 é não acessado há mais de 90 dias.',
     'Menos 10: traço mtime menos 10 é modificado há menos de 10 dias.',
     'E sem sinal: traço mtime 5 é há exatamente 5 dias.'],
    # 33 exec
    ['traço exec, comando, chaves, barra invertida ponto e vírgula: executa o comando uma vez para cada arquivo encontrado.',
     'traço exec, comando, chaves, mais: executa uma vez só, com todos os arquivos juntos.',
     'Exemplo: find barra traço atime mais 90 traço exec rm remove os arquivos não acessados há mais de 90 dias.',
     'E find com traço perm 755 traço exec chmod 750, terminando em mais, troca a permissão de todos de uma vez.',
     'As chaves são trocadas pelos arquivos que o find encontrou.'],
    # 34 vs find locate
    ['O find percorre o disco na hora.',
     'Por isso é mais lento.',
     'Mas está sempre atualizado.',
     'E tem muitos critérios de busca.',
     'O locate consulta um índice.',
     'Por isso é muito mais rápido.',
     'Mas só sabe o que existia até o último updatedb.',
     'E busca basicamente pelo nome.',
     'O índice fica em barra var barra lib barra mlocate barra mlocate ponto db.'],
    # 35 quiz mtime -100
    ['Pergunta: o que find barra usr traço mtime menos 100 encontra? Pense um pouco.',
     'Resposta: arquivos com conteúdo alterado há menos de 100 dias. Menos é menos de, mais é mais de, sem sinal é exatamente. E o m de mtime é modificação, não acesso.'],
    # 36 chapter grep
    'Parte 9: grep. Filtrar linhas por texto ou por expressão regular.',
    # 37 chaves grep
    ['Muito importante. grep traço v inverte: mostra as linhas que não casam.',
     'traço i ignora maiúsculas e minúsculas.',
     'traço n mostra o número da linha. traço c só conta.',
     'traço l mostra só o nome do arquivo. traço r é recursivo.',
     'traço F maiúsculo é o fgrep, texto fixo. traço E maiúsculo é o egrep, expressão regular estendida.'],
    # 38 regex
    ['Na expressão regular, o circunflexo marca o início da linha.',
     'O cifrão marca o fim da linha.',
     'O ponto casa um caractere qualquer.',
     'E circunflexo cifrão, juntos, é uma linha vazia.',
     'Para buscar um ponto de verdade, use barra invertida ponto, ou o fgrep.'],
    # 39 term grep
    'No backup ponto sh do fichário: grep traço v circunflexo cerquilha tira as linhas de comentário, e o pipe manda para grep traço c ftp, que conta as linhas com ftp. Depois, grep traço n circunflexo cifrão mostra os números das linhas vazias.',
    # 40 quiz ftp.
    ['Pergunta: grep traço i, ftp ponto, entre aspas, casa com o quê? Pense um pouco.',
     'Resposta: ftp seguido de qualquer caractere. O ponto é qualquer caractere. Para o ponto literal, seria ftp barra invertida ponto, ou o fgrep.'],
    # 41 chapter filtros
    'Parte 10: filtros que parecem SQL. cut, sort, uniq, head, tail e wc.',
    # 42 tabela filtros
    ['Muito importante. cut é o SELECT do SQL. traço d define o delimitador, traço f os campos.',
     'sort é o ORDER BY. traço t é o delimitador, traço k a coluna, traço n ordena como número, e traço r em ordem decrescente.',
     'uniq é o DISTINCT. traço c conta, traço d mostra só as repetidas, traço u só as únicas.',
     'head é o LIMIT. Mostra as 10 primeiras linhas, ou quantas você pedir, como traço 5.',
     'tail é o OFFSET. Mostra as 10 últimas. E tail traço f fica acompanhando o arquivo crescer.',
     'E wc é o COUNT. traço l conta linhas, traço w palavras, traço c caracteres.'],
    # 43 term pipes
    ['Primeiro: cut traço d dois-pontos traço f1 no barra etc barra passwd, com pipe para head traço 3. Mostra os três primeiros nomes de usuário. Depois, o sétimo campo, o shell de cada usuário, com sort e uniq traço c, para contar quantos usam cada shell.',
     'O uniq só junta linhas repetidas que estão vizinhas. Por isso ele vem depois do sort.'],
    # 44 quiz sort uniq
    ['Pergunta: por que se usa sort antes do uniq? Pense um pouco.',
     'Resposta: porque o uniq só junta linhas repetidas vizinhas. Não tem a ver com memória nem com tipo de arquivo. Então sort, pipe, uniq traço c conta cada linha certinho.'],
    # 45 chapter ligando
    'Parte 11: ligando comandos. Ponto e vírgula, pipe, maior, dois maiores, 2 maior, tee e xargs.',
    # 46 vs ; |
    ['O ponto e vírgula concatena: roda um comando depois do outro.',
     'Eles são independentes.',
     'Exemplo: cd barra etc, ponto e vírgula, cat hosts.',
     'O pipe conecta: a saída de um vira a entrada do outro.',
     'Exemplo: ls traço R barra usr, pipe, grep README.'],
    # 47 fluxos
    ['Os três fluxos caem na prova. Zero é o stdin, a entrada padrão.',
     'Um é o stdout, a saída normal.',
     'Dois é o stderr, os erros.'],
    # 48 redirecionar
    ['Maior, ou 1 maior, manda a saída para um arquivo, sobrescrevendo.',
     'Dois maiores acrescenta no final do arquivo.',
     '2 maior manda os erros para o arquivo.',
     'Pipe tee mostra na tela e grava no arquivo ao mesmo tempo. tee traço a acrescenta.',
     'E pipe xargs transforma a entrada em argumentos do comando.'],
    # 49 term erros
    'Veja: ls notas ponto txt barra ghost, maior saida ponto txt. O erro sobre o ghost continua aparecendo na tela, porque é stderr. Só a saída normal foi para o arquivo. Depois, ls barra ghost 2 maior erros ponto txt: agora não aparece nada, porque o erro foi para o arquivo.',
    # 50 pipe x xargs
    'Pipe contra xargs. ls pipe cat mostra a lista de nomes, porque o cat recebe texto pela entrada. É igual ao ls sozinho. Já ls pipe xargs cat mostra o conteúdo dos arquivos, porque o xargs passa os nomes como argumentos.',
    # 51 quiz > >>
    ['Pergunta: qual a diferença entre ls maior arq e ls dois maiores arq? Pense um pouco.',
     'Resposta: maior sobrescreve o arquivo, e dois maiores acrescenta no final. Não são iguais, e quem redireciona erros é o 2 maior.'],
    # 52 quiz stderr
    ['Pergunta: qual é o número do fluxo de erros, o stderr? Pense um pouco.',
     'Resposta: 2. stdin é 0, stdout é 1, e stderr é 2.'],
    # 53 chapter ftp
    'Parte 12: ftp e o backup. A atividade que junta tudo.',
    # 54 term ftp
    ['No ftp: abre o programa, conecta com open e o endereço do servidor. get baixa um arquivo. mput com interrogações envia vários, porque aceita glob. E quit sai.',
     'get e put mexem com um arquivo. mget e mput, com vários. E lcd muda a pasta do seu computador.'],
    # 55 backup.sh
    'O backup ponto sh da atividade junta tudo: empacota com tar, envia por ftp, e roda a cada 5 minutos pela crontab, com asterisco barra 5 e quatro asteriscos.',
    # 56 quiz mget
    ['Pergunta: no ftp, qual comando baixa vários arquivos de uma vez? Pense um pouco.',
     'Resposta: mget. get baixa só um. put e mput enviam. E lcd muda a pasta local.'],
    # 57 chapter resumão
    'Resumão: o mínimo do tópico 6.',
    # 58 resumão 1
    ['which mostra o caminho, file traço traço mime-type mostra o tipo, e cifrão parênteses transforma a saída em argumento.',
     'ls traço r minúsculo inverte, traço R maiúsculo é recursivo, traço u mostra acesso, e traço a mostra os ocultos.',
     'Barra invertida: continua a linha, ou protege um caractere.',
     'export cria variável de ambiente, que os filhos herdam. Sem export, é de shell.',
     'crontab: minuto, hora, dia, mês e dia da semana. traço e edita, traço l lista, traço r remove.',
     'cp traço r copia para dentro se o destino existe. E mv renomeia.'],
    # 59 resumão 2
    ['tar: c cria, t lista, x extrai. z é gzip, v mostra mensagens, f dá o nome.',
     'Glob: interrogação é um caractere, asterisco é zero ou mais, colchetes é um da lista, e circunflexo nega.',
     'find: mais é mais de, menos é menos de, sem sinal é exato. Barra invertida ponto e vírgula roda por arquivo, e mais roda para todos.',
     'grep: traço v inverte, traço i ignora maiúsculas, traço n numera e traço c conta. Circunflexo é início, cifrão é fim, e ponto é um caractere.',
     'cut é SELECT, sort é ORDER BY, uniq é DISTINCT, head é LIMIT, tail é OFFSET e wc é COUNT.',
     'Maior sobrescreve, dois maiores acrescenta, 2 maior manda os erros. E os fluxos são 0, 1 e 2.'],
    # 60 cover fim
    'Fim da série de videoaulas 1 a 6. Agora é treinar: os laboratórios de glob, find, grep, pipes e redirecionamento, e o simulado com a matéria toda. Boa prova!',
]
