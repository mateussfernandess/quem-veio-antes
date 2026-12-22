// Painel, perguntas, listas e respostas.
// As respostas vão para a base do site (coleção "contribuicoes"). O que ainda não subiu fica em fila neste aparelho.
{
  const $ = id => document.getElementById(id);
  const el = (tag, props = {}, ...filhos) => { const e = Object.assign(document.createElement(tag), props); e.append(...filhos.filter(f => f != null && f !== "")); return e; };
  const ler = (k, v) => { try { return JSON.parse(localStorage.getItem(k)) ?? v; } catch { return v; } };
  const gravar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };

  const TIPOS = [["lembranca", "Uma lembrança"], ["correcao", "Uma correção"], ["documento", "Tenho documento ou foto"], ["parente", "Um parente que pode saber"]];
  const CERTEZAS = [["", "Escolha, se quiser"], ["certo", "Tenho certeza"], ["contaram", "Me contaram"], ["acho", "Acho que sim, não tenho certeza"]];
  const nomeDe = (lista, k) => k ? (lista.find(x => x[0] === k) || ["", ""])[1] : "";
  const grau = {}; for (const l of LUGARES) if (!(l.id in grau)) grau[l.id] = l.d;
  const filhosDe = id => Object.keys(PESSOAS).filter(k => PESSOAS[k].pai === id || PESSOAS[k].mae === id);

  const MANDAR = navigator.share ? "Mandar respostas" : "Copiar respostas"; // no celular abre o WhatsApp e os outros aplicativos
  const COMO = navigator.share ? "toque em Mandar respostas e escolha o Mateus" : "toque em Copiar respostas e cole numa mensagem para o Mateus";
  let base = null, remotas = [], fila = ler("arvore-fila", []), rascunhos = ler("arvore-rascunhos", {}), estado = "ligando";
  let aberta = null, pergunta = null, editando = null, subindo = false;

  const respostas = () => { const m = new Map(remotas.map(r => [r.id, r])); for (const r of fila) m.set(r.id, r); return [...m.values()].filter(r => r && PESSOAS[r.pessoa]).sort((a, b) => String(b.criado).localeCompare(String(a.criado))); };

  // ---------- 3D
  const arvore = criarArvore({ aoAbrir: (id, lugar) => abrir(id, { lugar }) });
  $("mais").onclick = () => arvore.zoom(.7); $("menos").onclick = () => arvore.zoom(1.4);
  $("tudo").onclick = () => { fechar(); arvore.verTudo(); };

  // ---------- painel
  const medida = (n, v = typeof n === "string" ? NIVEIS[n] : n) => el("span", { className: "medida" }, (() => { const i = el("i", { ariaHidden: "true" }); for (let k = 0; k < 5; k++) i.append(el("b", { className: k < v.forca ? "on" : "" })); return i; })(), v.nome);
  const link = (url, texto) => el("a", { href: url, target: "_blank", rel: "noopener", textContent: texto });

  function provaDe(filho, titulo) {
    const g = LIGACOES[filho], b = el("div", { className: "prova" }, el("h4", { textContent: titulo }), medida(g.n), el("p", { className: "visto", textContent: NIVEIS[g.n].diz }));
    if (g.doc) b.append(el("p", {}, el("strong", { textContent: "O que comprova: " }), g.doc + "."));
    b.append(el("p", { textContent: g.diz }));
    if (g.ressalva) b.append(el("p", { className: "ress" }, el("strong", { textContent: g.n === "doc" || g.n === "idx" ? "Ressalva: " : "O que pesa: " }), g.ressalva));
    if (g.url) b.append(link(g.url, "Ver a fonte"));
    return b;
  }

  function inicio() {
    const p = $("painel"); p.className = "";
    p.replaceChildren(
      el("h3", { textContent: "Como ler a árvore" }),
      el("div", { className: "bloco" },
        el("p", {}, el("strong", { textContent: "Galho com folhas: " }), "um documento sustenta a ligação entre pais e filho."),
        el("p", {}, el("strong", { textContent: "Galho seco: " }), "falta prova, ou é só um palpite nosso."),
        el("p", {}, el("strong", { textContent: "Flor amarela: " }), "você já contou alguma coisa sobre essa pessoa.")),
      el("p", { textContent: "Ao abrir uma pessoa, você vê o que se sabe, a confiança de cada ligação e o documento que a comprova. Embaixo, escreve o que lembra." }),
      el("button", { type: "button", className: "forte", textContent: "Começar pelo meu pai", onclick: () => abrir("francisco") }),
      el("button", { type: "button", textContent: "Ler as histórias da família", onclick: () => $("historias").scrollIntoView({ behavior: "smooth" }) }),
      el("button", { type: "button", textContent: "Ver as perguntas", onclick: () => $("perguntas").scrollIntoView({ behavior: "smooth" }) }));
  }

  function abrir(id, { lugar, q, editar, foco } = {}) {
    const x = PESSOAS[id]; if (!x) return;
    guardarRascunho(); aberta = id; pergunta = q || null; editando = editar || null;
    const p = $("painel"), filhos = filhosDe(id);
    p.className = "aberto";
    const topo = el("div", { className: "topo" }, el("div", {}, el("h3", { textContent: x.nome }), el("p", { textContent: [x.s ? (grau[id] ? (x.s === "f" ? "sua " : "seu ") + parentesco(id, grau[id]) : "você") : "", x.datas].filter(Boolean).join(", ") })),
      el("button", { type: "button", id: "fechar", textContent: "Fechar", onclick: fechar }));
    const partes = [topo];
    if (x.fatos.length) partes.push(el("div", { className: "bloco" }, el("h4", { textContent: "O que sabemos" }), el("ul", {}, ...x.fatos.map(([t, k, u]) => { const li = el("li", {}, t + " "); if (k) { const s = el("span", {}, VISTO[k]); if (u) s.append(": ", link(u, "ver a fonte")); li.append(s); } return li; }))));
    if (x.falta) partes.push(el("p", { className: "falta", textContent: x.falta }));
    for (const f of filhos) partes.push(provaDe(f, f === "hideraldo" ? `É ${x.s === "f" ? "sua mãe" : "seu pai"}?` : x.s ? `É ${x.s === "f" ? "mãe" : "pai"} de ${PESSOAS[f].curto}?` : "O que já procuramos"));
    if (x.pai && LIGACOES[id].n !== "desc") {
      const pais = [x.pai, x.mae].filter(Boolean);
      partes.push(el("div", { className: "bloco" }, el("h4", { textContent: "Subir para os pais" }), ...pais.map(k => el("button", { type: "button", textContent: PESSOAS[k].nome, onclick: () => abrir(k) }))));
    }
    partes.push(formulario(id), el("div", { id: "ditas", className: "bloco" }));
    p.replaceChildren(...partes); p.scrollTop = 0;
    pintarDitas(); arvore.abrir(id, lugar);
    if (location.hash.slice(1) !== id) history.replaceState(null, "", "#" + id);
    if (foco || matchMedia("(max-width:860px)").matches) $("cena").scrollIntoView({ behavior: "smooth", block: "start" });
    if (foco) { $("texto").focus({ preventScroll: true }); mostrarForm(); }
  }
  function mostrarForm() { const p = $("painel"); p.scrollTop += $("form-resposta").getBoundingClientRect().top - p.getBoundingClientRect().top - 84; }
  function fechar() { guardarRascunho(); aberta = pergunta = editando = null; inicio(); arvore.fechar(); history.replaceState(null, "", location.pathname + location.search); }

  // ---------- formulário
  function formulario(id) {
    const r = editando, chave = r ? null : pergunta || id, d = r || rascunhos[chave] || {};
    const q = PERGUNTAS.find(k => k.id === (r ? r.pergunta : pergunta));
    const f = el("form", { id: "form-resposta" });
    const tipos = el("fieldset", { className: "tipos" }, el("legend", { textContent: "O que você tem?" }), ...TIPOS.map(([k, n], i) => el("label", {}, el("input", { type: "radio", name: "tipo", id: "tipo-" + k, value: k, checked: d.tipo ? d.tipo === k : i === 0 }), n)));
    const cert = el("select", { id: "certeza" }, ...CERTEZAS.map(([k, n]) => el("option", { value: k, textContent: n, selected: (d.certeza || "") === k })));
    f.append(el("p", { id: "recado", className: "aviso", role: "status" }), el("label", { htmlFor: "texto", textContent: q ? q.q : r ? "Mudar a resposta" : id === "hideraldo" ? "Conte o que quiser sobre a família" : PESSOAS[id].s ? `O que você sabe sobre ${PESSOAS[id].curto}?` : "Você sabe quem eram?" }),
      el("textarea", { id: "texto", maxLength: 6000, required: true, value: d.texto || "" }), tipos,
      el("label", { htmlFor: "certeza", textContent: "Quanta certeza você tem?" }), cert,
      el("label", { htmlFor: "autor", textContent: "Quem está contando" }), el("input", { id: "autor", maxLength: 80, autocomplete: "name", value: r?.autor || ler("arvore-autor", "Hideraldo") }),
      el("button", { type: "submit", className: "forte", textContent: r ? "Salvar mudança" : "Guardar resposta" }));
    f.addEventListener("input", guardarRascunho);
    f.addEventListener("submit", e => {
      e.preventDefault(); const texto = $("texto").value.trim(); if (!texto) return;
      const agora = new Date().toISOString(), autor = $("autor").value.trim() || "Sem nome";
      const nova = { id: r?.id || "r" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7), pessoa: id, pessoaNome: PESSOAS[id].nome, pergunta: q?.id || "", perguntaTexto: q?.q || "", tipo: f.elements.tipo.value, certeza: $("certeza").value, texto, autor, criado: r?.criado || agora, mudado: r ? agora : "" };
      gravar("arvore-autor", autor); if (chave) { delete rascunhos[chave]; gravar("arvore-rascunhos", rascunhos); }
      fila = fila.filter(k => k.id !== nova.id).concat(nova); const ok = gravar("arvore-fila", fila);
      editando = null; pergunta = null; f.replaceWith(formulario(id)); $("recado").textContent = ok || base ? "Guardado. Obrigado! Pode contar mais, se quiser." : "Não consegui guardar neste aparelho. Copie o texto antes de sair.";
      pintarRespostas(); mostrarForm(); subir().then(() => { if (fila.some(k => k.id === nova.id) && estado !== "ligando" && $("recado")) { $("recado").replaceChildren("Guardado, mas só neste aparelho. Quando terminar, mande as respostas para o Mateus. ", el("button", { type: "button", textContent: MANDAR, onclick: e => mandar(e.currentTarget) })); mostrarForm(); } });
    });
    return f;
  }
  function guardarRascunho() {
    if (!aberta || editando || !$("texto")) return; const k = pergunta || aberta, texto = $("texto").value;
    if (texto.trim()) rascunhos[k] = { texto, tipo: $("form-resposta").elements.tipo.value, certeza: $("certeza").value }; else delete rascunhos[k];
    gravar("arvore-rascunhos", rascunhos);
  }

  // ---------- respostas
  function cartao(r, comNome) {
    const pend = fila.some(k => k.id === r.id), quando = new Date(r.criado);
    const c = el("div", { className: "dita" });
    if (comNome) c.append(el("strong", { textContent: PESSOAS[r.pessoa].nome }));
    if (r.perguntaTexto) c.append(el("span", { className: "visto", textContent: String(r.perguntaTexto) }));
    c.append(el("p", { textContent: String(r.texto) }), el("span", { className: "visto", textContent: [r.autor, nomeDe(TIPOS, r.tipo), nomeDe(CERTEZAS, r.certeza), isNaN(quando) ? "" : quando.toLocaleDateString("pt-BR"), pend ? "só neste aparelho" : ""].filter(Boolean).join(" · ") }));
    const apagar = el("button", { type: "button", className: "leve", textContent: "Apagar" });
    apagar.onclick = () => { if (apagar.dataset.certo) return remover(r); apagar.dataset.certo = 1; apagar.textContent = "Apagar mesmo?"; setTimeout(() => { delete apagar.dataset.certo; apagar.textContent = "Apagar"; }, 4000); };
    c.append(el("div", { className: "acoes" }, el("button", { type: "button", className: "leve", textContent: "Mudar", onclick: () => abrir(r.pessoa, { editar: r, foco: true }) }), apagar));
    return c;
  }
  async function remover(r) {
    const naBase = remotas.some(k => k.id === r.id);
    if (naBase) { try { await base.doc("contribuicoes/" + r.id).delete(); remotas = remotas.filter(k => k.id !== r.id); } catch { $("situacao").textContent = "Não consegui apagar agora. Tente de novo daqui a pouco."; return; } }
    fila = fila.filter(k => k.id !== r.id); gravar("arvore-fila", fila); pintarRespostas();
  }
  function pintarDitas() {
    if (!$("ditas")) return; const rs = respostas().filter(r => r.pessoa === aberta);
    $("ditas").replaceChildren(...(rs.length ? [el("h4", { textContent: "O que já foi contado" }), ...rs.map(r => cartao(r))] : []));
  }
  const SITUACAO = {
    ligando: "Conectando. O que você escrever fica guardado neste aparelho enquanto isso.",
    ok: "Suas respostas ficam salvas aqui no site, e o Mateus consegue ler.",
    local: `Aqui as respostas ficam guardadas só neste aparelho. Quando terminar, ${COMO}.`,
    negado: `Este acesso só permite ver. As respostas ficam só neste aparelho. Quando terminar, ${COMO}.`
  };
  function pintarRespostas() {
    const rs = respostas();
    $("situacao").textContent = rs.length || estado !== "ok" ? SITUACAO[estado] : "Nada ainda. Escolha uma pergunta acima ou toque numa pessoa da árvore. " + SITUACAO.ok;
    $("copiar").hidden = !rs.length; $("lista-respostas").replaceChildren(...rs.map(r => cartao(r, true)));
    for (const li of document.querySelectorAll("[data-q]")) { const n = rs.filter(r => r.pergunta === li.dataset.q).length; li.querySelector(".responder").textContent = n ? "Respondida. Contar mais" : "Responder"; }
    arvore.flores(new Set(rs.map(r => r.pessoa))); pintarDitas();
  }
  async function mandar(b) {
    const t = respostas().map(r => [PESSOAS[r.pessoa].nome, r.perguntaTexto, r.texto, `(${[r.autor, nomeDe(TIPOS, r.tipo), nomeDe(CERTEZAS, r.certeza)].filter(Boolean).join(", ")})`].filter(Boolean).join("\n")).join("\n\n");
    if (navigator.share) { try { return await navigator.share({ text: t }); } catch (e) { if (e.name === "AbortError") return; } }
    try { await navigator.clipboard.writeText(t); b.textContent = "Copiado. Agora cole na mensagem"; setTimeout(() => b.textContent = MANDAR, 4000); }
    catch { const c = $("copia"); c.hidden = false; c.value = t; c.focus(); c.select(); }
  }
  $("copiar").textContent = MANDAR; $("copiar").onclick = () => mandar($("copiar"));

  // ---------- base compartilhada
  async function subir() {
    if (!base || subindo || !fila.length) return; subindo = true;
    try { while (fila.length) { const r = fila[0]; await base.doc("contribuicoes/" + r.id).set(r); if (!remotas.some(k => k.id === r.id)) remotas = remotas.concat(r); else remotas = remotas.map(k => k.id === r.id ? r : k); fila = fila.filter(k => k !== r); gravar("arvore-fila", fila); } estado = "ok"; }
    catch { estado = "negado"; }
    subindo = false; pintarRespostas();
  }
  (async () => {
    try { base = window.claude?.use ? await window.claude.use("db") : null; } catch { base = null; }
    if (!base) { estado = "local"; return pintarRespostas(); }
    base.collection("contribuicoes").onSnapshot(s => { remotas = s.docs.map(d => d.data()).filter(Boolean); if (estado !== "negado") estado = "ok"; pintarRespostas(); }, () => { if (!remotas.length) estado = "negado"; pintarRespostas(); });
    subir();
  })();

  // ---------- quanto está provado
  {
    const n = {}; let total = 0; for (const k in LIGACOES) { const q = [PESSOAS[k].pai, PESSOAS[k].mae].filter(Boolean).length, c = LIGACOES[k].n === "desc" ? 2 : q; n[LIGACOES[k].n] = (n[LIGACOES[k].n] || 0) + c; total += c; }
    const prov = (n.doc || 0) + (n.idx || 0);
    $("resumo").textContent = `A árvore tem ${total} ligações de pai ou mãe com filho. Em ${prov} delas um documento ou um registro diz quem eram os pais. Toque numa linha para ver as pessoas.`;
    const max = Math.max(...Object.values(n));
    $("barras").replaceChildren(...Object.keys(NIVEIS).map(k => el("button", { type: "button", onclick: () => { $("nivel").value = k; pintarPessoas(); $("pessoas").scrollIntoView({ behavior: "smooth" }); } }, medida(k), (() => { const f = el("span", { className: "faixa" }), u = el("u"); u.style.width = (n[k] || 0) / max * 70 + "%"; f.append(u, String(n[k] || 0)); return f; })(), el("small", { textContent: NIVEIS[k].diz }))));
    $("nivel").append(el("option", { value: "", textContent: "Todas" }), ...Object.keys(NIVEIS).map(k => el("option", { value: k, textContent: NIVEIS[k].nome })));
  }

  // ---------- histórias
  $("folhetos").replaceChildren(...HISTORIAS.map(h => {
    const q = PERGUNTAS.find(k => k.id === h.q), capa = el("div", { className: "capa", ariaHidden: "true" });
    capa.innerHTML = `<svg viewBox="0 0 240 114">${h.desenho}</svg>`;
    const fontes = el("p", { className: "visto" }, "De onde vem: "); h.fontes.forEach(([t, u], i) => fontes.append(i ? ", " : "", link(u, t)));
    const pergunta = el("div", { className: "conte" }, el("strong", { textContent: q.q }),
      el("div", { className: "acoes" }, el("button", { type: "button", className: "responder", textContent: "Responder", onclick: () => abrir(q.p, { q: q.id, foco: true }) }),
        el("button", { type: "button", className: "leve", textContent: `Ver ${PESSOAS[h.p].curto} na árvore`, onclick: () => { abrir(h.p); $("cena").scrollIntoView({ behavior: "smooth", block: "start" }); } })));
    pergunta.dataset.q = q.id;
    const f = el("article", { className: "folheto" }, capa, el("div", { className: "miolo" }, el("h3", { textContent: h.titulo }), ...h.texto.map(t => el("p", { textContent: t })), el("div", { className: "selo" }, medida(h.nivel), el("p", { className: "visto", textContent: h.confia }), fontes), pergunta));
    f.style.setProperty("--capa", `var(${h.capa})`); return f;
  }));

  // ---------- perguntas e lista
  $("lista-perguntas").replaceChildren(...PERGUNTAS.filter(q => !q.soHistoria).map(q => { const li = el("li", {}, el("strong", { textContent: q.q }), el("p", { textContent: q.porque }), el("button", { type: "button", id: "botao-" + q.id, className: "responder", textContent: "Responder", onclick: () => abrir(q.p, { q: q.id, foco: true }) })); li.dataset.q = q.id; return li; }));
  const GER = ["", "Pais", "Avós", "Bisavós", "Trisavós", "Tetravós", "Pentavós", "Hexavós"], limpo = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  function pintarPessoas() {
    const b = limpo($("busca").value.trim()), nv = $("nivel").value, blocos = [];
    GER.forEach((g, d) => {
      const ids = Object.keys(PESSOAS).filter(k => d && grau[k] === d && (!b || limpo(PESSOAS[k].nome).includes(b)) && (!nv || filhosDe(k).some(f => LIGACOES[f].n === nv)));
      if (ids.length) blocos.push(el("div", { className: "ger" }, el("h3", { textContent: g }), el("ul", {}, ...ids.map(k => { const f = filhosDe(k)[0]; return el("li", {}, el("button", { type: "button", onclick: () => { abrir(k); $("cena").scrollIntoView({ behavior: "smooth", block: "start" }); } }, el("strong", { textContent: PESSOAS[k].nome }), el("span", { textContent: [PESSOAS[k].datas, NIVEIS[LIGACOES[f].n].nome].filter(Boolean).join(" · ") }))); }))));
    });
    $("lista-pessoas").replaceChildren(...(blocos.length ? blocos : [el("p", { textContent: "Ninguém com esse nome e esse nível de confiança." })]));
  }
  $("busca").oninput = pintarPessoas; $("nivel").onchange = pintarPessoas;

  // ---------- começo; ao republicar, volta aonde a pessoa estava (o rascunho fica no aparelho)
  const quente = window.claude?.hot;
  quente?.snapshot(() => { guardarRascunho(); return { aberta, pergunta, rascunhos }; });
  const comecar = (d = {}) => {
    if (d.rascunhos) rascunhos = { ...rascunhos, ...d.rascunhos };
    inicio(); pintarPessoas(); pintarRespostas();
    const id = d.aberta || location.hash.slice(1); if (PESSOAS[id]) abrir(id, { q: d.pergunta });
  };
  quente?.ready ? quente.ready(comecar) : comecar(quente?.data ?? {});
  addEventListener("hashchange", () => { const id = location.hash.slice(1); if (PESSOAS[id] && id !== aberta) abrir(id); });
}
