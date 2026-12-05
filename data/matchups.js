/* MATCHUPS — conteúdo dos guias, separado do design.
   Cada guia: dif (1-5), lane ("a" Azir ganha, "p" equilibrado, "e" inimigo ganha), tldr (resumo),
   dicas (como jogar), evite (erros), jg (junglers que ajudam: [id, motivo]), sum, first (1ª compra), run, build (itens essenciais),
   situ (itens situacionais: [item, quando]), hab (ordem de habilidades, 18 letras), bootsNote e revisado (opcionais).
   Campeões sem guia usam GENERICO (dicas por classe). */
/* Setups base (nomes oficiais pt_BR) */
/* itens essenciais (a build de sempre, na ordem de compra) */
window.BUILD_PADRAO=["Dente de Nashor","Sapatos do Feiticeiro","Capuz da Morte de Rabadon","Cajado do Vazio"];
window.BUILD_ASSA=["Dente de Nashor","Sapatos do Feiticeiro","Ampulheta de Zhonya","Capuz da Morte de Rabadon"];
/* ordem de habilidades do nível 1 ao 18 (guias podem ter a própria em "hab") */
window.ORDEM_PADRAO="WQEWWRWQWQRQQEEREE".split("");
window.SEM_GUIA="aviso";   /* campeões sem guia: "aviso" (sem informações) ou "generico" (dicas por classe) */
window.INICIAL_PADRAO="Anel de Doran + 2 Poções de Vida";   /* build inicial dos campeões sem guia */
/* itens situacionais: [item, quando comprar] */
window.SITU_PADRAO=[["Ampulheta de Zhonya","Contra assassinos e dano físico em explosão."],["Véu da Banshee","Contra magos com controle ou engage de longe."],["Chama Sombria","Pra fechar luta contra inimigos frágeis."],["Morellonomicon","Contra campeões que se curam muito."],["Botas Galvanizadas de Aço","No lugar dos Sapatos se o time deles tiver muito dano físico."],["Passos de Mercúrio","No lugar dos Sapatos contra muito controle."]];
window.RUNA_CONQ={k:"Conquistador",pri:"Precisão",p:["Presença de Espírito","Lenda: Aceleração","Golpe de Misericórdia"],sec:"Feitiçaria",s:["Faixa de Fluxo de Mana","Transcendência"]};
window.RUNA_TANK={k:"Conquistador",pri:"Precisão",p:["Presença de Espírito","Lenda: Aceleração","Golpe de Misericórdia"],sec:"Determinação",s:["Osso Revestido","Revitalizar"]};
window.RUNA_TEMPO={k:"Ritmo Fatal",pri:"Precisão",p:["Presença de Espírito","Lenda: Aceleração","Dilacerar"],sec:"Feitiçaria",s:["Faixa de Fluxo de Mana","Transcendência"]};

window.MATCHUPS={
Zed:{oculto:true,dif:4,lane:"e",sum:"Flash + Barreira",first:"Anel de Doran + 2 Poções de Vida",run:RUNA_TANK,build:BUILD_ASSA,
 situ:[["Botas Galvanizadas de Aço","Se ele estiver muito à frente."],["Véu da Banshee","Se o time deles tiver mais engage mágico."],["Chama Sombria","Pra fechar luta contra o time frágil deles."]],
 tldr:"Zed quer te pegar sem soldado e sem E. Farma com W de longe, troca só quando a Sombra Viva estiver em recarga e guarda Zhonya e R pra ultimate dele.",
 dicas:["Quando ele gastar a W pra farmar ou fugir, tu tem uns 20s: anda pra frente e troca com 2 soldados.","Fica fora da linha do Q com a sombra. O shuriken duplo é quase todo o dano dele no early.","Depois do 6, deixa sempre um soldado atrás de ti pra dar E pra trás quando ele ultar.","Quando ele ultar, conta 1 segundo e dá R empurrando ele pra longe da sombra.","Com Zhonya pronta ele não te mata sozinho: fica perto do time e deixa ele forçar."],
 evite:["Dar E pra frente com a W dele disponível.","Gastar R pra tentar matar ele no nível 6.","Farmar sem visão no rio depois do 6."],
 jg:[["Vi","O R dela não pode ser cancelado e trava o Zed mesmo depois da sombra."],["JarvanIV","O Cataclismo prende ele: sem como voltar pra sombra, tu e o Jarvan matam."],["Sejuani","O atordoamento dela segura ele tempo de sobra pro teu combo."]]},
Syndra:{oculto:true,dif:3,lane:"p",sum:"Flash + Teleporte",first:"Anel de Doran + 2 Poções de Vida",run:RUNA_CONQ,build:BUILD_PADRAO,
 tldr:"Alcance contra alcance. Ganha quem acerta mais e controla a wave. Cuidado: a W dela pega teus soldados.",
 dicas:["Troca logo depois que ela usar o Q na wave ou errar a Esfera Negra.","Fica de lado em relação às esferas: o E empurra elas e atordoa.","Conta as esferas no chão antes de entrar no alcance do R dela.","Teu R empurra ela pra longe das esferas e quebra o combo.","Empurra primeiro: com 2 soldados tu limpa a wave mais rápido e decide os objetivos."],
 evite:["Deixar soldado parado perto das esferas: ela arremessa ele com a W.","Ficar na linha do E com esferas no chão.","Brigar no meio da wave dela depois do 6."],
 jg:[["Vi","Ela não tem dash: o R da Vi chega de longe e trava."],["Nocturne","O R dele cobre a distância e o medo segura ela no teu soldado."],["Zac","Ele pula por cima da wave e levanta a Syndra antes do E dela."]]},
Ahri:{oculto:true,dif:3,lane:"p",sum:"Flash + Teleporte",first:"Anel de Doran + 2 Poções de Vida",run:RUNA_CONQ,build:BUILD_PADRAO,
 tldr:"Tudo gira em torno do Encanto (12s). Se ela errar o E, tu ganha a troca. Desvia com o E pro soldado e nunca fica parado na linha dela.",
 dicas:["Fica atrás dos teus minions: o Encanto não atravessa minion.","Cutuca com W quando ela chegar perto pra pegar minion.","No nível 3, troca forte com 2 soldados se o E dela estiver em recarga.","O R dela tem 3 dashes: usa o teu R no último, não no primeiro.","Ela roda muito no 6. Pinga e empurra rápido pra acompanhar."],
 evite:["Ficar sem minion na frente com o Encanto pronto.","Dar E pra frente perseguindo os dashes dela.","Deixar ela rodar sem pingar."],
 jg:[["Vi","O R não pode ser cancelado: os dashes da Ahri não salvam ela."],["Sejuani","Atordoamento em área antes dela reagir com o R."],["JarvanIV","O Cataclismo prende a Ahri mesmo com dashes."]]},
Yasuo:{oculto:true,dif:3,lane:"p",sum:"Flash + Teleporte",first:"Anel de Doran + 2 Poções de Vida",run:RUNA_TEMPO,build:BUILD_PADRAO,
 tldr:"A Parede de Vento bloqueia teus ataques básicos, mas não os soldados. Mantém ele longe com soldados, deixa a wave pequena e desvia do Q3.",
 dicas:["Nível 1 e 2 ele ganha trocas curtas com o escudo da passiva: só farma com soldado.","Quando ele tiver o tornado carregado, sai da linha dos minions.","Wave pequena é Yasuo sem dash: congela perto da tua torre se tiver vantagem.","O R dele só funciona com alvo levantado. Desviou do Q3, ele fica sem ultimate.","Usa teu R pra cortar a entrada dele na luta, não no começo do engage."],
 evite:["Andar na linha do tornado.","Trocar no nível 1-2 sem soldado.","Gastar R antes dele se comprometer."],
 jg:[["JarvanIV","Engage que não é projétil: a Parede de Vento não bloqueia."],["Vi","Trava ele no lugar e já dá o knock-up que tu precisa."],["Maokai","Raiz de alvo único que a parede não segura."]]},
Fizz:{oculto:true,dif:4,lane:"e",sum:"Flash + Barreira",first:"Anel de Doran + 2 Poções de Vida",run:RUNA_TANK,build:BUILD_ASSA,
 tldr:"Lane de sobreviver. O Fizz ignora teus soldados com o E e dá all-in no 3 e no 6. Rush de Zhonya, Barreira e respeito total ao tubarão.",
 dicas:["Nível 1 e 2 tu ganha: cutuca com W enquanto ele farma corpo a corpo.","No nível 3 ele dá all-in com Q, W e E. Recua um pouco quando ele bater 3.","Só usa E ou R depois que ele gastar o Brincalhão.","O tubarão é lento: desvia andando de lado ou ativa Zhonya quando ele aparecer.","Mantém a wave perto da tua torre: longe dela ele te pega."],
 evite:["Gastar E ou R antes do Brincalhão dele.","Ficar na linha do tubarão.","Empurrar sem visão depois do 6."],
 jg:[["Vi","Espera ele usar o E e trava com o R: não tem como escapar."],["Maokai","Raiz de alvo único logo depois do Brincalhão."],["Sejuani","Atordoamento longo pra ele não fugir com o E."]]},
Sylas:{oculto:true,dif:4,lane:"e",sum:"Flash + Incendiar",first:"Anel de Doran + 2 Poções de Vida",run:RUNA_CONQ,build:BUILD_ASSA,
 situ:[["Morellonomicon","Cedo, se ele estiver curando muito com a W."],["Véu da Banshee","Pra bloquear o gancho do E dele."],["Cajado do Vazio","Se ele fizer resistência mágica."]],
 tldr:"O Sylas cura muito e rouba teu R. Troca quando o E dele estiver em recarga e não deixa ele chegar perto dos teus soldados.",
 dicas:["Troca quando ele usar o E pra chegar na wave: sem E ele não te alcança.","Fica longe dos minions dele: o Q explode no cruzamento das correntes.","Incendiar no all-in corta a cura da W.","Ele rouba o teu R: o paredão dele te empurra pro time dele. Guarda o teu R pra depois que ele gastar.","Se ele estiver curando muito, compra Morellonomicon cedo."],
 evite:["Usar R antes dele roubar.","Trocar com pouca vida: a W cura mais.","Ficar no meio dos minions dele."],
 jg:[["Maokai","Raiz de alvo único depois que ele gasta o E."],["JarvanIV","O Cataclismo prende ele longe da wave."],["Nocturne","Chega de longe e o medo impede o Sylas de curar em ti."]]},
Leblanc:{oculto:true,dif:4,lane:"e",sum:"Flash + Barreira",first:"Anel de Doran + 2 Poções de Vida",run:RUNA_TANK,build:BUILD_ASSA,
 tldr:"Burst forte no 2 e 3 e muita mobilidade. Joga em volta da Distorção: sem a W, a LeBlanc não tem saída. Resistência mágica e Zhonya cedo.",
 dicas:["Não dá o nível 2 primeiro pra ela: no 2 ela entra com W e Q.","Quando ela voltar pro ponto da W, coloca um soldado no círculo: ela volta tomando dano.","A corrente prende se tu ficar no alcance 1,5s: dá E pra quebrar.","O R dela repete a última habilidade: conta as duas W.","Barreira e Zhonya seguram o combo inteiro dela."],
 evite:["Deixar ela pegar o nível 2 primeiro.","Ficar parado na corrente.","Andar sozinho no rio depois do 6."],
 jg:[["Maokai","Raiz de alvo único depois que ela gasta a W."],["Vi","O R trava ela antes da volta da Distorção."],["Nocturne","Chega rápido e o medo segura ela na corrente do teu combo."]]},
Azir:{oculto:true,dif:3,lane:"p",sum:"Flash + Teleporte",first:"Anel de Doran + 2 Poções de Vida",run:RUNA_TEMPO,build:BUILD_PADRAO,
 tldr:"Espelho: ganha quem controla melhor os soldados e a wave. Os dois têm o mesmo alcance, então o detalhe está em quem gasta o E primeiro e em quem guarda o R pra última hora.",
 dicas:["Conta os soldados dele: com 2 no chão ele tem dano e rota de fuga; com 1, tu ganha a troca.","Ataca os soldados dele quando ficarem parados perto dos teus minions: ele perde DPS e o E.","Se ele gastar o E pra trocar, tu tem uns 14s pra entrar sem medo do Shurima Shuffle.","Quem empurra a wave primeiro decide o arauto e o dragão: limpa rápido e não deixa ele roamar.","Guarda o teu R pra responder o dele: o paredão dele te empurra, o teu desfaz a jogada."],
 evite:["Dar E pra frente com 2 soldados dele perto de ti.","Usar o R primeiro em lane.","Deixar soldado parado longe de ti quando ele tem o Shuffle pronto."],
 jg:[["JarvanIV","O Cataclismo prende o Azir antes do E de fuga."],["Vi","O R trava ele mesmo com o paredão pronto."],["Nocturne","Chega rápido quando ele gasta o E na troca."]]},
Katarina:{oculto:true,dif:2,lane:"a",sum:"Flash + Teleporte",first:"Anel de Doran + 2 Poções de Vida",run:RUNA_CONQ,build:BUILD_PADRAO,
 tldr:"Lane boa pra ti. Teus soldados batem nas adagas e na Katarina de longe, e teu R joga ela pra fora do Lótus da Morte. Empurra e roda.",
 dicas:["Cutuca toda vez que ela for pegar uma adaga: os soldados ficam em cima delas.","Empurra a wave pra ela farmar debaixo da torre.","O Lótus é canalizado: teu R joga ela pra longe e cancela.","Ela reseta com abates. Na luta, foca em não deixar ela pegar o primeiro.","Com vantagem, roda pro rio e pro dragão."],
 evite:["Gastar R em lane em vez de guardar pro Lótus.","Ficar perto das adagas no chão.","Deixar ela rodar livre."],
 jg:[["JarvanIV","O Cataclismo cancela o Lótus e prende ela."],["Sejuani","Atordoamento que interrompe a ultimate."],["LeeSin","O chute cancela o Lótus e joga ela no teu soldado."]]}
};

/* dicas genéricas por classe para inimigos sem guia */
window.GENERICO={
Assassin:{tldr:"Inimigo de explosão: o objetivo é sobreviver ao early e chegar em Zhonya.",tips:["Deixa um soldado atrás de ti pra E de fuga.","Barreira é um bom feitiço nesse tipo de lane.","Rush de Ampulheta de Zhonya depois do Dente de Nashor."],jg:[["Vi","Trava o assassino depois dele gastar a mobilidade."],["Maokai","Raiz de alvo único que não erra."],["Sejuani","Atordoamento longo pro teu combo."]]},
Mage:{tldr:"Duelo de alcance: ganha quem controlar a wave e desviar mais.",tips:["Cutuca com W fora do alcance das habilidades dele.","Empurra primeiro pra ter prioridade de rota.","Usa teu R pra separar ele do time em teamfight."],jg:[["JarvanIV","Engage forte contra mago sem fuga."],["Vi","Chega de longe e trava."],["Nocturne","Fecha a distância com o R."]]},
Fighter:{tldr:"Lutador corpo a corpo: mantém distância com soldados e não deixa ele colar.",tips:["Troca sempre que ele chegar perto da wave.","Teu R joga ele pra longe: guarda pra quando ele te alcançar.","Incendiar ajuda se ele tiver cura."],jg:[["Sejuani","Controle em área pra ele não colar em ti."],["Maokai","Raiz e empurrão pro teu soldado."],["JarvanIV","Prende ele longe do teu corpo."]]},
Marksman:{tldr:"Atirador no mid: troca de alcance, cuidado com o dano contínuo dele.",tips:["Soldados batem de mais longe que muitos atiradores no early.","Cuidado com os all-ins de nível 6.","Empurra e roda: atiradores sofrem sem prioridade."],jg:[["Vi","Atirador sem fuga não escapa do R."],["Nocturne","Chega de longe e assusta."],["JarvanIV","Prende e dá tempo pro teu combo."]]},
Tank:{tldr:"Lane tranquila: farma, escala e cuidado com o engage dele em roaming.",tips:["Empurra sempre e pinga quando ele sumir.","Cajado do Vazio cedo se ele fizer resistência mágica.","Ele vai querer rodar: acompanha com TP."],jg:[["JarvanIV","Prende o tanque pro teu dano contínuo."],["Sejuani","Controle longo pra tu bater de graça."],["Vi","Trava e segura ele no teu soldado."]]},
Support:{tldr:"Mago utilitário: lane de alcance com bastante controle.",tips:["Desvia das habilidades de controle e troca na recarga.","Cutuca com W de fora do alcance dele.","Empurra pra ter prioridade de objetivo."],jg:[["Vi","Chega de longe e trava."],["JarvanIV","Engage que pega alvo frágil."],["Nocturne","Fecha a distância com o R."]]}
};
window.DIF_GENERICA={Assassin:3,Mage:3,Fighter:3,Marksman:2,Tank:2,Support:2};
