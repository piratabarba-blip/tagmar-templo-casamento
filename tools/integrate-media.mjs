import {readdir, readFile, writeFile, mkdir, copyFile, access} from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = process.argv[2];
if (!source) throw new Error("Uso: node tools/integrate-media.mjs /pasta/das/midias");
const slots = JSON.parse(await readFile(path.join(root, "data/media-slots.json"), "utf8"));
const known = new Map(slots.map(s => [s.key, s]));
const roles = {portraits: {field: "portrait", extensions: [".webp", ".png", ".jpg", ".jpeg"]}, theatre: {field: "theatre", extensions: [".webm"]}, tokens: {field: "token", extensions: [".webm", ".webp", ".png"]}};
const existing = JSON.parse(await readFile(path.join(root, "data/media.json"), "utf8"));
const entries = new Map(existing.map(e => [e.key, e]));
const reserve = new Set(["guarda_arqueiro","guarda_espada"]);
const changes = [];
for (const [role, cfg] of Object.entries(roles)) {
  const dir = path.join(source, role);
  try { await access(dir); } catch { continue; }
  for (const file of await readdir(dir, {withFileTypes: true})) {
    if (!file.isFile()) throw new Error(`Apenas arquivos diretos são aceitos: ${role}/${file.name}`);
    const ext = path.extname(file.name).toLowerCase();
    const key = path.basename(file.name, path.extname(file.name));
    if ((!known.has(key) && !(role === "tokens" && reserve.has(key))) || !cfg.extensions.includes(ext)) throw new Error(`Nome ou formato não reconhecido: ${role}/${file.name}`);
    if (changes.some(c => c.key === key && c.field === cfg.field)) throw new Error(`Mais de uma mídia para ${role}/${key}`);
    const relative = `assets/${role}/${key}${ext}`;
    changes.push({key, field: cfg.field, source: path.join(dir, file.name), relative});
  }
}
// Validate every name before changing module sources. No world writes here.
for (const c of changes) {
  await mkdir(path.dirname(path.join(root, c.relative)), {recursive: true});
  await copyFile(c.source, path.join(root, c.relative));
  if (reserve.has(c.key)) continue;
  const entry = entries.get(c.key) ?? {key: c.key};
  entry[c.field] = `modules/tagmar-templo-casamento/${c.relative}`;
  entries.set(c.key, entry);
}
if (entries.has("orco_arqueiro") && !changes.some(c=>c.key==="orco_arqueiro_patio")) entries.set("orco_arqueiro_patio",{...entries.get("orco_arqueiro_patio"),key:"orco_arqueiro_patio",token:entries.get("orco_arqueiro").token});
for (const [key, entry] of entries) {
  const file = path.join(root, "data/src/actors", `${key}.json`);
  const actor = JSON.parse(await readFile(file, "utf8"));
  if (entry.portrait) actor.img = entry.portrait;
  if (entry.token) actor.prototypeToken.texture.src = entry.token;
  if (entry.theatre) {actor.flags.theatre ??= {}; actor.flags.theatre.baseinsert = entry.theatre;}
  await writeFile(file, JSON.stringify(actor, null, 2)+"\n");
}
const adventureDir = path.join(root, "data/src/adventure");
const adventureFile = (await readdir(adventureDir)).find(f => f.endsWith(".json"));
const adventure = JSON.parse(await readFile(path.join(adventureDir, adventureFile), "utf8"));
for (let i = 0; i < adventure.actors.length; i++) {
  const key = adventure.actors[i].flags["tagmar-templo-casamento"].key;
  adventure.actors[i] = JSON.parse(await readFile(path.join(root, "data/src/actors", `${key}.json`), "utf8"));
}
await writeFile(path.join(adventureDir, adventureFile), JSON.stringify(adventure, null, 2)+"\n");
await writeFile(path.join(root, "data/media.json"), JSON.stringify([...entries.values()], null, 2)+"\n");
console.log(`${changes.length} mídias integradas. Revise os arquivos e execute node tools/build.mjs antes de publicar.`);
