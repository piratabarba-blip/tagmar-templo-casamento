import test from "node:test";
import assert from "node:assert/strict";
import {readFile, readdir, access} from "node:fs/promises";
import {createHash} from "node:crypto";
import {fileURLToPath} from "node:url";
import path from "node:path";
import {MODULE_ID, planMediaUpdates} from "../scripts/media.mjs";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = async p => JSON.parse(await readFile(path.join(root, p), "utf8"));
const adFile = (await readdir(path.join(root, "data/src/adventure")))[0];
const adventure = await read(`data/src/adventure/${adFile}`);

test("Adventure preserves recovered content and gives players no blanket access", () => {
  assert.equal(adventure.actors.length, 60);
  assert.equal(adventure.scenes.length, 10);
  assert.ok(!adventure.scenes.some(s => s.flags[MODULE_ID].key === "leoes"));
  assert.equal(adventure.scenes.find(s => s.flags[MODULE_ID].key === "templo").flags[MODULE_ID].selectedAuditID, "MAP24");
  assert.equal(adventure.items.length, 24);
  assert.equal(adventure.journal.length, 61);
  const detailed = adventure.journal.find(j => j.flags[MODULE_ID].key === "sequencia-completa");
  const quick = adventure.journal.find(j => j.flags[MODULE_ID].key === "consulta-rapida");
  assert.equal(detailed.pages.length, 23);
  assert.equal(quick.pages.length, 1);
  const subsolo = adventure.scenes.find(s => s.flags[MODULE_ID].key === "subsolo");
  assert.equal(subsolo.flags[MODULE_ID].mapChoicePending, true);
  assert.equal(subsolo.flags[MODULE_ID].artSelectionStatus, "candidata_em_teste");
  assert.match(subsolo.levels[0].background.src, /subsolo-vertical\.png$/);
  const all = [...adventure.actors, ...adventure.scenes, ...adventure.items, ...adventure.journal, ...adventure.macros, ...adventure.folders];
  assert.equal(new Set(all.map(d => d._id)).size, all.length);
  const folders = new Set(adventure.folders.map(f => f._id));
  for (const d of all) {
    assert.match(d._id, /^[A-Za-z0-9]{16}$/);
    assert.equal(d.ownership.default, 0);
    if (d.folder) assert.ok(folders.has(d.folder));
  }
  assert.ok(adventure.actors.every(a => a.type === "NPC"));
  assert.equal(adventure.actors.filter(a => a.flags["templo-casamento"].status === "bloco_publicado").length, 13);
  for (const s of adventure.scenes) {
    assert.equal(s.active, false); assert.equal(s.navigation, false);
    assert.equal(s.flags[MODULE_ID].scaleValidated, false);
    assert.equal(s.levels.length, 1); assert.equal(s.initialLevel, s.levels[0]._id);
    if (s.flags[MODULE_ID].geometryStage === "pilot") assert.ok(s.walls.length && s.lights.length && s.tokenVision);
  }
});

test("Asset bytes and every module path referenced in documents exist", async () => {
  const assets = await read("data/asset-manifest.json");
  for (const a of assets) {
    const buf = await readFile(path.join(root, a.path));
    assert.equal(buf.byteLength, a.bytes);
    assert.equal(createHash("sha256").update(buf).digest("hex"), a.sha256);
  }
  const json = JSON.stringify(adventure);
  for (const found of json.matchAll(/modules\/tagmar-templo-casamento\/([^"<>\\]+)/g)) await access(path.join(root, found[1]));
  const ids = new Set([...adventure.scenes.map(s => `Scene.${s._id}`), ...adventure.macros.map(m => `Macro.${m._id}`), ...adventure.actors.map(a => `Actor.${a._id}`), ...adventure.journal.map(j => `JournalEntry.${j._id}`)]);
  for (const link of json.matchAll(/@UUID\[([^\]]+)\]/g)) assert.ok(ids.has(link[1]), link[1]);
});

test("Media refresh preserves personalized art, rules and placed tokens", () => {
  const actor = {_id: "1234567890123456", img: "icons/svg/mystery-man.svg", prototypeToken: {texture: {src: "icons/svg/mystery-man.svg"}}, flags: {[MODULE_ID]: {key: "rosiem"}}};
  const entry = {key: "rosiem", token: `modules/${MODULE_ID}/assets/tokens/rosiem.webm`, portrait: `modules/${MODULE_ID}/assets/portraits/rosiem.webp`, theatre: `modules/${MODULE_ID}/assets/theatre/rosiem.webm`};
  const before = structuredClone(actor);
  const update = planMediaUpdates([actor], [entry])[0];
  assert.equal(update.img, entry.portrait);
  assert.equal(update["prototypeToken.texture.src"], entry.token);
  assert.equal(update["flags.theatre.baseinsert"], entry.theatre);
  assert.deepEqual(actor, before);
  assert.ok(Object.keys(update).every(k => ["_id", "img", "prototypeToken.texture.src", "flags.theatre.baseinsert"].includes(k)));
  actor.img = "worlds/mine/rosiem.png";
  actor.prototypeToken.texture.src = "worlds/mine/token.webm";
  actor.flags.theatre = {baseinsert: "worlds/mine/theatre.webm"};
  assert.deepEqual(planMediaUpdates([actor], [entry]), []);
  assert.deepEqual(planMediaUpdates([before], []), []);
});

test("System restriction and source schemas match the confirmed Tagmar XXX", async () => {
  const manifest = await read("module.json");
  assert.equal(manifest.relationships.systems[0].id, "tagmar_rpg");
  assert.equal(manifest.compatibility.minimum, "14");
  assert.equal(manifest.compatibility.verified, undefined, "Não declarar verificação em Foundry sem teste ao vivo");
  for (const actor of adventure.actors) {
    for (const item of actor.items) assert.ok(["Combate", "Defesa"].includes(item.type));
  }
});

test("Taberna | rotas de serviço, portas, janelas, visão e luzes", async () => {
  const s = adventure.scenes.find(s=>s.flags[MODULE_ID].key==="taberna");
  assert.deepEqual(s, await read("data/src/scenes/"+s._id+".json"));
  const pts = [...s.walls, ...s.lights];
  assert.equal(new Set(pts.map(w=>w._id)).size, pts.length);
  assert.ok(s.lights.length>=2 && s.lights.every(l=>l.walls && l.x>0 && l.x<s.width && l.y>0 && l.y<s.height && l.config.dim>l.config.bright));
  assert.equal(s.walls.filter(w=>w.door===1).length,5);
  assert.equal(s.walls.filter(w=>w.flags[MODULE_ID].kind==="pillar" && w.sight===20).length,8);
  assert.ok(s.walls.filter(w=>w.flags[MODULE_ID].kind==="window").every(w=>w.move===20 && w.sight===0));
  assert.ok(s.tokenVision && s.fog.mode===1 && !s.environment.globalLight.enabled);
  const routes = [
    ["Entrada principal",[[620,1130],[620,540]]],
    ["Sala reservada",[[620,540],[505,540],[505,740],[292,710],[178,710]]],
    ["Cozinha",[[620,540],[620,923],[1015,923],[1015,359]]],
    ["Serviço",[[620,540],[620,930],[984,930],[984,881],[1090,881]]],
    ["Despensa",[[1090,881],[1090,637]]]
  ];
  const orient=([x,y],[u,v],[m,n])=>(u-x)*(n-y)-(v-y)*(m-x);
  for(const [label,route] of routes){
    const crossed=s.walls.filter(({c:[x,y,u,v]})=>route.slice(1).some((b,i)=>{
      const a=route[i], c=[x,y],d=[u,v];
      return orient(a,b,c)*orient(a,b,d)<0 && orient(c,d,a)*orient(c,d,b)<0
    }));
    assert.deepEqual(crossed.map(w=>[w.flags[MODULE_ID].label,w.door,w.ds]),[[label,1,1]]);
  }
});
test("Arnolfo | mídias independentes", async()=>{
  const a=adventure.actors.find(a=>a.flags[MODULE_ID].key==="arnolfo");
  assert.match(a.flags.theatre.baseinsert,/theatre\/arnolfo.webm$/);
  assert.match(a.prototypeToken.texture.src,/tokens\/arnolfo.webm$/);
  assert.match(a.img,/portraits\/arnolfo.webp$/);
  assert.deepEqual(a,await read("data/src/actors/arnolfo.json"));
});

test("Elenco V2 | vídeos únicos e vínculos no Adventure", async () => {
  const data = await read("data/media.json");
  const checks=await read("data/webm-checks.json");
  assert.equal(data.length,36);
  assert.equal(new Set(data.map(r=>r.key)).size,36);
  assert.equal(new Set(data.map(e=>e.token)).size,35);
  assert.equal(data.filter(e=>e.theatre && e.portrait).length,27);
  assert.equal(checks.files.length,64);
  assert.ok(checks.files.every(v=>v.frames===96 && v.borderLeaks===0 && v.seam<v.maxAdjacent*.1));
  for (const e of data) {
    const a=adventure.actors.find(a=>a.flags[MODULE_ID].key===e.key);
    assert.deepEqual(a,await read('data/src/actors/'+e.key+'.json'));
    assert.equal(a.prototypeToken.texture.src,e.token);
    if(e.theatre){assert.equal(a.flags.theatre.baseinsert,e.theatre); assert.equal(a.img,e.portrait);}
  }
  for(const [dir,n] of [['tokens',37],['theatre',27],['portraits',27]]){
    assert.equal((await readdir(path.join(root,'assets',dir))).length,n);
  }
  for (const extra of ["guarda_espada","guarda_arqueiro"]) {
    await access(path.join(root,"assets/tokens",extra+".webm"));
    assert.ok(!data.some(e=>e.token.endsWith('/'+extra+'.webm')));
  }
});

const maps = Object.fromEntries(adventure.scenes.map(s => [s.flags[MODULE_ID].key,s]));
test("10 cenas | ligações, limites, pinos e espaços dos personagens",async()=>{
 const actors = new Set(adventure.actors.map(t=>t._id));
 for (const s of adventure.scenes) {
  assert.deepEqual(s,await read("data/src/scenes/"+s._id+".json"));
  assert.ok(s.tokenVision && s.fog.mode===1 && s.grid.size>=50 && s.walls.length && s.lights.length && s.tokens.length && s.notes.length);
  const all=[...s.walls,...s.notes,...s.tokens,...s.lights];
  assert.equal(new Set(all.map(d=>d._id)).size,all.length);
  for(const n of [...s.notes,{entryId:s.journal,pageId:s.journalEntryPage}]){
   const j=adventure.journal.find(j=>j._id===n.entryId);
   assert.equal(j.ownership.default,0);assert.ok(j.pages.some(p=>p._id===n.pageId));
  }
  const inside=(x,y)=>x>=0&&y>=0&&x<=s.width&&y<=s.height;
  for(const w of s.walls){
   const [x,y,X,Y]=w.c;
   assert.ok(inside(x,y)&&inside(X,Y)&&(x!==X||y!==Y),s.name+JSON.stringify(w.c));
  }
  for(const l of [...s.notes,...s.lights])assert.ok(inside(l.x,l.y));
  for(const t of s.tokens){
   const r=t.width*s.grid.size/2,x=t.x+r,y=t.y+r;
   assert.ok(actors.has(t.actorId)&&t.level===s.initialLevel&&!t.actorLink&&!t.sight.enabled&&t.displayName===0);
   assert.ok(inside(x-r,y-r)&&inside(x+r,y+r));
   if(t.disposition<0)assert.ok(t.hidden);
   for(const w of s.walls){
    let [a,b,c,d]=w.c;c-=a;d-=b;
    const f=Math.min(1,Math.max(0,((x-a)*c+(y-b)*d)/(c*c+d*d)));
    assert.ok(Math.hypot(x-a-c*f,y-b-d*f)>=r-.1,t.name+' junto à parede de '+s.name);
   }
   for(const v of s.tokens)if(t._id<v._id){
    const h=v.width*s.grid.size/2;
    assert.ok(Math.hypot(x-v.x-h,y-v.y-h)>=r+h-.1,t.name+' / '+v.name);
   }
  }
 }
});
test("Macros do mestre | aplicar estados e cancelar em ambiente simulado",async()=>{
 const s=structuredClone(maps.templo);
 for(const c of [...s.walls,...s.lights])c.id=c._id;
 s.updateEmbeddedDocuments=async(type,changes)=>{for(const u of changes)Object.assign((type==="Wall"?s.walls:s.lights).find(d=>d.id===u._id),u)};
 const invoke=async(i,option,gm=true)=>{
  const m=adventure.macros[i];assert.equal(m.ownership.default,0);
  const AsyncFunction=Object.getPrototypeOf(async()=>{}).constructor;
  await new AsyncFunction("canvas","game","foundry",m.command)({scene:s},{user:{isGM:gm}},{applications:{api:{DialogV2:{wait:async()=>option}}}});
 };
 const state=name=>s.walls.find(w=>w.flags[MODULE_ID].label===name).ds;
 const gates=()=>[state("Pórtico"),state("Nave")];
 const hidden=name=>s.lights.filter(l=>l.name===name).every(l=>l.hidden);
 await invoke(1,null);await invoke(1,"passar",false);assert.deepEqual(gates(),[1,2]);
 await invoke(1,"passar");assert.deepEqual(gates(),[2,1]);
 await invoke(1,"voltar");assert.deepEqual(gates(),[1,1]);
 await invoke(1,"quebrar");assert.deepEqual(gates(),[2,2]);
 await invoke(1,"inicio");assert.deepEqual(gates(),[1,2]);
 await invoke(2,"acender");assert.ok(!hidden("Lanterna de óleo"));
 await invoke(2,"abrir");assert.ok(!hidden("Cúpula"));
 await invoke(3,"armadilha");assert.equal(state("Fornalha"),2);assert.ok(!hidden("Fornalha"));
 await invoke(3,"solucao");assert.equal(state("Fornalha"),1);assert.equal(state("Grão-Mestre"),1);assert.ok(hidden("Fornalha"));
});
// Approximate route clearance. This is a static model, independent from Foundry's vision engine.
function reach(key,mult,start,opened=false){
 const s=maps[key], d=s.grid.size/5,w=Math.ceil(s.width/d)+1,h=Math.ceil(s.height/d)+1;
 const g=new Uint8Array(w*h);
 for(const wall of s.walls){
  if(!wall.move || (wall.door && (opened||wall.ds===1))) continue;
  const [x,y,X,Y]=wall.c.map(n=>n/d),n=Math.ceil(4*Math.hypot(x-X,y-Y));
  for(let i=0;i<=n;i++){
   const a=x+(X-x)*i/n,b=y+(Y-y)*i/n;
   for(let u=Math.max(0,Math.floor(a)-2);u<=a+2&&u<w;u++)
    for(let v=Math.max(0,Math.floor(b)-2);v<=b+2&&v<h;v++)
     if((u-a)**2+(v-b)**2<=4)g[u+v*w]=1;
  }
 }
 const at=([x,y])=>Math.round(x*mult/d)+w*Math.round(y*mult/d);
 const stack=[at(start)];assert.equal(g[stack[0]],0,key+" origem "+start);
 while(stack.length){
  let i=stack.pop();if(g[i])continue;g[i]=2;
  if(i%w)stack.push(i-1);if((i+1)%w)stack.push(i+1);if(i>=w)stack.push(i-w);if(i<w*(h-1))stack.push(i+w);
 }
 return (p,expected=true)=>assert.equal(g[at(p)]===2,expected,key+" destino "+p+" portas livres "+opened);
}
test("Forte | portão, ponte, torre, poço e dois acessos verticais",()=>{
 let q=reach("forte",6,[63,349]);q([302,203]);q([545,225]);q([709,202]);q([540,265],false);q([660,135],false);q([658,244],false);
 q=reach("forte",6,[63,349],true);for(const pt of [[660,135],[658,244],[753,106],[763,280],[142,299],[31,246]])q(pt);
 q=reach("forte_superior",6,[674,114]);q([795,240]);q([540,230],false);
});
test("Subsolo | solitária, chaves e baú da ilha",()=>{
 let q=reach("subsolo",2,[291,1358]);q([397,709]);q([812,728],false);q([399,1050],false);q([574,341],false);
 q=reach("subsolo",2,[291,1358],true);for(const p of [[812,728],[399,1050],[653,1290],[440,1265],[835,1250]])q(p);q([574,341],false);
});
test("Templo | colunas, salas, portas de progressão e rota de saída",()=>{
 const s=maps.templo;
 for(const [kind,n] of [["divine",12],["ante",8],["prayer",4]])assert.equal(s.walls.filter(w=>w.flags[MODULE_ID].kind===kind).length,n*8);
 let q=reach("templo",12,[50,231]);q([340,230]);q([399,230],false);q([612,220],false);
 q=reach("templo",12,[50,231],true);for(const pt of [[399,230],[612,220],[608,103],[721,78],[721,165],[268,384],[439,55],[459,82],[644,353],[708,381],[550,355]])q(pt);
});
test("Exteriores e retorno | trilhas livres até os encontros",()=>{
 for(const [k,z,a,b] of [["abrigo",4,[65,460],[181,154]],["estrada",4,[60,332],[672,250]],["aranha",4,[241,589],[501,115]],["acampamento",3,[301,569],[256,116]],["confronto",4,[307,542],[519,133]]])reach(k,z,a)(b);
});
