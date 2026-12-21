import {compilePack, extractPack} from "@foundryvtt/foundryvtt-cli";
import {mkdtemp, readdir, readFile, rm, writeFile, mkdir} from "node:fs/promises";
import {tmpdir} from "node:os";
import path from "node:path";
import {fileURLToPath} from "node:url";
import assert from "node:assert/strict";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const manifest = JSON.parse(await readFile(path.join(root, "module.json"), "utf8"));
const collections = {actors: "actors", scenes: "scenes", journals: "journal", items: "items", adventure: "adventures"};
const children = {actors: ["items", "effects"], items: ["effects"], journal: ["pages", "categories"], scenes: ["drawings", "tokens", "levels", "lights", "notes", "regions", "sounds", "templates", "tiles", "walls"], tokens: ["delta"], delta: ["items", "effects"], regions: ["behaviors"]};
function setKeys(doc, collection, prefix = "", idPrefix = "") {
  const sublevel = prefix ? `${prefix}.${collection}` : collection;
  const id = idPrefix ? `${idPrefix}.${doc._id}` : doc._id;
  doc._key = `!${sublevel}!${id}`;
  for (const child of children[collection] ?? []) {
    // The official CLI reconstructs missing embedded array collections as [].
    const value = doc[child] ?? (child === "delta" ? undefined : (doc[child] = []));
    for (const embedded of Array.isArray(value) ? value : value ? [value] : []) setKeys(embedded, child, sublevel, id);
  }
}
const report = [];
function withoutKeys(value) {
  if (Array.isArray(value)) return value.map(withoutKeys);
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).filter(([key]) => key !== "_key").map(([key, v]) => [key, withoutKeys(v)]));
  return value;
}
const temp = await mkdtemp(path.join(tmpdir(), "templo-pack-"));
try {
  for (const pack of manifest.packs) {
    const source = path.join(root, "data/src", pack.name);
    const files = (await readdir(source)).filter(p => p.endsWith(".json"));
    const staged = path.join(temp, "source", pack.name);
    await mkdir(staged, {recursive: true});
    const expected = new Map();
    for (const file of files) {
      const doc = JSON.parse(await readFile(path.join(source, file), "utf8"));
      // Compendium folders are different documents from world folders in the Adventure.
      if (pack.name !== "adventure") doc.folder = null;
      setKeys(doc, collections[pack.name]);
      expected.set(doc._id, structuredClone(doc));
      await writeFile(path.join(staged, file), JSON.stringify(doc));
    }
    const target = path.join(root, pack.path);
    await rm(target, {recursive: true, force: true});
    await compilePack(staged, target);
    const roundtrip = path.join(temp, "readback", pack.name);
    await extractPack(target, roundtrip, {omitVolatile: false, expandAdventures: false});
    const extracted = (await readdir(roundtrip)).filter(p => p.endsWith(".json"));
    assert.equal(extracted.length, expected.size, `Documentos perdidos no pack ${pack.name}`);
    for (const file of extracted) {
      const actual = JSON.parse(await readFile(path.join(roundtrip, file), "utf8"));
      const wanted = expected.get(actual._id);
      assert.ok(wanted, `ID desconhecido em ${pack.name}: ${actual._id}`);
      assert.deepEqual(withoutKeys(actual), withoutKeys(wanted), `Dados alterados no roundtrip de ${pack.name}/${actual._id}`);
      for (const field of ["actors", "items", "journal", "scenes", "folders", "pages", "levels"]) {
        if (Array.isArray(wanted[field])) assert.equal(actual[field]?.length, wanted[field].length, `${field} perdeu dados`);
      }
    }
    report.push({pack: pack.name, documents: expected.size, roundtrip: true});
    console.log(`${pack.name}: ${expected.size} documentos compilados e relidos`);
  }
  await writeFile(path.join(root, "data/build-report.json"), JSON.stringify({tool: "@foundryvtt/foundryvtt-cli 3.0.5", liveFoundryTest: false, packs: report}, null, 2)+"\n");
} finally {
  await rm(temp, {recursive: true, force: true});
}
