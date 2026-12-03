G = {'kicker': 'SISOP · Tópico 6 · Comandos', 'color': '#1f7e9a', 'file': 'SISOP_06_Comandos.mp4'}

SCENES = [
    {'type': 'cover', 'num': '06', 'kick': 'Sistemas Operacionais · Videoaula 6 de 6', 'title': 'Comandos',
     'sub': 'Arquivos, variáveis, cron, tar, globbing, find, grep, os filtros que parecem SQL e como ligar tudo.',
     'pen': 'O tópico com mais coisa para decorar. Pause sempre que precisar.'},

    # 1
    {'type': 'chapter', 'n': 1, 'title': 'which, file e $( )', 'short': 'which e file', 'sub': 'Onde está o comando, e que tipo de arquivo ele é.'},
    {'type': 'bullets', 'title': 'which e file', 'items': [
        '<code>which cmd</code>: mostra o <b>caminho completo</b> de um comando (aceita vários).',
        '<code>file arq</code>: identifica o <b>tipo</b> do arquivo. <code>-b</code> tira o nome; <code>--mime-type</code> mostra o MIME (<b>tipo/subtipo</b>).',
        '<b>Command substitution</b> <code>$(cmd)</code>: a <b>saída</b> de um comando vira <b>argumento</b> de outro. Surgiu no Bourne shell em 1979.']},
    {'type': 'term', 'title': 'Na prática', 'lines': [
        ('cmd', 'which su adduser'), ('out', '/usr/bin/su'), ('out', '/usr/sbin/adduser'),
        ('cmd', 'file --mime-type $(which su adduser)'),
        ('out', '/usr/bin/su:        application/x-sharedlib'), ('out', '/usr/sbin/adduser:  text/x-perl')],
     'cap': 'O shell roda primeiro o que está dentro de <code>$( )</code> e cola o resultado no lugar.'},

    # 2
    {'type': 'chapter', 'n': 2, 'title': 'ls e man', 'short': 'ls e man', 'sub': 'Chaves podem ser fundidas e vir em qualquer ordem.'},
    {'type': 'table', 'title': 'As chaves do ls', 'stamp': 'cai na prova', 'head': ['Chave', 'Faz'], 'rows': [
        ['-l · -h', 'Detalhes · tamanhos legíveis (K, M, G)'],
        ['-a', 'Todos, inclusive os <b>ocultos</b> (que começam com ponto)'],
        ['-S · -t', 'Ordena por tamanho · por data'],
        ['-u', 'Mostra a data do último <b>acesso</b> (o atime do tópico 9)'],
        ['-r · -R', '<b>Inverte</b> a ordem · <b>recursivo</b>']],
     'foot': '<code>ls -lh</code> = <code>ls -hl</code> = <code>ls -l -h</code>: a ordem das chaves não muda o resultado.'},
    {'type': 'box', 'kind': 'warn', 'label': 'Pegadinha', 'body': [
        '<code>-r</code> minúsculo <b>inverte</b> a ordem. <code>-R</code> maiúsculo é <b>recursivo</b>.']},
    {'type': 'bullets', 'title': 'man', 'items': [
        '<code>man comando</code>: o manual on-line.',
        '<code>/expressão</code> busca · <kbd>n</kbd> próxima · <kbd>Shift</kbd>+<kbd>n</kbd> anterior · <kbd>q</kbd> sai.']},

    # 3
    {'type': 'chapter', 'n': 3, 'title': 'Barra invertida e variáveis', 'short': 'Variáveis', 'sub': 'Ambiente passa para os filhos; shell não.'},
    {'type': 'bullets', 'title': 'As duas funções da \\', 'stamp': 'cai na prova', 'items': [
        'A barra comum <code>/</code> separa diretórios.',
        'A barra invertida <code>\\</code> só faz duas coisas: <b>continuar o comando na próxima linha</b>…',
        '…e <b>proteger um caractere especial</b>, como em <code>\\$</code>.']},
    {'type': 'term', 'title': 'Vendo a \\ funcionar', 'lines': [
        ('cmd', 'echo $OLDPWD'), ('out', '/usr'),
        ('cmd', 'echo \\$OLDPWD'), ('out', '$OLDPWD'),
        ('cm', '# a barra protegeu o $: saiu o texto literal')]},
    {'type': 'vs', 'title': 'Variáveis de ambiente × de shell', 'a': ['Ambiente', [
        'Valem no shell atual <b>e nos filhos</b>', 'Cria: <code>export VAR=valor</code>', 'Lista: <code>printenv</code>', 'Ex.: HOME, USER, <b>PATH</b>']],
     'b': ['Shell', ['Só no shell atual', 'Cria: <code>VAR=valor</code> (sem export)', 'Lista: <code>set</code>', 'Apaga (as duas): <code>unset VAR</code>']],
     'foot': '<b>PATH</b>: os diretórios onde o shell procura executáveis, separados por <code>:</code>.'},
    {'type': 'quiz', 'q': 'Variáveis de ambiente, diferente das de shell:',
     'o': ['Só existem no shell atual', 'São passadas para os processos filhos', 'São permanentes', 'Não podem ser apagadas'], 'a': 1,
     'e': '<code>export</code> cria, e os <b>filhos herdam</b>.'},

    # 4
    {'type': 'chapter', 'n': 4, 'title': 'crontab', 'short': 'crontab', 'sub': 'Agendar tarefas.'},
    {'type': 'cards', 'title': 'Os 5 campos da crontab', 'stamp': 'cai na prova', 'cols': 5, 'cards': [
        ['1', 'minuto', '0–59'], ['2', 'hora', '0–23'], ['3', 'dia do mês', '1–31'], ['4', 'mês', '1–12'], ['5', 'dia da semana', '0–6']],
     'foot': 'Depois vem o comando. <code>*</code> = qualquer valor · <code>*/5</code> = a cada 5.'},
    {'type': 'table', 'title': 'Lendo uma crontab', 'head': ['Linha', 'Roda'], 'rows': [
        ['* * * * * cmd', 'A cada minuto'],
        ['*/5 * * * * cmd', 'A cada 5 minutos'],
        ['30 18 * * * cmd', 'Todo dia às 18:30'],
        ['0 7 * * 1-5 cmd', 'De segunda a sexta, às 7h']],
     'foot': '<code>crontab -e</code> edita · <code>-l</code> lista · <code>-r</code> remove <b>todas</b>.'},
    {'type': 'quiz', 'q': 'Na crontab, "*/5 * * * * bash backup.sh" roda:',
     'o': ['Às 5 horas', 'A cada 5 minutos', 'No dia 5 de cada mês', '5 vezes por dia'], 'a': 1,
     'e': 'O 1º campo é o <b>minuto</b>: <code>*/5</code> = a cada 5 minutos.'},

    # 5
    {'type': 'chapter', 'n': 5, 'title': 'Arquivos e diretórios', 'short': 'cp, mv, mkdir', 'sub': 'cat, alias, mkdir, cp, mv e rm.'},
    {'type': 'bullets', 'title': 'cat, alias, mkdir, rm', 'items': [
        '<code>cat -n</code> numera as linhas · <code>-s</code> não repete linhas em branco.',
        '<code>alias cat="batcat"</code> vale <b>só na sessão</b>. Permanente: no <code>~/.bashrc</code> ou <code>~/.zshrc</code>.',
        '<code>mkdir -p avo/pai/neto</code>: <code>-p</code> cria os intermediários que não existem.',
        '<code>rm -r</code> remove diretórios · <code>-i</code> pergunta · <code>-f</code> não pergunta. cp e mv <b>sobrescrevem</b> o destino.']},
    {'type': 'table', 'title': 'O "se existe" do cp e do mv', 'stamp': 'cai na prova', 'head': ['Comando', 'Resultado'], 'rows': [
        ['cp -r dir dir2', 'dir2 <b>não existe</b>: cria a cópia dir2.'],
        ['cp -r dir dir2', 'dir2 <b>já existe</b>: copia dir para <b>dentro</b> de dir2.'],
        ['mv file file2', '<b>Renomeia</b> no mesmo diretório.'],
        ['mv dir dir2', 'Não existe: renomeia. Existe: move para dentro.']]},
    {'type': 'quiz', 'q': 'cp -r dir dir2, quando dir2 JÁ existe:',
     'o': ['Sobrescreve dir2 com o conteúdo de dir', 'Copia dir para dentro de dir2', 'Dá erro', 'Renomeia dir para dir2'], 'a': 1,
     'e': 'Se dir2 existe, a cópia vai para <b>dentro</b> dele.'},

    # 6
    {'type': 'chapter', 'n': 6, 'title': 'tar', 'short': 'tar', 'sub': 'Empacotar não é compactar.'},
    {'type': 'vs', 'title': 'Empacotar × compactar', 'a': ['Empacotar', [
        'Junta vários arquivos <b>em um</b>', '<code>tar</code> (tape archiving)']],
     'b': ['Compactar', ['<b>Reduz</b> o espaço ocupado', 'Com <code>z</code>, o tar usa o gzip']]},
    {'type': 'cards', 'title': 'As letras do tar', 'stamp': 'cai na prova', 'cols': 3, 'cards': [
        ['c', 'criar', 'Cria o pacote'], ['t', 'listar', 'Mostra o conteúdo'], ['x', 'extrair', 'Tira os arquivos'],
        ['z', 'gzip', 'Compacta / descompacta'], ['v', 'verbose', 'Mostra mensagens'], ['f', 'file', 'Define o nome do arquivo']],
     'foot': '<code>-C /caminho</code> extrai em outro diretório.'},
    {'type': 'term', 'title': 'tar na prática', 'lines': [
        ('cmd', 'tar czvf col.tar.gz t*'), ('out', 't1.txt'), ('out', 't2.txt'),
        ('cmd', 'tar tvf col.tar.gz'), ('out', '-rw-r--r-- linus/linus 12 2026-11-30 10:00 t1.txt'), ('out', '-rw-r--r-- linus/linus 20 2026-11-30 10:02 t2.txt'),
        ('cmd', 'tar xvf col.tar.gz -C /tmp')]},
    {'type': 'quiz', 'q': 'tar tvf col.tar:',
     'o': ['Extrai o pacote', 'Lista o conteúdo do pacote', 'Cria o pacote', 'Testa a compactação'], 'a': 1,
     'e': '<b>t</b> lista · <b>x</b> extrai · <b>c</b> cria.'},

    # 7
    {'type': 'chapter', 'n': 7, 'title': 'Globbing', 'short': 'Globbing', 'sub': 'Padrões para casar nomes de arquivos. Quem expande é o shell.'},
    {'type': 'cards', 'title': 'Os curingas', 'stamp': 'muito importante', 'cols': 4, 'cards': [
        ['?', 'exatamente 1', 'caractere qualquer'], ['*', '0 ou mais', 'caracteres'],
        ['[Tt]', 'um destes', 'T ou t; <code>[a-z]</code> = intervalo'], ['[^t]', 'qualquer um', '<b>menos</b> t (ou <code>[!t]</code>)']],
     'foot': 'O <code>*</code> <b>não</b> casa arquivos ocultos (que começam com ponto).'},
    {'type': 'table', 'title': 'Treine a leitura', 'head': ['Padrão', 'Casa com'], 'rows': [
        ['*.txt', 'Termina em .txt'],
        ['test?.txt', 'test + 1 caractere + .txt → test1.txt'],
        ['test.???', 'test. + exatamente 3 caracteres → test.abc'],
        ['[Tt]este', 'Teste ou teste'],
        ['[^Tt]este', 'reste, peste… (qualquer letra menos T/t)'],
        ['t[0-9][0-9]', 't + 2 dígitos → t42']]},
    {'type': 'quiz', 'q': 'Qual padrão casa com "teste" e "Teste", mas não com "reste"?',
     'o': ['[^Tt]este', '[Tt]este', '?este', '*este'], 'a': 1,
     'e': '<code>[Tt]este</code>. O <code>[^Tt]este</code> casaria justamente o reste.'},

    # 8
    {'type': 'chapter', 'n': 8, 'title': 'find e locate', 'short': 'find e locate', 'sub': 'Buscar no disco, ou num índice.'},
    {'type': 'bullets', 'title': 'find', 'stamp': 'muito importante', 'items': [
        'O <b>caminho vem antes</b> das opções: <code>find /usr -name \'x\'</code>.',
        '<code>-name</code> diferencia maiúsculas · <code>-iname</code> não diferencia.',
        '<code>-type f</code> arquivo · <code>d</code> diretório · <code>l</code> link. Também <code>-size +1G</code>, <code>-user</code>, <code>-perm 755</code>, <code>-links 3</code>, <code>-empty</code>.',
        '<code>-mtime</code>, <code>-atime</code>, <code>-ctime</code> em <b>dias</b>; <code>-mmin</code>, <code>-amin</code>, <code>-cmin</code> em <b>minutos</b>.']},
    {'type': 'cards', 'title': 'O sinal muda tudo', 'stamp': 'cai na prova', 'cols': 3, 'cards': [
        ['+90', 'mais de', '<code>-atime +90</code>: não acessado há <b>mais</b> de 90 dias'],
        ['-10', 'menos de', '<code>-mtime -10</code>: modificado há <b>menos</b> de 10 dias'],
        ['5', 'exatamente', '<code>-mtime 5</code>: há <b>exatamente</b> 5 dias']]},
    {'type': 'table', 'title': '-exec: agir sobre o que achou', 'head': ['Forma', 'Executa'], 'rows': [
        ['-exec cmd {} \\;', 'Uma vez <b>por arquivo</b> encontrado'],
        ['-exec cmd {} +', 'Uma vez só, para <b>todos</b> juntos'],
        ['find / -atime +90 -exec rm {} \\;', 'Remove os não acessados há mais de 90 dias'],
        ['find / -perm 755 -exec chmod 750 {} +', 'Troca a permissão de todos de uma vez']],
     'foot': 'O <code>{}</code> é trocado pelos arquivos encontrados.'},
    {'type': 'vs', 'title': 'find × locate', 'a': ['find', [
        'Percorre o disco <b>na hora</b>', 'Mais lento', 'Sempre atualizado', 'Muitos critérios']],
     'b': ['locate', ['Consulta um <b>índice</b>', 'Muito mais rápido', 'Só até o último <code>updatedb</code>', 'Basicamente o nome']],
     'foot': 'O índice fica em <code>/var/lib/mlocate/mlocate.db</code>.'},
    {'type': 'quiz', 'q': 'find /usr -mtime -100 encontra:',
     'o': ['Alterados há exatamente 100 dias', 'Conteúdo alterado há menos de 100 dias', 'Alterados há mais de 100 dias', 'Acessados há menos de 100 dias'], 'a': 1,
     'e': '<b>-</b> = menos de · <b>+</b> = mais de · sem sinal = exatamente. E <b>m</b>time = modificação.'},

    # 9
    {'type': 'chapter', 'n': 9, 'title': 'grep', 'short': 'grep', 'sub': 'Filtrar linhas por texto ou expressão regular.'},
    {'type': 'table', 'title': 'As chaves do grep', 'stamp': 'muito importante', 'head': ['Chave', 'Faz'], 'rows': [
        ['-v', '<b>Inverte</b>: as linhas que NÃO casam'],
        ['-i', 'Ignora maiúsculas/minúsculas'],
        ['-n · -c', 'Número da linha · só <b>conta</b>'],
        ['-l · -r', 'Só o nome do arquivo · recursivo'],
        ['-F · -E', '<b>fgrep</b> (texto fixo) · <b>egrep</b> (regex estendida)']]},
    {'type': 'cards', 'title': 'Regex básica', 'cols': 4, 'cards': [
        ['^', 'início', 'da linha'], ['$', 'fim', 'da linha'], ['.', '1 caractere', 'qualquer'], ['^$', 'linha', 'vazia']],
     'foot': 'Para o ponto literal: <code>\\.</code> ou <code>fgrep</code>.'},
    {'type': 'term', 'title': 'grep no backup.sh do fichário', 'lines': [
        ('cmd', "grep -v '^#' backup.sh | grep -c ftp"), ('out', '1'),
        ('cm', '# tira os comentários e conta as linhas com ftp'),
        ('cmd', "grep -n '^$' backup.sh"), ('out', '4:'), ('out', '8:'), ('out', '11:'),
        ('cm', '# números das linhas vazias')]},
    {'type': 'quiz', 'q': "grep -i 'ftp.' backup.sh casa com:",
     'o': ['Só "ftp." com ponto literal', '"ftp" seguido de qualquer caractere', 'Só linhas que terminam com ftp', 'Nada, é inválido'], 'a': 1,
     'e': 'O <code>.</code> é "qualquer caractere". Para o ponto literal: <code>\'ftp\\.\'</code> ou fgrep.'},

    # 10
    {'type': 'chapter', 'n': 10, 'title': 'Filtros que parecem SQL', 'short': 'Filtros', 'sub': 'cut, sort, uniq, head, tail e wc.'},
    {'type': 'table', 'title': 'Cada filtro, uma cláusula', 'stamp': 'muito importante', 'head': ['Filtro', 'SQL · chaves'], 'rows': [
        ['cut', '<b>SELECT</b> · <code>-d</code> delimitador, <code>-f</code> campos'],
        ['sort', '<b>ORDER BY</b> · <code>-t</code> delim., <code>-k</code> coluna, <code>-n</code> numérico, <code>-r</code> decrescente'],
        ['uniq', '<b>DISTINCT</b> · <code>-c</code> conta, <code>-d</code> repetidas, <code>-u</code> únicas'],
        ['head', '<b>LIMIT</b> · 10 primeiras; <code>-5</code>'],
        ['tail', '<b>OFFSET</b> · 10 últimas; <code>-f</code> acompanha o arquivo'],
        ['wc', '<b>COUNT</b> · <code>-l</code> linhas, <code>-w</code> palavras, <code>-c</code> caracteres']]},
    {'type': 'term', 'title': 'Pipes com filtros', 'lines': [
        ('cmd', 'cut -d: -f1 /etc/passwd | head -3'), ('out', 'root'), ('out', 'daemon'), ('out', 'bin'),
        ('cmd', 'cut -d: -f7 /etc/passwd | sort | uniq -c'), ('out', '      3 /bin/bash'), ('out', '      1 /bin/zsh'), ('out', '      8 /usr/sbin/nologin')],
     'cap': 'O <code>uniq</code> só junta linhas <b>vizinhas</b>: por isso vem depois do <code>sort</code>.'},
    {'type': 'quiz', 'q': 'Por que costuma-se usar sort antes do uniq?',
     'o': ['Para economizar memória', 'O uniq só junta linhas repetidas vizinhas', 'O uniq só funciona em arquivos de texto', 'Não é necessário'], 'a': 1,
     'e': '<code>sort | uniq -c</code> conta cada linha certinho.'},

    # 11
    {'type': 'chapter', 'n': 11, 'title': 'Ligando comandos', 'short': 'Redirecionamento', 'sub': ';, |, >, >>, 2>, tee e xargs.'},
    {'type': 'vs', 'title': '; × |', 'a': ['; concatena', [
        'Roda um <b>depois</b> do outro', 'Independentes', '<code>cd /etc ; cat hosts</code>']],
     'b': ['| conecta (pipe)', ['A <b>saída</b> de um vira a <b>entrada</b> do outro', '<code>ls -R /usr | grep README</code>']]},
    {'type': 'cards', 'title': 'Os três fluxos', 'stamp': 'cai na prova', 'cols': 3, 'cards': [
        ['0', 'stdin', 'Entrada padrão'], ['1', 'stdout', 'Saída normal'], ['2', 'stderr', 'Erros']]},
    {'type': 'table', 'title': 'Redirecionar', 'head': ['Operador', 'Faz'], 'rows': [
        ['>  (ou 1>)', 'Manda a saída para o arquivo, <b>sobrescrevendo</b>'],
        ['>>', '<b>Acrescenta</b> no final do arquivo'],
        ['2>', 'Manda os <b>erros</b> para o arquivo'],
        ['| tee arq', 'Mostra na tela <b>e</b> grava (<code>-a</code> acrescenta)'],
        ['| xargs cmd', 'A entrada vira <b>argumentos</b> do comando']]},
    {'type': 'term', 'title': 'Erros para um lado, saída para o outro', 'lines': [
        ('cmd', 'ls notas.txt /ghost > saida.txt'),
        ('out', "ls: não foi possível acessar '/ghost': Arquivo ou diretório inexistente"),
        ('cm', '# o erro (stderr) continua na tela; o notas.txt foi para o arquivo'),
        ('cmd', 'ls /ghost 2> erros.txt'),
        ('cm', '# agora nada aparece: o erro foi para erros.txt')]},
    {'type': 'box', 'kind': 'tip', 'label': 'Pipe × xargs', 'body': [
        '<code>ls | cat</code> mostra a <b>lista de nomes</b>: o cat recebe texto pela entrada. É igual a <code>ls</code>.',
        '<code>ls | xargs cat</code> mostra o <b>conteúdo</b> dos arquivos: o xargs passa os nomes como argumentos.']},
    {'type': 'quiz', 'q': 'ls > arq × ls >> arq:',
     'o': ['> acrescenta; >> sobrescreve', '> sobrescreve o arquivo; >> acrescenta no final', 'São iguais', '>> redireciona os erros'], 'a': 1,
     'e': '<code>&gt;</code> sobrescreve · <code>&gt;&gt;</code> acrescenta · <code>2&gt;</code> erros.'},
    {'type': 'quiz', 'q': 'Qual o número do fluxo de erros (stderr)?',
     'o': ['0', '1', '2', '3'], 'a': 2,
     'e': 'stdin 0 · stdout 1 · <b>stderr 2</b>.'},

    # 12
    {'type': 'chapter', 'n': 12, 'title': 'ftp e o backup', 'short': 'ftp', 'sub': 'A atividade que junta tudo.'},
    {'type': 'term', 'title': 'ftp', 'lines': [
        ('cmd', 'ftp'),
        ('cmd', 'open ftp.dlptest.com', 'ftp> '),
        ('cmd', 'get backup.tar.gz', 'ftp> '), ('cm', '# baixa um'),
        ('cmd', 'mput backup.???', 'ftp> '), ('cm', '# envia vários (aceita glob)'),
        ('cmd', 'quit', 'ftp> ')],
     'cap': '<code>get</code>/<code>put</code> um arquivo · <code>mget</code>/<code>mput</code> vários · <code>lcd</code> muda o diretório local.'},
    {'type': 'box', 'kind': 'tip', 'label': 'O backup.sh da atividade', 'body': [
        'Empacota com <code>tar</code>, envia por <code>ftp</code> e roda a cada 5 minutos pelo <code>crontab</code>:',
        '<code>*/5 * * * * bash /path/to/backup.sh</code>']},
    {'type': 'quiz', 'q': 'No ftp, qual comando baixa vários arquivos de uma vez?',
     'o': ['get', 'mget', 'mput', 'lcd'], 'a': 1,
     'e': '<b>mget</b> baixa vários; get baixa um; put e mput enviam.'},

    # resumo
    {'type': 'chapter', 'n': 13, 'title': 'Resumão', 'short': 'Resumão', 'sub': 'O mínimo do tópico 6.'},
    {'type': 'bullets', 'title': 'Para levar para a prova (1/2)', 'small': True, 'items': [
        '<code>which</code> caminho · <code>file --mime-type</code> · <code>$( )</code> saída vira argumento',
        '<code>ls -r</code> inverte · <code>-R</code> recursivo · <code>-u</code> acesso · <code>-a</code> ocultos',
        '<code>\\</code>: continua a linha / protege caractere',
        '<code>export</code> = ambiente (filhos herdam) · sem export = shell',
        'crontab: <b>min hora dia mês dia-sem</b> · <code>-e -l -r</code>',
        '<code>cp -r</code> para dentro se o destino existe · <code>mv</code> renomeia']},
    {'type': 'bullets', 'title': 'Para levar para a prova (2/2)', 'small': True, 'hold': 3, 'items': [
        'tar <b>c</b>ria <b>t</b>lista e<b>x</b>trai · z gzip · v · f nome',
        'Glob: <code>?</code> 1 · <code>*</code> 0+ · <code>[Tt]</code> · <code>[^t]</code>',
        'find <code>+5</code> mais · <code>-5</code> menos · <code>5</code> exato · <code>\\;</code> por arquivo · <code>+</code> todos',
        'grep <code>-v -i -n -c</code> · <code>^</code> início · <code>$</code> fim · <code>.</code> 1 char',
        'cut SELECT · sort ORDER BY · uniq DISTINCT · head LIMIT · tail OFFSET · wc COUNT',
        '<code>&gt;</code> sobrescreve · <code>&gt;&gt;</code> acrescenta · <code>2&gt;</code> erros · 0/1/2']},
    {'type': 'cover', 'num': 'FIM', 'kick': 'Fim da série de videoaulas 1 a 6', 'title': 'Agora é treinar',
     'sub': 'No fichário: os laboratórios de glob, find, grep, pipes e redirecionamento, e o simulado com a matéria toda.', 'pen': 'Boa prova!'},
]
