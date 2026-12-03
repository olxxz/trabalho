(function () {
  const { H } = SISOP;
  SISOP.page({
    id: 't9', num: '9', short: 'Filesystems', title: 'Filesystems (sistemas de arquivos)', color: 'var(--t9)',
    render() {
      return `
      <span class="kicker">Tópico 9</span>
      <h1>Filesystems</h1>
      <p class="lead">Como uma partição vira um lugar organizado para guardar arquivos: inodes, blocos, MACtime, tipos de alocação, FAT, NTFS, Ext, journaling e links.</p>
      <nav class="page-toc" data-toc></nav>

      ${H.sec('t9-base', 'O básico: FS, VFS, área de controle e área de dados', `
        ${H.tldr([
          '<b>Filesystem</b>: existe em cada partição para <b>armazenar e organizar</b> o acesso aos dados.',
          '<b>VFS</b> (Virtual Filesystem): interface entre o <b>kernel</b> e os FS, permite reconhecer <b>vários tipos</b> de FS.',
          '<b>Área de controle</b> = <b>metadados</b> sobre os arquivos. <b>Área de dados</b> = o conteúdo de verdade.',
          'Tanto dados quanto inodes ficam guardados <b>dentro de blocos</b>.'
        ])}
        ${H.eli5('Uma biblioteca', `<p>A <b>área de dados</b> são as prateleiras com os livros. A <b>área de controle</b> é o fichário da recepção: cada ficha (inode) diz de quem é o livro, quando foi emprestado, o tamanho e <b>em qual prateleira ele está</b>. O <b>VFS</b> é o bibliotecário que sabe ler fichas de vários formatos diferentes (ext4, FAT, NTFS…).</p>`)}
      `)}

      ${H.sec('t9-ext', 'Estrutura do Ext: block groups, superbloco, bitmaps e inodes', `
        ${H.tldr([
          '<b>Boot block</b>: dados críticos para dar boot e achar o resto.',
          '<b>Block groups</b>: o disco é dividido em grupos; cada um tem suas próprias áreas de controle.',
          '<b>Superbloco</b>: nº de blocos/inodes, estado do FS (<b>replicado</b> em cada grupo).',
          '<b>GDT</b> (Group Descriptor Table): contagens e ponteiros para bitmaps e tabela de inodes.',
          '<b>Bitmaps</b> de blocos e de inodes: <b>1 = ocupado</b>, <b>0 = livre</b>. Consultados ao criar arquivo.',
          '<b>Tabela de inodes</b>: inodes de <b>256 bytes</b>, em sequência, achados pelo <b>número</b>.'
        ])}
        ${H.widget('extlayout', 'layout_ext4', 'Clique em cada parte de um block group para ver o que ela guarda.')}
        <h3>Ferramentas para espiar</h3>
        ${H.table(['Comando', 'O que mostra'], [
          ['<code>dd if=/dev/sda2 bs=512 count=1 skip=2 | xxd</code>', 'Dump cru do 3º setor (o superbloco). No offset 0x68 aparece o <b>UUID</b>.'],
          ['<code>dumpe2fs /dev/sda2</code>', 'Informações do superbloco de cada grupo (Inode count, Block size 4096, Inode size 256, Blocks per group 32768…).'],
          ['<code>ls -i</code>', 'Número do inode de cada arquivo.'],
          ['<code>debugfs</code> → <code>stat</code>, <code>imap</code>, <code>bmap</code>', 'Depurador: info do inode, onde ele está, quais blocos físicos o arquivo usa.']
        ])}
        ${H.term(`$ sudo dumpe2fs /dev/sda2 | less
Filesystem UUID:   7f669e0f-9b54-4db4-97d9-28ac89679ee3
Inode count:       15597568
Block count:       62383360
Block size:        4096
Blocks per group:  32768
Inodes per group:  8192
Inode size:        256`)}
        ${H.note('32768 blocos por grupo = 4096 bytes × 8 bits. Um bloco de bitmap de 4 KB controla exatamente 32768 blocos!')}
      `)}

      ${H.sec('t9-inode', 'inode: a ficha de cada arquivo', `
        ${H.tldr([
          'Cada arquivo ou diretório é controlado por <b>um único inode</b>.',
          'O inode guarda <b>todos os metadados EXCETO o nome</b>.',
          'O <b>nome</b> fica guardado no <b>diretório</b>.',
          '<b>Diretórios são arquivos</b>: uma lista "nome → número do inode".',
          'Bloco padrão = <b>4096 bytes (4 KB)</b>.'
        ])}
        <div class="cards">
          <div class="card" style="--c:var(--t9)"><h4>O inode TEM</h4><p>tipo · permissões (mode) · dono (UID) · grupo (GID) · tamanho · <b>mtime, atime, ctime</b> · contador de links · <b>ponteiros para os blocos</b> de dados</p></div>
          <div class="card" style="--c:var(--red-pen)"><h4>O inode NÃO TEM</h4><p>o <b>nome</b> do arquivo! O nome está na entrada do diretório que aponta para o inode.</p></div>
        </div>
        ${H.term(`$ sudo debugfs /dev/sda2
debugfs: stat ~/me.jpeg
Inode: 3408881   Type: regular   Mode: 0664
User: 1000   Group: 1000   Size: 4762
Links: 1   Blockcount: 16 (16 x 512B = 8KB)
 ctime: Fri Sep  6 20:11:02 2024
 atime: Sun Oct 27 20:41:41 2024
 mtime: Mon Sep 13 10:49:34 2021
EXTENTS: (0-1): 13664276-13664277`)}
        ${H.eli5('Por que esse arquivo de 4762 bytes ocupa 8 KB?', `<p>O arquivo precisa de mais que 1 bloco de 4 KB (4096 B), então ganha <b>2 blocos</b> = 8 KB. O espaço que sobrou no 2º bloco (8192 − 4762 = 3430 bytes) fica desperdiçado: isso é a <b>fragmentação interna</b> (slack). Veremos já já.</p>`)}
      `, { stamp: 'cai na prova' })}

      ${H.sec('t9-mac', 'MACtime: mtime, atime e ctime', `
        ${H.tldr([
          '<b>M = mtime</b> (Modify): modificação do <b>conteúdo</b>.',
          '<b>A = atime</b> (Access): <b>acesso/leitura</b> do conteúdo.',
          '<b>C = ctime</b> (status Change): mudança de <b>atributos/metadados</b> (permissão, dono…). NÃO é "creation"!',
          '<code>ls -l</code> mostra o mtime · <code>ls -lu</code> mostra o atime.',
          '<code>touch</code>: atualiza o MACtime (cria arquivo vazio se não existir). Mudar M ou A <b>muda o C automaticamente</b>.'
        ])}
        ${H.widget('mactime', 'simulador_mactime', 'Faça ações no arquivo e veja qual dos três horários muda.')}
        ${H.table(['touch', 'Função'], [
          ['<code>-a</code>', 'Altera data/hora de <b>acesso</b> para agora.'],
          ['<code>-m</code>', 'Altera data/hora de <b>modificação</b> para agora.'],
          ['<code>-t</code>', 'Data personalizada no formato <code>[[CC]YY]MMDDhhmm[.ss]</code>.'],
          ['<code>-d</code>', 'Data em formato flexível: <code>yesterday</code>, <code>"2 weeks ago"</code>, <code>next Friday</code>…']
        ])}
        ${H.term(`# touch file                    // cria ou atualiza
# touch -m file                 // só mtime (e ctime junto)
# touch -a -d "2 weeks ago" file
# ls -lu file                   // confere o atime`)}
      `, { stamp: 'cai na prova' })}

      ${H.sec('t9-frag', 'Fragmentação', `
        ${H.tldr([
          '<b>Fragmentar arquivo</b>: quebra na sequência dos dados dele.',
          '<b>Fragmentar disco</b>: quebra na sequência de espaços livres contíguos.',
          '<b>Fragmentação interna</b>: espaço desperdiçado <b>dentro</b> de um bloco (slack).',
          '<b>Fragmentação externa</b>: espaços livres espalhados em blocos <b>não contíguos</b>.',
          'Em <b>HDD</b> deixa o acesso lento (por isso existe <b>desfragmentação</b>). Em <b>flash/SSD não faz diferença</b>: não há cabeça de leitura que se move.'
        ])}
        ${H.eli5('Interna × externa com copos', `<p>Os blocos são copos de 4 KB. Se você tem 5 KB de suco, precisa de 2 copos e o segundo fica quase vazio: isso é <b>interna</b> (desperdício dentro do copo). Se na prateleira os copos vazios estão espalhados — um aqui, outro lá no fim — e você queria 3 copos lado a lado, é <b>externa</b>.</p>`)}
      `)}

      ${H.sec('t9-alloc', 'Tipos de alocação: contígua, encadeada e indexada', `
        ${H.tldr([
          '<b>Contígua</b>: arquivo inteiro em blocos seguidos. Precisa só do <b>1º bloco + tamanho</b>. Problema: <b>fragmentação externa</b>. Usada no CD-ROM (<b>ISO 9660</b>).',
          'Estratégias: <b>first-fit</b> (1º espaço que cabe) · <b>best-fit</b> (o <b>menor</b> que cabe) · <b>worst-fit</b> (o <b>maior</b>).',
          '<b>Encadeada</b>: cada bloco tem um <b>ponteiro para o próximo</b>. Gasta espaço com ponteiros e só permite acesso sequencial. A <b>FAT</b> usa uma lista encadeada <b>separada</b> (a tabela).',
          '<b>Indexada</b>: o inode guarda ponteiros para os blocos (<b>até 12 diretos</b> para arquivos pequenos). Blocos de índice podem ficar em <b>cache na RAM</b>.',
          'NTFS e Ext4 usam <b>árvore B+</b> para indexar arquivos em diretórios grandes.'
        ])}
        ${H.widget('alloc', 'simulador_de_alocacao', 'Escolha o método, crie e apague arquivos. Veja como cada um ocupa os 32 blocos do disco.')}
      `, { stamp: 'cai na prova' })}

      ${H.sec('t9-fat', 'FAT, FAT16, FAT32, exFAT e vFAT', `
        ${H.tldr([
          'FAT = File Allocation Table (desde 1977). Estrutura: <b>boot sector + FAT + root directory + área de dados</b>.',
          'Cada diretório = tabela de entradas de <b>32 bytes</b>: nome, tamanho, MACtime e <b>1º cluster</b>.',
          '<b>FAT16</b>: 2¹⁶ = 65.536 clusters. Com cluster de 512 B → 32 MB; com 32 KB → 2 GB. Slack pode chegar a <b>25%</b>.',
          '<b>FAT32</b> (1996): 2³² endereços. <b>exFAT</b> (2006): arquivos até 16 EB, partições até 128 PB.',
          '<b>vFAT</b>: truque do <b>LFN</b> (nomes longos) mantendo compatibilidade.',
          'Desvantagens: <b>sem permissões</b> e <b>corrompe fácil</b> em queda de energia.'
        ])}
        ${H.widget('fat16', 'calculadora_fat16', 'Mude o tamanho do cluster: veja o tamanho máximo da partição e o desperdício de um arquivo.')}
        ${H.table(['Cluster', 'Partição máxima em FAT16'], [
          ['1 KB', '64 MB'], ['2 KB', '128 MB'], ['4 KB', '256 MB'], ['8 KB', '512 MB'], ['16 KB', '1 GB'], ['32 KB', '2 GB']
        ])}
        ${H.term(`$ sudo fatcat -L 3 /dev/sda1      // lista o cluster 3
d  ./        c=3
d  ../       c=0
d  ubuntu/   c=4
d  BOOT/     c=1071
$ sudo fatcat -@ 6224 /dev/sda1   // segue a corrente
Next cluster:  FAT1: 6225   FAT2: 6225
Chain is contiguous`)}
        <p>Repare: <b>FAT1 e FAT2</b> — existem duas cópias da tabela. O suporte a FAT no Linux foi feito por <b>engenharia reversa</b>; a Microsoft entrou na Open Invention Network em 2019.</p>
        <h3>As 2 desvantagens do FAT <span class="stamp">cai na prova</span></h3>
        <ol>
          <li><b>Sem permissões</b>: qualquer usuário lê/escreve tudo. (Unix/Linux usam o modelo <b>POSIX</b>; o NTFS usa <b>ACL</b> — Access Control List.)</li>
          <li><b>Corrupção</b> por falta de energia: perde-se a consistência entre área de controle e área de dados.</li>
        </ol>
      `)}

      ${H.sec('t9-journal', 'Por que o disco corrompe e como o journaling salva', `
        ${H.tldr([
          'Salvar um arquivo é uma <b>sincronização crítica</b> de 3 passos: 1) excluir os dados antigos da indexação; 2) escrever o conteúdo da memória no disco; 3) inserir nome e localização na área de controle.',
          'Se a energia cai no meio: <b>dados existem sem inode</b>, ou <b>inode existe sem dados</b>.',
          '<b>Journaling</b>: o FS mantém um <b>log (diário) das alterações</b>, como o log de transações de um banco de dados.',
          'Usa um <b>buffer circular</b> (estrutura de tamanho fixo).',
          'Recupera em <b>segundos</b> o que levaria minutos com o <code>fsck</code>.'
        ])}
        ${H.widget('journal', 'queda_de_energia.sim', 'Salve um arquivo e puxe a tomada no meio. Compare com e sem journaling.')}
      `)}

      ${H.sec('t9-fs', 'NTFS, Ext2/3/4, JFS, XFS, ReiserFS, Btrfs e ZFS', `
        ${H.tldr([
          '<b>NTFS</b>: jornalado, do Windows NT. <b>MFT</b> com 12,5% reservado; registro de <b>1 KB</b> por arquivo (≈ inode); arquivos < 512 B cabem <b>dentro</b> do registro; compatível com POSIX; ACL.',
          '<b>Ext2</b> (1993, Rémy Card): <b>NÃO</b> jornalado, bom para pendrive (escreve menos).',
          '<b>Ext3</b> (2001, Stephen Tweedie): Ext2 <b>+ journaling</b>.',
          '<b>Ext4</b> (2006): arquivo até 16 TB, partição até 1 EB.',
          '<b>JFS</b> (IBM, 1990) e <b>XFS</b> (SGI, 1993): 64 bits, para <b>arquivos grandes</b>.',
          'Nova geração (anos 2010): <b>copy-on-write</b> → <b>Btrfs</b> (Oracle, árvores B) e <b>ZFS</b> (Sun, <b>128 bits</b>).'
        ])}
        ${H.table(['FS', 'Quem / quando', 'Destaque'], [
          ['NTFS', 'Microsoft, Windows NT', 'Jornalado. Cluster padrão 4 KB. Volume até 16 TB (cluster 4K) ou 256 TB (64K). MFT espelhada no fim do FS.'],
          ['JFS', 'IBM, 1990', '64 bits, jornalado, feito para BDs: poucos arquivos grandes (área de controle pequena).'],
          ['XFS', 'Silicon Graphics, 1993 (IRIX)', '64 bits, jornalado, projetado para arquivos grandes.'],
          ['Ext2', 'Rémy Card, 1993', 'Primeiro FS Linux. Não jornalado. Ideal para pendrives.'],
          ['Ext3', 'Stephen Tweedie, 2001', 'Ext2 com journaling (kernel 2.4+).'],
          ['Ext4', '2006', 'Arquivo de 2 → 16 TB; partição de 32 TB → 1 EB.'],
          ['ReiserFS', 'Hans Reiser', 'Árvores balanceadas (dancing trees na v4). Junta arquivos pequenos e "finais" de arquivos no mesmo bloco. Em decadência.'],
          ['Btrfs', 'Oracle, 2007 (estável 2014)', 'B-tree File System, copy-on-write.'],
          ['ZFS', 'Sun Microsystems, 2005 (OpenZFS 2010)', '128 bits. "Encher exigiria mais energia que ferver os oceanos."']
        ])}
        <h3>Atributos do registro MFT (NTFS)</h3>
        ${H.table(['Atributo', 'Guarda'], [
          ['<code>$STANDARD_INFORMATION</code>', 'Timestamps, tamanho, permissões, estados (READONLY, HIDDEN, SYSTEM, COMPRESSED, ENCRYPTED…).'],
          ['<code>$FILE_NAME</code>', 'Nome do arquivo/diretório.'],
          ['<code>$SECURITY_DESCRIPTOR</code>', 'Permissões de segurança (ACL).'],
          ['<code>$DATA</code>', 'Ponteiros para os clusters com o conteúdo (ou o conteúdo, se for pequeno).'],
          ['<code>$INDEX_ROOT</code> / <code>$INDEX_ALLOCATION</code>', 'Índices do conteúdo de diretórios.'],
          ['<code>$BITMAP</code>', 'Clusters usados.'],
          ['<code>$OBJECT_ID</code>', 'GUID único do arquivo.']
        ])}
        <h3>Copy-on-write (CoW)</h3>
        <p>Em vez de sobrescrever um bloco, o FS escreve a nova versão em outro lugar e só depois atualiza os metadados. Os <b>metadados controlam as versões</b> das mudanças (permite snapshots).</p>
        <h3>Apagar não apaga</h3>
        <p>Apagar um arquivo de 4 GB leva menos de 10 s porque o FS só <b>marca os blocos como livres</b>. Os dados <span class="hl">continuam na área de dados</span> até outro arquivo ser escrito por cima.</p>
      `)}

      ${H.sec('t9-links', 'Hard link × soft link', `
        ${H.tldr([
          '<code>ln original novo</code> = <b>hard link</b>: um <b>segundo nome para o mesmo inode</b>. Controlado pelo diretório.',
          'Hard link: <b>não vale para diretórios</b> e só na <b>mesma partição</b> (inode é por partição).',
          '<code>ln -s original novo</code> = <b>soft link</b> (simbólico): <b>arquivo novo, com inode próprio</b>, que aponta para o <b>nome</b> do outro.',
          'Soft link aparece com <code>l</code> e seta (<code>-&gt;</code>) no <code>ls -l</code>.',
          'Renomear/apagar o original <b>quebra o soft link</b>. O hard link continua funcionando.'
        ])}
        ${H.table(['', 'Hard link', 'Soft link'], [
          ['Inode', '<b>O mesmo</b> do original', '<b>Próprio</b> (novo)'],
          ['Aponta para', 'O inode (os dados)', 'O nome/caminho'],
          ['Diretórios?', 'Não', 'Sim'],
          ['Outra partição?', 'Não', 'Sim'],
          ['Se apagar o original', 'Continua funcionando', 'Fica quebrado'],
          ['No ls -l', 'Arquivo normal, contador de links aumenta', '<code>lrwxrwxrwx … nome -&gt; alvo</code>']
        ])}
        ${H.term(`$ ln 2001.bib 2002.bib          // hard link
$ ln -s 2001.bib 2003.bib       // soft link
$ ls -i 200*
7615420 2001.bib  7615420 2002.bib  7615421 2003.bib
// 2001 e 2002 = mesmo inode · 2003 = inode novo
$ ls -l 2003.bib
lrwxrwxrwx 1 jr jr 8 sept. 20 14:36 2003.bib -> 2001.bib`)}
        <p>Teste no terminal abaixo — o desenho mostra <b>nomes → inodes → blocos</b> ao vivo:</p>
        ${H.widget('shell', 'tux@linux: ~/aula', '', 'data-preset="links"')}
      `, { stamp: 'cai na prova' })}

      <div class="pager"><a class="btn" href="#/t8">← Tópico 8</a><a class="btn primary" href="#/tp">Processos →</a></div>`;
    }
  });
})();
