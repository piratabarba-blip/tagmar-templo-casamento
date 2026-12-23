# Tagmar Zero · O Templo e o Casamento

Uma festa na **Taberna O Barril de Cedro** põe os aventureiros no caminho de uma escolta. A missão parece simples até a tempestade fechar a estrada. Do outro lado da ponte fica o Forte Águas Profundas. E o casamento é só a primeira parte da viagem.

<p align="center">
  <a href="docs/galeria/taberna.webp"><img src="docs/galeria/taberna.webp" width="49%" alt="Um brinde à luz da lareira na Taberna O Barril de Cedro"></a>
  <a href="docs/galeria/tempestade.webp"><img src="docs/galeria/tempestade.webp" width="49%" alt="Um relâmpago ilumina a estrada entre os pinheiros"></a>
  <br>
  <a href="docs/galeria/forte.webp"><img src="docs/galeria/forte.webp" width="49%" alt="A ponte do Forte Águas Profundas sobre o desfiladeiro"></a>
  <a href="docs/galeria/templo.webp"><img src="docs/galeria/templo.webp" width="49%" alt="A cúpula do Templo de Todos os Deuses entre as montanhas"></a>
  <br>
  <em>Do Barril de Cedro ao vale dos deuses · Quatro vistas do mundo em revisão. Clique para ampliar.</em>
</p>

Esta adaptação para **Foundry VTT 14** reúne duas aventuras do Projeto Tagmar. Em **O Casamento**, o grupo negocia, escolhe rotas e enfrenta os imprevistos da viagem. Em **O Templo de Todos os Deuses**, explorar o cenário, comparar pistas e interpretar símbolos importa tanto quanto saber lutar.

**[Baixar o módulo 0.2.1](https://github.com/piratabarba-blip/tagmar-templo-casamento/releases/download/tagmar-templo-casamento-v0.2.1/tagmar-templo-casamento.zip)** · [Arquivos e soma de verificação](https://github.com/piratabarba-blip/tagmar-templo-casamento/releases/tag/tagmar-templo-casamento-v0.2.1) · [Sistema Tagmar](https://github.com/piratabarba-blip/tagmar3_rpg-master/tree/v14) · [Créditos e licença](LICENSE.md)

> **Qual versão estou baixando?** O manifesto e o ZIP acima instalam o módulo **Laboratório 0.2.1**, uma prévia para testes. O mundo com 30 cenas ainda está em revisão. A tabela mostra o que você encontra em cada edição.

| Recurso | Módulo 0.2.1 disponível | Mundo em revisão |
| --- | --- | --- |
| Cenas | 10 mapas de jogo | 10 mapas e 20 vistas narrativas |
| Elenco no mapa | 73 posições de PNJs | 75 tokens posicionados, incluindo o burro de carga |
| Condução da aventura | Diários de sequência e consulta rápida | Roteiro interativo com escolhas, anotações e atalhos |
| Material visual | 14 ilustrações narrativas e 36 diários de imagens | Vistas na lista de cenas, retratos e páginas só com imagens |
| Templo | Três macros de controle manual | Painel de enigmas com tentativas privadas e controle da câmara |
| Som e efeitos | A trilha da nova edição fica fora deste ZIP | Música por cena, canção do bardo e efeitos acionados pelo mestre |

## Para quem vai jogar

Você só precisa da ficha combinada com o mestre e do acesso à mesa. Quem hospeda a partida instala o módulo. Durante a jornada, guarde os documentos que o mestre revelar, compare os detalhes das imagens e discuta as escolhas de caminho com o grupo.

**Se você é jogador, pode parar por aqui.** A partir deste ponto há locais, encontros e recursos de preparação para o mestre. As soluções dos enigmas ficam fora deste README.

## Como instalar o módulo 0.2.1

Use o Foundry VTT 14 com o sistema **Tagmar XXX** (`tagmar_rpg`). Faça a primeira importação em um mundo de teste.

1. Na configuração do Foundry, abra **Módulos → Instalar módulo**.
2. Cole o endereço abaixo no campo de manifesto e clique em **Instalar**.

```text
https://raw.githubusercontent.com/piratabarba-blip/tagmar-templo-casamento/v14/module.json
```

3. Abra o mundo de teste, entre como mestre e habilite **O Templo e o Casamento** em **Gerenciar módulos**.
4. Nos compêndios, abra **Comece aqui — importar aventura**. Importe a aventura inteira para preservar os vínculos entre cenas, atores, diários, itens e macros.
5. Abra o diário **00 · Comece aqui**. Coloque os aventureiros do grupo no mapa da taberna e confira a visão com uma segunda sessão de jogador.

<details>
<summary>Instalação manual pelo ZIP e atualização de um mundo personalizado</summary>

Com o Foundry fechado, extraia o ZIP em `Data/modules/tagmar-templo-casamento/`. Confira se o arquivo `module.json` está diretamente nessa pasta. Continue no passo 3.

Antes de atualizar, salve uma cópia do mundo e guarde a versão anterior fora da pasta de módulos. Atualizar o módulo mantém os documentos já importados. Antes de reimportar, compare os IDs e as suas alterações em fichas, luzes, portas e posições de tokens.

</details>

## O que vem no módulo

| Material | Como usar na mesa |
| --- | --- |
| **60 atores** | Consulte os 13 blocos publicados e use os outros 47 perfis, principalmente narrativos, para interpretar os encontros. Algumas fichas exigem decisões do mestre antes do combate. |
| **37 tokens animados** | WebM com transparência. Há 36 fichas vinculadas e duas opções extras de guarda para seleção manual. |
| **27 retratos animados e 27 imagens de ficha** | Apresente os interlocutores com Theatre ou use a imagem da ficha. Veja [Animações](docs/ANIMACOES.md). |
| **10 mapas e 46 anotações** | Use os alfinetes para abrir o trecho ligado ao local. Os mapas têm iluminação, barreiras, visão e posições de encontro. |
| **24 itens do tipo Pertence** | Mostre os objetos à medida que forem encontrados. Os itens visuais não aplicam efeitos mecânicos automaticamente. |
| **61 diários** | 36 de imagens, 14 ilustrações narrativas, 9 de preparação e índice, mais **Sequência dos acontecimentos** e **Consulta rápida**. |
| **Compêndios** | Importe tudo pelo compêndio de aventura ou consulte separadamente atores, cenas, diários e itens. |

Os documentos e compêndios começam privados. Antes da sessão, abra **Sequência dos acontecimentos** para ler as 23 páginas do roteiro. Durante a partida, mantenha **Consulta rápida** à mão. Revele só o material da descoberta atual e mantenha o índice de achados reservado.

## Os dez mapas da jornada

A numeração ajuda a localizar os mapas. O grupo escolhe a rota e pode voltar a lugares já explorados.

| Mapa | Uso na aventura |
| --- | --- |
| 01 · Taberna O Barril de Cedro | Apresente os convidados, conduza as conversas e organize a saída. |
| 02 · Estrada e abrigo da tempestade | Dê ao grupo a oportunidade de avaliar o tempo e procurar proteção. |
| 03 · Estrada na floresta | Mostre os sinais na estrada e deixe os personagens investigarem antes de avançar. |
| 04 · Trilha e covil da aranha | Prepare a exploração fora da estrada e o encontro na trilha. |
| 05 · Acampamento na clareira | Organize o descanso, a vigília e a posição da comitiva. |
| 06 · Forte com ponte | Conduza a aproximação, a travessia da ponte e a entrada no piso principal. |
| 07 · Andar superior do forte | Acompanhe quem sobe pelas escadas e explore o salão. |
| 08 · Subsolo do forte | Controle o acesso à forja e às celas. |
| 09 · Templo conectado | Explore o pátio, a biblioteca, os aposentos e o santuário em um mapa integrado. |
| 10 · Caverna do confronto | Conduza o encontro final e as consequências das decisões do grupo. |

## Prévia do mundo com 30 cenas

> Estes recursos pertencem à montagem em revisão. A instalação do módulo 0.2.1 não adiciona o painel nem a trilha descritos abaixo.

### Roteiro do mestre

O painel abre para o mestre ao entrar. Para reabrir, use **Alt + R** com o mapa em foco ou clique em **Roteiro do mestre** na aba **Diários**.

- **Sequência e decisões** — marque as escolhas do grupo, registre observações e conclua etapas. O roteiro guarda o progresso em uma página privada para a próxima sessão.
- **Cenas** — use **Ver só como mestre** para preparar a próxima imagem sem trocar a música do grupo. Use **Ativar para o grupo** quando quiser mudar a cena de todos.
- **PNJs** — consulte retratos e sugestões de interpretação para 13 personagens. O botão de apresentação mostra apenas o retrato.
- **Viagem** — acompanhe a rota no rascunho de Jarede e registre dias e provisões.
- **Enigmas** — envie as imagens aos jogadores e receba tentativas em particular. O mestre também pode inserir uma tentativa presencial e decidir como aplicar as consequências.

### Vinte vistas para narrar sem abrir o mapa de batalha

| Momento | Imagens disponíveis |
| --- | --- |
| Partida e estrada | Celebração na taberna, escolta, abrigo na tempestade e passagem da montanha |
| Forte e casamento | Forte ao longe, forja e celas, reunião no forte, casamento e partida de Príamo |
| Chegada ao templo | Escada na encosta, leões e cúpula, vista diante dos portões |
| Exploração | Biblioteca, porta de mármore, sala de orações e arca de pedra |
| Trechos finais | Ilha subterrânea opcional, saída da mina, encontro na gruta e confronto |

Mostre **O forte ao longe** antes de abrir o mapa 06. Assim o grupo vê a ponte e o relevo sem conhecer a disposição dos cômodos. Na chegada ao templo, faça o mesmo com **Os leões e a cúpula**. Reserve as imagens de consequências para depois das decisões correspondentes.

### Recursos de mesa

- **Cenários** — 207 luzes, 46 anotações e 16 regiões na montagem revisada. Há portas animadas com som, iluminação de chamas, passagens entre pavimentos e uma macro para aplicar a animação de tocha às luzes selecionadas.
- **Pistas** — mapas, documentos em caligrafia, relevos e quinze chaves douradas com símbolos divinos. As páginas só com imagem permitem apresentar uma pista sem abrir o texto do mestre.
- **Som** — a celebração começa com a canção *No Barril de Cedro*. Ao entrar no mapa da taberna, a música passa ao instrumental. O casamento retoma o tema com violoncelo e cordas dedilhadas.
- **Trilha e acontecimentos** — arraste a janela pelo título e acione combate, vitória, tempestade, marcha dos orcos, sinos, teia, névoa ou fornalha. **Encerrar efeitos** mantém a música. **Retomar cena** restaura a trilha do mapa ativo.
- **Magias e visões** — escolha o conjurador e marque um alvo visível. Os efeitos de magia podem reagir às mensagens públicas do sistema ou ser acionados manualmente. Uma visão particular pode ser enviada a um único participante. Os efeitos visuais não rolam testes, não gastam recursos e não aplicam dano.
- **Mecanismo do templo** — com o mapa 09 ativo, o mestre controla a saída e a iluminação da câmara. Para reabrir a passagem, use **Abrir saída e encerrar**. Encerrar apenas a animação mantém a porta no estado atual.

### Módulos opcionais para a montagem em revisão

O roteiro pode ser usado sem estes complementos. Instale apenas os que combinam com a mesa e confira as dependências e a compatibilidade no Foundry.

| Complemento | Para que serve |
| --- | --- |
| Sequencer e JB2A Free | Sequências visuais e biblioteca gratuita de animações |
| Token Magic FX e libWrapper | Efeitos sobre os tokens e biblioteca de suporte |
| Monk’s Active Tile Triggers | Gatilhos de eventos no cenário |
| Dice So Nice! | Dados em 3D |
| Tagmar · Grande Calendário | Datas e passagem do tempo |
| Tagmar · Viagens e Expedições | Organização dos trajetos |
| Tagmar · Gerador de Personagens | Preparação de personagens, PNJs e criaturas |

## Estado dos testes e créditos

A prévia 0.2.1 continua em laboratório. Consulte o [roteiro de testes](docs/LABORATORIO.md), o [teste da taberna](docs/TESTE-TABERNA.md) e o [guia de auditoria do mestre](docs/Guia_Mestre_Auditoria.pdf) para conferir a importação, a visibilidade dos jogadores e os vínculos. A montagem de 30 cenas passou por conferências locais no Foundry 14.370. A distribuição dessa montagem depende da revisão das mídias, dos vínculos externos e de testes de instalação em um mundo limpo.

**Obra original** — *O Templo e o Casamento*, revisão 2, Projeto Tagmar. [PDF da aventura para o mestre](https://tagmar.com.br/downloads/Tagmar%20-%20Aventura%20Pronta%20-%20O%20Templo%20e%20O%20Casamento.pdf)

- **O Templo de Todos os Deuses** — Alan Emmanuel Oliveira dos Santos, Marcelo Rodrigues e Thiago Rodrigues do Nascimento.
- **O Casamento** — Marcelo Rodrigues, Ygor Moraes Esteves da Silva, Julio Augusto Cezar Junior e Leonardo Nahoum Pache de Faria.
- **Adaptação independente para Foundry VTT** — Vinícius Fernandez (Pirata) / Tagmar Zero.

Consulte a [licença da adaptação e os créditos das mídias](LICENSE.md). O material de preparação inclui spoilers.

<details>
<summary>Notas técnicas do módulo 0.2.1 para quem mantém o projeto</summary>

O templo usa o MAP24 integrado, incluindo o acesso dos leões. O subsolo vertical MAP42 continua em teste. Mantivemos o caminho do mapa horizontal anterior para mundos existentes. As coordenadas diferem entre as versões, por isso trocar apenas o fundo pode desalinhar paredes e tokens.

As fichas recuperadas usavam a referência `2.7.0-v14.1-rc.64`. O modelo consultado foi `2.7.0-v14.1-rc.81`. Confira as fichas e rolagens ao trocar de versão do sistema.

## Compilar e validar

```sh
npm ci --prefix tools
node tools/build.mjs
node --test tests/module.test.mjs
```

O build usa a CLI oficial do Foundry para gerar os packs LevelDB a partir de `data/src` e verifica sua leitura de volta. Sem executar uma instalação do Foundry.

Para atualizar as mídias depois: `node tools/integrate-media.mjs /pasta/das/midias` e então recompile. O CSV `docs/Elenco_V2.csv` lista as mídias do elenco. Não há caminhos de animações inexistentes aplicados às fichas. A macro de mídias preserva retratos e tokens personalizados e não altera estatísticas nem tokens colocados em cena.

## Referências de implementação

- [Documentação de módulos](https://foundryvtt.com/article/module-development/)
- [AdventureData no Foundry 14](https://foundryvtt.com/api/v14/interfaces/foundry.documents.types.AdventureData.html)
- [SceneData e níveis nativos](https://foundryvtt.com/api/v14/interfaces/foundry.documents.types.SceneData.html)
- [CLI oficial](https://github.com/foundryvtt/foundryvtt-cli)
- [Tagmar XXX](https://github.com/piratabarba-blip/tagmar3_rpg-master/tree/v14)
- [Theatre — configuração de retratos](https://github.com/League-of-Foundry-Developers/fvtt-module-theatre/blob/master/src/scripts/TheatreActorConfig.js)

</details>
