/* sons.js — sons ORIGINAIS da seleção de campeões do cliente do LoL.
   Ordem de busca de cada som:
   1) arquivo local em assets/sfx/<nome>.ogg (se você baixar e colocar lá, carrega mais rápido);
   2) o mesmo arquivo direto da CommunityDragon (arquivos extraídos do cliente do LoL);
   3) se nada carregar (ex.: prévia do Claude, sem internet), um som parecido sintetizado na hora.
   window.SONS = { hover, select, confirm, confirmHover, back, open, toggleMuted, isMuted }.
   Só toca depois do primeiro clique/toque (regra dos navegadores) e respeita o botão de mudo. */
(function () {
  "use strict";
  var AC = window.AudioContext || window.webkitAudioContext;
  var ctx = null, out = null, last = 0;
  /* volume de 0 a 1 (1 = 100% = volume normal do navegador). 0 = sem som. */
  var VOL = 0.35; try { var v = parseFloat(localStorage.getItem("dc_vol")); if (!isNaN(v)) VOL = Math.max(0, Math.min(1, v)); } catch (e) {}
  var mudo = false; try { mudo = localStorage.getItem("dc_mudo") === "1"; } catch (e) {}
  function ganho() { return (mudo || VOL === 0) ? 0 : VOL; }
  var CD = "https://raw.communitydragon.org/latest/plugins/rcp-fe-lol-champ-select/global/default/sounds/";
  /* evento -> arquivo original do cliente */
  var ARQ = {
    hover: "sfx-uikit-grid-hover",              // passar o mouse num campeão da grade
    select: "sfx-uikit-grid-click",             // clicar num campeão
    confirm: "sfx-cs-lockin-button-click",      // botão Confirmar (lock in)
    confirmHover: "sfx-cs-lockin-button-hover", // passar o mouse no Confirmar
    back: "sfx-uikit-button-arrowback-click",   // voltar / trocar inimigo
    open: "sfx-cs-champgrid-button-open",       // abrir janela
    blocos: "blocos.mp3",                        // blocos: 1ª, 2ª, 4ª, 5ª... vez
    blocosDeNovo: "blocos-de-novo.mp3",          // blocos: 3ª, 6ª, 9ª... vez
    creeper: "creeper.mp3"                       // segurar o logo: atropelar o creeper
  };
  var buf = {}, cru = {};

  function baixa(nome) {
    if (/\.mp3$/.test(nome)) return fetch("assets/sfx/" + nome).then(function (r) { return r.ok ? r.arrayBuffer() : null; }).catch(function () { return null; });
    return fetch("assets/sfx/" + nome + ".ogg").then(function (r) { if (r.ok) return r.arrayBuffer(); throw 0; })
      .catch(function () { return fetch(CD + nome + ".ogg").then(function (r) { if (r.ok) return r.arrayBuffer(); throw 0; }); })
      .catch(function () { return null; });
  }
  function liga() {
    if (!AC) return null;
    if (!ctx) {
      ctx = new AC(); out = ctx.createGain(); out.gain.value = ganho(); out.connect(ctx.destination);
      Object.keys(ARQ).forEach(function (k) { (cru[k] || (cru[k] = baixa(ARQ[k]))).then(function (ab) { if (ab && !buf[k]) ctx.decodeAudioData(ab.slice(0), function (b) { buf[k] = b; }, function () {}); }); });
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }
  /* já baixa os arquivos ao abrir o site (são pequenos), pra tocar o original desde o 1º hover */
  Object.keys(ARQ).forEach(function (k) { cru[k] = baixa(ARQ[k]); });
  ["pointerdown", "keydown", "touchstart"].forEach(function (ev) { window.addEventListener(ev, function () { liga(); }, { once: true, passive: true }); });

  var tocando = {};
  function arquivo(k) { if (!buf[k]) return false; var s = ctx.createBufferSource(); s.buffer = buf[k]; s.connect(out); s.start(); tocando[k] = s; return true; }

  /* --- síntese --- */
  function env(g, t, pico, ataque, queda) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(pico, t + ataque); g.gain.exponentialRampToValueAtTime(0.0001, t + ataque + queda); }
  function osc(f, t, dur, pico, tipo, fim) {
    var o = ctx.createOscillator(), g = ctx.createGain(); o.type = tipo || "sine";
    o.frequency.setValueAtTime(f, t); if (fim) o.frequency.exponentialRampToValueAtTime(fim, t + dur);
    env(g, t, pico, Math.min(0.01, dur * 0.25), dur); o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + 0.05);
  }
  function chiado(t, dur, pico, filtro, corte, corteFim) {
    var n = Math.max(1, Math.floor(ctx.sampleRate * dur)), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    var s = ctx.createBufferSource(); s.buffer = b; var f = ctx.createBiquadFilter(); f.type = filtro; f.Q.value = 0.9;
    f.frequency.setValueAtTime(corte, t); if (corteFim) f.frequency.exponentialRampToValueAtTime(corteFim, t + dur);
    var g = ctx.createGain(); env(g, t, pico, 0.005, dur); s.connect(f); f.connect(g); g.connect(out); s.start(t); s.stop(t + dur + 0.02);
  }
  function calado() { return mudo || VOL === 0; }
  function toca(k, sintese) { if (calado() || !liga()) return; if (arquivo(k)) return; sintese(ctx.currentTime); }

  var SONS = {
    isMuted: function () { return calado(); },
    setMuted: function (m) { mudo = !!m; if (!mudo && VOL === 0) VOL = 0.35; try { localStorage.setItem("dc_mudo", mudo ? "1" : "0"); localStorage.setItem("dc_vol", String(VOL)); } catch (e) {} if (out) out.gain.value = ganho(); },
    toggleMuted: function () { SONS.setMuted(!calado()); return calado(); },
    getVolume: function () { return VOL; },
    setVolume: function (v) { VOL = Math.max(0, Math.min(1, +v || 0)); if (VOL > 0) mudo = false; try { localStorage.setItem("dc_vol", String(VOL)); localStorage.setItem("dc_mudo", mudo ? "1" : "0"); } catch (e) {} if (out) out.gain.value = ganho(); },
    /* passar o mouse: tique metálico curto */
    hover: function () { if (calado() || !liga()) return; var t = ctx.currentTime; if (t - last < 0.045) return; last = t;
      if (arquivo("hover")) return; osc(2300, t, 0.045, 0.02, "sine", 2700); },
    /* selecionar campeão: clique hextec com brilho */
    select: function () { toca("select", function (t) { osc(940, t, 0.07, 0.055, "triangle", 1250); osc(1880, t + 0.01, 0.05, 0.018, "sine"); chiado(t, 0.035, 0.025, "highpass", 1800); }); },
    /* confirmar: acorde que sobe + grave + varrida de energia (o "lock in") */
    confirm: function () { toca("confirm", function (t) {
      osc(110, t, 0.26, 0.13, "sine", 62);
      osc(392, t, 0.16, 0.07, "sine"); osc(523.25, t + 0.05, 0.3, 0.09, "sine"); osc(783.99, t + 0.1, 0.36, 0.08, "sine"); osc(1046.5, t + 0.1, 0.36, 0.035, "triangle");
      chiado(t, 0.42, 0.045, "lowpass", 3600, 500);
    }); },
    /* voltar / trocar inimigo: tique descendo */
    back: function () { toca("back", function (t) { osc(640, t, 0.07, 0.04, "sine", 330); }); },
    /* abrir janela: varrida de ar */
    open: function () { toca("open", function (t) { chiado(t, 0.36, 0.05, "bandpass", 420, 2400); }); },
    /* som dos blocos (toca do início toda vez; para se a animação for fechada) */
    blocos: function (qual) {
      var k = qual === "deNovo" ? "blocosDeNovo" : "blocos";
      if (calado() || !liga()) return;
      SONS.pararBlocos();
      if (arquivo(k)) { tocando.bloco = tocando[k]; return; }
      cru[k] && cru[k].then(function (ab) { if (!ab || calado()) return; ctx.decodeAudioData(ab.slice(0), function (b) { buf[k] = b; if (arquivo(k)) tocando.bloco = tocando[k]; }, function () {}); });
    },
    /* som do creeper: toca até o fim mesmo soltando o botão; se segurar de novo, recomeça */
    creeper: function () {
      if (calado() || !liga()) return;
      try { if (tocando.creeperAtual) tocando.creeperAtual.stop(); } catch (e) {}
      if (arquivo("creeper")) { tocando.creeperAtual = tocando.creeper; return; }
      cru.creeper && cru.creeper.then(function (ab) { if (!ab || calado()) return; ctx.decodeAudioData(ab.slice(0), function (b) { buf.creeper = b; if (arquivo("creeper")) tocando.creeperAtual = tocando.creeper; }, function () {}); });
    },
    pararBlocos: function () { try { if (tocando.bloco) tocando.bloco.stop(); } catch (e) {} tocando.bloco = null; },
    /* passar o mouse no Confirmar */
    confirmHover: function () { if (calado() || !liga()) return; var t = ctx.currentTime; if (t - last < 0.045) return; last = t;
      if (arquivo("confirmHover")) return; osc(1500, t, 0.08, 0.025, "sine", 1900); }
  };
  window.SONS = SONS;
})();
