export const MODULE_ID = "tagmar-templo-casamento";
const DEFAULT_IMAGES = new Set(["icons/svg/mystery-man.svg", "icons/svg/item-bag.svg", "icons/svg/hazard.svg"]);

function ownedPath(path) {
  return !path || DEFAULT_IMAGES.has(path) || path.startsWith(`modules/${MODULE_ID}/`);
}

/** Pure plan: never replace personalized media or change rules/resources. */
export function planMediaUpdates(actors, entries) {
  const byKey = new Map(entries.map(entry => [entry.key, entry]));
  const updates = [];
  for (const actor of actors) {
    const key = actor.flags?.[MODULE_ID]?.key;
    const entry = byKey.get(key);
    if (!entry) continue;
    const update = {_id: actor.id ?? actor._id};
    for (const [field, path, existing] of [
      ["img", entry.portrait, actor.img],
      ["prototypeToken.texture.src", entry.token, actor.prototypeToken?.texture?.src],
      ["flags.theatre.baseinsert", entry.theatre, actor.flags?.theatre?.baseinsert]
    ]) {
      if (path && ownedPath(path) && ownedPath(existing) && path !== existing) update[field] = path;
    }
    if (Object.keys(update).length > 1) updates.push(update);
  }
  return updates;
}

export async function relinkMedia() {
  if (!game.user.isGM) throw new Error("Somente o mestre pode associar mídias.");
  if (game.system.id !== "tagmar_rpg") throw new Error("Esta edição destina-se ao Tagmar XXX (tagmar_rpg).");
  const response = await fetch(`modules/${MODULE_ID}/data/media.json`, {cache: "no-store"});
  if (!response.ok) throw new Error(`Não foi possível ler as mídias (${response.status}).`);
  const entries = await response.json();
  const updates = planMediaUpdates(game.actors.contents, entries);
  if (updates.length) await Actor.updateDocuments(updates);
  ui.notifications.info(`${updates.length} ficha(s) com mídias associadas. Estatísticas e tokens colocados nas cenas foram preservados.`);
  return updates.length;
}

export async function confirmRelinkMedia() {
  if (!game.user.isGM) return ui.notifications.warn("Somente o mestre pode associar mídias.");
  const ok = await foundry.applications.api.DialogV2.confirm({
    window: {title: "O Templo e o Casamento · mídias"},
    content: "<p>Associar as mídias finais incluídas nesta versão do módulo às fichas importadas?</p><p>Somente ícones padrão e caminhos do próprio módulo serão substituídos. Mídias personalizadas, estatísticas e tokens já colocados nas cenas serão preservados.</p>",
    rejectClose: false,
    modal: true
  });
  if (ok) return relinkMedia();
}

if (globalThis.Hooks) Hooks.once("ready", () => {
  const module = game.modules.get(MODULE_ID);
  module.api = {confirmRelinkMedia, relinkMedia};
});
