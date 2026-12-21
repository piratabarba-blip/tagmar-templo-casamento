# Tagmar Zero · O Templo e o Casamento

**0.2.1 · Laboratório · Foundry 14 e Tagmar XXX (`tagmar_rpg`)**

## Instalação pelo manifesto

No Foundry 14, abra **Módulos → Instalar módulo**, cole o endereço abaixo no campo de manifesto e clique em **Instalar**.

`https://raw.githubusercontent.com/piratabarba-blip/tagmar-templo-casamento/v14/module.json`

Habilite o módulo no mundo do Laboratório e siga a partir do passo 2. Esta versão de teste contém spoilers para os jogadores.

## Instalação manual pelo ZIP da Release

1. Com o Foundry fechado, extraia o ZIP dentro de `Data/modules/tagmar-templo-casamento/`. Confira se `module.json` está diretamente nessa pasta. Para atualizar, guarde a versão anterior fora da pasta de módulos e trabalhe numa cópia do mundo.
2. Abra um mundo limpo, habilite o módulo e abra o compêndio **Comece aqui — importar aventura**. Importe a aventura inteira para manter os vínculos entre os atores, mapas, macros e diários.
3. Em **00 · Comece aqui**, abra a página da cena e teste com uma segunda sessão de jogador. Use os alfinetes para abrir o trecho correspondente da sequência. O grupo de aventureiros precisa ser colocado pelo mestre.
4. Na cópia de um mundo existente, exporte primeiro o que foi personalizado. Compare as cenas e os IDs antes de confirmar uma reimportação. A atualização do módulo por si só não reaplica as mudanças ao mundo.

Consulte `docs/LABORATORIO.md` para o roteiro de testes.

## Conteúdo atual

- 60 atores NPC: 13 blocos publicados e 47 principalmente narrativos. Dados ausentes não foram inventados.
- 27 retratos animados para Theatre, 27 imagens de ficha e 37 tokens em WebM transparente. 36 fichas vinculadas e dois guardas extras disponíveis para seleção manual.
- 10 cenas configuradas, com visão, barreiras, luzes, 73 posições de NPCs e 46 anotações. Três macros de controle manual para o templo.
- 24 itens visuais do tipo Pertence, **sem automação mecânica**; 36 Journals de imagens para revelar os itens e documentos gradualmente.
- 14 ilustrações narrativas, 9 Journals de preparação/índice e os dois novos Journals **Sequência dos acontecimentos** (23 páginas) e **Consulta rápida**. Os roteiros foram conferidos com o PDF atual; a revisão dos Journals completos por área ainda está pendente.
- Guia de auditoria do mestre e documentação do elenco recuperado em `docs`.
- Compêndio Adventure que reúne os documentos e pastas, além dos compêndios individuais para consulta.

Todos os documentos e compêndios começam privados para jogadores. O mestre revela apenas o material apropriado; não compartilhe o índice reservado de achados. As artes e caminhos são locais ao módulo e não dependem de links de arquivos privados. Não incluímos capas, perfil pessoal e posts de divulgação no pacote de jogo.

O templo usa o MAP24 integrado. O subsolo vertical MAP42 é uma proposta em teste, ainda sem aprovação final. Preservamos também o caminho do mapa horizontal anterior para mundos que já o utilizavam. Não mude somente o fundo de uma cena antiga, pois as coordenadas são diferentes.

## O que falta para a edição pronta

1. Conferir os Journals completos por área com o PDF atual e revisar a ordem de revelação das pistas.
2. Validar as cenas: escala, paredes pelo centro da alvenaria, vãos e portas do Foundry, iluminação e encontros.
3. Validar os WebM do elenco com as configurações do mundo. Veja `docs/ANIMACOES.md`.
4. Revisar os NPCs que entrarão em combate e os poderes ainda narrados, sem inventar dados canônicos.
5. Testar instalação e importação num mundo limpo do Tagmar XXX; o teste em execução no Foundry ainda **não foi realizado**.

As fichas recuperadas eram da referência `2.7.0-v14.1-rc.64`. O template atual consultado foi `2.7.0-v14.1-rc.81`; o ID do sistema e o tipo NPC são os mesmos. A comparação estática não substitui abrir e rolar os perfis no mundo.

O nome da cidade inicial permanece por decidir. Licanor é o fantasma; o zumbi da ilha é o filho sem nome do Barão. O forte fica numa montanha conectada por ponte. Somente Tagmar Zero nas novas peças.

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

Créditos e licença em [LICENSE.md](LICENSE.md).

O templo usa o mapa integrado escolhido pelo mestre (MAP24, mesmos pixels de MAP02), incluindo o acesso dos leões. Os recortes MAP16–20 ficam no acervo de referência, sem cenas duplicadas. A base ainda requer revisão visual e validação em jogo.
