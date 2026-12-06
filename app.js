/* Imagens: no lugar de onerror/onload no HTML (bloqueados pela CSP sem 'unsafe-inline').
   data-rm: some se não carregar · data-falha: tenta a reserva (imgFalha) · data-ok: marca quando carrega */
(function(){
 const erro=t=>{if(t.hasAttribute("data-falha"))window.imgFalha?window.imgFalha(t):t.remove();else if(t.hasAttribute("data-rm"))t.remove()};
 document.addEventListener("error",e=>{const t=e.target;if(t&&t.tagName==="IMG")erro(t)},true);
 document.addEventListener("load",e=>{const t=e.target;if(t&&t.tagName==="IMG"&&t.hasAttribute("data-ok"))t.classList.add("ok")},true);
 /* imagens que já terminaram antes deste arquivo rodar */
 const varrer=()=>document.querySelectorAll("img[data-rm],img[data-falha],img[data-ok]").forEach(t=>{if(!t.complete)return;if(t.naturalWidth)t.hasAttribute("data-ok")&&t.classList.add("ok");else if(t.getAttribute("src"))erro(t)});
 varrer();document.addEventListener("DOMContentLoaded",varrer);
})();
{
const T=window.TEXTOS,PATCH=window.PATCH,G=window.MATCHUPS,GEN=window.GENERICO;
const DD="https://ddragon.leagueoflegends.com/cdn/";
const sfx=(k,a)=>{try{if(window.SONS)window.SONS[k](a)}catch(e){}};
/* estatísticas (GoatCounter) — só liga se houver código no config.js */
const GC=(window.CONFIG||{}).goatcounter;
if(GC&&!window.__PREVIEW){const g=document.createElement("script");g.async=true;g.src="https://gc.zgo.at/count.js";g.dataset.goatcounter="https://"+GC+".goatcounter.com/count";g.dataset.goatcounterSettings='{"no_onload":true}';g.onload=()=>gcPage();document.head.appendChild(g)}
const gcEv=(path,title)=>{try{if(window.goatcounter&&goatcounter.count)goatcounter.count({path,title:title||path,event:true})}catch(e){}};
function gcPage(){try{if(window.goatcounter&&goatcounter.count){const h=location.hash.slice(1);if(h==="admin")return;goatcounter.count({path:"/"+(h||""),title:document.title})}}catch(e){}}
let IMGV=PATCH; /* versão das imagens; atualiza sozinha quando o site está hospedado */
const TAG={Mage:"Mago",Assassin:"Assassino",Fighter:"Lutador",Marksman:"Atirador",Tank:"Tanque",Support:"Suporte"};
const TCOL={Mage:["#5a2ea6","#2a1550"],Assassin:["#8a1f1a","#3a0d0b"],Fighter:["#6b5a3c","#2b2214"],Marksman:["#8a6a20","#3a2a0b"],Tank:["#4e5a3a","#1f2414"],Support:["#1f6b5a","#0b2a24"]};
const LANE={a:["Azir ganha lane","win"],p:["Lane equilibrada","even"],e:["Inimigo ganha lane","enemy"]};
const TEAM=[{role:"MEIO",me:true},{role:"TOPO",ic:"top"},{role:"CAÇADOR",ic:"jg"},{role:"ATIRADOR",ic:"bot"},{role:"SUPORTE",ic:"sup"}];
const JG=window.JUNGLERS||{};
/* ícones oficiais de itens, feitiços e runas: vêm do catalogo.js (Data Dragon, patch mais recente) */
const CAT=window.CATALOGO;
const CH={};window.CAMPEOES.forEach(c=>CH[c[0]]={id:c[0],n:c[1],t:c[2],tags:c[3],p:c[4],s:c[5]});
const AZ=CH.Azir;
const enemies=Object.values(CH).sort((a,b)=>a.n.localeCompare(b.n,"pt"));
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=(s,o)=>String(s).replace(/\{(\w+)\}/g,(_,k)=>o[k]??"");
const norm=t=>t.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]/g,"");
const initials=n=>n.split(/\s+/).map(w=>w[0]).join("").slice(0,2).toUpperCase();
document.querySelectorAll("[data-t]").forEach(e=>e.textContent=T[e.dataset.t]);
const nomePatch=v=>{const p=String(v).split(".");return (+p[0]+10)+"."+p[1]};   /* Data Dragon 16.23.1 = Atualização 26.23 */
let patchNome="";
function mostrarPatch(v){patchNome=nomePatch(v);$("#patch").textContent="Patch "+patchNome}
mostrarPatch(PATCH);
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove("on"),2200)}

let st={cls:null,dif:null,onlyG:false,sort:"az",q:"",tab:"resumo",sel:null};
let favs=[];try{favs=JSON.parse(localStorage.getItem("dc_favs")||"[]")}catch(e){}
const temGuia=id=>!!(G[id]&&!G[id].oculto);   /* guia marcado como "sem informações" no admin conta como sem guia */
const difOf=c=>temGuia(c.id)?G[c.id].dif:null;
const blades=n=>n==null?`<span class="sand-scale"><span class="tag">?</span><em class="sand-word">${esc(T.escalaSemGuia)}</em></span>`:
 `<span class="sand-scale" title="${esc(T.escalaDica)}"><span class="blades" aria-label="dificuldade ${n} de 5: ${esc(T.escala[n-1])}">${[1,2,3,4,5].map(i=>`<svg class="${i<=n?"on":""}" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-soldado"/></svg>`).join("")}</span><em class="sand-word">${esc(T.escala[n-1])}</em><button class="info" type="button" aria-label="${esc(T.escalaDica)}" data-dica>i</button></span>`;
/* imagens: arquivo local → oficial da Riot → iniciais */
window.imgFalha=function(img){if(img.dataset.dd&&img.dataset.step!=="1"){img.dataset.step="1";img.src=img.dataset.dd}else img.remove()};
const corClasse=c=>TCOL[c.tags[0]]||TCOL.Mage;
function face(c){const g=corClasse(c);
 return `<span class="face" style="background:linear-gradient(160deg,${g[0]},${g[1]})"><span class="mono">${esc(initials(c.n))}</span><img alt="" loading="lazy" src="${DD+IMGV}/img/champion/${c.id}.png" data-falha data-ok></span>`}
function icon(kind,name,round){
 const u=CAT?CAT.img(kind==="runa"?"runa":kind==="sum"?"sum":"item",name):"";
 return `<span class="ic ${round?"round":""}">${esc(initials(name))}${u?`<img alt="" src="${u}" data-rm data-ok>`:""}</span>`}
/* quando o catálogo oficial chegar, redesenha o guia aberto com os ícones novos */
if(CAT)CAT.pronto.then(()=>{if(CAT.online&&cur&&location.hash.startsWith("#vs-"))renderGuide(cur.c.id)});

const rich=s=>esc(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");
$("#hBody").innerHTML=`<h2 id="hT">${esc(T.ajudaTitulo)}</h2><p>${rich(T.ajudaIntro)}</p><ol>${T.ajudaPassos.map(p=>`<li>${rich(p)}</li>`).join("")}</ol>${T.ajudaMais.map(p=>`<p>${rich(p)}</p>`).join("")}<p class="note">${rich(T.ajudaNota)}</p>`;
$("#aBody").innerHTML=`<h2 id="aT">${esc(T.sobreTitulo)}</h2>${T.sobreTexto.map(p=>`<p>${rich(p)}</p>`).join("")}<p class="sign">${esc(T.assinatura)}</p>`;
let lastFocus=null;
function openModal(id){sfx("open");lastFocus=document.activeElement;const m=$(id);m.hidden=false;requestAnimationFrame(()=>m.classList.add("on"));m.querySelector(".x").focus()}
function closeModal(){document.querySelectorAll(".modal:not([hidden])").forEach(m=>{m.classList.remove("on");m.hidden=true});if(lastFocus)lastFocus.focus()}
document.querySelectorAll(".modal").forEach(m=>m.addEventListener("click",e=>{if(e.target===m||e.target.closest("[data-close]"))closeModal()}));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
const cup='<svg class="cup" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z"/><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 3c-1 1.2 1 2 0 3.5M12 3c-1 1.2 1 2 0 3.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
$("#cBody").innerHTML=`<h2 id="cT">${esc(T.contatoTitulo)}</h2><p>${esc(T.contatoSub)}</p>
 <div class="ccards">
  <div class="ccard ig"><a class="cmain" href="${esc(T.instaUrl)}" target="_blank" rel="noopener"><span class="cic"><svg><use href="#i-instagram"/></svg></span><span class="ctx"><b>${esc(T.instaTexto)}</b><small>${esc(T.instaUser)}</small></span></a><a class="copy dm" href="${esc(T.instaDM)}" target="_blank" rel="noopener">${esc(T.instaDMBotao)}</a></div>
  <div class="ccard"><a class="cmain" href="mailto:${esc(T.email)}"><span class="cic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v12H3Z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m3 7 9 7 9-7" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></span><span class="ctx"><b>${esc(T.emailBotao)}</b><small>${esc(T.email)}</small></span></a><button class="copy" id="cpMail">Copiar</button></div>
 </div>
 <button class="btn big gold" id="toDoacao">${cup}${esc(T.doacaoBotao)}</button>`;
$("#dBody").innerHTML=`<h2 id="dT">${cup}${esc(T.doacaoTitulo)}</h2><p>${esc(T.doacaoSub)}</p>
 <div class="vals">${T.doacaoValores.map(v=>`<button class="pill val" data-v="${v}" aria-pressed="false">R$ ${v}</button>`).join("")}<label class="pill outro">R$ <input id="vOutro" inputmode="decimal" placeholder="${esc(T.doacaoOutro)}"></label></div>
 <div class="qr" aria-label="QR Code do PIX">${T.doacaoPix?"":esc(T.doacaoPixVazio)}</div>
 <div class="pixrow"><code id="pixCode">${T.doacaoPix?esc(T.doacaoPix):esc(T.doacaoPixVazio)}</code><button class="btn gold" id="cpPix" ${T.doacaoPix?"":"disabled"}>Copiar</button></div>
 <p class="small">${esc(T.doacaoNota)}</p>`;
document.querySelectorAll(".val").forEach(b=>b.onclick=()=>{document.querySelectorAll(".val").forEach(x=>x.setAttribute("aria-pressed",x===b));$("#vOutro").value=""});
$("#vOutro").oninput=()=>document.querySelectorAll(".val").forEach(x=>x.setAttribute("aria-pressed",false));
$("#cpMail").onclick=async()=>{try{await navigator.clipboard.writeText(T.email);toast("E-mail copiado")}catch(e){toast(T.email)}};
$("#cpPix").onclick=async()=>{try{await navigator.clipboard.writeText(T.doacaoPix);toast("Código PIX copiado")}catch(e){toast("Não deu pra copiar aqui")}};
$("#toDoacao").onclick=()=>{closeModal();openModal("#mDoacao")};
$("#tekazBtn").onclick=()=>openModal("#mContato");
const privHtml=()=>{$("#pBody").innerHTML=`<h2 id="pT">${esc(T.privTitulo)}</h2>${T.privTexto.map(p=>`<p>${rich(fmt(p,{patch:patchNome}))}</p>`).join("")}`};privHtml();
$("#privBtn").onclick=()=>{privHtml();openModal("#mPriv")};
/* ===== botão do patch: o que mudou pro Azir nas notas oficiais da Riot ===== */
function termosAzir(){
 const t=new Map([[CAT.chave("Azir"),["Campeão","Azir"]]]),add=(tipo,n)=>{if(n)t.set(CAT.chave(n),[tipo,n])};
 const guias=[...Object.values(window.MATCHUPS||{}),{build:window.BUILD_PADRAO,run:window.RUNA_CONQ},{build:window.BUILD_ASSA,run:window.RUNA_TANK},{run:window.RUNA_TEMPO,situ:window.SITU_PADRAO}];
 guias.forEach(g=>{(g.build||[]).forEach(n=>add("Item",n));(g.situ||[]).forEach(s=>add("Item",s[0]));compra(g.first).forEach(([,n])=>add("Item",n));
  (g.sum||"").split(" + ").forEach(n=>add("Feitiço",n));const r=g.run;if(r){add("Runa",r.k);(r.p||[]).forEach(n=>add("Runa",n));(r.s||[]).forEach(n=>add("Runa",n))}});
 return t}
/* fortalecimento ou enfraquecimento pela mudança de número (recarga e custo menores = fortalecimento) */
function sentido(l){const lados=l.split("⇒");if(lados.length<2)return "";const num=s=>(s.match(/\d+(?:[.,]\d+)?/g)||[]).map(x=>parseFloat(x.replace(",",".")));const esq=num(lados[0].split(":").pop()),dir=num(lados[1]);if(!esq.length||!dir.length)return "";const a=esq[0],b=dir[0];if(isNaN(a)||isNaN(b)||a===b)return "";
 const menorMelhor=/recarga|custo|mana|tempo de conjura|cooldown/i.test(l);return (b>a)!==menorMelhor?"up":"down"}
function abrirPatch(){
 const v=nomePatch(IMGV),url=`https://www.leagueoflegends.com/pt-br/news/game-updates/league-of-legends-patch-${v.replace(".","-")}-notes/`;
 const corpo=$("#ptBody"),link=u=>`<a class="btn ptlink" href="${esc(u)}" target="_blank" rel="noopener">${esc(T.patchVerNotas)} ↗</a>`;
 corpo.innerHTML=`<h2 id="ptT">${esc(fmt(T.patchTitulo,{v}))}</h2><p>${esc(T.patchSub)}</p><div class="ptwrap"><div class="ptres"><p class="ptload">${esc(T.patchCarregando)}</p></div><button class="ptmais" type="button" hidden>${esc(T.patchMais)} ▾</button></div>${link(url)}`;
 openModal("#mPatch");gcEv("patch/"+v);
 fetch("api/patch?v="+encodeURIComponent(v)).then(r=>r.ok?r.json():Promise.reject(r.status)).then(d=>{
  if(!d||!d.secoes)throw 0;
  const termos=termosAzir(),achados=d.secoes.filter(s=>termos.has(CAT.chave(s.titulo)));
  const res=corpo.querySelector(".ptres");
  if(!achados.length){res.innerHTML=`<p class="ptnada">${esc(T.patchNada)}</p>`;}
  else res.innerHTML=achados.map(s=>{const [tipo,nome]=termos.get(CAT.chave(s.titulo)),k=tipo==="Item"?"item":tipo==="Runa"?"runa":tipo==="Feitiço"?"sum":"";
   const ic=k?icon(k,nome,k!=="item"):`<span class="ic round"><img alt="" src="assets/azir-icone.webp" class="ok"></span>`;
   return `<div class="ptsec"><div class="pth">${ic}<div><small>${esc(tipo)}</small><b>${esc(s.titulo)}</b></div></div><ul>${s.linhas.map(l=>l.startsWith("### ")?`<li class="sub">${esc(l.slice(4))}</li>`:`<li class="${sentido(l)}">${esc(l.replace(/^•\s*/,""))}</li>`).join("")}</ul></div>`}).join("")+`<p class="ptleg"><i class="u">▲</i> ${esc(T.patchMelhor)} · <i class="d">▼</i> ${esc(T.patchPior)}</p>`;
  if(d.url)corpo.querySelector(".ptlink").href=d.url;
  guiaRolagem(res);
 }).catch(()=>{corpo.querySelector(".ptres").innerHTML=`<p class="ptnada err">${esc(T.patchErro)}</p>`});
}
$("#patch").onclick=abrirPatch;
/* fundo: alinha o disco solar do meio da arte com o disco do Azir (o "centro" do site) */
function ajustarTorres(){   /* as duas pedras do título abraçam o disco, como na arte do fundo */
 const sv=document.querySelector(".hero .horns"),ob=document.querySelector(".hero .orb");if(!sv||!ob)return;
 const r0=ob.getBoundingClientRect(),r={left:r0.left-r0.width*.02,right:r0.right+r0.width*.02,top:r0.top-r0.height*.02,width:r0.width*1.04,height:r0.height*1.04},m=sv.getScreenCTM();if(!m||!r.width)return;const im=m.inverse(),pt=(x,y)=>{const p=sv.createSVGPoint();p.x=x;p.y=y;return p.matrixTransform(im)};
 const c=pt(r.left+r.width/2,r.top+r.height/2),e=pt(r.right,r.top+r.height/2),k=(e.x-c.x)/100;
 sv.querySelector("#asaL").setAttribute("transform",`translate(${c.x} ${c.y}) scale(${k}) translate(-500 -50)`);
 sv.querySelector("#asaR").setAttribute("transform",`translate(${c.x} ${c.y}) scale(${-k} ${k}) translate(-500 -50)`);
}
function alinharFundo(){ajustarTorres();
 const bg=document.querySelector(".bgart"),orb=document.querySelector(".orb");if(!bg)return;
 const vw=innerWidth,vh=innerHeight,IW=2048,IH=1024,SX=1025,SY=350;   /* posição do disco na arte (em 2048×1024) */
 if(!orb){bg.style.backgroundSize="";bg.style.backgroundPosition="";return}
 const r=orb.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
 /* escala mínima pra cobrir a tela inteira mesmo com o disco fora do meio exato */
 let s=Math.max(vw/IW,vh/IH);
 s=Math.max(s,cx/SX,(vw-cx)/(IW-SX),cy/SY,(vh-cy)/(IH-SY));
 const x=Math.round(cx-SX*s),y=Math.round(cy-SY*s);
 bg.style.backgroundSize=`100% 100%,${Math.ceil(IW*s)}px ${Math.ceil(IH*s)}px`;
 bg.style.backgroundPosition=`0 0,${x}px ${y}px`;
}
addEventListener("resize",alinharFundo);addEventListener("hashchange",()=>requestAnimationFrame(alinharFundo));
requestAnimationFrame(()=>{alinharFundo();setTimeout(alinharFundo,300)});
/* "role pra ver mais": aparece quando a lista não cabe e some no fim */
function guiaRolagem(box){
 const mais=box.parentNode.querySelector(".ptmais");
 const atualiza=()=>{const sobra=box.scrollHeight-box.clientHeight;mais.hidden=sobra<4||box.scrollTop>=sobra-8};
 box.onscroll=atualiza;new ResizeObserver(atualiza).observe(box);requestAnimationFrame(atualiza);
 mais.onclick=()=>box.scrollBy({top:box.clientHeight*.8,behavior:"smooth"});
}

$("#helpBtn").onclick=()=>openModal("#mHelp");$("#aboutBtn").onclick=()=>openModal("#mAbout");
$("#home").onclick=()=>{location.hash=""};
function sndUI(){const S=window.SONS;const m=!S||S.isMuted(),v=S?Math.round(S.getVolume()*100):0;
 document.querySelectorAll("#sndBtn,#somIc").forEach(el=>el.classList.toggle("off",m));
 const bt=$("#sndBtn");bt.setAttribute("aria-label",m?"Som desligado — configurar":"Som ligado — configurar");bt.title=m?"Som desligado":"Som ligado";
 const vol=$("#somVol"),pct=$("#somPct");if(vol){vol.value=m?0:v;pct.textContent=(m?0:v)+"%";vol.style.setProperty("--p",(m?0:v)+"%");$("#somIc").setAttribute("aria-pressed",!m);$("#somIc").title=m?"Ligar o som":"Desligar o som"}}
$("#sndBtn").onclick=()=>{sndUI();openModal("#mSom")};
$("#somIc").onclick=()=>{if(window.SONS){SONS.setMuted(!SONS.isMuted());sndUI();sfx("select")}};
$("#somVol").oninput=e=>{if(window.SONS){SONS.setVolume(e.target.value/100);sndUI()}};
$("#somVol").onchange=()=>sfx("select");
/* blocos: a animação roda por cima do site inteiro (sem janela), uma vez, e some sozinha.
   Usa o WebP animado (mesma imagem do GIF, bem mais leve). Só baixa quando a pessoa
   passa o mouse ou encosta no logo, pra não gastar a internet de quem nunca vai usar. */
const BLOCO_SRC=["assets/azir-blocos.webp","assets/azir-blocos.gif"];
let blocoTimer=null,blocoURL=null,blocoVezes=0,blocoPromessa=null;
function baixarBlocos(){
 if(!blocoPromessa)blocoPromessa=fetch(BLOCO_SRC[0]).then(r=>{if(!r.ok)throw 0;return r.blob()})
  .catch(()=>fetch(BLOCO_SRC[1]).then(r=>r.blob())).catch(()=>null);
 return blocoPromessa}
/* mensagem no chat do saguão (só aparece na tela de seleção) */
function chatSaguao(msg){const lb=$("#lobby");if(!lb)return;lb.insertAdjacentHTML("beforeend",`<p>${esc(msg)}</p>`);lb.scrollTop=lb.scrollHeight}
function pararBlocos(){sfx("pararBlocos");const fx=$("#blocosFx"),velho=fx.firstChild,url=blocoURL;blocoURL=null;clearTimeout(blocoTimer);fx.classList.remove("on");
 setTimeout(()=>{if(velho&&velho.parentNode===fx&&!fx.classList.contains("on"))velho.remove();if(url&&url.startsWith("blob:"))URL.revokeObjectURL(url)},400)}
async function tocarBlocos(){
 const fx=$("#blocosFx");
 const blob=await baixarBlocos();

 blocoURL=blob?URL.createObjectURL(blob):BLOCO_SRC[1];   /* URL nova a cada vez = começa do início */
 const im=new Image();im.alt="";im.decoding="sync";im.src=blocoURL;
 try{await im.decode()}catch(e){await new Promise(r=>{if(im.complete)r();else{im.onload=r;im.onerror=r}})}
 fx.replaceChildren(im);
 requestAnimationFrame(()=>{fx.classList.add("on");blocoVezes++;const dn=blocoVezes%3===0;chatSaguao(dn?T.chatBlocosDeNovo:T.chatBlocos);sfx("blocos",dn?"deNovo":"inicio");   /* som junto com a imagem; 3ª, 6ª, 9ª... vez: "de novo"; as outras: "início" */
  clearTimeout(blocoTimer);blocoTimer=setTimeout(pararBlocos,12750)});
}
$("#egg").addEventListener("dblclick",e=>{e.preventDefault();if(!segurou)tocarBlocos()});
/* segredo 2: segurar o logo mostra o creeper enquanto estiver apertado; o som vai até o fim */
const CREEPER_SRC="assets/creeper.webp";let creeperPromessa=null,creeperURL=null,segTimer=null,segurando=false,segurou=false;
const baixarCreeper=()=>creeperPromessa||(creeperPromessa=fetch(CREEPER_SRC).then(r=>{if(!r.ok)throw 0;return r.blob()}).catch(()=>null));
/* OB-02: os dois segredos (~9 MB) só baixam quando a pessoa chega no logo (mouse, toque ou teclado), não pra todo visitante */
["pointerenter","pointerdown","focus"].forEach(ev=>$("#egg").addEventListener(ev,()=>{baixarBlocos();baixarCreeper()},{once:true,passive:true}));
async function mostrarCreeper(){
 const fx=$("#creeperFx"),blob=await baixarCreeper();if(!segurando)return;
 if($("#blocosFx").classList.contains("on"))pararBlocos();
 if(creeperURL)URL.revokeObjectURL(creeperURL);creeperURL=blob?URL.createObjectURL(blob):CREEPER_SRC;   /* URL nova = começa do início */
 const im=new Image();im.alt="";im.src=creeperURL;try{await im.decode()}catch(e){}
 if(!segurando)return;fx.replaceChildren(im);requestAnimationFrame(()=>{fx.classList.add("on");sfx("creeper");chatSaguao(T.chatCreeper)})}
function esconderCreeper(){const fx=$("#creeperFx");fx.classList.remove("on");setTimeout(()=>{if(!fx.classList.contains("on"))fx.replaceChildren()},350)}
const egg=$("#egg");
egg.addEventListener("pointerdown",e=>{if(e.button!==0)return;segurou=false;clearTimeout(segTimer);segTimer=setTimeout(()=>{segurando=true;segurou=true;mostrarCreeper()},380)});
const soltar=()=>{clearTimeout(segTimer);if(segurando){segurando=false;esconderCreeper();setTimeout(()=>{segurou=false},400)}};
["pointerup","pointercancel","pointerleave"].forEach(ev=>egg.addEventListener(ev,soltar));
egg.addEventListener("contextmenu",e=>e.preventDefault());   /* segredo: duplo clique no logo/DECRETO */
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&$("#blocosFx").classList.contains("on"))pararBlocos()});
/* com o "blocos" na tela, um clique em qualquer lugar só cancela (não clica no que está embaixo) */
document.addEventListener("click",e=>{if($("#blocosFx").classList.contains("on")){e.preventDefault();e.stopPropagation();pararBlocos()}},true);
document.addEventListener("click",e=>{if(e.target.closest(".back"))sfx("back")});
let cur=null,timers=[];

/* ===== TELA 1 ===== */
function list(){
 const q=norm(st.q);
 const l=enemies.filter(c=>(!st.cls||c.tags.includes(st.cls))&&(!st.dif||difOf(c)===st.dif)&&(!st.onlyG||temGuia(c.id))&&norm(c.n).includes(q));
 const az=(a,b)=>a.n.localeCompare(b.n,"pt");
 const by={difCima:(a,b)=>(difOf(a)??9)-(difOf(b)??9)||az(a,b),difBaixo:(a,b)=>(difOf(b)??-1)-(difOf(a)??-1)||az(a,b),az,za:(a,b)=>az(b,a)}[st.sort];
 l.sort(by);if(st.sort==="az")l.sort((a,b)=>favs.includes(b.id)-favs.includes(a.id));return l}
const ticks=Array.from({length:36},(_,i)=>`<line x1="0" y1="-99" x2="0" y2="${i%3?-95:-91}" transform="rotate(${i*10})"/>`).join("");
function renderSelect(){
 document.body.classList.remove("v-guide");timers.forEach(clearInterval);timers=[];cur=null;
 $("#view").innerHTML=`<section class="sel">
 <div class="hero">
  <svg class="horns" viewBox="0 -40 1000 340" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><defs><linearGradient id="hwBody" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#7d5628"/><stop offset=".3" stop-color="#4e3417"/><stop offset=".7" stop-color="#2a1b0b"/><stop offset="1" stop-color="#140c05"/></linearGradient><linearGradient id="hwSide" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#ffd98a" stop-opacity=".22"/><stop offset=".45" stop-color="#ffd98a" stop-opacity="0"/></linearGradient><linearGradient id="hwFace" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe7a8"/><stop offset=".4" stop-color="#d9993e"/><stop offset="1" stop-color="#6a4415" stop-opacity=".5"/></linearGradient></defs><g class="asa" id="asaL"><path d="M384.0 117.0 A134 134 0 0 1 454.2 -75.9 L454.2 -75.9 L435.0 -75.2 L416.2 -73.7 L399.5 -65.6 L384.0 -56.8 L374.4 -68.3 L364.1 -61.3 L348.3 -54.5 L339.4 -35.4 L323.6 -30.8 L305.1 -29.1 L299.3 -28.5 L295.4 -15.2 L286.2 -1.6 L268.5 3.7 L264.7 21.8 L252.2 18.4 L250.1 31.3 L238.4 43.7 L236 62 L220 200 L40 700 L382 700 Z" fill="url(#hwBody)"/><path d="M384.0 117.0 A134 134 0 0 1 454.2 -75.9 L454.2 -75.9 L435.0 -75.2 L416.2 -73.7 L399.5 -65.6 L384.0 -56.8 L374.4 -68.3 L364.1 -61.3 L348.3 -54.5 L339.4 -35.4 L323.6 -30.8 L305.1 -29.1 L299.3 -28.5 L295.4 -15.2 L286.2 -1.6 L268.5 3.7 L264.7 21.8 L252.2 18.4 L250.1 31.3 L238.4 43.7 L236 62 L220 200 L40 700 L382 700 Z" fill="url(#hwSide)"/><path d="M384.0 117.0 A134 134 0 0 1 454.2 -75.9 L454.2 -75.9 L435.0 -75.2 L416.2 -73.7 L399.5 -65.6 L384.0 -56.8 L374.4 -68.3 L364.1 -61.3 L348.3 -54.5 L339.4 -35.4 L323.6 -30.8 L305.1 -29.1 L299.3 -28.5 L295.4 -15.2 L286.2 -1.6 L268.5 3.7 L264.7 21.8 L252.2 18.4 L250.1 31.3 L238.4 43.7 L236 62 L220 200 L40 700 L382 700 Z" fill="url(#pTex)" style="mix-blend-mode:overlay" opacity=".85"/><path d="M454.2 -75.9 L435.0 -75.2 L416.2 -73.7 L399.5 -65.6 L384.0 -56.8 L374.4 -68.3 L364.1 -61.3 L348.3 -54.5 L339.4 -35.4 L323.6 -30.8 L305.1 -29.1 L299.3 -28.5 L295.4 -15.2 L286.2 -1.6 L268.5 3.7 L264.7 21.8 L252.2 18.4 L250.1 31.3 L238.4 43.7 L236 62 L242.5 72.9 L245.8 55.6 L256.5 43.3 L263.9 30.8 L274.2 30.2 L278.0 12.0 L293.5 10.3 L302.2 -4.3 L308.5 -16.5 L314.5 -16.3 L330.2 -18.8 L346.5 -26.7 L358.6 -42.5 L373.8 -49.8 L383.6 -54.9 L392.8 -42.3 L407.7 -55.9 L423.3 -60.2 L441.5 -65.1 L463.2 -65.5Z" fill="#e3b264" opacity=".42"/><path d="M399.5 -65.6 l8.7 11.7 l-9.6 4.0Z M336.5 -40.7 l7.0 10.1 l-4.4 3.7Z M284.8 -3.0 l11.8 8.5 l-6.7 5.2Z M253.4 33.6 l10.9 10.0 l-7.9 4.0Z " fill="#1a1007" opacity=".55"/><path d="M384.0 117.0 A134 134 0 0 1 454.2 -75.9 L433.4 -86.6 A150 150 0 0 0 370.1 125.0 L354 700 L382 700 Z" fill="url(#hwFace)"/><path d="M384.0 117.0 A134 134 0 0 1 454.2 -75.9 L433.4 -86.6 A150 150 0 0 0 370.1 125.0 L354 700 L382 700 Z" fill="url(#pTex)" style="mix-blend-mode:soft-light" opacity=".9"/><path d="M340 -30 L328 6 L346 36 L326 80 M328 6 L304 0 M280 76 L300 110 L284 150 L308 192 L294 246 M300 110 L324 118 M236 180 L260 214 L244 268 L266 324 M260 214 L284 222 M338 160 L326 204 L344 236 M206 306 L228 354 L210 404 M270 20 L262 44 L276 60" fill="none" stroke="#f0c66e" stroke-opacity=".5" stroke-width="1.8" stroke-linejoin="round"/><path d="M384.0 117.0 A134 134 0 0 1 454.2 -75.9 L454.2 -75.9 L435.0 -75.2 L416.2 -73.7 L399.5 -65.6 L384.0 -56.8 L374.4 -68.3 L364.1 -61.3 L348.3 -54.5 L339.4 -35.4 L323.6 -30.8 L305.1 -29.1 L299.3 -28.5 L295.4 -15.2 L286.2 -1.6 L268.5 3.7 L264.7 21.8 L252.2 18.4 L250.1 31.3 L238.4 43.7 L236 62 L220 200 L40 700 L382 700 Z" fill="none" stroke="#e9bd6a" stroke-opacity=".4" stroke-width="1.4" stroke-linejoin="bevel"/><path d="M382 700 L384.0 117.0 A134 134 0 0 1 454.2 -75.9" fill="none" stroke="#ffe3a0" stroke-width="2.4" stroke-opacity=".9"/></g><g class="asa" id="asaR"><path d="M384.0 117.0 A134 134 0 0 1 454.2 -75.9 L454.2 -75.9 L435.0 -75.2 L416.2 -73.7 L399.5 -65.6 L384.0 -56.8 L374.4 -68.3 L364.1 -61.3 L348.3 -54.5 L339.4 -35.4 L323.6 -30.8 L305.1 -29.1 L299.3 -28.5 L295.4 -15.2 L286.2 -1.6 L268.5 3.7 L264.7 21.8 L252.2 18.4 L250.1 31.3 L238.4 43.7 L236 62 L220 200 L40 700 L382 700 Z" fill="url(#hwBody)"/><path d="M384.0 117.0 A134 134 0 0 1 454.2 -75.9 L454.2 -75.9 L435.0 -75.2 L416.2 -73.7 L399.5 -65.6 L384.0 -56.8 L374.4 -68.3 L364.1 -61.3 L348.3 -54.5 L339.4 -35.4 L323.6 -30.8 L305.1 -29.1 L299.3 -28.5 L295.4 -15.2 L286.2 -1.6 L268.5 3.7 L264.7 21.8 L252.2 18.4 L250.1 31.3 L238.4 43.7 L236 62 L220 200 L40 700 L382 700 Z" fill="url(#hwSide)"/><path d="M384.0 117.0 A134 134 0 0 1 454.2 -75.9 L454.2 -75.9 L435.0 -75.2 L416.2 -73.7 L399.5 -65.6 L384.0 -56.8 L374.4 -68.3 L364.1 -61.3 L348.3 -54.5 L339.4 -35.4 L323.6 -30.8 L305.1 -29.1 L299.3 -28.5 L295.4 -15.2 L286.2 -1.6 L268.5 3.7 L264.7 21.8 L252.2 18.4 L250.1 31.3 L238.4 43.7 L236 62 L220 200 L40 700 L382 700 Z" fill="url(#pTex)" style="mix-blend-mode:overlay" opacity=".85"/><path d="M454.2 -75.9 L435.0 -75.2 L416.2 -73.7 L399.5 -65.6 L384.0 -56.8 L374.4 -68.3 L364.1 -61.3 L348.3 -54.5 L339.4 -35.4 L323.6 -30.8 L305.1 -29.1 L299.3 -28.5 L295.4 -15.2 L286.2 -1.6 L268.5 3.7 L264.7 21.8 L252.2 18.4 L250.1 31.3 L238.4 43.7 L236 62 L242.5 72.9 L245.8 55.6 L256.5 43.3 L263.9 30.8 L274.2 30.2 L278.0 12.0 L293.5 10.3 L302.2 -4.3 L308.5 -16.5 L314.5 -16.3 L330.2 -18.8 L346.5 -26.7 L358.6 -42.5 L373.8 -49.8 L383.6 -54.9 L392.8 -42.3 L407.7 -55.9 L423.3 -60.2 L441.5 -65.1 L463.2 -65.5Z" fill="#e3b264" opacity=".42"/><path d="M399.5 -65.6 l8.7 11.7 l-9.6 4.0Z M336.5 -40.7 l7.0 10.1 l-4.4 3.7Z M284.8 -3.0 l11.8 8.5 l-6.7 5.2Z M253.4 33.6 l10.9 10.0 l-7.9 4.0Z " fill="#1a1007" opacity=".55"/><path d="M384.0 117.0 A134 134 0 0 1 454.2 -75.9 L433.4 -86.6 A150 150 0 0 0 370.1 125.0 L354 700 L382 700 Z" fill="url(#hwFace)"/><path d="M384.0 117.0 A134 134 0 0 1 454.2 -75.9 L433.4 -86.6 A150 150 0 0 0 370.1 125.0 L354 700 L382 700 Z" fill="url(#pTex)" style="mix-blend-mode:soft-light" opacity=".9"/><path d="M340 -30 L328 6 L346 36 L326 80 M328 6 L304 0 M280 76 L300 110 L284 150 L308 192 L294 246 M300 110 L324 118 M236 180 L260 214 L244 268 L266 324 M260 214 L284 222 M338 160 L326 204 L344 236 M206 306 L228 354 L210 404 M270 20 L262 44 L276 60" fill="none" stroke="#f0c66e" stroke-opacity=".5" stroke-width="1.8" stroke-linejoin="round"/><path d="M384.0 117.0 A134 134 0 0 1 454.2 -75.9 L454.2 -75.9 L435.0 -75.2 L416.2 -73.7 L399.5 -65.6 L384.0 -56.8 L374.4 -68.3 L364.1 -61.3 L348.3 -54.5 L339.4 -35.4 L323.6 -30.8 L305.1 -29.1 L299.3 -28.5 L295.4 -15.2 L286.2 -1.6 L268.5 3.7 L264.7 21.8 L252.2 18.4 L250.1 31.3 L238.4 43.7 L236 62 L220 200 L40 700 L382 700 Z" fill="none" stroke="#e9bd6a" stroke-opacity=".4" stroke-width="1.4" stroke-linejoin="bevel"/><path d="M382 700 L384.0 117.0 A134 134 0 0 1 454.2 -75.9" fill="none" stroke="#ffe3a0" stroke-width="2.4" stroke-opacity=".9"/></g></svg>
  <div class="orb">
   <div class="halo" aria-hidden="true"></div><div class="rays" aria-hidden="true"></div>
   <div class="move">
    <img class="discimg" src="assets/disco-luz.webp" alt="">
    <div class="core" aria-hidden="true"></div>
    <svg class="rim" viewBox="-104 -104 208 208" aria-hidden="true"></svg>
   </div>
   <div class="cone" aria-hidden="true"></div>
   <img class="azir" src="assets/azir-silhueta.webp" alt="Silhueta do Azir contra a luz do disco">
   <div class="bleed" aria-hidden="true"></div>
  </div>
  <svg class="altar" viewBox="0 0 460 124" aria-hidden="true">
   <path d="M208 0 H252 L292 54 H168Z" fill="url(#gBeam)"/>
   <ellipse cx="230" cy="55" rx="96" ry="9" fill="#fff1c4" opacity=".55"/>
   <rect x="108" y="40" width="18" height="16" fill="url(#gStone)"/><rect x="334" y="40" width="18" height="16" fill="url(#gStone)"/>
   <rect x="104" y="36" width="26" height="5" fill="#d9ad55"/><rect x="330" y="36" width="26" height="5" fill="#d9ad55"/>
   <rect x="100" y="54" width="260" height="14" fill="url(#gAltar)"/>
   <rect x="100" y="54" width="260" height="2" fill="#fff1c4" opacity=".9"/>
   <rect x="114" y="68" width="232" height="28" fill="url(#gStone)"/>
   <g stroke="#2a1c08" stroke-opacity=".55" stroke-width="2">${Array.from({length:11},(_,i)=>`<line x1="${133+i*19}" y1="72" x2="${133+i*19}" y2="92"/>`).join("")}</g>
   <circle cx="230" cy="82" r="9" fill="#0a1628" stroke="#d9ad55" stroke-width="2"/>
   <rect x="92" y="96" width="276" height="9" fill="url(#gStone)"/><rect x="92" y="96" width="276" height="1.5" fill="#ffe3a3" opacity=".6"/>
   <rect x="76" y="105" width="308" height="9" fill="url(#gStone)"/><rect x="76" y="105" width="308" height="1.5" fill="#ffe3a3" opacity=".45"/>
   <rect x="58" y="114" width="344" height="10" fill="url(#gStone)"/><rect x="58" y="114" width="344" height="1.5" fill="#ffe3a3" opacity=".35"/>
  <rect x="108" y="40" width="18" height="16" fill="url(#pTex)" style="mix-blend-mode:overlay" opacity=".8"/><rect x="334" y="40" width="18" height="16" fill="url(#pTex)" style="mix-blend-mode:overlay" opacity=".8"/><rect x="100" y="54" width="260" height="14" fill="url(#pTex)" style="mix-blend-mode:soft-light" opacity=".9"/><rect x="114" y="68" width="232" height="28" fill="url(#pTex)" style="mix-blend-mode:overlay" opacity=".8"/><rect x="92" y="96" width="276" height="9" fill="url(#pTex)" style="mix-blend-mode:overlay" opacity=".8"/><rect x="76" y="105" width="308" height="9" fill="url(#pTex)" style="mix-blend-mode:overlay" opacity=".8"/><rect x="58" y="114" width="344" height="10" fill="url(#pTex)" style="mix-blend-mode:overlay" opacity=".8"/></svg>
  <div class="titlewrap"><h1>${esc(T.escolheInimigo)}</h1></div>
 </div>
 <div class="cswrap"><div class="cs" id="cs">
  <aside class="cs-side me">
   <div class="pick-banner me">
    <span class="pt"><img src="assets/azir-icone.webp" alt="" class="ok"></span>
    <div><b>MEIO</b><span>Azir</span></div>
   </div>
   <div class="lobby" id="lobby"><p><b>Azir</b> ${esc(T.csSaguao)}</p></div>
  </aside>
  <div class="cs-center">
   <div class="ringbox" aria-hidden="true"><svg class="ring" viewBox="-100 -100 200 200">
    <circle r="91.5" fill="rgba(1,10,19,.42)"/>
    <g class="spin" stroke="#c8aa6e" stroke-opacity=".38" stroke-width=".32"><line x1="0" y1="-95.2" x2="0" y2="-98.6" transform="rotate(0.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(1.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(3.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(4.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(6.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(7.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(9.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(10.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(12.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(13.5)"/><line x1="0" y1="-95.2" x2="0" y2="-98.6" transform="rotate(15.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(16.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(18.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(19.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(21.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(22.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(24.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(25.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(27.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(28.5)"/><line x1="0" y1="-95.2" x2="0" y2="-98.6" transform="rotate(30.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(31.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(33.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(34.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(36.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(37.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(39.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(40.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(42.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(43.5)"/><line x1="0" y1="-95.2" x2="0" y2="-98.6" transform="rotate(45.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(46.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(48.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(49.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(51.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(52.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(54.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(55.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(57.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(58.5)"/><line x1="0" y1="-95.2" x2="0" y2="-98.6" transform="rotate(60.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(61.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(63.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(64.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(66.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(67.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(69.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(70.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(72.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(73.5)"/><line x1="0" y1="-95.2" x2="0" y2="-98.6" transform="rotate(75.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(76.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(78.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(79.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(81.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(82.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(84.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(85.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(87.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(88.5)"/><line x1="0" y1="-95.2" x2="0" y2="-98.6" transform="rotate(90.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(91.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(93.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(94.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(96.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(97.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(99.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(100.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(102.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(103.5)"/><line x1="0" y1="-95.2" x2="0" y2="-98.6" transform="rotate(105.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(106.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(108.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(109.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(111.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(112.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(114.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(115.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(117.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(118.5)"/><line x1="0" y1="-95.2" x2="0" y2="-98.6" transform="rotate(120.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(121.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(123.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(124.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(126.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(127.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(129.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(130.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(132.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(133.5)"/><line x1="0" y1="-95.2" x2="0" y2="-98.6" transform="rotate(135.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(136.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(138.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(139.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(141.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(142.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(144.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(145.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(147.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(148.5)"/><line x1="0" y1="-95.2" x2="0" y2="-98.6" transform="rotate(150.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(151.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(153.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(154.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(156.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(157.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(159.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(160.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(162.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(163.5)"/><line x1="0" y1="-95.2" x2="0" y2="-98.6" transform="rotate(165.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(166.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(168.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(169.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(171.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(172.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(174.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(175.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(177.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(178.5)"/><line x1="0" y1="-95.2" x2="0" y2="-98.6" transform="rotate(180.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(181.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(183.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(184.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(186.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(187.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(189.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(190.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(192.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(193.5)"/><line x1="0" y1="-95.2" x2="0" y2="-98.6" transform="rotate(195.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(196.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(198.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(199.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(201.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(202.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(204.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(205.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(207.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(208.5)"/><line x1="0" y1="-95.2" x2="0" y2="-98.6" transform="rotate(210.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(211.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(213.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(214.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(216.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(217.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(219.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(220.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(222.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(223.5)"/><line x1="0" y1="-95.2" x2="0" y2="-98.6" transform="rotate(225.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(226.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(228.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(229.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(231.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(232.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(234.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(235.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(237.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(238.5)"/><line x1="0" y1="-95.2" x2="0" y2="-98.6" transform="rotate(240.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(241.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(243.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(244.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(246.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(247.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(249.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(250.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(252.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(253.5)"/><line x1="0" y1="-95.2" x2="0" y2="-98.6" transform="rotate(255.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(256.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(258.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(259.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(261.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(262.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(264.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(265.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(267.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(268.5)"/><line x1="0" y1="-95.2" x2="0" y2="-98.6" transform="rotate(270.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(271.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(273.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(274.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(276.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(277.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(279.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(280.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(282.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(283.5)"/><line x1="0" y1="-95.2" x2="0" y2="-98.6" transform="rotate(285.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(286.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(288.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(289.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(291.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(292.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(294.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(295.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(297.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(298.5)"/><line x1="0" y1="-95.2" x2="0" y2="-98.6" transform="rotate(300.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(301.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(303.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(304.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(306.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(307.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(309.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(310.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(312.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(313.5)"/><line x1="0" y1="-95.2" x2="0" y2="-98.6" transform="rotate(315.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(316.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(318.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(319.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(321.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(322.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(324.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(325.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(327.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(328.5)"/><line x1="0" y1="-95.2" x2="0" y2="-98.6" transform="rotate(330.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(331.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(333.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(334.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(336.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(337.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(339.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(340.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(342.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(343.5)"/><line x1="0" y1="-95.2" x2="0" y2="-98.6" transform="rotate(345.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(346.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(348.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(349.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(351.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(352.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(354.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(355.5)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(357.0)"/><line x1="0" y1="-96.2" x2="0" y2="-98.6" transform="rotate(358.5)"/></g>
    <circle r="94.2" fill="none" stroke="#c8aa6e" stroke-opacity=".45" stroke-width=".3"/>
    <circle r="91.5" fill="none" stroke="#785a28" stroke-opacity=".7" stroke-width=".7"/>
    <path d="M-89 -24 A92 92 0 0 0 -89 24" fill="none" stroke="#c8aa6e" stroke-opacity=".8" stroke-width=".9"/>
    <path d="M89 -24 A92 92 0 0 1 89 24" fill="none" stroke="#c8aa6e" stroke-opacity=".8" stroke-width=".9"/>
    <g fill="none" stroke="#c8aa6e" stroke-opacity=".75" stroke-width=".45"><rect x="-99.6" y="-31" width="3" height="3" transform="rotate(45 -98.1 -29.5)"/><rect x="96.6" y="-31" width="3" height="3" transform="rotate(45 98.1 -29.5)"/><rect x="-99.6" y="28" width="3" height="3" transform="rotate(45 -98.1 29.5)"/><rect x="96.6" y="28" width="3" height="3" transform="rotate(45 98.1 29.5)"/></g>
   </svg></div>
   <div class="bar" role="group" aria-label="Filtros">
    ${Object.entries(TAG).map(([k,v])=>`<button class="fl" data-cls="${k}" aria-pressed="${st.cls===k}">${v}</button>`).join("")}
    <span class="vr" aria-hidden="true"></span>
    <button class="box tog" id="alpha" aria-pressed="${st.sort==="az"||st.sort==="za"}" title="Ordem alfabética">${st.sort==="za"?esc(T.ordemZA):esc(T.ordemAZ)}</button>
    <button class="box tog dif ${st.sort.startsWith("dif")?"lit":""}" id="difb" aria-pressed="${st.sort.startsWith("dif")}" title="${esc(st.sort==="difBaixo"?T.ordemDificil:st.sort==="difCima"?T.ordemFacil:T.ordemDif)}"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-soldado"/></svg><span class="arr">${st.sort==="difBaixo"?"↓":st.sort==="difCima"?"↑":""}</span></button>
    <span class="grow"></span>
    <span class="search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><input id="q" type="search" placeholder="${esc(T.buscar)}" aria-label="${esc(T.buscar)}" value="${esc(st.q)}"></span>
   </div>
   <div class="pool scrolly"><div class="grid" id="grid"></div></div>
   <div class="cs-foot">
    <svg class="adorno" viewBox="0 0 640 74" preserveAspectRatio="none" aria-hidden="true">
     <path d="M8 1.5 H632" stroke="#785a28" stroke-width="1.2" fill="none"/>
     <path d="M30 1.5 C110 40 210 56 252 58 M610 1.5 C530 40 430 56 388 58" stroke="#c8aa6e" stroke-opacity=".75" stroke-width="1.3" fill="none"/>
     <path d="M48 1.5 C120 30 200 44 238 46" stroke="#785a28" stroke-opacity=".8" stroke-width="1" fill="none"/><path d="M592 1.5 C520 30 440 44 402 46" stroke="#785a28" stroke-opacity=".8" stroke-width="1" fill="none"/>
    </svg>
    <span class="glow" aria-hidden="true"></span>
    <button class="lock" id="lock" disabled><span>${esc(T.lockIn)}</span></button>
   </div>
  </div>
  <aside class="cs-side them" id="foe" aria-live="polite"></aside>
 </div></div>
 </section>`;
 document.querySelectorAll("[data-cls]").forEach(b=>b.onclick=()=>{sfx("hover");st.cls=st.cls===b.dataset.cls?null:b.dataset.cls;press();grid()});
 $("#alpha").onclick=()=>{sfx("hover");st.sort=st.sort==="az"?"za":"az";syncSort();grid()};
 $("#difb").onclick=()=>{sfx("hover");st.sort=st.sort==="difBaixo"?"difCima":"difBaixo";syncSort();grid()};
 $("#q").oninput=e=>{st.q=e.target.value;grid()};
 $("#lock").onclick=()=>{if(st.sel)go(st.sel)};
 $("#lock").onmouseenter=()=>{if(st.sel)sfx("confirmHover")};
 grid();foe(st.sel);
}
/* lado inimigo + splash ao fundo: mostra o campeão em foco (passando o mouse) ou o escolhido */
function foe(id){
 const f=$("#foe"),lk=$("#lock");if(!f)return;
 lk.disabled=!st.sel;
 if(!id){f.innerHTML=`<div class="pick-banner rival wait"><div><small>${esc(T.csEscolhendo)}</small><b>${esc(T.csInimigoN)}</b><span>Meio</span></div><span class="pt"><span class="mono">?</span></span></div>`;return}
 const c=CH[id],g=temGuia(c.id)?G[c.id]:null,ln=g?LANE[g.lane]:null,cc=corClasse(c);
 f.innerHTML=`<div class="pick-banner rival ${st.sel===id?"picked":""}"><div><small>${esc(st.sel===id?T.csEscolhido:T.csEscolhendo)}</small><b>${esc(c.n)}</b><span>${esc(T.csInimigoN)} · Meio</span></div>
  <span class="pt" style="background:linear-gradient(160deg,${cc[0]},${cc[1]})"><span class="mono">${esc(initials(c.n))}</span><img alt="" src="${DD+IMGV}/img/champion/${c.id}.png" data-falha data-ok></span></div>
  <div class="foe-info">${ln?`<span class="tag ${ln[1]}">${ln[0]}</span>`:""}${blades(difOf(c))}</div>`;
}
function pick(id){if(st.sel!==id){sfx("select");gcEv("escolha/"+id);const lb=$("#lobby");if(lb){lb.insertAdjacentHTML("beforeend",`<p><b>${esc(CH[id].n)}</b> ${esc(T.csSaguao)}</p>`);lb.scrollTop=lb.scrollHeight}}st.sel=id;document.querySelectorAll(".tile[data-id]").forEach(t=>t.setAttribute("aria-pressed",t.dataset.id===id));foe(id)}
function syncSort(){const a=$("#alpha"),d=$("#difb");
 a.textContent=st.sort==="za"?T.ordemZA:T.ordemAZ;a.setAttribute("aria-pressed",st.sort==="az"||st.sort==="za");
 d.classList.toggle("lit",st.sort.startsWith("dif"));d.setAttribute("aria-pressed",st.sort.startsWith("dif"));
 d.querySelector(".arr").textContent=st.sort==="difBaixo"?"↓":st.sort==="difCima"?"↑":"";
 d.title=st.sort==="difBaixo"?T.ordemDificil:st.sort==="difCima"?T.ordemFacil:T.ordemDif}
function press(){document.querySelectorAll("[data-cls]").forEach(b=>b.setAttribute("aria-pressed",st.cls===b.dataset.cls))}
const go=id=>{sfx("confirm");gcEv("confronto/"+id);location.hash="vs-"+id.toLowerCase()};
function grid(){
 const l=list();
 const g=$("#grid");
 g.innerHTML=(l.length?`<button class="tile" id="rand" title="${esc(T.aleatorio)}"><span class="face rand"><span class="mono">?</span></span><span class="lbl">${esc(T.aleatorio)}</span></button>`:`<p class="empty">${esc(st.dif?`Nenhum guia com dificuldade "${T.escala[st.dif-1]}" ainda. A dificuldade só aparece em campeões com guia completo.`:T.semResultado)}</p>`)
 +l.map(c=>{const gd=temGuia(c.id)?G[c.id]:null;
  return `<button class="tile ${gd?"":"no"}" data-id="${c.id}" title="${esc(fmt(T.comoVencer,{nome:c.n}))}${gd?"":" ("+esc(T.semGuia)+")"}">
   ${favs.includes(c.id)?'<span class="star" aria-label="fixado">★</span>':""}
   ${gd?`<span class="dot" style="background:var(--${gd.lane==="a"?"win":gd.lane==="e"?"enemy":"gold-hi"})"></span>`:""}
   ${face(c)}<span class="lbl">${esc(c.n)}</span></button>`}).join("");
 const r=$("#rand");if(r)r.onclick=()=>pick(l[Math.floor(Math.random()*l.length)].id);
 g.querySelectorAll(".tile[data-id]").forEach(b=>{
  b.setAttribute("aria-pressed",b.dataset.id===st.sel);
  b.onclick=()=>pick(b.dataset.id);
  b.ondblclick=()=>go(b.dataset.id);
  b.onmouseenter=()=>{sfx("hover");foe(b.dataset.id)};b.onmouseleave=()=>foe(st.sel);
  b.oncontextmenu=e=>{e.preventDefault();const id=b.dataset.id;favs=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id];try{localStorage.setItem("dc_favs",JSON.stringify(favs))}catch(err){}toast(favs.includes(id)?"Fixado no topo":"Removido dos fixados");grid()};
 });
}
function countUp(n){const el=$("#count");if(!el)return;const s=+el.textContent||0,t0=performance.now();
 if(matchMedia("(prefers-reduced-motion:reduce)").matches){el.textContent=n;return}
 const step=t=>{const k=Math.min(1,(t-t0)/400);el.textContent=Math.round(s+(n-s)*k);if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}

/* ===== TELA 2 ===== */
function setupOf(c){const g=G[c.id];if(g&&!g.oculto)return g;
 if(g||window.SEM_GUIA!=="generico")return {vazio:true,dif:null,lane:null,sum:"",first:"",build:[],dicas:[],jg:[]};   /* sem informações: nada genérico como referência */
 const a=c.tags[0]==="Assassin";
 const k=GEN[c.tags[0]]||GEN.Mage;
 return {dif:null,lane:null,tldr:k.tldr,dicas:k.tips,jg:k.jg||[],gen:true,sum:a?"Flash + Barreira":"Flash + Teleporte",first:window.INICIAL_PADRAO||"Anel de Doran + 2 Poções de Vida",run:a?window.RUNA_TANK:window.RUNA_CONQ,build:a?window.BUILD_ASSA:window.BUILD_PADRAO}}
function renderGuide(id){
 const c=CH[id];timers.forEach(clearInterval);timers=[];if(!cur||cur.c.id!==id)cdsFim={};if(!T.abas[st.tab])st.tab="resumo";
 const gv=setupOf(c),abas=gv.vazio?{resumo:T.abas.resumo,cd:T.abas.cd}:T.abas;if(!abas[st.tab])st.tab="resumo";
 document.body.classList.add("v-guide");
 const g=gv,ln=g.lane?LANE[g.lane]:null,cc=corClasse(c);
 cur={c,g};
 $("#view").innerHTML=`<section class="match">
 <div class="foe stone"><i class="cn tl"></i><i class="cn tr"></i><i class="cn bl"></i><i class="cn br"></i>
  <div class="banner">
   <div class="bg" style="background:radial-gradient(circle at 80% 20%,${cc[0]},${cc[1]} 60%,#040a14)"><span class="wm">${esc(initials(c.n))}</span><img alt="" src="${DD}img/champion/splash/${c.id}_0.jpg" data-falha data-ok></div>
   <span class="badge">${esc(T.inimigo)}</span>
   <span class="tt">${esc(c.t)}</span>
   <h2>${esc(c.n)}</h2>
   ${g.vazio?"":`<div class="bset slots">${slotsSetup(g)}</div>`}
   <div class="chips"><span class="tag">Meio</span>${c.tags.map(t=>`<span class="tag">${TAG[t]}</span>`).join("")}${ln?`<span class="tag ${ln[1]}">${ln[0]}</span>`:""}${blades(g.dif)}</div>
  </div>
  ${g.vazio?"":`<div class="setuprow"><span>${esc(T.seuSetup)}</span><div class="slots">${slotsSetup(g)}</div></div>`}
  <div class="tabs" role="tablist">${Object.entries(abas).map(([k,l])=>`<button role="tab" data-tab="${k}" aria-selected="${st.tab===k}">${esc(l)}</button>`).join("")}</div>
  <div class="scroll scrolly" id="scroll"></div>
  <div class="endbar"><button class="trocar" id="back">${esc(T.trocarInimigo)}</button></div>
 </div>
 </section>`;
 document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{sfx("hover");st.tab=b.dataset.tab;document.querySelectorAll("[data-tab]").forEach(x=>x.setAttribute("aria-selected",x===b));fillScroll(c,g)});
 $("#back").onclick=()=>{sfx("back");location.hash=""};
 fillScroll(c,g);
}
/* ===== página de runas no estilo do cliente do LoL ===== */
const COR_ARV={precisao:"#c8aa6e",dominacao:"#d44242",feiticaria:"#9faafc",determinacao:"#a1d586",inspiracao:"#49aab9"};
const SHARDS=CAT.fragmentos,SHARD_ESC=[1,0,2]; /* padrão: velocidade de ataque · força adaptativa · vida escalável */
function arvCat(n){const k=CAT?CAT.chave(n):"";return (CAT&&CAT.arvores.find(a=>CAT.chave(a.nome)===k))||{nome:n,slots:[]}}
function bola(nome,on,cls="",at=""){const u=CAT?CAT.img("runa",nome):"";return `<span class="rb ${cls} ${on?"on":"off"}" title="${esc(nome)}" ${at}><i>${esc(initials(nome))}</i>${u?`<img alt="" src="${u}" data-rm>`:""}</span>`}
function linhaRunas(lista,escolhidas,cls,at){const nomes=lista.length?lista.map(r=>r.nome):escolhidas;const sel=nomes.filter(n=>escolhidas.some(e=>CAT&&CAT.chave(e)===CAT.chave(n)||e===n));
 return `<div class="rrow ${cls}"><span class="nd"></span><div class="rbs">${nomes.map(n=>bola(n,sel.includes(n),cls,at?at(n):"")).join("")}</div><span class="rnome">${sel.map(esc).join("<br>")}</span></div>`}
/* página de runas; com ed=true vira editor: clica nas árvores, runas e fragmentos (usado no /admin) */
const LEMA_ARV={precisao:"Ataques melhorados e dano contínuo",dominacao:"Dano explosivo e acesso ao alvo",feiticaria:"Habilidades fortalecidas e manipulação de recursos",determinacao:"Resistência e controle de grupo",inspiracao:"Ferramentas criativas e quebra de regras"};
const ROTULO_FRAG=["Ataque","Flex","Defesa"];
function paginaRunasLista(run){
 const A=arvCat(run.pri),B=arvCat(run.sec),ka=CAT.chave(A.nome),kb=CAT.chave(B.nome),ca=COR_ARV[ka]||"#c8aa6e",cb=COR_ARV[kb]||"#9faafc";
 const ic=(tipo,n)=>{const u=CAT.img(tipo,n);return `<i>${esc(initials(n))}</i>${u?`<img alt="" src="${u}" data-rm>`:""}`};
 const cab=(n,k)=>`<div class="lh"><span class="eo">${ic("arvore",n)}</span><div><b>${esc(n)}</b><small>${esc(LEMA_ARV[k]||"")}</small></div></div>`;
 const item=(n,ks)=>{const d=CAT.descRuna(n);return `<div class="li ${ks?"ks":""}"><span class="rb on ${ks?"ks":""}">${ic("runa",n)}</span><div><b>${esc(n)}</b>${d?`<p>${esc(d.length>130?d.slice(0,127).trim()+"…":d)}</p>`:""}</div></div>`};
 const fx=run.f||SHARD_ESC;
 const frag=SHARDS.map((row,r)=>{const [n,icf]=row[fx[r]]||row[0];return `<div class="li fr"><span class="rb fr on"><img alt="" src="${CAT.imgFragmento(icf)}" data-rm></span><div><b>${esc(ROTULO_FRAG[r])}</b><p>${esc(n)}</p></div></div>`}).join("");
 return `<div class="rpage lista">
  <div class="rcol" style="--tc:${ca}">${cab(A.nome,ka)}<p class="rlab">${esc(T.runasEssenciais)}</p><div class="ltrilho">${item(run.k,true)}${run.p.map(n=>item(n)).join("")}</div></div>
  <div class="rcol" style="--tc:${cb}">${cab(B.nome,kb)}<div class="ltrilho">${run.s.map(n=>item(n)).join("")}</div><div class="ltrilho fr">${frag}</div></div>
  <div class="rhero" style="--tc:${ca}"><span class="glow"></span><span class="rhi"><i>${esc(initials(run.k))}</i>${CAT.img("runa",run.k)?`<img alt="" src="${CAT.img("runa",run.k)}" data-rm>`:""}</span><b>${esc(run.k)}</b><small>${esc(A.nome)} · ${esc(B.nome)}</small></div>
 </div>`}
function paginaRunas(run,ed){
 if(!ed)return paginaRunasLista(run);
 const A=arvCat(run.pri),B=arvCat(run.sec),ca=COR_ARV[CAT?CAT.chave(A.nome):""]||"#c8aa6e",cb=COR_ARV[CAT?CAT.chave(B.nome):""]||"#9faafc";
 const ic=n=>{const u=CAT?CAT.img("arvore",n):"";return `<i>${esc(initials(n))}</i>${u?`<img alt="" src="${u}" data-rm>`:""}`};
 const em=(n,big)=>`<div class="remb ${big?"big":""}"><span class="eo">${ic(n)}</span><b>${esc(n)}</b></div>`;
 const trocar=(atual,sem,qual)=>ed&&CAT?`<div class="rtrees">${CAT.arvores.filter(a=>a.nome!==sem).map(a=>`<button type="button" class="rt ${CAT.chave(a.nome)===CAT.chave(atual)?"on":""}" style="--tc:${COR_ARV[CAT.chave(a.nome)]||"#c8aa6e"}" data-${qual}="${esc(a.nome)}" title="${esc(a.nome)}">${ic(a.nome)}</button>`).join("")}</div>`:"";
 const pri=[0,1,2,3].map(i=>linhaRunas((A.slots[i]||[]),i?[run.p[i-1]]:[run.k],i?"":"ks",ed?n=>`data-rp="${i}" data-n="${esc(n)}"`:null)).join("");
 const sec=[1,2,3].map(i=>(B.slots[i]||[]).length?linhaRunas(B.slots[i],run.s,"",ed?n=>`data-rs="${i}" data-n="${esc(n)}"`:null):"").join("")||run.s.map(n=>linhaRunas([],[n],"")).join("");
 const fx=run.f||SHARD_ESC;
 const fr=SHARDS.map((row,r)=>`<div class="rrow fr"><span class="nd"></span><div class="rbs">${row.map(([n,ic2],c)=>`<span class="rb fr ${c===fx[r]?"on":"off"}" title="${esc(n)}" ${ed?`data-rf="${r},${c}"`:""}><img alt="" src="${CAT.imgFragmento(ic2)}" data-rm></span>`).join("")}</div><span class="rnome">${esc((row[fx[r]]||row[0])[0])}</span></div>`).join("");
 const ku=CAT?CAT.img("runa",run.k):"";
 return `<div class="rpage ${ed?"ed":""}">
  <div class="rcol" style="--tc:${ca}">${em(A.nome,true)}${trocar(run.pri,"","ra")}<p class="rlab">${esc(T.runasEssenciais)}</p><div class="rtrilho">${pri}</div></div>
  <div class="rcol" style="--tc:${cb}">${em(B.nome,false)}${trocar(run.sec,A.nome,"rb2")}<div class="rtrilho">${sec}</div><p class="rlab fr">${esc(T.fragmentos)}</p><div class="rtrilho fr">${fr}</div></div>
  <div class="rhero" style="--tc:${ca}"><span class="glow"></span><span class="rhi"><i>${esc(initials(run.k))}</i>${ku?`<img alt="" src="${ku}" data-rm>`:""}</span><b>${esc(run.k)}</b><small>${esc(A.nome)} · ${esc(B.nome)}</small></div>
 </div>`}
window.paginaRunas=paginaRunas;   /* o painel /admin usa pra mostrar a prévia */
/* ordem de habilidades: prioridade com ícones + grade do nível 1 ao 18 (estilo dos sites de build) */
function prioridadeHab(seq){const pts={Q:0,W:0,E:0},fim={};seq.forEach((k,i)=>{if(k in pts&&++pts[k]===5)fim[k]=i});return ["Q","W","E"].sort((a,b)=>(fim[a]??99)-(fim[b]??99))}   /* o R sobe sempre que dá, então fica fora da prioridade */
function iconeHab(k){const h=CAT.hab(k),u=CAT.imgHab(k);return `<span class="ic hk-${k}" title="${esc(h.nome)}"><i>${k}</i>${u?`<img alt="" src="${u}" data-rm>`:""}</span>`}
function ordemHab(seq){
 seq=(seq||[]).slice(0,18);
 const pri=prioridadeHab(seq).map(k=>`<span class="item">${iconeHab(k)}<span><small class="hkey">${k}</small>${esc(CAT.hab(k).nome)}</span></span>`).join('<span class="seta" aria-hidden="true">›</span>');
 const grade=`<div class="hgrid"><div class="hg"><span></span>${Array.from({length:18},(_,i)=>`<b>${i+1}</b>`).join("")}${"QWER".split("").map(k=>`<span class="hrow">${iconeHab(k)}</span>${Array.from({length:18},(_,i)=>`<span class="hc ${seq[i]===k?"on hk-"+k:""}" data-lv="${i}" data-k="${k}">${seq[i]===k?k:""}</span>`).join("")}`).join("")}</div></div>`;
 return `<div class="items ordem hab">${pri}</div>${grade}`}
window.ordemHab=ordemHab;   /* o /admin usa a mesma grade pra editar */
/* setup do confronto: feitiços, runas (principal + árvore secundária), 1ª compra, poções e 1º item */
function iconeRunas(run){const k=CAT.img("runa",run.k),s=CAT.img("arvore",run.sec),cs=COR_ARV[CAT.chave(run.sec)]||"#9faafc";
 return `<span class="ic round runas" title="${esc(run.k)} + ${esc(run.sec)}"><i>${esc(initials(run.k))}</i>${k?`<img alt="" src="${k}" data-rm>`:""}<span class="sec2" style="--tc:${cs}"><i>${esc(initials(run.sec))}</i>${s?`<img alt="" src="${s}" data-rm>`:""}</span></span>`}
function slotsSetup(g){const [s1,s2]=g.sum.split(" + "),cp=compra(g.first),pocao=cp.find(([,n])=>/^Poç/i.test(n)),ini=cp.find(([,n])=>!/^Poç/i.test(n));
 return `<div class="slot">${icon("sum",s1)}<small>${esc(T.feitico)}</small></div><div class="slot">${icon("sum",s2||"")}<small>${esc(T.feitico)}</small></div>
  <div class="slot">${iconeRunas(g.run)}<small>${esc(T.runasSlot)}</small></div>
  ${ini||pocao?`<div class="slot"><span class="ini2" title="${esc(g.first)}">${icon("item",(ini||pocao)[1])}${ini&&pocao?`<span class="pz">${icon("item",pocao[1])}${pocao[0]>1?`<span class="qt">x${pocao[0]}</span>`:""}</span>`:""}${!ini&&pocao&&pocao[0]>1?`<span class="qt">x${pocao[0]}</span>`:""}</span><small class="bi">${esc(T.buildInicial)}</small></div>`:""}
  <div class="slot">${icon("item",g.build[0])}<small>${esc(T.primeiroItem)}</small></div>`}
/* contador de recarga dos feitiços do inimigo: continua contando mesmo trocando de aba; zera ao trocar de inimigo */
let cdsFim={},cdsTimer=null;
function ativarCds(P){
 const pinta=()=>{let algum=false;document.querySelectorAll(".scd").forEach(el=>{const fim=cdsFim[el.dataset.sp],tm=el.querySelector(".tm"),bt={};
   if(!fim){el.classList.remove("run","ok");tm.textContent="";bt.textContent=T.cdIniciar;return}
   const r=Math.ceil((fim-Date.now())/1000);
   if(r<=0){el.classList.remove("run");el.classList.add("ok");tm.textContent=T.pronto;bt.textContent=T.cdIniciar;return}
   algum=true;el.style.setProperty("--p",Math.max(0,Math.min(100,(fim-Date.now())/(+el.dataset.cd*10))).toFixed(1));el.classList.add("run");el.classList.remove("ok");tm.textContent=Math.floor(r/60)+":"+String(r%60).padStart(2,"0");bt.textContent=T.cdParar});
  if(!algum&&cdsTimer){clearInterval(cdsTimer);cdsTimer=null}};
 P.querySelectorAll(".scd").forEach(el=>{el.onclick=()=>{const n=el.dataset.sp;
  if(cdsFim[n]&&cdsFim[n]>Date.now()){delete cdsFim[n]}else{cdsFim[n]=Date.now()+(+el.dataset.cd)*1000;sfx("select")}
  if(!cdsTimer)cdsTimer=setInterval(pinta,250);pinta()}});
 if(Object.keys(cdsFim).length&&!cdsTimer)cdsTimer=setInterval(pinta,250);pinta()}
const PLURAL={"poções de vida":"Poção de Vida","poções corruptoras":"Poção Corruptora","poções reutilizáveis":"Poção Reutilizável","poções reutilizavéis":"Poção Reutilizável"};
const compra=s=>String(s||"").split(" + ").filter(Boolean).map(p=>{const m=/^(\d+)\s+(.+)$/.exec(p.trim());const q=m?+m[1]:1,n=m?m[2]:p.trim();return [q,PLURAL[n.toLowerCase()]||n]});
const tips=(a,cls="")=>`<ul class="tips ${cls}">${a.map(t=>`<li>${esc(t)}</li>`).join("")}</ul>`;
const cdTable=ch=>`<table><thead><tr><th>Tecla</th><th>Habilidade</th><th style="text-align:right">Recarga por nível (s)</th></tr></thead><tbody><tr><td>P</td><td>${esc(ch.p)}</td><td class="num">—</td></tr>${ch.s.map((s,i)=>`<tr><td>${"QWER"[i]}</td><td>${esc(s[0])}</td><td class="num">${esc(s[1])}</td></tr>`).join("")}</tbody></table>`;
function fillScroll(c,g){
 const P=$("#scroll");if(!P)return;P.scrollTop=0;
 const t=T.abas[st.tab]?st.tab:"resumo";let h="";
 if(g.vazio&&t==="resumo"){h=`<div class="seminfo"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M12 7.5v5.5M12 16.2v.3"/></svg><h3>${esc(T.semInfoTitulo)}</h3><p>${esc(fmt(T.semInfoTexto,{nome:c.n}))}</p><p class="sub">${esc(fmt(T.semInfoCd,{nome:c.n}))}</p></div>`;P.innerHTML=h;return}
 if(t==="resumo"){
  const jg=(g.jg||[]).filter(j=>j&&j[0]);
  h=`<p class="tldr">${esc(g.tldr)}</p>
  <div class="sec"><h3>${esc(T.comoJogar)}</h3>${tips(g.dicas||[])}</div>
  ${(g.evite||[]).length?`<div class="sec"><h3>${esc(T.evite)}</h3>${tips(g.evite,"bad")}</div>`:""}
  ${jg.length?`<div class="sec"><h3>${esc(T.junglers)}</h3><div class="jgs">${jg.map(j=>{const n=JG[j[0]]||j[0];return `<div class="jg">${face({id:j[0],n,tags:["Fighter"]})}<div><b>${esc(n)}</b><span>${esc(j[1]||"")}</span></div></div>`}).join("")}</div></div>`:""}
  <p class="draft">${g.gen?esc(fmt(T.generico,{nome:c.n})):g.revisado?"":esc(T.rascunho)}</p>`;
 }
 if(t==="build"){const situ=g.situ||window.SITU_PADRAO||[];
  h=`<div class="sec"><h3>${esc(T.itensEssenciais)}</h3><div class="items ordem">${g.build.map(i=>`<span class="item">${icon("item",i)}${esc(i)}</span>`).join('<span class="seta" aria-hidden="true">›</span>')}</div>
   ${g.bootsNote?`<p class="sub">${esc(g.bootsNote)}</p>`:""}</div>
   ${situ.length?`<div class="sec"><h3>${esc(T.itensSituacionais)}</h3><div class="situ">${situ.map(([i,q])=>`<div class="si2">${icon("item",i)}<div><b>${esc(i)}</b><span>${esc(q||"")}</span></div></div>`).join("")}</div></div>`:""}
   <div class="sec"><h3>ORDEM DE HABILIDADES</h3>${ordemHab(g.hab||window.ORDEM_PADRAO)}</div>`}
 if(t==="runas")h=paginaRunas(g.run);
 if(t==="cd")h=`<div class="cdwrap"><div class="sec"><h3>${esc(fmt(T.cooldownsInimigo,{patch:nomePatch(IMGV)}))}</h3><div class="cdt">${cdTable(c)}</div></div>
   <div class="sec"><h3>FEITIÇOS DE INVOCADOR</h3><p class="sub">${esc(T.cdDica)}</p><div class="sumcd">${CAT.feiticos.map(s=>`<button type="button" class="scd scb" data-sp="${esc(s.nome)}" data-cd="${s.cd}" aria-label="${esc(s.nome)}: iniciar recarga">${icon("sum",s.nome)}<span class="tm"></span><b>${esc(s.nome)}</b><small>${s.cd}s</small></button>`).join("")}</div></div></div>`;
 P.innerHTML=h;if(t==="cd")ativarCds(P);
}
/* ===== PÁGINA: /admin ===== */
function renderAdminPage(){if(!document.querySelector('meta[name=robots]')){const r=document.createElement("meta");r.name="robots";r.content="noindex, nofollow";document.head.appendChild(r)}
 timers.forEach(clearInterval);timers=[];cur=null;document.body.classList.add("v-guide");
 const v=$("#view");
 if(window.renderAdmin){window.renderAdmin(v);return}
 v.innerHTML='<p style="padding:40px;text-align:center">Carregando o painel…</p>';
 const sc=document.createElement("script");sc.src="admin.js";sc.onload=()=>{if(location.hash==="#admin")window.renderAdmin(v)};
 sc.onerror=()=>{v.innerHTML='<p style="padding:40px;text-align:center">Não deu pra abrir o painel.</p>'};document.body.appendChild(sc);
}
/* ===== PÁGINA: Agendar Coach ===== */
function renderCoach(){
 timers.forEach(clearInterval);timers=[];cur=null;document.body.classList.add("v-guide");
 const ig='<svg viewBox="0 0 100 100" aria-hidden="true"><use href="#i-instagram"/></svg>';
 const corn='<i class="cn tl"></i><i class="cn tr"></i><i class="cn bl"></i><i class="cn br"></i>';
 $("#view").innerHTML=`<section class="coach scrolly"><div class="coach-in">
  <a class="back" href="#">‹ Voltar</a>
  <h2 class="coach-h"><span></span>${esc(T.coachTitulo)}<span></span></h2>
  <p class="coach-intro">${rich(T.coachIntro)}</p>
  <a class="fast" href="${esc(T.coachDM)}" target="_blank" rel="noopener">${corn}<span class="fi">${ig}</span><span class="ft"><small>${esc(T.coachRapido)}</small><b>${esc(T.coachRapidoTxt)}</b><em>${esc(T.coachArroba)}</em></span><span class="dm">${esc(T.coachDMBotao)}</span></a>
  <p class="coach-ou">${esc(T.coachOu)}</p>
  <div class="coach-grid">
   <div class="coach-left">
    <div class="art">${corn}<img src="assets/coach-azir.webp" alt="Arte do Azir"><div class="cap"><small>${esc(T.coachTeu)}</small><b>${esc(T.coachNome)}</b><span>${esc(T.coachSub)}</span></div></div>
    <div class="train">${corn}<h3>${esc(T.coachTreina)}</h3><ul>${T.coachLista.map(x=>`<li>${rich(x)}</li>`).join("")}</ul></div>
   </div>
   <form class="coach-form" id="coachForm" novalidate>${corn}
    <label class="f full"><span>NOME <i>*</i></span><input name="nome" required placeholder="Como te chamo"></label>
    <label class="f"><span>NICK / RIOT ID</span><input name="nick" placeholder="Ex: iMaaasTeR#BR1"></label>
    <label class="f"><span>ELO ATUAL</span><select name="elo"><option value="">Escolhe teu elo</option>${T.coachElos.map(e=>`<option>${esc(e)}</option>`).join("")}</select></label>
    <label class="f"><span>ROLE</span><select name="role">${T.coachRoles.map(r=>`<option ${r==="Meio"?"selected":""}>${esc(r)}</option>`).join("")}</select></label>
    <label class="f"><span>DISPONIBILIDADE</span><input name="disp" placeholder="Ex: fim de semana à noite"></label>
    <label class="f full"><span>O QUE QUER MELHORAR <i>*</i></span><textarea name="melhorar" required rows="5" placeholder="Me conta teu maior problema na lane... (ex: perco pra Zed, não sei buildar, etc.)"></textarea></label>
    <label class="f full"><span>CONTATO (EMAIL OU DISCORD) <i>*</i></span><input name="contato" required placeholder="Teu e-mail ou @discord"></label>
    <label class="hp" aria-hidden="true">Não preencha<input name="_gotcha" tabindex="-1" autocomplete="off"></label>
    <p class="priv full">${esc(T.coachPrivacidade)}</p>
    <div class="full sendrow"><button class="send" type="submit">${esc(T.coachEnviar)}</button><span class="ferr" id="ferr" role="alert"></span></div>
    <div class="full done" id="done" hidden><p>${esc(T.coachEnviado)}</p><pre id="msg"></pre><div class="donebtns"><button type="button" class="btn" id="cpMsg">Copiar mensagem</button><a class="btn gold" href="${esc(T.coachDM)}" target="_blank" rel="noopener">${ig} Abrir DM</a></div></div>
   </form>
  </div>
 </div></section>`;
 const f=$("#coachForm");
 f.onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f));
  if(String(d._gotcha||"").trim()){f.innerHTML='<div class="full done"><p>Pedido enviado!</p></div>';return}delete d._gotcha;
  const falta=["nome","melhorar","contato"].filter(k=>!String(d[k]||"").trim());
  f.querySelectorAll("[required]").forEach(i=>i.classList.toggle("bad",falta.includes(i.name)));
  if(falta.length){$("#ferr").textContent="Preenche os campos com *";return}
  $("#ferr").textContent="";
  const FS=/^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test((window.CONFIG||{}).formspree||"")?CONFIG.formspree:"";
  if(FS&&!f.dataset.fallback){const bt=f.querySelector(".send");bt.disabled=true;bt.textContent="ENVIANDO…";
   fetch(FS,{method:"POST",headers:{"Accept":"application/json","Content-Type":"application/json"},body:JSON.stringify(d)}).then(r=>{if(!r.ok)throw 0;
    f.innerHTML='<div class="full done"><p>Pedido enviado! O iMaaasTeR vai te responder pelo contato que você deixou.</p></div>';gcEv("coach/pedido")})
   .catch(()=>{bt.disabled=false;bt.textContent=T.coachEnviar;f.dataset.fallback="1";f.requestSubmit()});return}
  const msg=`Fala, iMaaasTeR! Quero agendar um coach de Azir.\n\nNome: ${d.nome}\nNick: ${d.nick||"-"}\nElo: ${d.elo||"-"}\nRole: ${d.role}\nDisponibilidade: ${d.disp||"-"}\nO que quero melhorar: ${d.melhorar}\nContato: ${d.contato}`;
  $("#msg").textContent=msg;$("#done").hidden=false;$("#done").scrollIntoView({behavior:"smooth",block:"nearest"});
  $("#cpMsg").onclick=async()=>{try{await navigator.clipboard.writeText(msg);toast("Mensagem copiada")}catch(err){toast("Seleciona o texto e copia")}};
 };
}

function route(){const h=location.hash.slice(1);
 if(h==="coach"){renderCoach();return}
 if(h==="admin"){renderAdminPage();return}
 if(h.startsWith("vs-")){const id=Object.keys(CH).find(k=>k.toLowerCase()===h.slice(3));if(id){renderGuide(id);return}}
 renderSelect()}
document.addEventListener("click",e=>{if(e.target.closest("[data-dica]"))toast(T.escalaDica)});
window.addEventListener("hashchange",()=>{route();gcPage()});
/* celular: globo abre as redes, engrenagem abre som / ajuda / sobre */
$("#netPop").innerHTML=[...document.querySelectorAll(".rail>.soc")].map(a=>a.outerHTML).join("");
function fecharPops(exceto){document.querySelectorAll(".pop").forEach(p=>{if(p!==exceto){p.hidden=true;const b=document.querySelector(`[aria-controls="${p.id}"]`);if(b)b.setAttribute("aria-expanded","false")}})}
document.querySelectorAll(".rail .mob").forEach(b=>b.onclick=e=>{e.stopPropagation();const p=$("#"+b.getAttribute("aria-controls")),abrir=p.hidden;fecharPops(p);p.hidden=!abrir;b.setAttribute("aria-expanded",abrir);if(abrir)sfx("open")});
document.querySelectorAll("#cfgPop [data-alvo]").forEach(b=>b.onclick=()=>{fecharPops();$("#"+b.dataset.alvo).click()});
document.addEventListener("click",e=>{if(!e.target.closest(".pop"))fecharPops()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")fecharPops()});
document.querySelectorAll(".soc").forEach(a=>a.addEventListener("click",()=>gcEv("rede/"+a.getAttribute("aria-label"))));
route();
if(window.__PREVIEW){const pv=document.createElement("div");pv.className="pvbar";pv.innerHTML='Pré-visualização do painel · só no teu navegador <button type="button">Desligar</button>';pv.querySelector("button").onclick=()=>{try{localStorage.setItem("dc_admin_preview","0")}catch(e){}location.reload()};document.body.appendChild(pv)}
/* versão mais nova do jogo (Data Dragon). Bloqueado na prévia do Claude; funciona hospedado. */
fetch(DD.replace("cdn/","api/versions.json")).then(r=>r.json()).then(v=>{if(v&&v[0]&&v[0]!==IMGV){IMGV=v[0];mostrarPatch(v[0]);route()}}).catch(()=>{});
}
