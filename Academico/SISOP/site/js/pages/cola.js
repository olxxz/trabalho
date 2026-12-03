(function () {
  SISOP.page({
    id: 'cola', num: '✎︎', short: 'Cola', title: 'Folha de cola', color: 'var(--red-pen)',
    render() {
      const box = (c, t, items) => `<div class="card" style="--c:${c}"><h4>${t}</h4><ul style="padding-left:1.1em;margin:0;font-size:.92em">${items.map(i => `<li>${i}</li>`).join('')}</ul></div>`;
      return `
      <span class="kicker">Revisão de véspera</span>
      <h1>Folha de cola</h1>
      <p class="lead">Tudo o que mais cai, numa tela. Leia em voz alta 2 vezes antes da prova. (Dá para imprimir com <kbd>Ctrl</kbd>+<kbd>P</kbd>.)</p>

      <h2 style="margin-top:1em">7 · Permissões</h2>
      <div class="cards">
        ${box('var(--t7)', 'IDs e arquivos', [
          'UID 0 = root · 100–999 sistema/admin · 1000+ comuns',
          '<code>/etc/passwd</code> user:x:UID:GID:info:home:shell',
          '<code>/etc/group</code> nome:x:GID:membros',
          '<code>/etc/shadow</code> hashes <code>$id$salt$hash</code>',
          '$1$ MD5 · $2a$ Blowfish · $5$ SHA-256 · $6$ SHA-512',
          'Salt: senhas iguais → hashes diferentes; contra rainbow table'
        ])}
        ${box('var(--t7)', 'Comandos', [
          '<code>addgroup g</code> (vazio) · <code>adduser u</code> · <code>adduser u g</code>',
          '<code>passwd -l</code> lock · <code>-u</code> unlock',
          '<code>deluser u g</code> tira do grupo · <code>deluser --group g</code>',
          '<code>sudo</code>: senha do <b>seu</b> usuário; setuid; /etc/sudoers',
          '<code>su</code>: senha do usuário <b>destino</b>',
          '<code>%grupo</code>, <code>NOPASSWD:</code>, <code>!</code> exclui, <code>sudo -i</code>'
        ])}
        ${box('var(--t7)', 'rwx', [
          'r=4 w=2 x=1 · ordem dono/grupo/outros',
          '7 rwx · 6 rw- · 5 r-x · 4 r-- · 0 ---',
          '1º char: - arquivo · d dir · l link (c, b em /dev)',
          'Dir: r lista · w cria/apaga · x entra',
          '<code>chmod u+x</code>, <code>go-rw</code>, <code>a=r</code>, <code>-R</code>',
          '<code>chown u:g</code> · <code>chown u</code> só dono · <code>chown :g</code>/<code>.g</code> só grupo'
        ])}
      </div>

      <h2>8 · Discos</h2>
      <div class="cards">
        ${box('var(--t8)', 'Hardware', [
          'BIOS na ROM · CMOS = RAM com bateria (config)',
          'PROM 1 vez · EPROM ultravioleta · EEPROM elétrica · Flash',
          'Setor 512 B · bloco = 8 setores = 4 KB',
          'CHS = Cylinder-Head-Sector · LBA = linear',
          'NAND densidade · NOR leitura rápida · NVMe 7× SATA'
        ])}
        ${box('var(--t8)', '/dev e comandos', [
          'c = caractere (tty) · b = bloco (sda)',
          'IDE: hda hdb (IDE1) hdc hdd (IDE2) · SCSI/SATA/USB: sda…',
          'Primárias/estendida 1–4 · lógicas 5+',
          '<code>df -h -T</code> · <code>lsblk -f -p</code> · <code>fdisk -l</code>',
          '<code>mount dev dir</code> (dir existe) · <code>-r -w -a</code>',
          '<code>umount</code> sincroniza cache · UUID 128 bits · /etc/fstab'
        ])}
        ${box('var(--t8)', 'Boot', [
          'MBR 512 B = 446 boot + 64 tabela + 2 (55AA)',
          '4 entradas × 16 B · estendida = 05h · EBR em corrente (66 B)',
          'MBR 32 bits → máx 2 TB · bootkit → Secure Boot',
          'UEFI (2009) · NVRAM · partição EFI FAT32 /boot/efi · .efi',
          'GPT 64 bits → 9,4 ZB · MBR protetor + backup no fim',
          'Kernel recebe UUID da raiz · usa initramfs'
        ])}
      </div>

      <h2>9 · Filesystems</h2>
      <div class="cards">
        ${box('var(--t9)', 'Estrutura', [
          'VFS = interface kernel ↔ vários FS',
          'Controle (metadados) × dados (conteúdo)',
          'Ext: boot block + block groups (superbloco, GDT, bitmaps, tabela de inodes, dados)',
          'Bitmap 1 ocupado / 0 livre · inode 256 B',
          'Inode = tudo menos o <b>nome</b> · nome fica no diretório',
          'Diretório é arquivo'
        ])}
        ${box('var(--t9)', 'MACtime e alocação', [
          'M conteúdo · A acesso · C metadados (não é criação)',
          '<code>ls -l</code> mtime · <code>ls -lu</code> atime',
          '<code>touch -a -m -t -d</code> · mudar M/A muda C',
          'Contígua (1º bloco + tamanho, ISO 9660, frag. externa)',
          'First-fit 1º que cabe · best menor · worst maior',
          'Encadeada (ponteiro p/ próximo; FAT) · indexada (12 ponteiros no inode)'
        ])}
        ${box('var(--t9)', 'Tipos', [
          'FAT16 2¹⁶ clusters · FAT32 1996 · exFAT 2006 · vFAT LFN',
          'FAT: sem permissão + corrompe fácil',
          'Journaling: log + buffer circular, recupera rápido (vs fsck)',
          'NTFS: MFT 12,5%, registro 1 KB, ACL',
          'Ext2 sem journal · Ext3 com · Ext4 16 TB/1 EB',
          'Btrfs (Oracle) / ZFS (Sun, 128 bits) = copy-on-write'
        ])}
        ${box('var(--t9)', 'Links', [
          '<code>ln a b</code> hard = mesmo inode, 2º nome',
          'Hard: não para dir, só mesma partição',
          '<code>ln -s a c</code> soft = inode próprio, aponta p/ nome',
          'Soft: <code>l</code> e <code>-&gt;</code> no ls -l',
          'Apagar/renomear original quebra o soft, não o hard'
        ])}
      </div>

      <h2>Processos</h2>
      <div class="cards">
        ${box('var(--tp)', 'Base', [
          'Processo = programa em execução · PID · <code>pgrep</code> · /proc',
          '5 gerências: E/S, arquivos, processos, memória, segurança',
          'Time sharing → pseudoparalelismo',
          'Troca = mudança de contexto · PCB na RAM · índice da tabela = PID',
          'PCB = contexto HW + SW + espaço de endereçamento'
        ])}
        ${box('var(--tp)', 'Registradores', [
          'PC próxima instrução · IR atual · SP topo da pilha',
          'MAR endereço · MBR dado em trânsito',
          'AC acumulador · PSW estado',
          'SW: privilégios + quotas',
          'User CPU time × System CPU time'
        ])}
        ${box('var(--tp)', 'Estados e memória', [
          'Running · Ready · Wait (+ created, terminated)',
          'Interrupção: run→ready · E/S: run→wait · fim E/S: wait→ready',
          'Load avg 1/5/15 min ÷ nº CPUs: &lt;1 ok, &gt;1 saturado',
          'Swap = área de espera no HD (lenta)',
          'Paginação fixa 4 KB: 20 bits página + 12 offset, PTBR',
          'Segmentação variável: base+limite, STBR, trap'
        ])}
      </div>
      <div class="pager"><a class="btn" href="#/revisao">← Revisão 1–6</a><a class="btn primary" href="#/atividades">Atividades →</a></div>`;
    }
  });
})();
