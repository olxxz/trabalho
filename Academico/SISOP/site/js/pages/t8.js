(function () {
  const { H } = SISOP;
  SISOP.page({
    id: 't8', num: '8', short: 'Discos', title: 'Discos e partições', color: 'var(--t8)',
    render() {
      return `
      <span class="kicker">Tópico 8</span>
      <h1>Discos e partições</h1>
      <p class="lead">Do botão de ligar até o kernel: memórias, como um HD guarda dados, nomes dos dispositivos em <code>/dev</code>, montagem, MBR, GPT e UEFI.</p>
      <nav class="page-toc" data-toc></nav>

      ${H.sec('t8-mem', 'Boot e memórias (ROM, BIOS, CMOS)', `
        ${H.tldr([
          '<b>Boot</b> vem de "pull oneself up by one\'s bootstraps": se levantar pelos próprios meios.',
          '<b>BIOS</b> (Basic Input/Output System) fica gravado num chip de <b>ROM</b>.',
          '<b>CMOS</b> = RAM alimentada por <b>bateria</b> (~10 anos): guarda configurações do BIOS (sequência de boot, senha, data/hora).',
          '<b>PROM</b> (1956) grava 1 vez · <b>EPROM</b> (1971) apaga com <b>ultravioleta</b> · <b>EEPROM</b> (1978) apaga com <b>carga elétrica</b> · <b>Flash</b> = derivada da EEPROM, permite atualizar o BIOS.',
          '<b>Memória secundária</b> = "fora" do processador, guarda muita coisa (HD, SSD...).'
        ])}
        ${H.table(['Memória', 'Característica'], [
          ['ROM', 'Só leitura. Onde mora o BIOS/firmware.'],
          ['PROM', 'Programmable ROM. Escrita com dispositivo especial, <b>não modificável</b> depois (1956).'],
          ['EPROM', 'Erasable PROM. Apagada com <b>radiação ultravioleta</b> (1971).'],
          ['EEPROM', 'Electrically Erasable PROM. Modificável por <b>carga elétrica</b> (1978).'],
          ['Flash ROM', 'Não-volátil, moderna, derivada da EEPROM. Firmware reprogramável (atualizar BIOS).'],
          ['CMOS', 'RAM com bateria. Guarda as <b>configurações</b> do BIOS.']
        ])}
        ${H.eli5('BIOS × CMOS, qual a diferença?', `<p>O <b>BIOS</b> é o <b>programa</b> (fica na ROM/Flash). O <b>CMOS</b> é o <b>caderninho de anotações</b> desse programa (qual disco dar boot, que horas são). Se a bateria acabar, o caderninho apaga e o relógio volta para 2000 — mas o programa BIOS continua lá.</p>`)}
      `)}

      ${H.sec('t8-hd', 'Como um HD funciona: pratos, trilhas, setores e blocos', `
        ${H.tldr([
          'HD = disco rígido = memória de massa. 1º HD: <b>IBM 305 RAMAC (1956)</b>, 50 discos, 5 MB.',
          '<b>Discos/pratos</b>: superfícies magnéticas. <b>Trilhas</b>: círculos concêntricos. <b>Setores</b>: pedaços de uma trilha.',
          'Setor = tamanho fixo, normalmente <b>512 bytes</b>.',
          '<b>Bloco (cluster)</b> = grupo de setores. Padrão: <b>8 setores × 512 B = 4096 B (4 KB)</b>.',
          '<b>CHS</b> (Cylinder-Head-Sector): endereçamento antigo. <b>LBA</b> (Logical Block Addressing): moderno, linear, numera os setores em sequência (HD e SSD).'
        ])}
        ${H.widget('hdd3d', 'hd_3d.glb', 'Arraste para girar. Use os botões para destacar cada parte.')}
        ${H.table(['Termo', 'O que é'], [
          ['Prato (disco)', 'Superfície física onde os dados são gravados (os dois lados).'],
          ['Trilha', 'Círculo concêntrico em cada superfície.'],
          ['Cilindro', 'A mesma trilha em todos os pratos, empilhada (o "C" do CHS).'],
          ['Cabeça (head)', 'Eletroímã que lê/grava, uma por superfície (o "H" do CHS).'],
          ['Setor', 'Fatia de uma trilha, 512 bytes (o "S" do CHS).'],
          ['Bloco / cluster', 'Grupo de setores que o sistema de arquivos usa como unidade (4 KB).']
        ])}
        <h3>SSD e memória flash</h3>
        <ul>
          <li>Flash inventada por <b>Dr. Masuoka (Toshiba)</b> em 1980; Intel lançou o 1º chip flash NOR em 1988.</li>
          <li>Transistor normalmente não conduz (nível 0); tensão positiva alta faz corrente passar (nível 1). Apagar = descarregar.</li>
          <li><b>NAND</b> = alta <b>densidade</b> de armazenamento (SSDs, pendrives). <b>NOR</b> = <b>leitura rápida</b>.</li>
          <li>No SSD <span class="hl">não há trilha nem setor</span>: só blocos, que são sequências de páginas. "Setor" vira uma abstração.</li>
          <li><b>NVMe</b> (Non-Volatile Memory Express): até <b>7× mais rápido</b> que SSD SATA.</li>
        </ul>
      `, { stamp: 'cai na prova' })}

      ${H.sec('t8-dev', 'Dispositivos em /dev e nomenclatura (hda, sda...)', `
        ${H.tldr([
          'Arquivo de dispositivo = interface para um <b>driver</b>. Fica em <code>/dev</code>.',
          '<b>Caractere</b> (<code>c</code> no ls -l): fluxo de caracteres, sem buffer, não endereçável (ex.: <code>tty</code>, terminal).',
          '<b>Bloco</b> (<code>b</code>): endereçável, com buffer (ex.: <code>sda</code>, discos). É o que se <b>monta</b>.',
          '<b>IDE</b>: <code>hda hdb hdc hdd</code>. <b>SCSI/SATA/SAS/USB</b>: <code>sda sdb sdc</code>... (sd = SCSI disk).',
          'Partições <b>primárias e estendida: 1 a 4</b>. Partições <b>lógicas: 5 em diante</b>.'
        ])}
        ${H.term(`$ ls -l /dev
crw-rw---- 1 root tty  4, 1 May  4 13:13 tty1     // c = caractere
$ ls -l /dev | grep "^b"
brw-rw---- 1 root disk 8, 0 oct. 8 19:20 sda      // b = bloco
brw-rw---- 1 root disk 8, 1 oct. 8 19:20 sda1
brw-rw---- 1 root disk 8, 2 oct. 8 19:20 sda2`)}
        <h3>IDE: 2 cabos, 2 discos cada</h3>
        <p>Placas-mãe antigas tinham 2 interfaces IDE (Integrated Drive Electronics), cada uma com um disco <b>master</b> e um <b>slave</b>:</p>
        ${H.table(['Interface', 'Master', 'Slave'], [
          ['IDE 1', '<code>/dev/hda</code>', '<code>/dev/hdb</code>'],
          ['IDE 2', '<code>/dev/hdc</code>', '<code>/dev/hdd</code>']
        ])}
        <p><b>SCSI</b> (Small Computer System Interface) é um barramento que conecta <b>vários dispositivos na mesma linha</b> (daisy chain). SATA, SAS e USB também aparecem como <code>sd</code>.</p>
        ${H.widget('devname', 'montador_de_nomes', 'Escolha a interface, o disco e a partição para ver o nome em /dev.')}
        ${H.eli5('Lendo /dev/sdb5 em voz alta', `<p><code>sd</code> = disco SCSI/SATA/USB · <code>b</code> = <b>segundo</b> disco (a = 1º, b = 2º, c = 3º…) · <code>5</code> = partição 5, que por ser ≥ 5 é uma <b>partição lógica</b> (dentro da estendida).</p>`)}
      `, { stamp: 'cai na prova' })}

      ${H.sec('t8-tools', 'Ver discos e montar: df, lsblk, fdisk, mount, umount, fstab', `
        ${H.tldr([
          '<code>df</code> (disk free): blocos usados/livres. <code>-h</code> humano · <code>-T</code> mostra o tipo de filesystem.',
          '<code>lsblk</code>: lista dispositivos de bloco. <code>-f</code> info dos filesystems (UUID) · <code>-p</code> caminho completo.',
          '<code>fdisk</code>: gerencia partições. <code>-l</code> lista · <code>-s</code> tamanho em blocos.',
          '<code>mount /dev/sdb1 /mnt</code>: 1º arg = o que montar, 2º = <b>diretório que já existe</b> (ponto de montagem).',
          '<code>umount /mnt</code> antes de tirar o dispositivo: <b>sincroniza</b> o cache de escrita.',
          '<b>UUID</b> = identificador de <b>128 bits</b>. <code>/etc/fstab</code> = o que montar no <b>boot</b>.'
        ])}
        ${H.table(['Comando / chave', 'Função'], [
          ['<code>df -h</code>', 'Uso dos discos em KB/MB/GB (inclui o espaço da área de controle).'],
          ['<code>df -T</code>', 'Mostra o filesystem de cada partição.'],
          ['<code>lsblk</code>', 'Árvore de discos e partições (NAME, MAJ:MIN, RM, SIZE, RO, TYPE, MOUNTPOINT).'],
          ['<code>lsblk -f</code>', 'Exibe FSTYPE, LABEL, UUID.'],
          ['<code>lsblk -p</code>', 'Exibe o caminho completo (<code>/dev/sda1</code>).'],
          ['<code>fdisk -l /dev/sda</code>', 'Lista as partições.'],
          ['<code>fdisk -s /dev/sda1</code>', 'Tamanho da partição em blocos.'],
          ['<code>fdisk -b N</code> / <code>-C N</code>', 'Fixa tamanho do setor / nº de cilindros.'],
          ['<code>mount -w</code>', 'Leitura e gravação (padrão).'],
          ['<code>mount -r</code>', 'Somente leitura.'],
          ['<code>mount -a</code>', 'Monta tudo que está no <code>/etc/fstab</code>.'],
          ['<code>umount /mnt</code>', 'Desmonta (grava o que estava no cache antes).']
        ])}
        ${H.term(`$ lsblk -fp
NAME        FSTYPE LABEL UUID        FSAVAIL FSUSE% MOUNTPOINT
/dev/sda
|-/dev/sda1 vfat         C6E0-9B61     505M     1% /boot/efi
|-/dev/sda2 ext4         7f669e0f...    85G    58% /
/dev/sdb    vfat   DISK  103B-E5B5    30,6M    99% /media/tux/DISK
# mount UUID="103B-E5B5" /mnt      // montar pelo UUID
# umount /mnt`)}
        <h3>Por que existe umount?</h3>
        <p>O Linux não grava tudo no disco na hora: guarda num <b>cache de escrita</b> (write-back caching, que melhora desempenho). O <code>umount</code> <span class="hl">garante a sincronização</span> dos dados antes de liberar a unidade. Tirar o pendrive sem desmontar pode perder dados.</p>
        <h3>Montar pelo nome × pelo UUID</h3>
        <p><code>/dev/sdb1</code> pode mudar (se você plugar outro disco antes, ele vira sdc1). O <b>UUID</b> (Universally Unique IDentifier, 128 bits) é <b>estável</b>: é do filesystem, não da porta. GUID é o nome que a Microsoft usa.</p>
        <h3>/etc/fstab (file systems table)</h3>
        ${H.term(`// <dispositivo>              <ponto>    <tipo> <opções>          <dump> <fsck>
UUID=7f669e0f-9b54-4db4...    /          ext4   errors=remount-ro  0      1
UUID=C6E0-9B61                /boot/efi  vfat   umask=0077         0      1`)}
        <p class="pen">O slide só diz: fstab define como as partições devem ser montadas no boot. A linha acima é um exemplo para você visualizar.</p>
      `)}

      ${H.sec('t8-mbr', 'MBR: os 512 bytes mais famosos do disco', `
        ${H.tldr([
          'Ordem dos boot loaders (LILO, GRUB): 1) procura boot loader no <b>início do disco</b>; 2) senão, a <b>partição primária ativa</b>; 3) senão, o <b>próximo dispositivo</b> da sequência de boot; 4) senão, mensagem de erro.',
          'MBR = <b>512 bytes</b> no início do HD.',
          '<b>446 bytes</b> boot loader + <b>64 bytes</b> tabela de partições + <b>2 bytes</b> assinatura <code>55AA</code>.',
          'Tabela = <b>4 entradas de 16 bytes</b> → só <b>4 partições primárias</b>.',
          'Partição <b>estendida</b> (tipo <code>05h</code>) resolve isso: dentro dela, lógicas encadeadas por <b>EBR</b>.'
        ])}
        ${H.widget('mbr', 'hexdump_mbr', 'Clique em cada área da barra e depois em uma entrada da tabela de partições para decodificar os bytes reais (do slide).')}
        <h3>Uma entrada de 16 bytes</h3>
        ${H.table(['Campo', 'Bytes'], [
          ['Status (ativa = <code>80h</code>)', '1'], ['CHS inicial', '3'], ['Tipo da partição (<code>83h</code> Linux, <code>05h</code> estendida…)', '1'],
          ['CHS final', '3'], ['Setor inicial (LBA)', '4'], ['Número de setores', '4']
        ])}
        <p>Os endereços aparecem <b>tanto em CHS quanto em LBA</b>; o CHS pode ter valores padrão só por compatibilidade. O pedaço de 446 bytes é pequeno: ele só localiza e carrega o <b>2º estágio</b> do boot loader, que fica na partição ativa (com o menu de seleção etc.).</p>
        <h3>EBR (Extended Boot Record)</h3>
        <p>Cada partição lógica começa com um <b>EBR</b> = tabela de partição estendida + assinatura (<b>4×16 + 2 = 66 bytes</b>). Cada EBR <span class="hl">aponta para o próximo EBR</span>, formando uma <b>corrente</b> (lista encadeada).</p>
        <h3>Decadência do MBR <span class="stamp">cai na prova</span></h3>
        <ul>
          <li>Só <b>32 bits</b> para endereçar setores: 2³² × 512 bytes = <b>2 TB</b> no máximo.</li>
          <li>Não dá para usar partições lógicas como volume de inicialização.</li>
          <li>Dá para trocar o código do MBR por <b>código malicioso</b> (bootkit) → solução: <b>Secure Boot</b>, com assinaturas digitais aprovadas por entidade confiável.</li>
        </ul>
        ${H.widget('mbrcalc', 'limite_de_enderecamento', 'Quantos bits para endereçar setores? Veja o tamanho máximo do disco.')}
      `, { stamp: 'muito importante' })}

      ${H.sec('t8-uefi', 'UEFI, partição EFI e GPT', `
        ${H.tldr([
          'Anos 90: Intel cria o <b>EFI</b> (Extensible Firmware Interface) para substituir o BIOS. Em <b>2009</b>, com AMD, Apple, Dell, HP, IBM, Lenovo: <b>UEFI</b> (Unified).',
          'UEFI guarda na <b>NVRAM</b> onde encontrar os boot loaders.',
          '<b>Partição EFI</b> (<code>/boot/efi</code>) em <b>FAT32</b>: cada SO tem sua pasta com o boot loader <code>.efi</code>.',
          'Boot loader passa o controle ao kernel (com o <b>UUID</b> da partição raiz). Kernel usa o <b>initramfs</b> (FS temporário com mount e scripts de init).',
          '<b>GPT</b>: tabela de partições do UEFI, <b>64 bits</b> → até <b>9,4 ZB</b>. Fica no início do disco <b>preservando o MBR</b> e tem <b>cópia de backup no final</b>.',
          'Firmware UEFI suporta <b>os dois</b> esquemas (MBR e GPT).'
        ])}
        ${H.widget('boot', 'sequencia_de_boot', 'Compare o caminho do boot antigo (BIOS) e do novo (UEFI). Use os botões para avançar.')}
        ${H.table(['', 'MBR (BIOS)', 'GPT (UEFI)'], [
          ['Bits para endereçar', '32', '64'],
          ['Tamanho máximo', '2 TB', '9,4 ZB'],
          ['Partições', '4 primárias (ou 3 + estendida)', 'muitas (sem estendida)'],
          ['Onde fica', '1º setor (512 B)', 'início do disco (LBA0 = MBR protetor, LBA1 = cabeçalho GPT) + backup no fim'],
          ['Boot loader', '446 bytes no MBR + 2º estágio', 'arquivo <code>.efi</code> na partição EFI (FAT32)']
        ])}
        ${H.eli5('Por que a GPT "preserva o MBR"?', `<p>Ela deixa um MBR "de enfeite" no setor 0 (LBA0), dizendo "este disco inteiro já está ocupado". Assim, programas antigos que só entendem MBR não acham que o disco está vazio e não apagam nada. A GPT de verdade começa no LBA1, e uma <b>cópia de backup</b> fica no último setor do disco.</p>`)}
      `)}

      <div class="pager"><a class="btn" href="#/t7">← Tópico 7</a><a class="btn primary" href="#/t9">Tópico 9: Filesystems →</a></div>`;
    }
  });
})();
