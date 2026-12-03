/* HD em 3D com Three.js (carregado sob demanda) */
(function () {
  const { widget, $, $$ } = SISOP;
  const THREE_URL = 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
  let threeP = null;

  const MODES = {
    prato: 'Os <b>pratos</b> (discos) giram juntos no eixo (até 7200 rpm). Os dados ficam numa camada magnética fina dos dois lados.',
    trilha: 'Uma <b>trilha</b> é um círculo concêntrico numa superfície. Cada superfície tem milhares delas.',
    setor: 'Um <b>setor</b> é uma fatia de uma trilha. Tamanho fixo, geralmente <b>512 bytes</b>. É a menor unidade que o disco lê/grava.',
    bloco: 'Um <b>bloco</b> (cluster) é um grupo de setores que o filesystem usa: <b>8 setores × 512 B = 4 KB</b>.',
    cilindro: 'O <b>cilindro</b> é a mesma trilha em todos os pratos, empilhada. É o "C" do CHS (Cylinder-Head-Sector).',
    cabeca: 'As <b>cabeças</b> (eletroímãs) leem/gravam, uma por superfície, todas presas no mesmo braço. São o "H" do CHS.'
  };

  widget('hdd3d', (el, b) => {
    b.innerHTML = `<div class="hdd3d" id="hdd-stage"><div class="fallback">Carregando o HD 3D…</div><div class="hdd-label" id="hdd-lbl">${MODES.prato}</div></div>
      <div class="row" style="margin-top:10px">${Object.keys(MODES).map((k, i) => `<button class="btn sm" data-mode="${k}" aria-pressed="${i === 0}">${{ prato: 'Prato', trilha: 'Trilha', setor: 'Setor', bloco: 'Bloco (8 setores)', cilindro: 'Cilindro', cabeca: 'Cabeças' }[k]}</button>`).join('')}
      <button class="btn sm" id="hdd-explode">Separar pratos</button><button class="btn sm" id="hdd-spin">Pausar giro</button></div>`;
    const stage = $('#hdd-stage', b);
    threeP = threeP || import(THREE_URL);
    threeP.then(THREE => build(THREE, el, b, stage)).catch(() => {
      $('.fallback', stage).innerHTML = 'Não deu para carregar o 3D (sem internet?). <br>Use a tabela abaixo: prato → trilha → setor (512 B) → bloco (8 setores = 4 KB) → cilindro.';
    });
  });

  function build(THREE, el, b, stage) {
    $('.fallback', stage).remove();
    const W = () => stage.clientWidth, H = () => stage.clientHeight;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(W(), H());
    stage.prepend(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, W() / H(), 0.1, 100);
    camera.position.set(0, 7.4, 10.4); camera.lookAt(0.4, -0.2, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 0.6)); scene.add(new THREE.HemisphereLight(0xffffff, 0x8a7a60, 0.9));
    const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(4, 8, 5); scene.add(key);
    const rim = new THREE.DirectionalLight(0xffd9a0, 0.8); rim.position.set(-6, 3, -4); scene.add(rim);

    const root = new THREE.Group(); scene.add(root);
    root.rotation.x = 0.12;

    // carcaça
    const caseMat = new THREE.MeshStandardMaterial({ color: 0x6b717a, metalness: 0.25, roughness: 0.6 });
    const base = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.35, 5.2), caseMat);
    base.position.set(0.6, -0.75, 0); root.add(base);

    // pratos
    const platterMat = new THREE.MeshStandardMaterial({ color: 0xcfd6de, metalness: 0.3, roughness: 0.28 });
    const spinGroup = new THREE.Group(); root.add(spinGroup);
    const platters = [];
    const NP = 3, R = 2, gap = 0.42;
    for (let i = 0; i < NP; i++) {
      const g = new THREE.Group();
      const p = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 0.05, 96), platterMat);
      g.add(p);
      // marcas de trilhas
      for (let t = 0; t < 7; t++) {
        const r = 0.65 + t * 0.2;
        const ring = new THREE.Mesh(new THREE.RingGeometry(r, r + 0.008, 96), new THREE.MeshBasicMaterial({ color: 0x7c8794, side: THREE.DoubleSide, transparent: true, opacity: 0.55 }));
        ring.rotation.x = -Math.PI / 2; ring.position.y = 0.027; g.add(ring);
      }
      // linhas de setores
      const lineMat = new THREE.LineBasicMaterial({ color: 0x8b95a3, transparent: true, opacity: 0.5 });
      for (let s = 0; s < 32; s++) {
        const a = s / 32 * Math.PI * 2;
        const geo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(Math.cos(a) * 0.6, 0.028, Math.sin(a) * 0.6), new THREE.Vector3(Math.cos(a) * 1.98, 0.028, Math.sin(a) * 1.98)]);
        g.add(new THREE.Line(geo, lineMat));
      }
      g.position.y = i * gap;
      g.userData.baseY = i * gap;
      spinGroup.add(g); platters.push(g);
    }
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, NP * gap + 0.1, 48), new THREE.MeshStandardMaterial({ color: 0xa9b1ba, metalness: 0.35, roughness: 0.35 }));
    hub.position.y = (NP - 1) * gap / 2; spinGroup.add(hub);

    // destaques
    const hlMat = new THREE.MeshBasicMaterial({ color: 0xff5a3c, side: THREE.DoubleSide, transparent: true, opacity: 0.85 });
    const hlMat2 = new THREE.MeshBasicMaterial({ color: 0xffd23f, side: THREE.DoubleSide, transparent: true, opacity: 0.9 });
    const TR = [1.25, 1.45];
    function ring(th0, len, mat) {
      const m = new THREE.Mesh(new THREE.RingGeometry(TR[0], TR[1], 96, 1, th0, len), mat);
      m.rotation.x = -Math.PI / 2; m.position.y = 0.03; return m;
    }
    const hl = { trilha: [], setor: [], bloco: [], cilindro: [] };
    hl.trilha.push(ring(0, Math.PI * 2, hlMat)); platters[NP - 1].add(hl.trilha[0]);
    hl.setor.push(ring(0, Math.PI * 2 / 32, hlMat2)); platters[NP - 1].add(hl.setor[0]);
    for (let s = 0; s < 8; s++) { const m = ring(s * Math.PI * 2 / 32 + 0.004, Math.PI * 2 / 32 - 0.008, s % 2 ? hlMat : hlMat2); hl.bloco.push(m); platters[NP - 1].add(m); }
    platters.forEach(p => { const m = ring(0, Math.PI * 2, hlMat); hl.cilindro.push(m); p.add(m); });
    const cylShell = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.35, NP * gap, 96, 1, true), new THREE.MeshBasicMaterial({ color: 0xff5a3c, transparent: true, opacity: 0.18, side: THREE.DoubleSide }));
    cylShell.position.y = (NP - 1) * gap / 2; spinGroup.add(cylShell); hl.cilindro.push(cylShell);

    // braço + cabeças
    const armPivot = new THREE.Group(); armPivot.position.set(2.9, 0, 1.9); root.add(armPivot);
    const armMat = new THREE.MeshStandardMaterial({ color: 0x9aa2ac, metalness: 0.35, roughness: 0.4 });
    const headMat = new THREE.MeshStandardMaterial({ color: 0xc94a2c, metalness: 0.3, roughness: 0.5, emissive: 0x000000 });
    const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, NP * gap + 0.4, 24), armMat);
    axle.position.y = (NP - 1) * gap / 2; armPivot.add(axle);
    const heads = [];
    for (let i = 0; i < NP; i++) {
      for (const side of [1, -1]) {
        const arm = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.03, 0.18), armMat);
        arm.position.set(-1.3, i * gap + side * 0.07, 0); armPivot.add(arm);
        const h = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.05, 0.12), headMat);
        h.position.set(-2.55, i * gap + side * 0.07, 0); armPivot.add(h); heads.push(h);
      }
    }
    armPivot.rotation.y = -0.3;

    let mode = 'prato', exploded = false, spinning = true;
    function applyMode() {
      Object.entries(hl).forEach(([k, arr]) => arr.forEach(m => m.visible = (k === mode)));
      headMat.emissive.setHex(mode === 'cabeca' ? 0x662211 : 0x000000);
      platterMat.color.setHex(mode === 'prato' ? 0xeef3f8 : 0xcfd6de);
      $('#hdd-lbl', b).innerHTML = MODES[mode];
    }
    applyMode();
    b.addEventListener('click', e => {
      const m = e.target.closest('[data-mode]');
      if (m) { mode = m.dataset.mode; $$('[data-mode]', b).forEach(x => x.setAttribute('aria-pressed', x === m)); applyMode(); }
    });
    $('#hdd-explode', b).addEventListener('click', e => { exploded = !exploded; e.target.textContent = exploded ? 'Juntar pratos' : 'Separar pratos'; });
    $('#hdd-spin', b).addEventListener('click', e => { spinning = !spinning; e.target.textContent = spinning ? 'Pausar giro' : 'Girar'; });

    // arrastar para girar
    let drag = null, rotY = -0.5, rotX = 0.12;
    stage.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, ry: rotY, rx: rotX }; stage.setPointerCapture(e.pointerId); });
    stage.addEventListener('pointermove', e => { if (!drag) return; rotY = drag.ry + (e.clientX - drag.x) * 0.01; rotX = Math.max(-0.4, Math.min(0.9, drag.rx + (e.clientY - drag.y) * 0.006)); });
    stage.addEventListener('pointerup', () => drag = null);
    stage.addEventListener('pointercancel', () => drag = null);

    let visible = true;
    const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; });
    io.observe(stage);
    new ResizeObserver(() => { renderer.setSize(W(), H()); camera.aspect = W() / H(); camera.updateProjectionMatrix(); }).observe(stage);

    const clock = new THREE.Clock();
    function loop() {
      if (!el.isConnected) { renderer.dispose(); io.disconnect(); return; }
      requestAnimationFrame(loop);
      const dt = clock.getDelta(), t = clock.elapsedTime;
      if (!visible || document.hidden) return;
      if (spinning) spinGroup.rotation.y += dt * 1.6;
      armPivot.rotation.y = -0.28 + Math.sin(t * 1.3) * 0.26;
      platters.forEach((p, i) => { const target = p.userData.baseY + (exploded ? i * 0.9 : 0); p.position.y += (target - p.position.y) * 0.08; });
      hub.scale.y += ((exploded ? 2.6 : 1) - hub.scale.y) * 0.08;
      hub.position.y = ((NP - 1) * gap / 2) * hub.scale.y;
      cylShell.scale.y = hub.scale.y; cylShell.position.y = hub.position.y;
      root.rotation.y += (rotY - root.rotation.y) * 0.12;
      root.rotation.x += (rotX - root.rotation.x) * 0.12;
      renderer.render(scene, camera);
    }
    loop();
  }
})();
