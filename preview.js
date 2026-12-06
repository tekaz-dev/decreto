/* Pré-visualização do /admin: aplica os rascunhos SÓ neste navegador. */
/* pré-visualização do /admin: aplica os rascunhos SÓ neste navegador */
window.CONFIG=window.CONFIG||{formspree:"",goatcounter:""};
const _cp=o=>JSON.parse(JSON.stringify(o));
window.__ORIGINAIS={m:_cp(window.MATCHUPS),t:_cp(window.TEXTOS),c:_cp(window.CONFIG),p:_cp({BUILD_PADRAO:window.BUILD_PADRAO,BUILD_ASSA:window.BUILD_ASSA,RUNA_CONQ:window.RUNA_CONQ,RUNA_TANK:window.RUNA_TANK,RUNA_TEMPO:window.RUNA_TEMPO,SITU_PADRAO:window.SITU_PADRAO,ORDEM_PADRAO:window.ORDEM_PADRAO,INICIAL_PADRAO:window.INICIAL_PADRAO,SEM_GUIA:window.SEM_GUIA})};
try{if(localStorage.getItem("dc_admin_preview")==="1"){const m=localStorage.getItem("dc_admin_m2"),c=localStorage.getItem("dc_admin_c");if(m)window.MATCHUPS=JSON.parse(m);const pp=localStorage.getItem("dc_admin_p");if(pp)Object.assign(window,JSON.parse(pp));if(c)window.CONFIG=JSON.parse(c);window.__PREVIEW=true}}catch(e){}
