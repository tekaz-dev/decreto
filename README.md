# Decreto · Guia de Matchups do Azir

Guia de matchups de **League of Legends** para quem joga de **Azir no meio** (solo/duo), feito em homenagem ao streamer iMaaasTeR.

> **Projeto de fã, não oficial**, feito com a autorização do iMaaasTeR. Desenvolvido como projeto de portfólio, sem fins lucrativos.

O visual imita a tela de seleção de campeões do cliente do LoL, com a estética de Shurima. Você escolhe o adversário e o guia mostra como jogar a partida: resumo da matchup, build, runas e recargas do inimigo.

![Página inicial](docs/inicio.webp)

| Celular | Painel /admin |
| --- | --- |
| <img src="docs/celular.webp" width="260" alt="Versão para celular"> | <img src="docs/admin.webp" width="560" alt="Painel de edição dos guias"> |

## Funcionalidades

- **Seleção de campeões** no estilo do cliente do LoL: filtros por classe, ordem A→Z / Z→A, ordem por dificuldade, busca e campeões fixados.
- **Guia por confronto**, com quatro abas:
  - **Matchup:** resumo, como jogar, o que evitar e junglers que ajudam;
  - **Build:** itens essenciais, itens situacionais e ordem de habilidades;
  - **Runas:** página no estilo do cliente do LoL;
  - **Cooldowns:** recargas das habilidades do inimigo e cronômetro dos feitiços de invocador.
- **Sem informação genérica:** campeões sem guia revisado mostram um aviso de "guia ainda não disponível", em vez de dicas genéricas que poderiam ser usadas como referência nas partidas. No painel dá para escolher, por campeão, entre rascunho, revisado ou sem informações.
- **Botão do patch:** mostra a atualização atual e, ao clicar, verifica nas notas oficiais da Riot o que mudou para o Azir e para os itens, runas e feitiços que ele usa (precisa do Cloudflare Pages).
- **Ícones sempre atualizados:** itens, runas e feitiços vêm do Data Dragon no patch mais recente, em português.
- **Sons originais do cliente**, com controle de volume e opção de silenciar.
- **Página para agendar coach**, com envio pelo Formspree ou mensagem pronta para a DM.
- **Painel /admin** para editar os guias sem mexer no código. Ele gera os arquivos novos para subir no repositório.
- Layout responsivo para celular e computador.

## Tecnologias

- HTML, CSS e JavaScript puro, sem framework e sem etapa de build.
- Web Audio API para os sons.
- `localStorage` para favoritos, volume e rascunhos do painel.
- [Data Dragon](https://developer.riotgames.com/docs/lol#data-dragon) para os dados dos campeões, itens, runas e feitiços.
- Cloudflare Pages Functions para ler as notas da atualização da Riot.
- [Formspree](https://formspree.io) para os pedidos de coach e [GoatCounter](https://www.goatcounter.com) para as estatísticas de acesso, ambos opcionais.

## Estrutura

```
index.html              página principal (estrutura e estilos)
app.js                  lógica do site
preview.js              pré-visualização dos rascunhos do /admin
textos.js               todos os textos da interface
config.js               Formspree e GoatCounter (opcional)
sons.js                 sons do cliente
catalogo.js             itens, runas e feitiços oficiais (Data Dragon, patch mais recente)
functions/api/patch.js  função do Cloudflare que lê as notas da atualização da Riot
admin.js                painel /admin
admin/index.html        atalho para /admin
data/campeoes.js        lista de campeões e recargas
data/matchups.js        guias de cada confronto e configurações padrão
assets/                 imagens, ícones e sons
docs/                   prints usados neste README
_headers                cabeçalhos de segurança (Cloudflare Pages)
```

## Rodando localmente

Como o site usa `fetch`, abra com um servidor local em vez de clicar duas vezes no arquivo:

```bash
python -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## Editando os guias

1. Abra `/admin` (ou `#admin`).
2. Edite os guias. Itens, runas e feitiços são escolhidos numa lista com ícones do patch atual, então não dá para colocar algo que não existe no jogo. As mudanças ficam salvas só no seu navegador, como rascunho.
3. Em cada guia, escolha a **situação**:
   - **Rascunho:** o guia aparece com um aviso de que ainda não foi revisado;
   - **Revisado:** o guia aparece normalmente;
   - **Sem informações:** o guia fica escondido e o site mostra o aviso de "guia ainda não disponível".
4. Na aba **Builds padrão**, escolha o que aparece para campeões **sem guia**: o aviso de sem informações (recomendado) ou dicas genéricas por classe.
5. Marque **Pré-visualizar no site** para conferir as mudanças antes de publicar.
6. Na aba **Publicar**, baixe `data/matchups.js` e `config.js`.
7. Substitua os arquivos no repositório e faça o commit.

O painel não tem acesso ao site publicado. Quem abrir o `/admin` só altera o próprio navegador.

> Ao subir uma nova versão, envie sempre juntos `index.html`, `admin.js` e `data/matchups.js`.

## Publicação

O código fica no GitHub e o site é publicado pelo **Cloudflare Pages** (gratuito), que aplica os cabeçalhos de segurança do arquivo `_headers`.

1. Suba o projeto para um repositório no GitHub.
2. No painel da Cloudflare, vá em **Workers & Pages → Create → Pages → Connect to Git** e escolha o repositório.
3. Deixe o comando de build vazio e a pasta de saída como `/`.
4. O site fica disponível em `https://<projeto>.pages.dev`, e cada commit na `main` publica uma nova versão.

Também funciona no GitHub Pages (**Settings → Pages**, branch `main`, pasta `/ (root)`), mas lá o arquivo `_headers` e o botão do patch não funcionam.

## Segurança

- Política de segurança de conteúdo (CSP) limitando de onde o site pode carregar scripts, imagens e dados. Todo o JavaScript fica em arquivos `.js`, sem scripts nem eventos inline, então a CSP não precisa de `'unsafe-inline'` para scripts.
- Cabeçalhos de segurança no Cloudflare: HTTPS obrigatório, bloqueio de molduras (o site não pode ser embutido em outra página) e permissões de câmera, microfone e localização desligadas.
- Sem login, sem banco de dados e sem servidor para invadir: o site é só um conjunto de arquivos estáticos.
- Nenhuma senha ou chave secreta no código.
- Easter eggs pesados só baixam quando a pessoa interage com o logo, economizando dados no celular.
- Campo escondido no formulário de coach para barrar envios de robôs.
- O painel `/admin` fica fora dos buscadores (`noindex` e `robots.txt`).

## Créditos

- Ideia e design inspirados no [Courtesy](https://courtesy.com.br), guia de Yasuo de Lucas Pontual.
- Feito em homenagem ao [iMaaasTeR](https://www.twitch.tv/imaaaster), com a autorização dele para usar o nome.
- Desenvolvido por **Tekaz** (Davi Enrique).

## Aviso legal

Projeto de fã, não oficial, feito com a autorização do iMaaasTeR.

Decreto não é endossado pela Riot Games e não reflete as opiniões ou visões da Riot Games nem de ninguém oficialmente envolvido na produção ou no gerenciamento de League of Legends. Riot Games e todas as propriedades associadas são marcas comerciais ou marcas registradas da Riot Games, Inc.

As imagens, os sons e os dados do jogo pertencem à Riot Games e são usados conforme a política de conteúdo de fãs da Riot (Legal Jibber Jabber).
