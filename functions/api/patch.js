/* Função do Cloudflare Pages: /api/patch?v=26.23
   Lê as notas da atualização oficiais da Riot (pt-BR), separa por seção (campeão, item, runa...)
   e devolve só o texto, pro site procurar o que afeta o Azir.
   O navegador não consegue ler o site da Riot direto (bloqueio de CORS), por isso passa por aqui.
   Resultado fica em cache por 6 horas. */
const BASE = "https://www.leagueoflegends.com/pt-br/news/game-updates/";

function urls(v) {
  const s = v.replace(".", "-");
  return [BASE + "league-of-legends-patch-" + s + "-notes/", BASE + "patch-" + s + "-notes/"];
}
function limpar(t) {
  return t.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&rArr;|&#8658;/g, "⇒")
    .replace(/\s+/g, " ").trim();
}
function secoes(html) {
  html = html.replace(/\\u003c/g, "<").replace(/\\u003e/g, ">").replace(/\\u0026/g, "&").replace(/\\"/g, '"').replace(/\\n/g, " ");
  const ini = html.search(/patch-notes-container|id="patch-/);
  if (ini > 0) html = html.slice(ini);
  html = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, "");
  const partes = html.split(/<h[23][^>]*>/i).slice(1);
  const out = [];
  for (const p of partes) {
    const fim = p.search(/<\/h[23]>/i);
    if (fim < 0) continue;
    const titulo = limpar(p.slice(0, fim));
    if (!titulo || titulo.length > 60) continue;
    const corpo = p.slice(fim).replace(/<h4[^>]*>/gi, "\n### ").replace(/<\/(li|p|h4|blockquote)>/gi, "\n").replace(/<li[^>]*>/gi, "\n• ");
    const linhas = corpo.split("\n").map(limpar).filter((l) => l && l !== "•" && l !== "###").slice(0, 40);
    if (linhas.length) out.push({ titulo, linhas });
  }
  return out;
}

export async function onRequestGet({ request }) {
  const v = (new URL(request.url).searchParams.get("v") || "").trim();
  if (!/^\d{2}\.\d{1,2}$/.test(v)) return Response.json({ erro: "versão inválida" }, { status: 400 });
  const cache = caches.default, chave = new Request("https://cache.decreto/patch/" + v);
  const salvo = await cache.match(chave);
  if (salvo) return salvo;
  for (const url of urls(v)) {
    const r = await fetch(url, { headers: { "user-agent": "Mozilla/5.0 (Decreto; guia de Azir)", "accept-language": "pt-BR" } });
    if (!r.ok) continue;
    const corpo = Response.json({ patch: v, url, secoes: secoes(await r.text()) }, { headers: { "cache-control": "public, max-age=21600" } });
    await cache.put(chave, corpo.clone());
    return corpo;
  }
  return Response.json({ patch: v, url: urls(v)[0], secoes: null, erro: "notas não encontradas" }, { status: 404 });
}
