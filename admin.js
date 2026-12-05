/* admin.js — painel /admin do Decreto.
   Não existe servidor: tudo que você edita fica salvo como RASCUNHO no teu navegador
   (localStorage). Quando terminar, a aba "Publicar" gera os arquivos novos
   (data/matchups.js e config.js) pra você baixar/copiar e subir no site hospedado.
   "Pré-visualizar" aplica os rascunhos só no teu navegador, pra conferir antes de subir. */
(function () {
  "use strict";
  var LS = { m: "dc_admin_m2", c: "dc_admin_c", p: "dc_admin_p", prev: "dc_admin_preview" };   /* m2: formato novo dos guias */
  function ler(k, padrao) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : padrao; } catch (e) { return padrao; } }
  function salvar(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  /* originais (do arquivo) — se a pré-visualização estiver ligada, o site já carregou os rascunhos */
  var ORIG = window.__ORIGINAIS || { m: clone(window.MATCHUPS), t: clone(window.TEXTOS), c: clone(window.CONFIG || {}) };
  var M = ler(LS.m, null) || clone(ORIG.m);
  var T = clone(ORIG.t);   /* textos do site não são editados pelo painel */
  var C = ler(LS.c, null) || clone(ORIG.c);
  var INI_PADRAO = "Anel de Doran + 2 Poções de Vida";
  var PORIG = { BUILD_PADRAO: clone(window.BUILD_PADRAO), BUILD_ASSA: clone(window.BUILD_ASSA), RUNA_CONQ: clone(window.RUNA_CONQ), RUNA_TANK: clone(window.RUNA_TANK), RUNA_TEMPO: clone(window.RUNA_TEMPO), SITU_PADRAO: clone(window.SITU_PADRAO || []), ORDEM_PADRAO: clone(window.ORDEM_PADRAO || []), INICIAL_PADRAO: window.INICIAL_PADRAO || INI_PADRAO, SEM_GUIA: window.SEM_GUIA || "aviso" };
  if (window.__ORIGINAIS && window.__ORIGINAIS.p) PORIG = clone(window.__ORIGINAIS.p);
  var P = ler(LS.p, null) || clone(PORIG);
  if (!P.INICIAL_PADRAO) P.INICIAL_PADRAO = PORIG.INICIAL_PADRAO || INI_PADRAO;
  if (!P.SEM_GUIA) P.SEM_GUIA = PORIG.SEM_GUIA || "aviso";   /* rascunhos antigos não tinham esse campo */
  C.formspree = C.formspree || ""; C.goatcounter = C.goatcounter || "";
  function guardar() { salvar(LS.m, M); salvar(LS.c, C); salvar(LS.p, P); marcarAlterado(); }

  var CH = {}; (window.CAMPEOES || []).forEach(function (c) { CH[c[0]] = { id: c[0], n: c[1], t: c[2], tags: c[3], s: c[5] }; });
  var LISTA = Object.keys(CH).sort(function (a, b) { return CH[a].n.localeCompare(CH[b].n, "pt"); });
  var TAGPT = { Mage: "Mago", Assassin: "Assassino", Fighter: "Lutador", Marksman: "Atirador", Tank: "Tanque", Support: "Suporte" };
  var CAT = window.CATALOGO;   /* itens, feitiços e runas oficiais (Data Dragon, patch mais recente) */
  var LANES = [["a", "Azir ganha lane"], ["p", "Lane equilibrada"], ["e", "Inimigo ganha lane"]];
  var JUNG = window.JUNGLERS || {};
  var JLISTA = Object.keys(JUNG).sort(function (a, b) { return JUNG[a].localeCompare(JUNG[b], "pt"); });

  var aba = "guias", sel = null, busca = "";

  function modelo(id) {
    var c = CH[id], a = c.tags[0] === "Assassin", G = window.GENERICO || {};
    return {
      dif: 3, lane: "p", tldr: (G[c.tags[0]] || {}).tldr || "",
      sum: a ? "Flash + Barreira" : "Flash + Teleporte", first: P.INICIAL_PADRAO || INI_PADRAO,
      run: clone(a ? P.RUNA_TANK : P.RUNA_CONQ), build: clone(a ? P.BUILD_ASSA : P.BUILD_PADRAO),
      situ: clone(P.SITU_PADRAO || []), hab: clone(P.ORDEM_PADRAO || window.ORDEM_PADRAO), dicas: clone((G[c.tags[0]] || {}).tips || []), evite: [], jg: clone((G[c.tags[0]] || {}).jg || [])
    };
  }

  /* ---------- estilos do painel ---------- */
  if (!$("#admCSS")) {
    var st = document.createElement("style"); st.id = "admCSS";
    st.textContent = '.adm{flex:1;min-height:0;display:flex;flex-direction:column;max-width:1200px;width:100%;margin:0 auto;padding:14px max(2vw,14px) 10px;gap:10px}'
      + '.adm-h{display:flex;align-items:center;gap:14px;flex-wrap:wrap}.adm-h h2{font-size:30px;color:var(--gold-hi);letter-spacing:.06em}.adm-h .st{font-size:13px;color:var(--bone2)}.adm-h .st b{color:#27e79a}.adm-h .grow{flex:1}'
      + '.adm-tabs{display:flex;gap:2px;border-bottom:1px solid var(--line);overflow-x:auto;scrollbar-width:none;flex:none}.adm-tabs button{flex:none;min-height:42px;padding:0 14px;border:0;background:none;font-weight:700;color:var(--bone2);border-bottom:2px solid transparent}.adm-tabs button[aria-selected=true]{color:var(--gold-hi);border-color:var(--gold-hi)}'
      + '.adm-body{flex:1;min-height:0;display:flex;gap:14px}'
      + '.adm-list{width:240px;flex:none;display:flex;flex-direction:column;gap:8px;min-height:0}.adm-list input{min-height:38px;padding:0 10px;border:1px solid var(--line);border-radius:6px;background:var(--field);color:var(--bone);font:inherit;font-size:15px}'
      + '.adm-list ul{list-style:none;margin:0;padding:0;overflow:auto;flex:1;min-height:0;border:1px solid var(--line2);border-radius:8px;background:rgba(4,12,24,.6)}'
      + '.adm-list li button{width:100%;display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 10px;border:0;border-bottom:1px solid var(--line2);background:none;text-align:left;font-size:14px;color:var(--bone)}.adm-list li button:hover{background:rgba(217,173,85,.08)}.adm-list li button[aria-current=true]{background:rgba(217,173,85,.16);color:var(--gold-hi)}'
      + '.pillst{font-size:11px;font-weight:700;padding:2px 7px;border-radius:99px;border:1px solid var(--line);color:var(--bone2);white-space:nowrap}.pillst.ok{color:#27e79a;border-color:rgba(39,231,154,.45)}.pillst.rs{color:var(--gold-hi);border-color:rgba(217,173,85,.5)}.pillst.off{color:#9aa4b5;border-style:dashed}'
      + '.adm-ed{flex:1;min-width:0;overflow:auto;padding:4px 6px 30px 2px}'
      + '.fs{border:1px solid var(--line);border-radius:10px;background:var(--stone);padding:14px 16px;margin:0 0 14px}.fs legend{padding:0 6px;font-size:12px;font-weight:700;letter-spacing:.14em;color:var(--sky)}'
      + '.g2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.g3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.g6{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px}'
      + '.fa{display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;color:var(--bone2)}.fa small{font-weight:400;color:#7f8ea0}'
      + '.fa input,.fa select,.fa textarea{font:inherit;font-size:15px;font-weight:400;color:var(--bone);background:rgba(4,12,24,.8);border:1px solid var(--line);border-radius:6px;padding:8px 10px;min-height:40px}.fa textarea{resize:vertical;min-height:70px}.fa input:focus,.fa select:focus,.fa textarea:focus{outline:none;border-color:var(--gold)}'
      + '.keys{display:flex;gap:10px;flex-wrap:wrap}.keys label{display:inline-flex;align-items:center;gap:8px;min-height:40px;padding:0 12px;border:1px solid var(--line);border-radius:6px;background:rgba(4,12,24,.8);font-weight:700;cursor:pointer}.keys input{width:18px;height:18px;accent-color:#d9ad55}.keys small{font-weight:400;color:var(--bone2)}'
      + '.rowx{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr) 40px;gap:8px;margin-bottom:8px}.rowx input,.rowx select{font:inherit;font-size:14px;color:var(--bone);background:rgba(4,12,24,.8);border:1px solid var(--line);border-radius:6px;padding:6px 8px;min-height:38px}'
      + '.abtn{min-height:38px;padding:0 14px;border-radius:6px;border:1px solid var(--line);background:var(--field);color:var(--bone);font-weight:700}.abtn:hover{border-color:var(--gold)}.abtn.gold{background:linear-gradient(180deg,#f5d27f,#c7963f 55%,#9c6f27);color:#1a1206;border-color:var(--gold-hi)}.abtn.red{color:#ff8a80;border-color:rgba(239,90,79,.5)}.abtn.sm{min-height:32px;padding:0 10px;font-size:13px}'
      + '.vazio{display:grid;place-items:center;text-align:center;min-height:300px;color:var(--bone2)}.vazio b{display:block;font-size:22px;color:var(--gold-hi);margin-bottom:6px}'
      + '.code{width:100%;min-height:180px;font:12px/1.45 ui-monospace,Menlo,monospace;color:#cfe3f5;background:#050b14;border:1px solid var(--line);border-radius:8px;padding:10px;resize:vertical}'
      + '.ops{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0 0}.nota{font-size:14px;color:var(--bone2);margin:0 0 10px}.nota b{color:var(--gold-hi)}.adm-one{flex:1;min-height:0;overflow:auto;padding-bottom:30px}'
      + '.slot2{display:flex;align-items:center;gap:10px;width:100%;min-height:58px;padding:7px 10px;border:1px solid var(--line);border-radius:8px;background:rgba(4,12,24,.8);color:var(--bone);text-align:left;cursor:pointer}.slot2:hover{border-color:var(--gold)}.slot2.bad{border-color:rgba(239,90,79,.7)}'
      + '.si{position:relative;width:40px;height:40px;flex:none;display:grid;place-items:center;border-radius:6px;overflow:hidden;border:1px solid var(--gold-dim);background:linear-gradient(160deg,#1c3a5e,#081526);font-weight:800;font-size:13px;color:var(--gold-hi)}.si img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}'
      + '.st2{display:flex;flex-direction:column;min-width:0}.st2 small{font-size:11px;font-weight:700;letter-spacing:.08em;color:var(--bone2)}.st2 b{font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.st2 em{font-style:normal;font-size:12px;color:#ff8a80}'
      + '.fcomb{display:grid;grid-template-columns:minmax(0,1fr) 90px;gap:8px;align-items:end}.rcolx{display:grid;gap:8px;margin-top:10px}.hedit .hc{cursor:pointer}.hedit .hc:not(.on):hover{border-color:var(--gold);background:rgba(217,173,85,.12)}'
      + '.frs{display:grid;gap:6px}.frl{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.frl button{display:flex;align-items:center;gap:6px;min-height:38px;padding:4px 8px;border:1px solid var(--line);border-radius:6px;background:rgba(4,12,24,.8);color:var(--bone2);font-size:12px;text-align:left;cursor:pointer}.frl button img{width:22px;height:22px;flex:none}.frl button[aria-pressed=true]{border-color:#c8aa6e;color:var(--gold-hi);background:rgba(200,170,110,.1)}.rowx.sx{grid-template-columns:minmax(0,1.2fr) minmax(0,2fr) 40px;align-items:center}'
      + '.pk{position:fixed;inset:0;z-index:60;background:rgba(2,6,12,.72);display:grid;place-items:center;padding:16px}.pk-box{width:min(760px,100%);max-height:min(640px,90vh);display:flex;flex-direction:column;border:1px solid rgba(200,170,110,.5);border-radius:12px;background:linear-gradient(180deg,#0c1c30,#050b14);box-shadow:0 20px 50px rgba(0,0,0,.6)}'
      + '.pk-h{display:flex;gap:10px;align-items:center;padding:12px 14px;border-bottom:1px solid var(--line)}.pk-h b{color:var(--gold-hi);font-size:17px;white-space:nowrap}.pk-h input{flex:1;min-width:0;min-height:38px;padding:0 10px;border:1px solid var(--line);border-radius:6px;background:rgba(4,12,24,.8);color:var(--bone);font:inherit}'
      + '.pk-l{overflow:auto;padding:8px 14px 16px}.pk-l h4{margin:12px 0 8px;font-size:12px;letter-spacing:.14em;color:var(--sky)}.pk-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px}'
      + '.pk-g button{display:flex;align-items:center;gap:8px;padding:6px;border:1px solid var(--line2);border-radius:6px;background:rgba(4,12,24,.6);color:var(--bone);text-align:left;font-size:13px;cursor:pointer}.pk-g button:hover{border-color:var(--gold)}.pk-g button[aria-pressed=true]{border-color:#27e79a;background:rgba(39,231,154,.08)}.pk-g .si{width:34px;height:34px}'
      + '.sw2{display:inline-flex;align-items:center;gap:10px;font-weight:700;cursor:pointer}.sw2 input{width:20px;height:20px;accent-color:#27e79a}'
      + '@media(max-width:820px){.adm-body{flex-direction:column}.adm-list{width:auto;max-height:200px}.g2,.g3{grid-template-columns:minmax(0,1fr)}.g6{grid-template-columns:repeat(3,minmax(0,1fr))}.rowx{grid-template-columns:minmax(0,1fr) 40px}.rowx input{grid-column:1/-1;grid-row:2}}';
    document.head.appendChild(st);
  }

  var view;
  function alterado() { return JSON.stringify(M) !== JSON.stringify(ORIG.m) || JSON.stringify(P) !== JSON.stringify(PORIG) || JSON.stringify(C) !== JSON.stringify(ORIG.c); }
  function marcarAlterado() { var e = $("#admSt"); if (e) e.innerHTML = alterado() ? "Rascunho salvo no teu navegador · <b>falta publicar</b>" : "Sem mudanças em relação ao site"; }

  function render(v) {
    view = v || view;
    var prev = false; try { prev = localStorage.getItem(LS.prev) === "1"; } catch (e) {}
    view.innerHTML = '<section class="adm">'
      + '<div class="adm-h"><h2>Painel do Decreto</h2><span class="st" id="admSt"></span><span class="grow"></span>'
      + '<label class="sw2" title="Aplica os rascunhos só neste navegador"><input type="checkbox" id="admPrev" ' + (prev ? "checked" : "") + '> Pré-visualizar no site</label>'
      + '<button class="abtn sm" id="admVer">Ver o site</button></div>'
      + '<div class="adm-tabs" role="tablist">' + [["guias", "Guias de matchup"], ["padrao", "Builds padrão"], ["pedidos", "Pedidos de coach"], ["stats", "Estatísticas"], ["publicar", "Publicar"]].map(function (t) {
        return '<button role="tab" data-aba="' + t[0] + '" aria-selected="' + (aba === t[0]) + '">' + t[1] + "</button>"; }).join("") + "</div>"
      + '<div class="adm-body" id="admBody"></div></section>';
    $("#admVer").onclick = function () { location.hash = ""; if (window.__PREVIEW || (function () { try { return localStorage.getItem(LS.prev) === "1"; } catch (e) { return false; } })()) location.reload(); };
    $$("[data-aba]", view).forEach(function (b) { b.onclick = function () { aba = b.dataset.aba; render(); }; });
    $("#admPrev").onchange = function (e) { try { localStorage.setItem(LS.prev, e.target.checked ? "1" : "0"); } catch (er) {} toast(e.target.checked ? "Pré-visualização ligada" : "Pré-visualização desligada"); setTimeout(function () { location.reload(); }, 450); };
    ({ guias: abaGuias, padrao: abaPadrao, pedidos: abaPedidos, stats: abaStats, publicar: abaPublicar })[aba]($("#admBody"));
    marcarAlterado();
  }
  function toast(m) { var t = document.getElementById("toast"); if (!t) return; t.textContent = m; t.classList.add("on"); clearTimeout(toast.h); toast.h = setTimeout(function () { t.classList.remove("on"); }, 2200); }

  /* ---------- GUIAS ---------- */
  function estado(id) { var g = M[id]; return !g ? ["sem guia", ""] : g.oculto ? ["sem informações", "off"] : g.revisado ? ["revisado", "ok"] : ["rascunho", "rs"]; }
  function abaGuias(b) {
    b.innerHTML = '<div class="adm-list"><input id="admQ" type="search" placeholder="Buscar campeão" value="' + esc(busca) + '"><ul id="admUl"></ul></div><div class="adm-ed" id="admEd"></div>';
    function lista() {
      var q = busca.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
      $("#admUl").innerHTML = LISTA.filter(function (id) { return CH[id].n.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().indexOf(q) >= 0; }).map(function (id) {
        var e = estado(id); return '<li><button data-id="' + id + '" aria-current="' + (sel === id) + '"><span>' + esc(CH[id].n) + '</span><span class="pillst ' + e[1] + '">' + e[0] + "</span></button></li>"; }).join("");
      $$("#admUl [data-id]").forEach(function (x) { x.onclick = function () { sel = x.dataset.id; lista(); editor(); }; });
    }
    $("#admQ").oninput = function (e) { busca = e.target.value; lista(); };
    lista(); editor();
  }
  function opt(lista, atual) { return lista.map(function (o) { var v = Array.isArray(o) ? o[0] : o, l = Array.isArray(o) ? o[1] : o; return '<option value="' + esc(v) + '"' + (String(v) === String(atual) ? " selected" : "") + ">" + esc(l) + "</option>"; }).join(""); }
  function editor() {
    var ed = $("#admEd");
    if (!sel) { ed.innerHTML = '<div class="vazio"><div><b>Escolhe um campeão</b>na lista pra criar ou editar o guia.</div></div>'; return; }
    var c = CH[sel], g = M[sel];
    if (!g) {
      ed.innerHTML = '<div class="vazio"><div><b>' + esc(c.n) + ' ainda não tem guia</b><p>' + (P.SEM_GUIA === "generico" ? 'No site, ele aparece com as dicas genéricas de ' + esc(TAGPT[c.tags[0]]) + '.' : 'No site, ele aparece com o aviso de que o guia não foi atualizado nem revisado (sem informações).') + '</p><button class="abtn gold" id="admNovo">Criar guia de ' + esc(c.n) + "</button></div></div>";
      $("#admNovo").onclick = function () { M[sel] = modelo(sel); guardar(); abaGuias($("#admBody")); };
      return;
    }
    var esc5 = (T.escala || ["1", "2", "3", "4", "5"]).map(function (n, i) { return [i + 1, (i + 1) + " · " + n]; });
    ed.innerHTML = ''
      + '<fieldset class="fs"><legend>' + esc(c.n.toUpperCase()) + " · " + esc(c.t) + '</legend><div class="g3">'
      + '<label class="fa">Dificuldade<select data-f="dif">' + opt(esc5, g.dif) + "</select></label>"
      + '<label class="fa">Quem ganha a lane<select data-f="lane">' + opt(LANES, g.lane) + "</select></label>"
      + '<label class="fa">Situação<select id="admSit">' + opt([["rascunho", "Rascunho · mostra o guia com aviso"], ["revisado", "Revisado · mostra o guia"], ["oculto", "Sem informações · esconde o guia"]], g.oculto ? "oculto" : g.revisado ? "revisado" : "rascunho") + '</select></label></div>'
      + '<label class="fa" style="margin-top:12px">Resumo da matchup<small>Aparece em destaque no topo do guia e no lado do inimigo.</small><textarea data-f="tldr" rows="3">' + esc(g.tldr) + "</textarea></label></fieldset>"
      + '<p class="nota">' + fonte() + "</p>"
      + '<fieldset class="fs"><legend>SETUP</legend><div id="admSetup"></div></fieldset>'
      + '<fieldset class="fs"><legend>RUNAS</legend><div id="admRunas"></div></fieldset>'
      + '<fieldset class="fs"><legend>ITENS ESSENCIAIS</legend><p class="nota">Na ordem de compra. Clica num item pra trocar ou tirar.</p><div id="admBuild"></div><label class="fa" style="margin-top:12px">Observação da build (opcional)<input data-f="bootsNote" value="' + esc(g.bootsNote) + '"></label></fieldset>'
      + '<fieldset class="fs"><legend>ITENS SITUACIONAIS</legend><div id="admSitu"></div></fieldset>'
      + '<fieldset class="fs"><legend>ORDEM DE HABILIDADES</legend><div id="admHab"></div></fieldset>'
      + '<fieldset class="fs"><legend>MATCHUP</legend><p class="nota">Uma dica por linha.</p><div class="g2">'
      + '<label class="fa">Como jogar<small>As dicas do confronto, da lane até as lutas.</small><textarea data-lista="dicas" rows="7">' + esc((g.dicas || []).join("\n")) + '</textarea></label>'
      + '<label class="fa">Evite<small>Os erros que mais custam nesse confronto.</small><textarea data-lista="evite" rows="7">' + esc((g.evite || []).join("\n")) + "</textarea></label></div></fieldset>"
      + '<fieldset class="fs"><legend>JUNGLERS QUE AJUDAM</legend><p class="nota">Quem mais ajuda no gank contra ' + esc(c.n) + ' e por quê.</p><datalist id="admJg">' + JLISTA.map(function (k) { return '<option value="' + esc(JUNG[k]) + '">'; }).join("") + '</datalist><div id="admJgs"></div><button class="abtn sm" id="admAddJg">+ jungler</button></fieldset>'
      + '<div class="ops"><button class="abtn red" id="admDel">Apagar guia de ' + esc(c.n) + "</button></div>";
    function idJg(nome) { for (var k in JUNG) if (JUNG[k].toLowerCase() === String(nome).trim().toLowerCase()) return k; return String(nome).replace(/[^A-Za-z]/g, ""); }
    function jgs() {
      g.jg = g.jg || [];
      $("#admJgs").innerHTML = g.jg.map(function (j, i) {
        return '<div class="rowx"><input list="admJg" data-ji="' + i + '" data-jk="0" value="' + esc(JUNG[j[0]] || j[0]) + '" placeholder="Campeão"><input data-ji="' + i + '" data-jk="1" value="' + esc(j[1]) + '" placeholder="Por que ele ajuda"><button class="abtn sm red" data-jdel="' + i + '" aria-label="Remover">✕</button></div>'; }).join("");
      $$("[data-ji]", ed).forEach(function (x) { x.oninput = function () { var i = +x.dataset.ji, k = +x.dataset.jk; g.jg[i][k] = k === 0 ? idJg(x.value) : x.value; guardar(); }; });
      $$("[data-jdel]", ed).forEach(function (x) { x.onclick = function () { g.jg.splice(+x.dataset.jdel, 1); jgs(); guardar(); }; });
    }
    jgs();
    $("#admAddJg").onclick = function () { g.jg = g.jg || []; g.jg.push(["", ""]); jgs(); guardar(); };
    $("#admSit").onchange = function () { var v = this.value; delete g.revisado; delete g.oculto; if (v === "revisado") g.revisado = true; if (v === "oculto") g.oculto = true; guardar(); var li = $('#admUl [data-id="' + sel + '"] .pillst'); var e = estado(sel); if (li) { li.textContent = e[0]; li.className = "pillst " + e[1]; } toast(v === "oculto" ? "No site: aviso de sem informações" : v === "revisado" ? "No site: guia revisado" : "No site: guia com aviso de rascunho"); };
    $$("[data-f]", ed).forEach(function (x) { x.oninput = x.onchange = function () { var f = x.dataset.f; g[f] = x.type === "checkbox" ? x.checked : (f === "dif" ? +x.value : x.value); if (f === "bootsNote" && !x.value) delete g.bootsNote; if (f === "revisado" && !x.checked) delete g.revisado; guardar(); if (f === "revisado") { var li = $('#admUl [data-id="' + sel + '"] .pillst'); var e = estado(sel); if (li) { li.textContent = e[0]; li.className = "pillst " + e[1]; } } }; });
    edSetup($("#admSetup"), g, guardar);
    edRunas($("#admRunas"), g.run, guardar);
    edBuild($("#admBuild"), g.build, guardar);
    if (!g.situ) g.situ = clone(P.SITU_PADRAO || []);
    edSitu($("#admSitu"), g.situ, guardar);
    if (!g.hab) g.hab = clone(P.ORDEM_PADRAO || window.ORDEM_PADRAO);
    edHab($("#admHab"), g.hab, guardar);
    $$("[data-lista]", ed).forEach(function (x) { x.oninput = function () { g[x.dataset.lista] = x.value.split("\n").map(function (l) { return l.trim(); }).filter(Boolean); guardar(); }; });
    var del = $("#admDel"), armado = false;
    del.onclick = function () { if (!armado) { armado = true; del.textContent = "Clica de novo pra confirmar"; setTimeout(function () { armado = false; if (del.isConnected) del.textContent = "Apagar guia de " + c.n; }, 3000); return; } delete M[sel]; guardar(); abaGuias($("#admBody")); };
  }

  /* ---------- ESCOLHA DE ITENS, FEITIÇOS E RUNAS (com ícone oficial) ---------- */
  function k(n) { return CAT.chave(n); }
  function ico(tipo, nome) { var u = CAT.img(tipo, nome); return u ? '<img alt="" src="' + esc(u) + '" onerror="this.remove()">' : ""; }
  function iniciais(n) { return String(n || "?").split(/\s+/).filter(function (w) { return /^[A-ZÀ-Ý]/.test(w); }).map(function (w) { return w[0]; }).join("").slice(0, 2) || "?"; }
  function slot(tipo, rotulo, nome, attrs) {
    var ok = !nome || CAT.existe(tipo, nome) || !CAT.online;
    return '<button type="button" class="slot2' + (ok ? "" : " bad") + '" ' + attrs + '><span class="si">' + esc(iniciais(nome)) + ico(tipo, nome) + '</span><span class="st2"><small>' + esc(rotulo) + "</small><b>" + esc(nome || "Escolher") + "</b>" + (ok ? "" : "<em>Não existe no patch atual</em>") + "</span></button>";
  }
  /* janela de escolha: busca + grade de ícones, separada por grupo */
  function escolher(titulo, tipo, grupos, atual, cb, vazio) {
    var fundo = document.createElement("div"); fundo.className = "pk";
    fundo.innerHTML = '<div class="pk-box" role="dialog" aria-modal="true" aria-label="' + esc(titulo) + '"><div class="pk-h"><b>' + esc(titulo) + '</b><input type="search" placeholder="Buscar" aria-label="Buscar">' + (vazio ? '<button type="button" class="abtn sm red" data-vazio>Tirar</button>' : "") + '<button type="button" class="abtn sm" data-x>Fechar</button></div><div class="pk-l"></div></div>';
    document.body.appendChild(fundo);
    var inp = $("input", fundo), lista = $(".pk-l", fundo);
    function desenhar() {
      var q = k(inp.value);
      lista.innerHTML = grupos.map(function (g) {
        var ops = g[1].filter(function (n) { return !q || k(n).indexOf(q) >= 0; });
        return ops.length ? "<h4>" + esc(g[0]) + '</h4><div class="pk-g">' + ops.map(function (n) {
          return '<button type="button" data-n="' + esc(n) + '" aria-pressed="' + (k(n) === k(atual)) + '"><span class="si">' + esc(iniciais(n)) + ico(tipo, n) + "</span><span>" + esc(n) + "</span></button>"; }).join("") + "</div>" : "";
      }).join("") || '<p class="nota">Nada encontrado.</p>';
      $$("[data-n]", lista).forEach(function (b) { b.onclick = function () { fechar(); cb(b.dataset.n); }; });
    }
    function fechar() { fundo.remove(); document.removeEventListener("keydown", esc2); }
    function esc2(e) { if (e.key === "Escape") fechar(); }
    document.addEventListener("keydown", esc2);
    fundo.onclick = function (e) { if (e.target === fundo || e.target.hasAttribute("data-x")) fechar(); };
    var bv = $("[data-vazio]", fundo); if (bv) bv.onclick = function () { fechar(); cb(""); };
    inp.oninput = desenhar; desenhar(); inp.focus();
  }
  function nomes(arr) { return arr.map(function (x) { return x.nome; }); }
  function gruposItens(soGrupo) {
    var ordem = soGrupo ? [soGrupo] : ["Lendários", "Botas", "Componentes", "Iniciais"];
    return ordem.map(function (gr) { return [gr, nomes(CAT.itens.filter(function (i) { return i.grupo === gr; }))]; });
  }
  function arvore(nome) { return CAT.arvores.filter(function (a) { return k(a.nome) === k(nome); })[0] || CAT.arvores[0]; }

  /* feitiços + 1ª compra */
  function edSetup(box, g, salvarCb, soInicial) {
    var sum = (g.sum || "Flash + Teleporte").split(" + ");
    /* "Anel de Doran + 2 Poções de Vida" → item inicial, tipo de poção e quantidade */
    var partes = String(g.first || "Anel de Doran + 2 Poções de Vida").split(" + "), ini = "", pocNome = "Poção de Vida", poc = 0;
    partes.forEach(function (p) { var m = /^(\d+)\s+(.+)$/.exec(p.trim()), q = m ? +m[1] : 1, n = m ? m[2] : p.trim();
      if (/^Poç/i.test(n)) { poc = q; pocNome = n.replace(/^Poções/i, "Poção").replace(/ de Vida$/i, " de Vida").replace(/Reutilizáveis$/i, "Reutilizável"); } else ini = n; });
    function gravarFirst() {
      var pl = poc > 1 ? pocNome.replace(/^Poção/, "Poções").replace(/Reutilizável$/, "Reutilizáveis") : pocNome;
      g.first = [ini, poc ? poc + " " + pl : ""].filter(Boolean).join(" + ");
    }
    function desenhar() {
      var pocoes = nomes(CAT.itens.filter(function (i) { return i.grupo === "Poções"; }));
      if (pocoes.indexOf(pocNome) < 0 && pocoes.length) pocoes = pocoes.concat([pocNome]);
      box.innerHTML = '<div class="g3">' + (soInicial ? "" : slot("sum", "Feitiço 1", sum[0], 'data-s="0"') + slot("sum", "Feitiço 2", sum[1], 'data-s="1"'))
        + slot("item", "Item inicial", ini, "data-ini") + "</div>"
        + '<div class="g3" style="margin-top:10px">' + slot("item", "Poção", poc ? pocNome : "", "data-pnome")
        + '<label class="fa">Quantidade de poções<select data-poc>' + [0, 1, 2, 3].map(function (n) { return '<option value="' + n + '"' + (n === poc ? " selected" : "") + ">" + (n ? n : "Nenhuma") + "</option>"; }).join("") + "</select></label></div>";
      $$("[data-s]", box).forEach(function (b) { b.onclick = function () { var i = +b.dataset.s; escolher("Feitiço " + (i + 1), "sum", [["Feitiços", nomes(CAT.feiticos)]], sum[i], function (n) { sum[i] = n; g.sum = sum.join(" + "); salvarCb(); desenhar(); }); }; });
      $("[data-ini]", box).onclick = function () { escolher("Item inicial", "item", gruposItens("Iniciais"), ini, function (n) { ini = n; gravarFirst(); salvarCb(); desenhar(); }, true); };
      $("[data-pnome]", box).onclick = function () { escolher("Poção", "item", gruposItens("Poções"), pocNome, function (n) { if (n) { pocNome = n; if (!poc) poc = 1; } else poc = 0; gravarFirst(); salvarCb(); desenhar(); }, true); };
      $("[data-poc]", box).onchange = function (e) { poc = +e.target.value; gravarFirst(); salvarCb(); desenhar(); };
    }
    desenhar();
  }

  /* runas: árvore principal (keystone + 3), árvore secundária (2) */
  function edRunas(box, run, salvarCb) {
    run.p = run.p || []; run.s = run.s || [];
    function arrumar() {
      var a = arvore(run.pri); run.pri = a.nome;
      if (!a.slots[0].some(function (r) { return k(r.nome) === k(run.k); })) run.k = a.slots[0][0].nome;
      for (var i = 0; i < 3; i++) { var sl = a.slots[i + 1] || []; if (!sl.some(function (r) { return k(r.nome) === k(run.p[i]); })) run.p[i] = sl[0] ? sl[0].nome : ""; }
      if (k(run.sec) === k(run.pri) || !CAT.arvores.some(function (x) { return k(x.nome) === k(run.sec); })) run.sec = CAT.arvores.filter(function (x) { return x !== a; })[0].nome;
      var b = arvore(run.sec), todas = [].concat.apply([], b.slots.slice(1)).map(function (r) { return r.nome; });
      for (var j = 0; j < 2; j++) if (!todas.some(function (n) { return k(n) === k(run.s[j]); })) run.s[j] = b.slots[j + 1][0].nome;
      run.p = run.p.slice(0, 3); run.s = run.s.slice(0, 2);
    }
    function desenhar() {
      if (CAT.online) arrumar();
      box.innerHTML = '<p class="nota">Clica nas árvores, nas runas e nos fragmentos pra escolher, como no cliente do LoL.</p><div class="rprev">' + window.paginaRunas(run, true) + "</div>";
      $$("[data-ra]", box).forEach(function (x) { x.onclick = function () { run.pri = x.dataset.ra; arrumar(); salvarCb(); desenhar(); }; });
      $$("[data-rb2]", box).forEach(function (x) { x.onclick = function () { run.sec = x.dataset.rb2; arrumar(); salvarCb(); desenhar(); }; });
      $$("[data-rp]", box).forEach(function (x) { x.onclick = function () { var i = +x.dataset.rp; if (i === 0) run.k = x.dataset.n; else run.p[i - 1] = x.dataset.n; salvarCb(); desenhar(); }; });
      $$("[data-rs]", box).forEach(function (x) { x.onclick = function () {
        /* secundária: 2 runas de linhas diferentes; mesma linha troca, linha nova tira a mais antiga (igual ao cliente) */
        var b = arvore(run.sec), linha = function (n) { for (var l = 1; l < b.slots.length; l++) if (b.slots[l].some(function (r) { return k(r.nome) === k(n); })) return l; return -1; };
        var n = x.dataset.n, ln = +x.dataset.rs, igual = run.s.findIndex(function (s) { return linha(s) === ln; });
        if (run.s.some(function (s) { return k(s) === k(n); })) return;
        if (igual >= 0) run.s[igual] = n; else { run.s.push(n); if (run.s.length > 2) run.s.shift(); }
        salvarCb(); desenhar(); }; });
      $$("[data-rf]", box).forEach(function (x) { x.onclick = function () { var rc = x.dataset.rf.split(","); run.f = (run.f || [1, 0, 2]).slice(); run.f[+rc[0]] = +rc[1]; salvarCb(); desenhar(); }; });
    }
    desenhar();
  }
  /* itens essenciais: até 6, na ordem de compra */
  function edBuild(box, build, salvarCb) {
    function desenhar() {
      var n = Math.min(6, build.length + 1);
      box.innerHTML = '<div class="g3">' + Array.apply(null, Array(n)).map(function (_, i) { return slot("item", "Item " + (i + 1), build[i], 'data-bi="' + i + '"'); }).join("") + "</div>";
      $$("[data-bi]", box).forEach(function (x) { x.onclick = function () { var i = +x.dataset.bi; escolher("Item " + (i + 1), "item", gruposItens(), build[i], function (nm) {
        if (nm) build[i] = nm; else build.splice(i, 1);
        for (var z = build.length - 1; z >= 0; z--) if (!build[z]) build.splice(z, 1);
        salvarCb(); desenhar(); }, i < build.length); }; });
    }
    desenhar();
  }
  /* itens situacionais: item + quando comprar */
  function edSitu(box, lista, salvarCb) {
    function desenhar() {
      box.innerHTML = lista.map(function (s, i) { return '<div class="rowx sx">' + slot("item", "Item", s[0], 'data-sx="' + i + '"') + '<input data-sq="' + i + '" value="' + esc(s[1]) + '" placeholder="Quando comprar"><button type="button" class="abtn sm red" data-sd="' + i + '" aria-label="Remover">✕</button></div>'; }).join("")
        + '<button type="button" class="abtn sm" data-sa>+ item situacional</button>';
      $$("[data-sx]", box).forEach(function (x) { x.onclick = function () { var i = +x.dataset.sx; escolher("Item situacional", "item", gruposItens(), lista[i][0], function (nm) { lista[i][0] = nm; salvarCb(); desenhar(); }); }; });
      $$("[data-sq]", box).forEach(function (x) { x.oninput = function () { lista[+x.dataset.sq][1] = x.value; salvarCb(); }; });
      $$("[data-sd]", box).forEach(function (x) { x.onclick = function () { lista.splice(+x.dataset.sd, 1); salvarCb(); desenhar(); }; });
      $("[data-sa]", box).onclick = function () { escolher("Item situacional", "item", gruposItens(), "", function (nm) { lista.push([nm, ""]); salvarCb(); desenhar(); }); };
    }
    desenhar();
  }

  /* ordem de habilidades: clica no quadradinho do nível; R só no 6, 11 e 16; Q, W e E até 5 pontos */
  function edHab(box, seq, salvarCb) {
    function desenhar() {
      box.innerHTML = '<p class="nota">Clica no quadradinho de cada nível pra escolher a habilidade. Se ela já tiver 5 pontos, o último ponto dela troca de lugar com o que estava ali. A prioridade em cima se ajusta sozinha.</p><div class="hedit">' + window.ordemHab(seq) + "</div>";
      $$(".hc", box).forEach(function (x) { x.onclick = function () {
        var lv = +x.dataset.lv, kk = x.dataset.k, tmp = seq.slice(); tmp[lv] = kk;
        var n = tmp.filter(function (z) { return z === kk; }).length;
        if (kk === "R" && [5, 10, 15].indexOf(lv) < 0) { toast("A ultimate só sobe no nível 6, 11 e 16"); return; }
        if (kk !== "R" && [5, 10, 15].indexOf(lv) >= 0) { toast("No nível " + (lv + 1) + " é a ultimate (R)"); return; }
        if (kk !== "R" && n > 5) {
          /* já tem 5 pontos: troca de lugar com o último ponto dessa habilidade, pra conta continuar fechando */
          var antigo = seq[lv], j = -1;
          for (var z = 17; z >= 0; z--) if (z !== lv && seq[z] === kk) { j = z; break; }
          seq[j] = antigo;
        }
        seq[lv] = kk; salvarCb(); desenhar(); }; });
    }
    desenhar();
  }

  /* ---------- BUILDS PADRÃO ---------- */
  function abaPadrao(b) {
    b.innerHTML = '<div class="adm-one"><p class="nota">Esses setups são usados quando tu cria um guia novo e nos campeões que ainda não têm guia. ' + fonte() + "</p>"
      + '<fieldset class="fs"><legend>CAMPEÕES SEM GUIA</legend><p class="nota">O que aparece no site quando o campeão não tem guia.</p><label class="fa">Mostrar<select id="pSem">' + opt([["aviso", "Aviso de sem informações (recomendado)"], ["generico", "Dicas genéricas por classe, com a build padrão"]], P.SEM_GUIA || "aviso") + '</select></label></fieldset>'
      + '<fieldset class="fs"><legend>BUILD INICIAL</legend><div id="pI"></div></fieldset>'
      + '<fieldset class="fs"><legend>ITENS ESSENCIAIS · PADRÃO</legend><div id="pB1"></div></fieldset>'
      + '<fieldset class="fs"><legend>ITENS ESSENCIAIS · CONTRA ASSASSINOS</legend><div id="pB2"></div></fieldset>'
      + '<fieldset class="fs"><legend>ITENS SITUACIONAIS</legend><div id="pS"></div></fieldset>'
      + '<fieldset class="fs"><legend>ORDEM DE HABILIDADES</legend><div id="pH"></div></fieldset>'
      + '<fieldset class="fs"><legend>RUNAS · CONQUISTADOR</legend><div id="pR1"></div></fieldset>'
      + '<fieldset class="fs"><legend>RUNAS · CONTRA ASSASSINOS</legend><div id="pR2"></div></fieldset>'
      + '<fieldset class="fs"><legend>RUNAS · RITMO FATAL</legend><div id="pR3"></div></fieldset></div>';
    $("#pSem").onchange = function () { P.SEM_GUIA = this.value; guardar(); };
    var ini = { first: P.INICIAL_PADRAO || INI_PADRAO }; edSetup($("#pI"), ini, function () { P.INICIAL_PADRAO = ini.first || ""; guardar(); }, true);
    edBuild($("#pB1"), P.BUILD_PADRAO, guardar); edBuild($("#pB2"), P.BUILD_ASSA, guardar); P.SITU_PADRAO = P.SITU_PADRAO || []; edSitu($("#pS"), P.SITU_PADRAO, guardar); P.ORDEM_PADRAO = P.ORDEM_PADRAO || clone(window.ORDEM_PADRAO); edHab($("#pH"), P.ORDEM_PADRAO, guardar);
    edRunas($("#pR1"), P.RUNA_CONQ, guardar); edRunas($("#pR2"), P.RUNA_TANK, guardar); edRunas($("#pR3"), P.RUNA_TEMPO, guardar);
  }
  function fonte() { return CAT.online ? "Itens, runas e feitiços oficiais do <b>patch " + esc(CAT.versao) + "</b>, puxados da Riot." : "Sem conexão com a Riot agora: usando a lista reserva. No site hospedado aparece a lista completa do patch atual."; }

  /* ---------- PEDIDOS ---------- */
  function abaPedidos(b) {
    b.innerHTML = '<div class="adm-one"><fieldset class="fs"><legend>PEDIDOS DE COACH</legend>'
      + '<p class="nota">O site não tem servidor, então os pedidos do formulário <b>Agendar Coach</b> são recebidos pelo <b>Formspree</b> (gratuito): cada pedido chega no teu e-mail e fica guardado na caixa de entrada do Formspree.</p>'
      + '<ol class="nota"><li>Cria uma conta em <a href="https://formspree.io" target="_blank" rel="noopener">formspree.io</a> e um formulário novo.</li><li>Copia o endereço do formulário (parece com <b>https://formspree.io/f/abcdwxyz</b>) e cola aqui embaixo.</li><li>Vai na aba <b>Publicar</b> e sobe o <b>config.js</b> novo.</li></ol>'
      + '<label class="fa">Endereço do formulário no Formspree<input id="admFs" placeholder="https://formspree.io/f/..." value="' + esc(C.formspree) + '"></label>'
      + '<div class="ops"><a class="abtn gold" href="https://formspree.io/forms" target="_blank" rel="noopener">Abrir caixa de pedidos</a></div>'
      + '<p class="nota" style="margin-top:12px">Sem esse endereço (e aqui na prévia do Claude), o formulário continua montando a mensagem pra pessoa mandar na DM do iMaaasTeR.</p></fieldset></div>';
    $("#admFs").oninput = function (e) { C.formspree = e.target.value.trim(); guardar(); };
  }

  /* ---------- ESTATÍSTICAS ---------- */
  function abaStats(b) {
    var url = C.goatcounter ? "https://" + C.goatcounter + ".goatcounter.com" : "";
    b.innerHTML = '<div class="adm-one"><fieldset class="fs"><legend>ESTATÍSTICAS</legend>'
      + '<p class="nota">As estatísticas usam o <b>GoatCounter</b> (gratuito, sem cookies, não precisa de aviso de privacidade). Ele conta:</p>'
      + '<ul class="nota"><li><b>Visitas</b> em cada página (lista, confrontos, coach).</li><li><b>Campeões escolhidos</b> na seleção (escolha/Zed, escolha/Ahri...).</li><li><b>Confrontos abertos</b> com o Confirmar (confronto/Zed...).</li><li><b>Cliques nas redes</b> do iMaaasTeR (rede/YouTube, rede/Twitch...).</li></ul>'
      + '<ol class="nota"><li>Cria uma conta em <a href="https://www.goatcounter.com/signup" target="_blank" rel="noopener">goatcounter.com</a> e escolhe um código (ex.: <b>decreto</b>).</li><li>Cola só o código aqui embaixo.</li><li>Vai na aba <b>Publicar</b> e sobe o <b>config.js</b> novo.</li></ol>'
      + '<label class="fa">Código do GoatCounter<input id="admGc" placeholder="decreto" value="' + esc(C.goatcounter) + '"></label>'
      + '<div class="ops">' + (url ? '<a class="abtn gold" id="admGcLink" href="' + esc(url) + '" target="_blank" rel="noopener">Abrir painel de estatísticas</a>' : '<span class="nota">Depois de colar o código, aparece aqui o botão pro teu painel.</span>') + "</div>"
      + '<p class="nota" style="margin-top:12px">A contagem só funciona no site hospedado; aqui na prévia do Claude ela fica desligada.</p></fieldset></div>';
    $("#admGc").oninput = function (e) { C.goatcounter = e.target.value.trim().replace(/^https?:\/\//, "").replace(/\.goatcounter\.com.*$/, ""); guardar(); };
    $("#admGc").onchange = function () { abaStats(b); };
  }

  /* ---------- PUBLICAR ---------- */
  function J(v) { return JSON.stringify(v); }
  function gerarMatchups() {
    var w = window;
    return "/* MATCHUPS — conteúdo dos guias (gerado pelo /admin em " + new Date().toLocaleString("pt-BR") + ").\n"
      + "   Cada guia: dif (1-5), lane (\"a\" Azir ganha, \"p\" equilibrado, \"e\" inimigo ganha), tldr, dicas, evite,\n"
      + "   jg (junglers que ajudam: [id, motivo]), sum, first, run, build, bootsNote, revisado e oculto (opcionais; oculto = mostra o aviso de sem informações). */\n"
      + "window.BUILD_PADRAO=" + J(P.BUILD_PADRAO) + ";\nwindow.BUILD_ASSA=" + J(P.BUILD_ASSA) + ";\n"
      + "window.RUNA_CONQ=" + J(P.RUNA_CONQ) + ";\nwindow.RUNA_TANK=" + J(P.RUNA_TANK) + ";\nwindow.RUNA_TEMPO=" + J(P.RUNA_TEMPO) + ";\nwindow.SITU_PADRAO=" + J(P.SITU_PADRAO || []) + ";\nwindow.ORDEM_PADRAO=" + J(P.ORDEM_PADRAO || window.ORDEM_PADRAO) + ";\nwindow.SEM_GUIA=" + J(P.SEM_GUIA || "aviso") + ";\nwindow.INICIAL_PADRAO=" + J(P.INICIAL_PADRAO || INI_PADRAO) + ";\n\n"
      + "window.MATCHUPS={\n" + Object.keys(M).map(function (k) { return J(k) + ":" + J(M[k]); }).join(",\n") + "\n};\n\n"
      + "window.GENERICO=" + J(w.GENERICO) + ";\nwindow.DIF_GENERICA=" + J(w.DIF_GENERICA) + ";\n";
  }
  function gerarConfig() { return "/* CONFIG — integrações (gerado pelo /admin).\n   formspree: endereço do formulário que recebe os pedidos de coach.\n   goatcounter: código do painel de estatísticas. Deixe \"\" pra desligar. */\nwindow.CONFIG = " + JSON.stringify({ formspree: C.formspree || "", goatcounter: C.goatcounter || "" }, null, 2) + ";\n"; }
  function abaPublicar(b) {
    var arqs = [["data/matchups.js", gerarMatchups()], ["config.js", gerarConfig()]];
    b.innerHTML = '<div class="adm-one"><p class="nota">Quando terminar de editar: baixa (ou copia) os arquivos abaixo e <b>substitui os do mesmo nome</b> no site hospedado. Pronto, todo mundo passa a ver as mudanças.</p>'
      + arqs.map(function (a, i) { return '<fieldset class="fs"><legend>' + esc(a[0]) + '</legend><textarea class="code" readonly data-code="' + i + '">' + esc(a[1]) + '</textarea><div class="ops"><button class="abtn gold" data-dl="' + i + '">Baixar ' + esc(a[0].split("/").pop()) + '</button><button class="abtn" data-cp="' + i + '">Copiar código</button></div></fieldset>'; }).join("")
      + '<fieldset class="fs"><legend>RASCUNHOS</legend><p class="nota">Os rascunhos ficam só neste navegador. Descartar volta tudo pro que está publicado no site.</p><button class="abtn red" id="admReset">Descartar rascunhos</button></fieldset></div>';
    $$("[data-dl]", b).forEach(function (x) { x.onclick = function () { var a = arqs[+x.dataset.dl]; try { var u = URL.createObjectURL(new Blob([a[1]], { type: "text/javascript" })); var l = document.createElement("a"); l.href = u; l.download = a[0].split("/").pop(); document.body.appendChild(l); l.click(); l.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 2000); toast("Se o download não começar, usa Copiar código"); } catch (e) { toast("Download bloqueado aqui: usa Copiar código"); } }; });
    $$("[data-cp]", b).forEach(function (x) { x.onclick = function () { var a = arqs[+x.dataset.cp]; (navigator.clipboard ? navigator.clipboard.writeText(a[1]) : Promise.reject()).then(function () { toast(a[0] + " copiado"); }, function () { var ta = $('[data-code="' + x.dataset.cp + '"]', b); ta.focus(); ta.select(); toast("Seleciona tudo e copia (Ctrl+C)"); }); }; });
    var r = $("#admReset"), arm = false;
    r.onclick = function () { if (!arm) { arm = true; r.textContent = "Clica de novo pra confirmar"; setTimeout(function () { arm = false; if (r.isConnected) r.textContent = "Descartar rascunhos"; }, 3000); return; }
      try { localStorage.removeItem(LS.m); localStorage.removeItem(LS.c); localStorage.removeItem(LS.p); localStorage.removeItem("dc_admin_m"); } catch (e) {}
      M = clone(ORIG.m); P = clone(PORIG); T = clone(ORIG.t); C = clone(ORIG.c); C.formspree = C.formspree || ""; C.goatcounter = C.goatcounter || ""; toast("Rascunhos descartados"); render(); };
  }

  CAT.pronto.then(function () { if (CAT.online && view && view.isConnected && (aba === "guias" || aba === "padrao")) render(); });
  window.renderAdmin = render;
})();
