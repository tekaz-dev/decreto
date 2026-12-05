/* catalogo.js — itens, feitiços e runas oficiais do League of Legends.
   No site hospedado, baixa tudo do Data Dragon (Riot) no patch mais recente, em pt_BR,
   e guarda no navegador até sair um patch novo. Assim os ícones e os nomes ficam sempre atualizados.
   Sem internet (ou na prévia), usa a lista reserva abaixo.
   Uso: CATALOGO.pronto.then(() => ...);  CATALOGO.img("item", "Dente de Nashor") → URL do ícone. */
(function () {
  "use strict";
  var DD = "https://ddragon.leagueoflegends.com/cdn/";
  var chave = function (s) { return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]/g, ""); };

  /* ---- reserva (usada só se o Data Dragon não responder) ---- */
  var RESERVA = {
    versao: window.PATCH || "",
    itens: [
      ["1056", "Anel de Doran", "Iniciais"], ["1055", "Lâmina de Doran", "Iniciais"], ["1054", "Escudo de Doran", "Iniciais"], ["1082", "Lacre Sombrio", "Iniciais"], ["3070", "Lágrima da Deusa", "Iniciais"],
      ["2003", "Poção de Vida", "Poções"], ["2031", "Poção Reutilizável", "Poções"],
      ["3020", "Sapatos do Feiticeiro", "Botas"], ["3047", "Botas Galvanizadas de Aço", "Botas"], ["3111", "Passos de Mercúrio", "Botas"], ["3158", "Botas Ionianas da Lucidez", "Botas"],
      ["3115", "Dente de Nashor", "Lendários"], ["3089", "Capuz da Morte de Rabadon", "Lendários"], ["3135", "Cajado do Vazio", "Lendários"], ["3157", "Ampulheta de Zhonya", "Lendários"],
      ["4645", "Chama Sombria", "Lendários"], ["3102", "Véu da Banshee", "Lendários"], ["3100", "Perdição de Lich", "Lendários"], ["6653", "Tormento de Liandry", "Lendários"], ["3165", "Morellonomicon", "Lendários"]
    ].map(function (i) { return { id: i[0], nome: i[1], grupo: i[2], img: "img/item/" + i[0] + ".png" }; }),
    feiticos: [["SummonerFlash", "Flash", 300], ["SummonerTeleport", "Teleporte", 360], ["SummonerDot", "Incendiar", 180], ["SummonerBarrier", "Barreira", 180], ["SummonerExhaust", "Exaustão", 240], ["SummonerHaste", "Fantasma", 240], ["SummonerBoost", "Purificar", 240], ["SummonerHeal", "Curar", 240]]
      .map(function (s) { return { id: s[0], nome: s[1], img: "img/spell/" + s[0] + ".png", cd: s[2] }; }),
    arvores: [
      { nome: "Precisão", slots: [["Pressione o Ataque", "Ritmo Fatal", "Agilidade nos Pés", "Conquistador"], ["Absorver Vida", "Triunfo", "Presença de Espírito"], ["Lenda: Prontidão", "Lenda: Aceleração", "Lenda: Linhagem"], ["Golpe de Misericórdia", "Dilacerar", "Último Esforço"]] },
      { nome: "Dominação", slots: [["Eletrocutar", "Colheita Sombria", "Chuva de Lâminas"], ["Golpe Baixo", "Gosto de Sangue", "Impacto Repentino"], ["Sentinela Zumbi", "Poro Fantasma", "Coleção de Globos Oculares"], ["Caçador Ganancioso", "Caçador Engenhoso", "Caçador Implacável", "Caçador Supremo"]] },
      { nome: "Feitiçaria", slots: [["Invocar Aery", "Cometa Arcano", "Avanço da Tempestade"], ["Orbe Anulador", "Faixa de Fluxo de Mana", "Manto Nimbus"], ["Transcendência", "Celeridade", "Foco Absoluto"], ["Chamuscar", "Caminhar Sobre as Águas", "Tempestade Crescente"]] },
      { nome: "Determinação", slots: [["Aperto dos Mortos-Vivos", "Pós-choque", "Guardião"], ["Demolir", "Fonte da Vida", "Golpe de Escudo"], ["Condicionamento", "Crescimento Excessivo", "Osso Revestido"], ["Revitalizar", "Inabalável"]] },
      { nome: "Inspiração", slots: [["Aprimoramento Glacial", "Livro de Feitiços Deslacrado", "Primeiro Ataque"], ["Flashtração", "Entrega de Biscoitos", "Calçados Mágicos"], ["Botas Ionianas do Sincronismo", "Mercado do Futuro", "Mini-Desmaterializador"], ["Ritmo Cósmico", "Velocidade de Aproximação", "Tônico Temporal"]] }
    ].map(function (a) { return { nome: a.nome, icone: "", slots: a.slots.map(function (s) { return s.map(function (n) { return { nome: n, icone: "" }; }); }) }; }),
    habilidades: [["Q", "Areias Conquistadoras"], ["W", "Ergam-se!"], ["E", "Areias Movediças"], ["R", "Decreto do Imperador"]].map(function (h) { return { tecla: h[0], nome: h[1], img: "" }; }),
    online: false
  };
  /* ícones de runa que a reserva conhece */
  var ICONES_RUNA_RESERVA = {
    "Conquistador": "perk-images/Styles/Precision/Conqueror/Conqueror.png", "Ritmo Fatal": "perk-images/Styles/Precision/LethalTempo/LethalTempoTemp.png",
    "Agilidade nos Pés": "perk-images/Styles/Precision/FleetFootwork/FleetFootwork.png", "Pressione o Ataque": "perk-images/Styles/Precision/PressTheAttack/PressTheAttack.png",
    "Avanço da Tempestade": "perk-images/Styles/Sorcery/PhaseRush/PhaseRush.png", "Cometa Arcano": "perk-images/Styles/Sorcery/ArcaneComet/ArcaneComet.png",
    "Invocar Aery": "perk-images/Styles/Sorcery/SummonAery/SummonAery.png", "Eletrocutar": "perk-images/Styles/Domination/Electrocute/Electrocute.png",
    "Primeiro Ataque": "perk-images/Styles/Inspiration/FirstStrike/FirstStrike.png", "Aperto dos Mortos-Vivos": "perk-images/Styles/Resolve/GraspOfTheUndying/GraspOfTheUndying.png"
  };

  /* fragmentos (linhas fixas do jogo): [nome, ícone] */
  var FRAGMENTOS = [
    [["Força adaptativa", "StatModsAdaptiveForceIcon"], ["Velocidade de ataque", "StatModsAttackSpeedIcon"], ["Aceleração de habilidade", "StatModsCDRScalingIcon"]],
    [["Força adaptativa", "StatModsAdaptiveForceIcon"], ["Velocidade de movimento", "StatModsMovementSpeedIcon"], ["Vida escalável", "StatModsHealthScalingIcon"]],
    [["Vida", "StatModsHealthPlusIcon"], ["Tenacidade e resistência a lentidão", "StatModsTenacityIcon"], ["Vida escalável", "StatModsHealthScalingIcon"]]
  ];
  var C = { versao: RESERVA.versao, itens: RESERVA.itens, feiticos: RESERVA.feiticos, arvores: RESERVA.arvores, habilidades: RESERVA.habilidades, online: false, chave: chave };
  var mapa = {};
  function indexar() {
    mapa = { item: {}, sum: {}, runa: {}, arvore: {} };
    C.itens.forEach(function (i) { mapa.item[chave(i.nome)] = i.img; });
    C.feiticos.forEach(function (s) { mapa.sum[chave(s.nome)] = s.img; });
    C.arvores.forEach(function (a) { if (a.icone) mapa.arvore[chave(a.nome)] = a.icone; a.slots.forEach(function (s) { s.forEach(function (r) { if (r.icone) mapa.runa[chave(r.nome)] = r.icone; }); }); });
    Object.keys(ICONES_RUNA_RESERVA).forEach(function (n) { if (!mapa.runa[chave(n)]) mapa.runa[chave(n)] = ICONES_RUNA_RESERVA[n]; });
  }
  indexar();
  /* URL do ícone oficial; "" se não existir */
  /* descrição curta da runa (vem da Riot; vazia na lista reserva) */
  C.descRuna = function (nome) { var d = ""; C.arvores.forEach(function (a) { a.slots.forEach(function (s) { s.forEach(function (r) { if (chave(r.nome) === chave(nome) && r.desc) d = r.desc; }); }); }); return d; };
  C.img = function (tipo, nome) {
    var p = (mapa[tipo] || {})[chave(nome)];
    if (!p) return "";
    return tipo === "runa" || tipo === "arvore" ? DD + "img/" + p : DD + C.versao + "/" + p;
  };
  C.fragmentos = FRAGMENTOS;
  C.imgFragmento = function (ic) { return DD + "img/perk-images/StatMods/" + ic + ".png"; };
  /* ícone oficial de uma habilidade do Azir (Q, W, E, R) */
  C.hab = function (tecla) { return C.habilidades.filter(function (h) { return h.tecla === tecla; })[0] || { tecla: tecla, nome: tecla, img: "" }; };
  C.imgHab = function (tecla) { var h = C.hab(tecla); return h.img ? DD + C.versao + "/" + h.img : ""; };
  C.existe = function (tipo, nome) { return !!(mapa[tipo] || {})[chave(nome)]; };

  function grupoItem(i) {
    var t = i.tags || [];
    if (t.indexOf("Boots") >= 0 && i.depth >= 2) return "Botas";
    var basico = !i.from || !i.from.length;
    /* poções da loja (consumíveis baratos que curam) */
    if (t.indexOf("Consumable") >= 0 && i.gold.total <= 150 && /po[çc][ãa]o|potion/i.test(i.name)) return "Poções";
    if (t.indexOf("Consumable") >= 0) return "Consumíveis";
    /* tudo que a loja mostra como item inicial: Doran, Lacre Sombrio, Lágrima, Ceifa, itens de suporte e de selva */
    if ((t.indexOf("Lane") >= 0 || t.indexOf("Jungle") >= 0 || t.indexOf("GoldPer") >= 0) && basico && i.gold.total <= 600) return "Iniciais";
    if ((!i.into || !i.into.length) && i.gold.total >= 2000) return "Lendários";
    return "Componentes";
  }
  function montar(v, itens, sums, runas, azir) {
    var vistos = {};
    var lista = Object.keys(itens.data).map(function (id) { var i = itens.data[id]; i.id = id; return i; })
      .filter(function (i) { return i.maps && i.maps["11"] && i.gold && i.gold.purchasable && i.inStore !== false && !i.requiredChampion && !i.requiredAlly; })
      .sort(function (a, b) { return +a.id - +b.id; })
      .filter(function (i) { var k = chave(i.name); if (vistos[k]) return false; vistos[k] = 1; return true; })
      .map(function (i) { return { id: i.id, nome: i.name, grupo: grupoItem(i), ouro: i.gold.total, img: "img/item/" + i.image.full }; })
      .sort(function (a, b) { return a.nome.localeCompare(b.nome, "pt"); });
    var fs = Object.keys(sums.data).map(function (k) { return sums.data[k]; })
      .filter(function (s) { return (s.modes || []).indexOf("CLASSIC") >= 0; })
      .map(function (s) { return { id: s.id, nome: s.name, img: "img/spell/" + s.image.full, cd: (s.cooldown || [])[0] || 0 }; })
      .sort(function (a, b) { return a.nome.localeCompare(b.nome, "pt"); });
    var txt = function (h) { return String(h || "").replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim(); };
    var ar = runas.map(function (a) { return { nome: a.name, icone: a.icon, slots: a.slots.map(function (s) { return s.runes.map(function (r) { return { nome: r.name, icone: r.icon, desc: txt(r.shortDesc) }; }); }) }; });
    var ch = azir && azir.data && azir.data.Azir, hab = ch ? ch.spells.map(function (s, i) { return { tecla: "QWER"[i], nome: s.name, img: "img/spell/" + s.image.full }; }) : RESERVA.habilidades;
    return { versao: v, itens: lista, feiticos: fs, arvores: ar, habilidades: hab };
  }
  function aplicar(d) { C.versao = d.versao; C.itens = d.itens; C.feiticos = d.feiticos; C.arvores = d.arvores; C.habilidades = d.habilidades || RESERVA.habilidades; C.online = true; indexar(); }

  C.pronto = (function () {
    if (!window.fetch) return Promise.resolve(C);
    var j = function (u) { return fetch(u).then(function (r) { if (!r.ok) throw 0; return r.json(); }); };
    return j("https://ddragon.leagueoflegends.com/api/versions.json").then(function (vs) {
      var v = vs[0], salvo = null;
      try { salvo = JSON.parse(localStorage.getItem("dc_catalogo5") || "null"); } catch (e) {}
      if (salvo && salvo.versao === v) { aplicar(salvo); return C; }
      var b = DD + v + "/data/pt_BR/";
      return Promise.all([j(b + "item.json"), j(b + "summoner.json"), j(b + "runesReforged.json"), j(b + "champion/Azir.json").catch(function () { return null; })]).then(function (r) {
        var d = montar(v, r[0], r[1], r[2], r[3]); aplicar(d);
        try { localStorage.setItem("dc_catalogo5", JSON.stringify(d)); } catch (e) {}
        return C;
      });
    }).catch(function () { return C; });
  })();

  window.CATALOGO = C;
})();
