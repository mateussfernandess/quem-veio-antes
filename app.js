// Painel, perguntas, listas e respostas, montados para a pessoa que entrou (perfil, do chegada.js).
// Toda resposta fica guardada no aparelho e segue para o BANCO com o nome de quem enviou. Se a rede falhar, tenta de novo depois.
function iniciar(perfil) {
  const $ = id => document.getElementById(id);
  const el = (tag, props = {}, ...filhos) => { const e = Object.assign(document.createElement(tag), props); e.append(...filhos.filter(f => f != null && f !== "" && f !== false)); return e; };
  const ler = lerAparelho, gravar = gravarAparelho;

  const TIPOS = [["lembranca", "Uma lembrança"], ["correcao", "Uma correção"], ["documento", "Tenho documento ou foto"], ["parente", "Um parente que pode saber"]];
  const CERTEZAS = [["", "Escolha, se quiser"], ["certo", "Tenho certeza"], ["contaram", "Me contaram"], ["acho", "Acho que sim, não tenho certeza"]];
  const nomeDe = (lista, k) => k ? (lista.find(x => x[0] === k) || ["", ""])[1] : "";
  enxertar(perfil); plantar(); $("chegada").hidden = true; $("site").hidden = false;
  const grau = {}; for (const l of LUGARES) if (!(l.id in grau)) grau[l.id] = l.d;
  const daCasa = !perfil.fora, naArvore = id => id in grau, eParente = id => daCasa && grau[id] > 0 && !!PESSOAS[id].s;
  // de quem está na sua árvore, só os filhos por onde a sua linha passa
  const filhosDe = id => { const f = Object.keys(PESSOAS).filter(k => PESSOAS[k].pai === id || PESSOAS[k].mae === id); return naArvore(id) ? f.filter(k => naArvore(k) && (k !== "voce" || daCasa)) : f; };
  const seu = id => (PESSOAS[id].s === "f" ? "sua " : "seu ") + parentesco(id, grau[id]);
  const fala = t => t.replace(/\{(o|a|do|da) (\w+)(?:: ([^|}]+))?(?:\| ([^}]+))?\}/g, (_, art, id, nome, senao) => eParente(id) ? `${art} ${seu(id)}${nome ? " " + nome : ""}` : senao || `${art} ${nome}`);

  const MANDAR = navigator.share ? "Mandar respostas" : "Copiar respostas"; // no celular abre o WhatsApp e os outros aplicativos
  const COMO = navigator.share ? "toque em Mandar respostas e escolha o Mateus" : "toque em Copiar respostas e cole numa mensagem para o Mateus";
  let todas = ler("arvore-respostas", []), apagar = ler("arvore-apagar", []), rascunhos = ler("arvore-rascunhos-" + perfil.de, {}), estado = BANCO ? "ok" : "local";
  { // respostas da primeira versão do site, que ficavam só no aparelho
    const antigas = ler("arvore-fila", []); if (antigas.length) { todas = todas.concat(antigas.filter(r => r?.texto && !todas.some(k => k.id === r.id)).map(r => ({ ...r, id: "antiga-" + r.id, de: perfil.de, pessoa: r.pessoa === "hideraldo" ? "voce" : r.pessoa, pessoaNome: r.pessoa === "hideraldo" ? "A família" : r.pessoaNome, quem: { ...nomesDoPerfil(perfil), nome: r.autor || perfil.nome }, enviada: false }))); if (gravar("arvore-respostas", todas)) localStorage.removeItem("arvore-fila"); }
  }
  let aberta = null, pergunta = null, editando = null, subindo = null;

  const respostas = () => todas.filter(r => r.de === perfil.de && PESSOAS[r.pessoa]).sort((a, b) => String(b.criado).localeCompare(String(a.criado)));

  // ---------- 3D
  const arvore = criarArvore({ aoAbrir: (id, lugar) => abrir(id, { lugar }), perto: daCasa });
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

  const comeco = Object.keys(grau).filter(k => grau[k] && PESSOAS[k].fatos.length).sort((a, b) => grau[a] - grau[b])[0];
  function inicio() {
    const p = $("painel"); p.className = "";
    p.replaceChildren(
      el("h3", { textContent: "Como ler a árvore" }),
      el("div", { className: "bloco" },
        el("p", {}, el("strong", { textContent: "Galho com folhas: " }), "um documento sustenta a ligação entre pais e filho."),
        el("p", {}, el("strong", { textContent: "Galho seco: " }), "falta prova, ou é só um palpite nosso."),
        el("p", {}, el("strong", { textContent: "Flor amarela: " }), "você já contou alguma coisa sobre essa pessoa.")),
      el("p", { textContent: "Ao abrir uma pessoa, você vê o que se sabe, a confiança de cada ligação e o documento que a comprova. Embaixo, escreve o que lembra." }),
      el("button", { type: "button", className: "forte", textContent: `Começar por ${PESSOAS[comeco].curto}`, onclick: () => abrir(comeco) }),
      el("button", { type: "button", textContent: "Ler as histórias da família", onclick: () => $("historias").scrollIntoView({ behavior: "smooth" }) }),
      el("button", { type: "button", textContent: "Ver as perguntas", onclick: () => $("perguntas").scrollIntoView({ behavior: "smooth" }) }));
  }

  function abrir(id, { lugar, q, editar, foco } = {}) {
    const x = PESSOAS[id]; if (!x) return;
    guardarRascunho(); aberta = id; pergunta = q || null; editando = editar || null;
    const p = $("painel"), filhos = filhosDe(id);
    p.className = "aberto";
    const topo = el("div", { className: "topo" }, el("div", {}, el("h3", { textContent: x.nome }), el("p", { textContent: [id === "voce" ? "você" : eParente(id) ? seu(id) : "", x.datas].filter(Boolean).join(", ") })),
      el("button", { type: "button", id: "fechar", textContent: "Fechar", onclick: fechar }));
    const partes = [topo];
    if (x.fatos.length) partes.push(el("div", { className: "bloco" }, el("h4", { textContent: "O que sabemos" }), el("ul", {}, ...x.fatos.map(([t, k, u]) => { const li = el("li", {}, t + " "); if (k) { const s = el("span", {}, VISTO[k]); if (u) s.append(": ", link(u, "ver a fonte")); li.append(s); } return li; }))));
    for (const i of x.imagens || []) partes.push(el("figure", { className: "documento" },
      el("a", { href: i.src, target: "_blank", rel: "noopener", ariaLabel: `Abrir em tamanho grande: ${i.titulo}` }, el("img", { src: i.src, alt: i.descreve, width: i.largura, height: i.altura, loading: "lazy" })),
      el("figcaption", {}, el("strong", { textContent: i.titulo }), el("span", { textContent: i.legenda + " Toque para ampliar." }))));
    if (x.falta) partes.push(el("p", { className: "falta", textContent: x.falta }));
    for (const f of filhos) partes.push(provaDe(f, f === "voce" ? `É ${x.s === "f" ? "sua mãe" : "seu pai"}?` : x.s ? `É ${x.s === "f" ? "mãe" : "pai"} de ${PESSOAS[f].curto}?` : "O que já procuramos"));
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
  function mostrarForm() { const p = $("painel"); p.scrollTop += $("form-resposta").getBoundingClientRect().top - p.getBoundingClientRect().top - p.querySelector(".topo").offsetHeight - 16; }
  function fechar() { guardarRascunho(); aberta = pergunta = editando = null; inicio(); arvore.fechar(); history.replaceState(null, "", location.pathname + location.search); }

  // ---------- formulário
  function formulario(id) {
    const r = editando, chave = r ? null : pergunta || id, d = r || rascunhos[chave] || {};
    const q = PERGUNTAS.find(k => k.id === (r ? r.pergunta : pergunta));
    const f = el("form", { id: "form-resposta" });
    const tipos = el("fieldset", { className: "tipos" }, el("legend", { textContent: "O que você tem?" }), ...TIPOS.map(([k, n], i) => el("label", {}, el("input", { type: "radio", name: "tipo", id: "tipo-" + k, value: k, checked: d.tipo ? d.tipo === k : i === 0 }), n)));
    const cert = el("select", { id: "certeza" }, ...CERTEZAS.map(([k, n]) => el("option", { value: k, textContent: n, selected: (d.certeza || "") === k })));
    f.append(el("p", { id: "recado", className: "aviso", role: "status" }), el("label", { htmlFor: "texto", textContent: q ? q.q : r ? "Mudar a resposta" : id === "voce" ? "Conte o que quiser sobre a família" : PESSOAS[id].s ? `O que você sabe sobre ${PESSOAS[id].curto}?` : "Você sabe quem eram?" }),
      el("textarea", { id: "texto", maxLength: 6000, required: true, value: d.texto || "" }), tipos,
      el("label", { htmlFor: "certeza", textContent: "Quanta certeza você tem?" }), cert,
      el("p", { className: "visto", textContent: `Vai com o seu nome, ${perfil.nome}.` }),
      el("button", { type: "submit", className: "forte", textContent: r ? "Salvar mudança" : "Guardar resposta" }));
    f.addEventListener("input", guardarRascunho);
    f.addEventListener("submit", e => {
      e.preventDefault(); const texto = $("texto").value.trim(); if (!texto) return;
      const agora = new Date().toISOString();
      const nova = { id: r?.id || novoCodigo(), de: perfil.de, quem: nomesDoPerfil(perfil), pessoa: id, pessoaNome: id === "voce" ? "A família" : PESSOAS[id].nome, pergunta: q?.id || "", perguntaTexto: q?.q || "", tipo: f.elements.tipo.value, certeza: $("certeza").value, texto, criado: r?.criado || agora, mudado: r ? agora : "", enviada: false };
      if (chave) { delete rascunhos[chave]; gravar("arvore-rascunhos-" + perfil.de, rascunhos); }
      todas = todas.filter(k => k.id !== nova.id).concat(nova); const ok = gravar("arvore-respostas", todas);
      editando = null; pergunta = null; f.replaceWith(formulario(id)); $("recado").textContent = BANCO ? "Guardado. Enviando..." : "";
      pintarRespostas(); mostrarForm();
      subir().then(() => {
        const rec = $("recado"); if (!rec) return;
        if (todas.find(k => k.id === nova.id)?.enviada) rec.textContent = "Enviado com o seu nome. Obrigado! Pode contar mais, se quiser.";
        else rec.replaceChildren(!ok ? "Não consegui guardar neste aparelho. Mande agora por mensagem. " : BANCO ? "Guardado neste aparelho, mas ainda não consegui enviar. Tento de novo sozinho. Se preferir, mande por mensagem. " : "Guardado, mas só neste aparelho. Quando terminar, mande as respostas para o Mateus. ", el("button", { type: "button", textContent: MANDAR, onclick: e => mandar(e.currentTarget) }));
        mostrarForm();
      });
    });
    return f;
  }
  function guardarRascunho() {
    if (!aberta || editando || !$("texto")) return; const k = pergunta || aberta, texto = $("texto").value;
    if (texto.trim()) rascunhos[k] = { texto, tipo: $("form-resposta").elements.tipo.value, certeza: $("certeza").value }; else delete rascunhos[k];
    gravar("arvore-rascunhos-" + perfil.de, rascunhos);
  }

  // ---------- respostas
  function cartao(r, comNome) {
    const pend = !r.enviada, quando = new Date(r.criado);
    const c = el("div", { className: "dita" });
    if (comNome) c.append(el("strong", { textContent: r.pessoa === "voce" ? "A família" : PESSOAS[r.pessoa].nome }));
    if (r.perguntaTexto) c.append(el("span", { className: "visto", textContent: String(r.perguntaTexto) }));
    c.append(el("p", { textContent: String(r.texto) }), el("span", { className: "visto", textContent: [r.quem.nome, nomeDe(TIPOS, r.tipo), nomeDe(CERTEZAS, r.certeza), isNaN(quando) ? "" : quando.toLocaleDateString("pt-BR"), pend ? "ainda só neste aparelho" : "enviada"].filter(Boolean).join(" · ") }));
    const tirar = el("button", { type: "button", className: "leve", textContent: "Apagar" });
    tirar.onclick = () => { if (tirar.dataset.certo) return remover(r); tirar.dataset.certo = 1; tirar.textContent = "Apagar mesmo?"; setTimeout(() => { delete tirar.dataset.certo; tirar.textContent = "Apagar"; }, 4000); };
    c.append(el("div", { className: "acoes" }, el("button", { type: "button", className: "leve", textContent: "Mudar", onclick: () => abrir(r.pessoa, { editar: r, foco: true }) }), tirar));
    return c;
  }
  function remover(r) {
    todas = todas.filter(k => k.id !== r.id); gravar("arvore-respostas", todas);
    if (r.enviada || BANCO) { apagar.push({ id: r.id, de: r.de }); gravar("arvore-apagar", apagar); }
    pintarRespostas(); subir();
  }
  function pintarDitas() {
    if (!$("ditas")) return; const rs = respostas().filter(r => r.pessoa === aberta);
    $("ditas").replaceChildren(...(rs.length ? [el("h4", { textContent: "O que já foi contado" }), ...rs.map(r => cartao(r))] : []));
  }
  const SITUACAO = {
    ok: "O que você manda chega para o Mateus com o seu nome. Aqui aparece só o que foi escrito neste aparelho.",
    espera: "Algumas respostas ainda não foram enviadas. Estão guardadas neste aparelho, e eu tento de novo sozinho.",
    local: `Aqui as respostas ficam guardadas só neste aparelho. Quando terminar, ${COMO}.`
  };
  function pintarRespostas() {
    const rs = respostas();
    $("situacao").textContent = (rs.length ? "" : "Nada ainda. Escolha uma pergunta acima ou toque numa pessoa da árvore. ") + SITUACAO[estado];
    $("copiar").hidden = !rs.length || estado === "ok"; $("lista-respostas").replaceChildren(...rs.map(r => cartao(r, true)));
    for (const li of document.querySelectorAll("[data-q]")) { const n = rs.filter(r => r.pergunta === li.dataset.q).length; li.querySelector(".responder").textContent = n ? "Respondida. Contar mais" : "Responder"; }
    arvore.flores(new Set(rs.map(r => r.pessoa))); pintarDitas();
  }
  async function mandar(b) {
    const t = respostas().map(r => [r.pessoa === "voce" ? "A família" : PESSOAS[r.pessoa].nome, r.perguntaTexto, r.texto, `(${[r.quem.nome, nomeDe(TIPOS, r.tipo), nomeDe(CERTEZAS, r.certeza)].filter(Boolean).join(", ")})`].filter(Boolean).join("\n")).join("\n\n");
    if (navigator.share) { try { return await navigator.share({ text: t }); } catch (e) { if (e.name === "AbortError") return; } }
    try { await navigator.clipboard.writeText(t); b.textContent = "Copiado. Agora cole na mensagem"; setTimeout(() => b.textContent = MANDAR, 4000); }
    catch { const c = $("copia"); c.hidden = false; c.value = t; c.focus(); c.select(); }
  }
  $("copiar").textContent = MANDAR; $("copiar").onclick = () => mandar($("copiar"));

  // ---------- envio para o banco
  async function chamar(corpo) {
    const c = new AbortController(), t = setTimeout(() => c.abort(), 40000); // keepalive: o envio segue mesmo se a pessoa fechar a página
    try { const r = await fetch(BANCO, { method: "POST", body: JSON.stringify(corpo), signal: c.signal, keepalive: true }); return await r.json(); } finally { clearTimeout(t); }
  }
  // um envio por vez; quem chama no meio espera e manda o que sobrou
  const subir = () => subindo = (subindo || Promise.resolve()).then(enviarTudo);
  async function enviarTudo() {
    if (!BANCO) return;
    const eu = nomesDoPerfil(perfil); let falhou = false;
    try {
      for (const r of todas.filter(k => !k.enviada)) { // também as de quem usou este aparelho antes
        const v = await chamar({ acao: "resposta", ...r.quem, id: r.id, pessoa: r.pessoa, pessoaNome: r.pessoaNome, pergunta: r.perguntaTexto, tipo: nomeDe(TIPOS, r.tipo), certeza: nomeDe(CERTEZAS, r.certeza), texto: r.texto });
        if (v.ok) { r.enviada = true; gravar("arvore-respostas", todas); } else falhou = true;
      }
      if (!perfil.registrado) { // depois das respostas, que são o que não pode se perder
        const r = await chamar({ acao: "pessoa", ...eu });
        if (r.ok) { perfil.registrado = true; gravar("arvore-perfis", ler("arvore-perfis", []).map(p => p.de === perfil.de ? { ...p, registrado: true } : p)); } else setTimeout(subir, 20000);
      }
      for (const a of [...apagar]) { const v = await chamar({ acao: "apagar", ...a }); if (v.ok || v.motivo === "dono") { apagar = apagar.filter(k => k !== a); gravar("arvore-apagar", apagar); } }
    } catch { falhou = true; }
    estado = falhou ? "espera" : "ok"; pintarRespostas();
  }
  addEventListener("online", subir);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && estado === "espera") subir(); });
  setInterval(() => { if (estado === "espera" && document.visibilityState === "visible") subir(); }, 20000);

  // ---------- quanto está provado
  {
    const n = {}; let total = 0; for (const k in LIGACOES) { if (!naArvore(k)) continue; const q = [PESSOAS[k].pai, PESSOAS[k].mae].filter(Boolean).length, c = LIGACOES[k].n === "desc" ? 2 : q; n[LIGACOES[k].n] = (n[LIGACOES[k].n] || 0) + c; total += c; }
    const prov = (n.doc || 0) + (n.idx || 0);
    $("resumo").textContent = `${daCasa ? "A sua" : "Esta"} árvore tem ${total} ligações de pai ou mãe com filho. Em ${prov} delas um documento ou um registro diz quem eram os pais. Toque numa linha para ver as pessoas.`;
    const max = Math.max(...Object.values(n));
    $("barras").replaceChildren(...Object.keys(NIVEIS).map(k => el("button", { type: "button", onclick: () => { $("nivel").value = k; pintarPessoas(); $("pessoas").scrollIntoView({ behavior: "smooth" }); } }, medida(k), (() => { const f = el("span", { className: "faixa" }), u = el("u"); u.style.width = (n[k] || 0) / max * 70 + "%"; f.append(u, String(n[k] || 0)); return f; })(), el("small", { textContent: NIVEIS[k].diz }))));
    $("nivel").append(el("option", { value: "", textContent: "Todas" }), ...Object.keys(NIVEIS).map(k => el("option", { value: k, textContent: NIVEIS[k].nome })));
  }

  // ---------- histórias
  $("folhetos").replaceChildren(...[...HISTORIAS].sort((a, b) => eParente(b.p) - eParente(a.p)).map(h => { // primeiro as dos seus antepassados
    const q = PERGUNTAS.find(k => k.id === h.q), capa = el("div", { className: "capa", ariaHidden: "true" });
    capa.innerHTML = `<svg viewBox="0 0 240 114">${h.desenho}</svg>`;
    const fontes = el("p", { className: "visto" }, "De onde vem: "); h.fontes.forEach(([t, u], i) => fontes.append(i ? ", " : "", link(u, t)));
    const pergunta = el("div", { className: "conte" }, el("strong", { textContent: q.q }),
      el("div", { className: "acoes" }, el("button", { type: "button", className: "responder", textContent: "Responder", onclick: () => abrir(q.p, { q: q.id, foco: true }) }),
        naArvore(h.p) && el("button", { type: "button", className: "leve", textContent: `Ver ${PESSOAS[h.p].curto} na árvore`, onclick: () => { abrir(h.p); $("cena").scrollIntoView({ behavior: "smooth", block: "start" }); } })));
    pergunta.dataset.q = q.id;
    const f = el("article", { className: "folheto" }, capa, el("div", { className: "miolo" }, el("h3", { textContent: h.titulo }), ...h.texto.map(t => el("p", { textContent: fala(t) })), el("div", { className: "selo" }, medida(h.nivel), el("p", { className: "visto", textContent: fala(h.confia) }), fontes), pergunta));
    f.style.setProperty("--capa", `var(${h.capa})`); return f;
  }));

  // ---------- perguntas e lista
  $("lista-perguntas").replaceChildren(...PERGUNTAS.filter(q => !q.soHistoria && !q.fechada && naArvore(q.p)).map(q => { const li = el("li", {}, el("strong", { textContent: q.q }), el("p", { textContent: q.porque }), el("button", { type: "button", id: "botao-" + q.id, className: "responder", textContent: "Responder", onclick: () => abrir(q.p, { q: q.id, foco: true }) })); li.dataset.q = q.id; return li; }));
  const GER = ["", "Pais", "Avós", "Bisavós", "Trisavós", "Tetravós", "Pentavós", "Hexavós", "Heptavós", "Octavós", "Eneavós"], limpo = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  function pintarPessoas() {
    const b = limpo($("busca").value.trim()), nv = $("nivel").value, blocos = [];
    GER.forEach((g, d) => {
      const ids = Object.keys(PESSOAS).filter(k => d && grau[k] === d && (!b || limpo(PESSOAS[k].nome).includes(b)) && (!nv || filhosDe(k).some(f => LIGACOES[f].n === nv)));
      if (ids.length) blocos.push(el("div", { className: "ger" }, el("h3", { textContent: daCasa ? g : d === 1 ? "O casal" : GER[d - 1] + " deles" }), el("ul", {}, ...ids.map(k => { const f = filhosDe(k)[0]; return el("li", {}, el("button", { type: "button", onclick: () => { abrir(k); $("cena").scrollIntoView({ behavior: "smooth", block: "start" }); } }, el("strong", { textContent: PESSOAS[k].nome }), el("span", { textContent: [PESSOAS[k].datas, f && NIVEIS[LIGACOES[f].n].nome].filter(Boolean).join(" · ") }))); }))));
    });
    $("lista-pessoas").replaceChildren(...(blocos.length ? blocos : [el("p", { textContent: "Ninguém com esse nome e esse nível de confiança." })]));
  }
  $("busca").oninput = pintarPessoas; $("nivel").onchange = pintarPessoas;

  // ---------- começo
  const acima = Object.keys(grau).filter(k => grau[k] && PESSOAS[k].s).length, nomeCurto = PESSOAS.voce.curto;
  $("saudacao").textContent = daCasa ? `${nomeCurto}, você está na raiz desta árvore. Acima de você estão ${acima} pessoas em ${Math.max(...Object.values(grau))} gerações, quase todas do sertão de Crateús.`
    : `${nomeCurto}, ainda não sabemos em que galho você entra. Esta é a árvore de Francisco José e Artemy. Conte quem eram os seus avós e bisavós, e a gente procura a ligação.`;
  $("trocar").hidden = false; $("trocar").textContent = `Não é ${nomeCurto}? Trocar ou corrigir`;
  $("trocar").onclick = () => { guardarRascunho(); try { localStorage.removeItem("arvore-perfil"); } catch { } location.href = location.pathname; };
  inicio(); pintarPessoas(); pintarRespostas(); subir();
  { const id = location.hash.slice(1); if (PESSOAS[id]) abrir(id); }
  addEventListener("hashchange", () => { const id = location.hash.slice(1); if (PESSOAS[id] && id !== aberta) abrir(id); });
}
{ const p = lerAparelho("arvore-perfis", []).find(k => k.de === lerAparelho("arvore-perfil", "")); p ? iniciar(p) : chegada(iniciar); }
