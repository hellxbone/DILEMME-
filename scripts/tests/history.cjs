const fs=require('node:fs'),ts=require('typescript'),assert=require('node:assert/strict');
const m={exports:{}};new Function('exports',ts.transpileModule(fs.readFileSync('app/player-history.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText)(m.exports);
const {loadHistory,HISTORY_CATALOGUE,HISTORY_KEY}=m.exports;
const current={question:['Faire les courses','','Cuisiner','','🛒','🍳'],choice:0,catalogueVersion:HISTORY_CATALOGUE};
const data=new Map([['dilemme-player','keep-my-player-id'],['dilemme-muted','true'],[HISTORY_KEY,JSON.stringify({'2026-12-03':{question:['Ancien choix','','Autre choix',''],choice:1},'2026-12-04':{...current,catalogueVersion:'older'},'2026-12-05':current})]]);
const storage={getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v)};
assert.deepEqual(loadHistory(storage),{'2026-12-05':current});assert.deepEqual(JSON.parse(data.get(HISTORY_KEY)),{'2026-12-05':current});
assert.equal(data.get('dilemme-player'),'keep-my-player-id');assert.equal(data.get('dilemme-muted'),'true');
assert.deepEqual(loadHistory(storage),{'2026-12-05':current});
for(const bad of ['{broken','[]','null',JSON.stringify({'2026-12-05':{...current,choice:8}})]){data.set(HISTORY_KEY,bad);assert.deepEqual(loadHistory(storage),{})}
assert.deepEqual(loadHistory({getItem(){throw Error('blocked')},setItem(){throw Error('blocked')}}),{});
console.log('PASS history: old decisions removed, current decisions retained, id/preferences preserved, corrupt/blocked storage handled');
