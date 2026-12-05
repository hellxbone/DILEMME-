const fs=require('node:fs'),path=require('node:path'),{DatabaseSync}=require('node:sqlite'),ts=require('typescript'),assert=require('node:assert/strict');
const db=new DatabaseSync(':memory:');for(const f of fs.readdirSync('drizzle').filter(f=>f.endsWith('.sql')).sort())db.exec(fs.readFileSync('drizzle/'+f,'utf8').replaceAll('--> statement-breakpoint',''));
let tail=Promise.resolve();const D1={prepare(sql){let params=[];const stmt={bind(...p){params=p;return stmt},async first(){return db.prepare(sql).get(...params)||null},async all(){return {results:db.prepare(sql).all(...params)}},async run(){const r=db.prepare(sql).run(...params);return {meta:{changes:Number(r.changes)}}}};return stmt},batch(stmts){const result=tail.then(async()=>{db.exec('BEGIN');try{const results=[];for(const s of stmts)results.push(await s.run());db.exec('COMMIT');return results}catch(e){db.exec('ROLLBACK');throw e}});tail=result.catch(()=>{});return result}};
const cache={};function load(file){file=path.resolve(file);if(file.endsWith('.json'))return JSON.parse(fs.readFileSync(file,'utf8'));if(cache[file])return cache[file];const m={exports:{}};cache[file]=m.exports;const code=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{esModuleInterop:true,module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;new Function('require','exports','module',code)((name)=>name==='cloudflare:workers'?{env:{DB:D1}}:name.startsWith('.')?load(path.resolve(path.dirname(file),/\.(?:json|mjs)$/.test(name)?name:name+'.ts')):require(name),m.exports,m);return m.exports}
const groups=load('app/api/groups/route.ts'),vote=load('app/api/vote/route.ts'),bonuses=load('app/api/bonuses/route.ts'),wallet=load('app/api/lightning/route.ts'),{parisDay}=load('app/daily.ts'),{rewardParticipation,lightningWallet}=load('app/lightning.ts');
const alice=crypto.randomUUID(),bob=crypto.randomUUID(),eve=crypto.randomUUID(),racer=crypto.randomUUID();
const request=(body)=>new Request('https://example.test/api',{method:'POST',body:JSON.stringify(body)});
async function post(route,body){const r=await route.POST(request(body));return {status:r.status,data:await r.json()}}
async function get(route,args){const r=await route.GET(new Request('https://example.test/api?'+new URLSearchParams(args)));return {status:r.status,data:await r.json()}}
const balance=async p=>(await get(wallet,{player:p})).data.balance;
function fund(p,n){for(let i=0;i<n;i++)db.prepare('INSERT INTO lightning_daily(player,day) VALUES(?,?)').run(p,'2020-01-'+String(i+1).padStart(2,'0'))}
(async()=>{
assert.equal(await balance(alice),0);assert.equal((await post(vote,{player:alice,choice:9})).status,400);assert.equal(await balance(alice),0);
const pub=(await get(vote,{player:alice})).data;
for(let i=0;i<2;i++)assert.equal((await post(vote,{player:alice,day:pub.day,questionId:pub.index,choice:0})).status,200);
assert.equal(await balance(alice),1);
const g=(await post(groups,{action:'create',player:bob,name:'Bonus test',nickname:'Bobby'})).data.group;
await post(groups,{action:'join',player:alice,invite:g.invite,nickname:'Alice'});
let gd=(await get(groups,{player:alice,group:g.id})).data;
await post(groups,{action:'vote',player:alice,group:g.id,day:gd.day,questionId:gd.questionId,choice:0});assert.equal(await balance(alice),1);
const tomorrow=new Date(Date.now()+86400000);db.prepare("INSERT INTO dilemma_votes_v3(context,day,player,question,choice) VALUES('public',?,?,0,0)").run(parisDay(tomorrow),alice);await rewardParticipation(alice,tomorrow);assert.equal(await balance(alice),2);
fund(bob,15);assert.equal(await balance(bob),15);
const payload={action:'publish',player:bob,group:g.id,requestId:crypto.randomUUID(),prompt:'Tu préfères partir en vacances…',optionA:'Avec tes amis',optionB:'En couple'};
assert.equal((await post(bonuses,{...payload,optionB:'avec tes amis'})).status,400);assert.equal(await balance(bob),15);
assert.equal((await post(bonuses,{...payload,player:eve})).status,403);
assert.equal((await post(bonuses,payload)).status,201);assert.equal(await balance(bob),0);
assert.equal((await post(bonuses,payload)).status,200);assert.equal(await balance(bob),0);
assert.equal((await post(bonuses,{...payload,requestId:crypto.randomUUID()})).status,409);
assert.equal(db.prepare('SELECT COUNT(*) AS n FROM lightning_spends WHERE player=?').get(bob).n,1);
let list=await get(bonuses,{player:alice,group:g.id});assert.equal(list.data.bonuses.length,1);assert.equal(list.data.bonuses[0].counts,null);assert.equal('player' in list.data.bonuses[0],false);assert.equal('author' in list.data.bonuses[0],true);assert.equal(list.data.bonuses[0].author,'Bobby');
assert.equal((await get(bonuses,{player:eve,group:g.id})).status,403);
assert.equal((await post(bonuses,{action:'vote',player:eve,group:g.id,bonusId:payload.requestId,choice:0})).status,403);
assert.equal((await post(bonuses,{action:'vote',player:bob,group:g.id,bonusId:payload.requestId,choice:1})).status,200);assert.equal(await balance(bob),1);
await post(bonuses,{action:'vote',player:bob,group:g.id,bonusId:payload.requestId,choice:0});assert.equal(await balance(bob),1);
list=await get(bonuses,{player:bob,group:g.id});assert.deepEqual(list.data.bonuses[0].counts,[0,1]);assert.equal(list.data.bonuses[0].choice,1);
// Concurrent purchases cannot overdraw a 15-lightning wallet.
await post(groups,{action:'join',player:racer,invite:g.invite,nickname:'Racer'});fund(racer,15);
const race=await Promise.all([0,1].map(()=>post(bonuses,{...payload,player:racer,requestId:crypto.randomUUID()})));
assert.deepEqual(race.map(r=>r.status).sort(),[201,409]);assert.equal(await balance(racer),0);
// Expired bonus votes are rejected, with no reward or wallet mutation.
db.prepare('UPDATE custom_dilemmas SET day=? WHERE id=?').run('2020-01-01',payload.requestId);
assert.equal((await post(bonuses,{action:'vote',player:alice,group:g.id,bonusId:payload.requestId,choice:0})).status,409);
// Deleting a group removes its bonuses/votes, but cannot refund spending or reset rewards.
assert.equal((await post(groups,{action:'delete',player:bob,group:g.id})).status,200);
assert.equal(db.prepare('SELECT COUNT(*) AS n FROM custom_dilemmas WHERE group_id=?').get(g.id).n,0);assert.equal(db.prepare('SELECT COUNT(*) AS n FROM custom_votes').get().n,0);assert.equal(await balance(bob),1);assert.equal(await balance(racer),0);
assert.equal(db.prepare('SELECT COUNT(*) AS n FROM lightning_daily WHERE player=? AND day=?').get(alice,parisDay()).n,1);
console.log('PASS daily cross-game rewards; invalid votes; 15-lightning purchase; validation; membership/privacy; retries; single bonus vote; concurrent spending; midnight expiry; deletion preserves ledger');db.close();
})().catch(e=>{console.error(e);process.exit(1)});
