// Quem chega diz o nome, o avô e a avó. Daí sai o lugar da pessoa na árvore.
// perfil = { de, nome, avo, avoNome, avoa, avoaNome, filho, filhoNome, filhoE }; avo, avoa e filho são chaves de PESSOAS, "outro" ou "naosei"
const lerAparelho = (k, v) => { try { return JSON.parse(localStorage.getItem(k)) ?? v; } catch { return v; } };
const gravarAparelho = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
const novoCodigo = () => crypto.randomUUID ? crypto.randomUUID() : "c" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 12);
const primeiroNome = n => n.trim().split(/\s+/)[0];

const IRMAOS = CASAIS[0].filhos;
const conjuge = id => { const c = CASAIS.find(k => k.avo === id || k.avoa === id); return c ? (c.avo === id ? c.avoa : c.avo) : null; };
const filhosPossiveis = (avo, avoa) => [...new Set(CASAIS.filter(c => c.avo === avo || c.avoa === avoa).flatMap(c => c.filhos))];
// só o Hideraldo já tinha isso nos dados; dos outros, quem entra é que diz se é pai ou mãe
const PERGUNTAR_PAI_OU_MAE = new Set(IRMAOS.filter(k => !PESSOAS[k].s));

function enxertar(p) {
  const eu = PESSOAS.voce = { nome: p.nome, curto: primeiroNome(p.nome), fatos: [], falta: "A sua certidão de nascimento traz o nome dos seus pais e dos seus quatro avós. É o documento que prova os primeiros galhos." };
  LIGACOES.voce = { n: "fam", diz: "Foi você quem contou, ao entrar.", ressalva: "A sua certidão de nascimento resolve esta ligação." };
  const avo = porAvo(p.avo, p.avoNome, "m", "avo_contado"), avoa = porAvo(p.avoa, p.avoaNome, "f", "avoa_contada");
  if (!PESSOAS[p.avo] && !PESSOAS[p.avoa]) { // nenhum dos dois está na árvore
    p.fora = true; eu.pai = "francisco"; eu.mae = "francisca";
    LIGACOES.voce = { n: "desc", diz: "Ainda não sabemos em que galho você entra. Conte quem eram os seus avós e bisavós." };
    return;
  }
  let id = p.filho;
  if (!PESSOAS[id]) {
    id = "filho_contado";
    PESSOAS[id] = { nome: p.filhoNome, curto: primeiroNome(p.filhoNome), s: p.filhoE === "mãe" ? "f" : "m", pai: avo, mae: avoa, fatos: [], falta: "Conte onde e quando nasceu, e com quem casou. Assim a árvore ganha mais este galho." };
    LIGACOES[id] = { n: "fam", diz: "Foi você quem contou, ao entrar.", ressalva: "Falta uma certidão que traga o nome dos pais." };
  } else if (p.filhoE) PESSOAS[id].s = p.filhoE === "mãe" ? "f" : "m";
  const par = conjuge(id);
  if (par) { const homem = PESSOAS[id].s === "m"; eu.pai = homem ? id : par; eu.mae = homem ? par : id; }
  else eu[PESSOAS[id].s === "f" ? "mae" : "pai"] = id;
}
function porAvo(id, nome, s, chave) {
  if (PESSOAS[id]) { PESSOAS[id].s = PESSOAS[id].s || s; return id; }
  if (id !== "outro" || !nome) return undefined;
  PESSOAS[chave] = { nome, curto: primeiroNome(nome), s, fatos: [], falta: "Conte onde nasceu e quem eram os pais. É por aí que a pesquisa sobe." };
  return chave;
}
// como os nomes vão para a planilha
const nomesDoPerfil = p => ({
  nome: p.nome, de: p.de, fora: !!p.fora,
  avo: PESSOAS[p.avo]?.nome || p.avoNome || "Não sabe", avoa: PESSOAS[p.avoa]?.nome || p.avoaNome || "Não sabe",
  filiacao: PESSOAS[p.filho]?.nome || p.filhoNome || "", filiacaoE: p.filhoE || { m: "pai", f: "mãe" }[PESSOAS[p.filho]?.s] || ""
});

function chegada(aoEntrar) {
  const $ = id => document.getElementById(id), f = $("entrada"), perfis = lerAparelho("arvore-perfis", []);
  const opcao = (v, t) => Object.assign(document.createElement("option"), { value: v, textContent: t });
  const grupo = (t, ...o) => { const g = document.createElement("optgroup"); g.label = t; g.append(...o); return g; };
  const lista = lado => {
    const casado = lado === "avo" ? "casado com " : "casada com ";
    $(lado).replaceChildren(opcao("", "Escolha"), ...CASAIS.map(c => opcao(c[lado], `${PESSOAS[c[lado]].curto}, ${casado}${PESSOAS[c[lado === "avo" ? "avoa" : "avo"]].curto}`)),
      grupo("Se você é bisneto ou bisneta da Artemy", ...IRMAOS.map(k => opcao(k, PESSOAS[k].curto))),
      grupo("Outra resposta", opcao("outro", "Não está na lista"), opcao("naosei", "Não sei")));
  };
  lista("avo"); lista("avoa");

  const escolhido = nome => f.elements[nome]?.value || "";
  const rotulo = (id, t) => { const r = $(id); r.textContent = t || "?"; r.classList.toggle("seco", !t); };
  function atualizar(mudou) {
    // quem escolhe um, ganha o par; dá para trocar
    if (mudou === "avo" && conjuge(escolhido("avo")) && !$("avoa").dataset.mexido) $("avoa").value = conjuge(escolhido("avo"));
    if (mudou === "avoa" && conjuge(escolhido("avoa")) && !$("avo").dataset.mexido) $("avo").value = conjuge(escolhido("avoa"));
    if (mudou === "avo" || mudou === "avoa") { $(mudou).dataset.mexido = 1; }
    const avo = escolhido("avo"), avoa = escolhido("avoa");
    for (const l of ["avo", "avoa"]) { const outro = escolhido(l) === "outro"; $("caixa-" + l).hidden = !outro; $(l + "-nome").required = outro; }
    const naArvore = PESSOAS[avo] || PESSOAS[avoa], pronto = avo && avoa && naArvore;
    if (["avo", "avoa", "tudo"].includes(mudou)) {
      const ids = pronto ? filhosPossiveis(avo, avoa) : [], antes = escolhido("filho");
      $("opcoes-filho").replaceChildren(...(ids.length ? [...ids.map(k => [k, PESSOAS[k].curto]), ["outro", "Outra pessoa"]] : pronto ? [["outro", "Outra pessoa"]] : []).map(([k, n]) => {
        const l = document.createElement("label"), i = Object.assign(document.createElement("input"), { type: "radio", name: "filho", value: k, required: true, checked: antes === k || !ids.length }); l.append(i, n); return l;
      }));
      $("opcoes-filho").hidden = !ids.length;
    }
    $("caixa-filho").hidden = !pronto;
    const filho = escolhido("filho"), outra = !!pronto && filho === "outro", falta = !!pronto && (outra || PERGUNTAR_PAI_OU_MAE.has(filho));
    $("caixa-filho-nome").hidden = !outra; $("filho-nome").required = outra;
    $("caixa-filhoE").hidden = !falta; for (const r of f.elements.filhoE) r.required = falta;
    $("legenda-filhoE").textContent = PESSOAS[filho] ? `${PESSOAS[filho].curto} é` : "Essa pessoa é";
    // o desenho acompanha
    const nomeAv = l => PESSOAS[escolhido(l)]?.curto || (escolhido(l) === "outro" && primeiroNome($(l + "-nome").value)) || "";
    rotulo("r-voce", primeiroNome($("nome").value)); rotulo("r-avo", nomeAv("avo")); rotulo("r-avoa", nomeAv("avoa"));
    rotulo("r-filho", pronto ? PESSOAS[filho]?.curto || (outra && primeiroNome($("filho-nome").value)) || "" : "");
    $("d-esq").classList.toggle("vivo", !!nomeAv("avo")); $("d-dir").classList.toggle("vivo", !!nomeAv("avoa"));
  }
  f.addEventListener("input", e => atualizar(e.target.name || e.target.id));
  f.addEventListener("change", e => atualizar(e.target.name || e.target.id));

  // o mesmo aparelho pode servir a várias pessoas
  let corrigindo = null;
  const botao = (t, c, onclick) => Object.assign(document.createElement("button"), { type: "button", textContent: t, className: c, onclick });
  $("ja-entrou").hidden = !perfis.length;
  $("botoes-perfis").replaceChildren(...perfis.map(p => { const s = document.createElement("span"); s.append(botao(p.nome, "", () => entrar(p)), botao("Corrigir", "leve", () => corrigir(p))); return s; }));
  function corrigir(p) {
    corrigindo = p; $("nome").value = p.nome;
    for (const l of ["avo", "avoa"]) { $(l).value = p[l]; $(l + "-nome").value = p[l + "Nome"] || ""; $(l).dataset.mexido = 1; }
    atualizar("tudo"); for (const r of f.querySelectorAll("[name=filho]")) r.checked = r.value === p.filho;
    $("filho-nome").value = p.filhoNome || ""; for (const r of f.elements.filhoE) r.checked = r.value === p.filhoE;
    atualizar("filho"); $("nome").focus();
  }
  atualizar("tudo");

  f.addEventListener("submit", e => {
    e.preventDefault();
    const nome = $("nome").value.trim().replace(/\s+/g, " "), avo = escolhido("avo"), avoa = escolhido("avoa"); if (!nome) return $("nome").focus();
    const naArvore = PESSOAS[avo] || PESSOAS[avoa], filho = naArvore ? escolhido("filho") : "";
    const igual = perfis.find(p => p.nome.toLowerCase() === nome.toLowerCase()), p = {
      de: corrigindo?.de || igual?.de || novoCodigo(), nome, avo, avoa, filho,
      avoNome: avo === "outro" ? $("avo-nome").value.trim() : "", avoaNome: avoa === "outro" ? $("avoa-nome").value.trim() : "",
      filhoNome: filho === "outro" ? $("filho-nome").value.trim() : "", filhoE: naArvore && !$("caixa-filhoE").hidden ? escolhido("filhoE") : ""
    };
    entrar(p); // sem "registrado", o banco recebe a ficha de novo
  });
  function entrar(p) {
    gravarAparelho("arvore-perfis", [p, ...perfis.filter(k => k.de !== p.de)].slice(0, 12)); gravarAparelho("arvore-perfil", p.de);
    aoEntrar(p); scrollTo(0, 0);
  }
  $("chegada").hidden = false;
}

// ---------- folhas do desenho da entrada
{
  let s = 11; const ac = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (const [id, cx, cy, rx, ry] of [["d-esq", 168, 178, 118, 84], ["d-dir", 432, 178, 118, 84]]) {
    const g = document.querySelector(`#${id} .folhas`);
    for (let i = 0; i < 64; i++) {
      const a = ac() * 6.283, r = Math.sqrt(ac()), u = document.createElementNS("http://www.w3.org/2000/svg", "path");
      u.setAttribute("d", "M0 0Q13-15 0-42Q-13-15 0 0Z");
      u.setAttribute("transform", `translate(${(cx + Math.cos(a) * r * rx).toFixed(1)} ${(cy + Math.sin(a) * r * ry).toFixed(1)}) rotate(${(ac() * 360).toFixed(0)}) scale(${(.6 + ac() * .5).toFixed(2)})`);
      u.style.transitionDelay = (r * .5).toFixed(2) + "s"; g.append(u);
    }
  }
}
