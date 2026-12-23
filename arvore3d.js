// Desenha a árvore em 3D. Galho com folhas = ligação com documento; galho seco = falta prova; flor = já há resposta.
// Uso: const a = criarArvore({ aoAbrir(idPessoa) }); a.abrir(id), a.fechar(), a.flores(Set), a.verTudo(), a.zoom(f)
const PARENTESCO = [
  ["você", "você"], ["pai", "mãe"], ["avô", "avó"], ["bisavô", "bisavó"], ["trisavô", "trisavó"],
  ["tetravô", "tetravó"], ["pentavô", "pentavó"], ["hexavô", "hexavó"], ["heptavô", "heptavó"], ["octavô", "octavó"], ["eneavô", "eneavó"]
];
const parentesco = (id, d) => PESSOAS[id].s ? PARENTESCO[d][PESSOAS[id].s === "f" ? 1 : 0] : "em branco";

// Cada lugar da árvore. Quem aparece duas vezes ocupa dois lugares; no segundo a família dele não se repete.
// tronco = quantas gerações sobem em linha reta, antes de o pai e a mãe abrirem os dois primeiros galhos.
let LUGARES = [], TRONCO = 0;
function plantar() {
  const vistos = new Set(), raiz = { id: "voce", d: 0, filho: null, ramo: 0, ups: [] };
  LUGARES = []; TRONCO = 0;
  // passa por geração, para que a posição mais próxima seja a principal
  for (let fila = [raiz]; fila.length;) {
    const prox = [];
    for (const l of fila) {
      l.repetido = vistos.has(l.id); vistos.add(l.id); LUGARES.push(l);
      if (l.repetido) continue;
      for (const r of ["pai", "mae"]) { const id = PESSOAS[l.id][r]; if (!id) continue; const n = { id, d: l.d + 1, filho: l, lado: r === "pai" ? 0 : 1, ramo: 0, ups: [] }; l.ups.push(n); prox.push(n); }
    }
    fila = prox;
  }
  let l = raiz; while (l.ups.length === 1) { l = l.ups[0]; TRONCO++; }
  for (const k of LUGARES) { k.a = Math.max(0, k.d - TRONCO); k.ramo = k.a === 0 ? 0 : k.a === 1 ? 1 + k.lado : k.a === 2 ? (k.filho.ramo === 1 ? 1 : 3) + k.lado : k.filho.ramo; }
}
const nivelDe = l => l.filho ? LIGACOES[l.filho.id].n : "doc";

function criarArvore({ aoAbrir, perto = true }) { // perto = false: quem entrou ainda não tem lugar na árvore, então não há parentesco a mostrar
  const cena = document.getElementById("cena"), tela = document.getElementById("tela"), nomes = document.getElementById("nomes");
  const nada = { abrir() {}, fechar() {}, flores() {}, verTudo() {}, zoom() {} };
  if (!window.THREE || !THREE.OrbitControls) return falhou();
  let gl;
  try { gl = new THREE.WebGLRenderer({ canvas: tela, antialias: true, alpha: true }); } catch { return falhou(); }
  function falhou() { document.getElementById("aviso3d").hidden = false; document.getElementById("dica").hidden = true; return nada; }

  const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mundo = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, 1, .1, 200);
  const ctl = new THREE.OrbitControls(cam, tela);
  Object.assign(ctl, { enableDamping: !parado, dampingFactor: .08, minDistance: 5, maxDistance: 70, maxPolarAngle: 1.66, screenSpacePanning: true });

  // posições: a copa abre em volta do tronco, cada ramo com um setor do círculo
  const SOBE = 2.7, topo = TRONCO * SOBE; // cada geração a mais no tronco levanta a copa
  const R = [0, 1.7, 3.4, 5.1, 6.7, 8.1, 9.2, 10], H = [0, 3.4, 5.7, 7.9, 10, 12, 13.8, 15.4];
  const peso = l => l.peso = l.ups.length ? l.ups.reduce((s, u) => s + peso(u), 0) : 1;
  const raiz = LUGARES[0]; peso(raiz);
  let forquilha = raiz; while (forquilha.ups.length === 1) { forquilha.pos = new THREE.Vector3(Math.sin(forquilha.d * 2.2) * .25, forquilha.d * SOBE, 0); forquilha = forquilha.ups[0]; }
  (function por(l, a, b) {
    const m = (a + b) / 2, sobe = (l.a > 2 ? Math.sin(m * 5) * .35 : 0);
    l.pos = new THREE.Vector3(Math.cos(m) * R[l.a], topo + H[l.a] + sobe, Math.sin(m) * R[l.a]);
    let x = a; for (const u of l.ups) { const w = (b - a) * u.peso / l.peso; por(u, x, x + w); x += w; }
  })(forquilha, ...(() => { const s = forquilha.ups.length ? Math.PI * (1 - forquilha.ups[0].peso / forquilha.peso) : 0; return [s, s + Math.PI * 2]; })()); // pai à esquerda, mãe à direita

  // cores vêm do CSS e mudam com o tema
  const sonda = document.createElement("i"); sonda.style.display = "none"; document.body.append(sonda);
  const cor = v => { sonda.style.color = `var(--${v})`; const m = getComputedStyle(sonda).color.match(/[\d.]+/g).map(Number); return new THREE.Color(m[0] / 255, m[1] / 255, m[2] / 255); };
  const mat = {}, liso = n => mat[n] = mat[n] || new THREE.MeshBasicMaterial({ side: THREE.DoubleSide });
  const folhas = [];

  // galho que afina na ponta
  function galho(p, q, r0, r1, material) {
    const c = new THREE.CubicBezierCurve3(p, new THREE.Vector3(p.x, p.y + (q.y - p.y) * .55, p.z), new THREE.Vector3(q.x * .92 + p.x * .08, q.y - (q.y - p.y) * .35, q.z * .92 + p.z * .08), q);
    const n = 14, m = 14, g = new THREE.TubeGeometry(c, n, 1, m), v = g.attributes.position, a = new THREE.Vector3();
    for (let i = 0; i <= n; i++) { const o = c.getPointAt(i / n), r = r0 + (r1 - r0) * (i / n); for (let j = 0; j <= m; j++) { const k = i * (m + 1) + j; a.fromBufferAttribute(v, k).sub(o).multiplyScalar(r).add(o); v.setXYZ(k, a.x, a.y, a.z); } }
    mundo.add(new THREE.Mesh(g, material)); return c;
  }
  const folha = (() => { const s = new THREE.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(.2, .22, 0, .62); s.quadraticCurveTo(-.2, .22, 0, 0); return new THREE.ShapeGeometry(s, 5); })();
  let semente = 7; const ac = () => (semente = (semente * 16807) % 2147483647) / 2147483647;
  const QTD = { doc: 34, idx: 26, prov: 12, arv: 0, fam: 0, hip: 0, desc: 0 };
  function ramagem(l, curva) {
    const n = QTD[nivelDe(l)]; if (!n) return;
    const m = new THREE.InstancedMesh(folha, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), n), o = new THREE.Object3D();
    for (let i = 0; i < n; i++) {
      const p = curva.getPointAt(.45 + .55 * Math.pow(ac(), .6)), e = .25 + ac() * .55, t = ac() * 6.28, f = Math.acos(2 * ac() - 1);
      o.position.set(p.x + Math.sin(f) * Math.cos(t) * e, p.y + Math.cos(f) * e, p.z + Math.sin(f) * Math.sin(t) * e);
      o.rotation.set(ac() * 6.28, ac() * 6.28, ac() * 6.28); o.scale.setScalar(.8 + ac() * .7); o.updateMatrix(); m.setMatrixAt(i, o.matrix);
    }
    m.userData = { ramo: l.ramo, luz: Array.from({ length: n }, () => .82 + ac() * .3) }; folhas.push(m); mundo.add(m);
  }

  // chão, casa e mandacarus
  const chao = new THREE.Mesh(new THREE.CylinderGeometry(6.4, 5.6, .5, 48), liso("chao")); chao.position.y = -.27; mundo.add(chao);
  const borda = new THREE.Mesh(new THREE.TorusGeometry(6.4, .07, 6, 64), liso("tinta")); borda.rotation.x = Math.PI / 2; mundo.add(borda);
  const peca = (g, m, x, y, z, ry = 0) => { const o = new THREE.Mesh(g, liso(m)); o.position.set(x, y, z); o.rotation.y = ry; mundo.add(o); return o; };
  function mandacaru(x, z, h) {
    const b = (dx, y, a, r) => { peca(new THREE.CylinderGeometry(r, r, a, 7), "g1", x + dx, y + a / 2, z); peca(new THREE.SphereGeometry(r, 7, 5), "g1", x + dx, y + a, z); };
    b(0, 0, h, .2); b(.55, h * .45, h * .42, .14); b(-.5, h * .3, h * .5, .14);
    peca(new THREE.BoxGeometry(.55, .16, .16), "g1", x + .28, h * .47, z); peca(new THREE.BoxGeometry(.5, .16, .16), "g1", x - .25, h * .32, z);
  }
  mandacaru(-4.3, 2.2, 2.3); mandacaru(3.6, -3.4, 1.8); mandacaru(4.7, 1.9, 1.3);
  peca(new THREE.BoxGeometry(1.7, .95, 1.2), "papel", -3, .48, -2.9, .5);
  const oitao = new THREE.Shape(); oitao.moveTo(-.85, 0); oitao.lineTo(0, .75); oitao.lineTo(.85, 0);
  const telha = peca(new THREE.ExtrudeGeometry(oitao, { depth: 2, bevelEnabled: false }).translate(0, 0, -1), "g3", -3, .93, -2.9, .5 + Math.PI / 2);
  peca(new THREE.BoxGeometry(.34, .6, .06), "tinta", -2.71, .3, -2.37, .5);

  // tronco, galhos, frutos
  const alvo = new THREE.SphereGeometry(.75, 8, 6), bola = new THREE.SphereGeometry(1, 18, 14), clic = [];
  const invis = new THREE.MeshBasicMaterial({ visible: false });
  const esp = d => [.62, .42, .27, .17, .115, .08, .055, .04][d];
  for (const l of LUGARES) {
    if (l.filho) {
      const n = nivelDe(l), seco = QTD[n] === 0, k = seco ? .62 : 1;
      ramagem(l, galho(l.filho.pos, l.pos, esp(l.a ? l.a - 1 : 0) * (l.a ? 1 : 1.05), l.a ? Math.max(.03, esp(l.a) * k) : esp(0), liso("tronco")));
    }
    const vivo = QTD[nivelDe(l)] > 0, r = l.d === 0 ? (TRONCO ? .8 : .5) : l.a === 0 ? .84 : Math.max(vivo ? .3 : .22, esp(l.a) + (l.a < 2 ? .16 : l.a < 3 ? .1 : 0));
    const g = new THREE.Group(); g.position.copy(l.pos);
    const contorno = new THREE.Mesh(bola, new THREE.MeshBasicMaterial({ side: THREE.BackSide })); contorno.scale.setScalar(r + .075); contorno.userData.cor = "tinta";
    const fruto = new THREE.Mesh(bola, new THREE.MeshBasicMaterial()); fruto.scale.setScalar(r); fruto.userData.cor = vivo ? (l.a < 2 ? "g3" : "g" + l.ramo) : "papel";
    const t = new THREE.Mesh(alvo, invis); t.userData.lugar = l;
    // flor
    const flor = new THREE.Group(); flor.visible = false;
    for (let i = 0; i < 6; i++) { const p = new THREE.Mesh(folha, liso("g4")); p.rotation.z = i * Math.PI / 3; p.scale.set(1.5, 1.25, 1); flor.add(p); }
    const miolo = new THREE.Mesh(bola, liso("g3")); miolo.scale.setScalar(.17); flor.add(miolo); flor.position.y = r + .25;
    g.add(contorno, fruto, t, flor); mundo.add(g); clic.push(t); Object.assign(l, { contorno, fruto, flor, r });
  }

  function pintar() {
    for (const n in mat) mat[n].color.copy(cor(n));
    for (const l of LUGARES) { l.contorno.material.color.copy(cor("tinta")); l.fruto.material.color.copy(cor(l.fruto.userData.cor)); }
    for (const m of folhas) { const c = cor("g" + (m.userData.ramo || 1)); m.userData.luz.forEach((k, i) => m.setColorAt(i, c.clone().multiplyScalar(k))); m.instanceColor.needsUpdate = true; }
    sujo = true;
  }

  // nomes em HTML por cima da cena
  for (const l of LUGARES) {
    const b = document.createElement("button"); b.type = "button"; b.tabIndex = -1;
    b.append(PESSOAS[l.id].curto === "?" ? "Em branco" : PESSOAS[l.id].curto);
    const s = document.createElement("small"); s.textContent = PESSOAS[l.id].s ? (perto ? parentesco(l.id, l.d) : "") + (l.repetido ? ", outra vez" : "") : PESSOAS[l.id].nome.toLowerCase().startsWith("pais") ? PESSOAS[l.id].nome.replace("Pais", "pais") : "";
    if (l.d > 0 && s.textContent) b.append(s);
    if (!QTD[nivelDe(l)] && l.d) b.className = "seco";
    b.addEventListener("click", () => aoAbrir(l.id, l)); nomes.append(b); l.b = b;
  }
  const medir = () => { for (const l of LUGARES) { l.w = l.b.offsetWidth; l.h = l.b.offsetHeight; } sujo = true; };

  let L = 1, A = 1, sujo = true, voo = null, aberto = null;
  const v = new THREE.Vector3();
  function rotulos() {
    const caixas = [];
    const ordem = LUGARES.map(l => { v.copy(l.pos).project(cam); const dist = cam.position.distanceTo(l.pos); return { l, x: (v.x + 1) / 2 * L, y: (1 - v.y) / 2 * A, z: v.z, dist, p: (l.id === aberto ? -100 : 0) + (l.d < TRONCO + 3 ? (l.d - TRONCO - 3) * 60 : 0) + dist + l.d * 1.6 }; }).sort((a, b) => a.p - b.p);
    for (const o of ordem) {
      const { l } = o, px = l.r * A / (o.dist * .73), fora = o.z > 1 || o.x < -20 || o.x > L + 20;
      let x, y, bate = true;
      // tenta embaixo, em cima e dos lados do fruto, até achar um espaço livre
      for (const [ax, ay] of fora ? [] : [[-l.w / 2, px + 5], [-l.w / 2, -px - l.h - 5], [-px - l.w - 6, -l.h / 2], [px + 6, -l.h / 2]]) {
        x = Math.max(4, Math.min(L - l.w - 4, o.x + ax)); y = o.y + ay;
        bate = y < 2 || y + l.h > A - 2 || (y < 62 && x + l.w > L - 225) || caixas.some(c => x < c[2] + 4 && x + l.w > c[0] - 4 && y < c[3] + 3 && y + l.h > c[1] - 3);
        if (!bate) break;
      }
      l.b.style.visibility = bate ? "hidden" : "visible";
      if (!bate) { caixas.push([x, y, x + l.w, y + l.h]); l.b.style.transform = `translate(${x | 0}px,${y | 0}px)`; }
    }
  }

  function voar(alvoP, camP) {
    if (parado) { ctl.target.copy(alvoP); cam.position.copy(camP); sujo = true; return; }
    voo = { t: 0, a: ctl.target.clone(), b: alvoP, c: cam.position.clone(), d: camP };
  }
  const estreito = () => matchMedia("(max-width:860px)").matches;
  function verTudo(ja) {
    const t = new THREE.Vector3(0, 7.2 + topo * .5, 0), dist = Math.max(27 + topo * 1.35, (estreito() ? 10 : 12.2) / Math.tan(.349) / Math.max(.55, L / A));
    const p = new THREE.Vector3(.35, .16, 1).normalize().multiplyScalar(Math.min(dist, 46 + topo)).add(t);
    if (ja) { ctl.target.copy(t); cam.position.copy(p); sujo = true; } else voar(t, p);
  }
  function abrir(id, lugar) {
    const l = lugar || LUGARES.find(x => x.id === id); if (!l) return;
    aberto = id; for (const x of LUGARES) x.b.classList.toggle("aberto", x.id === id);
    const fora = new THREE.Vector3(l.pos.x, 0, l.pos.z); if (l.a < 3) fora.set(l.pos.x * .15, 0, 1); fora.normalize(); // os mais próximos são vistos de frente
    const t = l.pos.clone(); t.y += estreito() ? -1.7 : .4; voar( // no celular a ficha cobre a parte de baixo
      t, l.pos.clone().addScaledVector(fora, estreito() ? 12 : 10).add(new THREE.Vector3(0, 1.8, 0)));
  }
  function fechar() { aberto = null; for (const x of LUGARES) x.b.classList.remove("aberto"); sujo = true; }

  // toque no fruto
  let ini = null; const raio = new THREE.Raycaster(), pt = new THREE.Vector2();
  tela.addEventListener("pointerdown", e => { ini = [e.clientX, e.clientY]; voo = null; document.getElementById("dica").hidden = true; });
  tela.addEventListener("pointerup", e => {
    if (!ini || Math.hypot(e.clientX - ini[0], e.clientY - ini[1]) > 7) return;
    const r = tela.getBoundingClientRect(); pt.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2);
    raio.setFromCamera(pt, cam); const h = raio.intersectObjects(clic)[0]; if (h) aoAbrir(h.object.userData.lugar.id, h.object.userData.lugar);
  });
  ctl.addEventListener("change", () => sujo = true);

  let primeira = true;
  const ajustar = () => {
    L = cena.clientWidth; A = cena.clientHeight; if (!L || !A) return;
    gl.setPixelRatio(Math.min(devicePixelRatio, 2)); gl.setSize(L, A, false); cam.aspect = L / A; cam.updateProjectionMatrix();
    if (primeira) { primeira = false; verTudo(true); } medir();
  };
  ajustar(); const ro = new ResizeObserver(ajustar); ro.observe(cena);
  document.fonts?.ready.then(medir);
  new MutationObserver(pintar).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", pintar);
  pintar();

  (function quadro() {
    requestAnimationFrame(quadro);
    if (voo) { voo.t = Math.min(1, voo.t + .022); const k = 1 - Math.pow(1 - voo.t, 3); ctl.target.lerpVectors(voo.a, voo.b, k); cam.position.lerpVectors(voo.c, voo.d, k); sujo = true; if (voo.t === 1) voo = null; }
    ctl.update();
    if (!sujo || primeira) return; sujo = false;
    for (const l of LUGARES) if (l.flor.visible) l.flor.quaternion.copy(cam.quaternion);
    gl.render(mundo, cam); rotulos();
  })();

  return {
    abrir, fechar, verTudo: () => verTudo(false),
    flores(ids) { for (const l of LUGARES) l.flor.visible = ids.has(l.id); sujo = true; },
    zoom(f) { const d = cam.position.clone().sub(ctl.target).multiplyScalar(f); if (d.length() < 5 || d.length() > 70) return; voar(ctl.target.clone(), ctl.target.clone().add(d)); }
  };
}
