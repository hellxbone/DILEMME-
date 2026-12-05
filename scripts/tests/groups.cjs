const fs=require('node:fs');const path=require('node:path');const {DatabaseSync}=require('node:sqlite');const ts=require('typescript');const assert=require('node:assert/strict');
const db=new DatabaseSync(':memory:');for(const file of fs.readdirSync('drizzle').filter(f=>f.endsWith('.sql')).sort())db.exec(fs.readFileSync('drizzle/'+file,'utf8').replaceAll('--> statement-breakpoint',''));
const D1={prepare(sql){let params=[];const stmt={bind(...p){params=p;return stmt},async first(){return db.prepare(sql).get(...params)||null},async all(){return {results:db.prepare(sql).all(...params)}},async run(){const r=db.prepare(sql).run(...params);return {...r,meta:{changes:Number(r.changes)}}}};return stmt},async batch(stmts){db.exec('BEGIN');try{const results=[];for(const stmt of stmts)results.push(await stmt.run());db.exec('COMMIT');return results}catch(e){db.exec('ROLLBACK');throw e}}};
const cache={};function load(file){file=path.resolve(file);if(file.endsWith('.json'))return JSON.parse(fs.readFileSync(file,'utf8'));if(cache[file])return cache[file];const m={exports:{}};cache[file]=m.exports;const code=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{esModuleInterop:true,module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;new Function('require','exports','module',code)((name)=>name==='cloudflare:workers'?{env:{DB:D1}}:name.startsWith('.')?load(path.resolve(path.dirname(file),/\.(?:json|mjs)$/.test(name)?name:name+'.ts')):require(name),m.exports,m);return m.exports}
const groups=load('app/api/groups/route.ts'),vote=load('app/api/vote/route.ts'),{dailyQuestion}=load('app/daily.ts'),{questions}=load('app/questions.ts'),{assignment}=load('app/group-daily.ts');
const alice=crypto.randomUUID(),bob=crypto.randomUUID(),eve=crypto.randomUUID();
async function get(player,extra=''){const r=await groups.GET(new Request('https://example.test/api/groups?player='+player+extra));return {status:r.status,data:await r.json()}}
async function post(player,body){const r=await groups.POST(new Request('https://example.test/api/groups',{method:'POST',body:JSON.stringify({player,...body})}));return {status:r.status,data:await r.json()}}
async function detail(player,id){return (await get(player,'&group='+id)).data}
async function cast(player,g,choice,override={}){const d=await detail(player,g.id);return post(player,{action:'vote',group:g.id,day:d.day,questionId:d.questionId,choice,...override})}
(async()=>{
assert.equal(questions.length,2000);const canon=q=>[q.slice(0,2).join(' ').toLowerCase().trim(),q.slice(2,4).join(' ').toLowerCase().trim()].sort().join('|');assert.equal(new Set(questions.map(canon)).size,2000);assert.equal(db.prepare('SELECT COUNT(*) AS n FROM question_bank').get().n,2000);
assert.equal((await get(alice)).data.groups.length,0);assert.equal((await post(alice,{action:'create',nickname:'A',name:'X'})).status,400);
const created=await post(alice,{action:'create',nickname:'Alice',name:'Les copains'});assert.equal(created.status,201);const g=created.data.group;
const other=(await post(alice,{action:'create',nickname:'Alice',name:'Autre bande'})).data.group;
assert.equal((await get(alice)).data.groups.length,2);assert.equal((await get(eve,'&group='+g.id)).status,403);
const preview=await get(bob,'&invite='+g.invite);assert.deepEqual(Object.keys(preview.data.group),['name']);assert.equal(preview.data.group.name,'Les copains');
assert.equal((await post(bob,{action:'join',invite:g.invite,nickname:'Bobby'})).status,200);await post(bob,{action:'join',invite:g.invite,nickname:'Bobby'});
let d=await detail(alice,g.id),o=await detail(alice,other.id);assert.notEqual(d.questionId,o.questionId);assert.notEqual(d.questionId,dailyQuestion(questions.length).index);assert.equal((await detail(bob,g.id)).questionId,d.questionId);assert.equal((await detail(alice,g.id)).questionId,d.questionId);assert.equal(d.members.length,2);assert.equal(d.counts,null);
// Public votes do not answer either private group.
await vote.POST(new Request('https://example.test/api/vote',{method:'POST',body:JSON.stringify({player:alice,day:dailyQuestion(questions.length).day,choice:0})}));assert.equal((await detail(alice,g.id)).hasVoted,false);
assert.equal((await cast(alice,g,0,{day:'2000-01-01'})).status,409);assert.equal((await cast(alice,g,0,{questionId:o.questionId})).status,409);assert.equal((await post(eve,{action:'vote',group:g.id,day:d.day,questionId:d.questionId,choice:0})).status,403);
assert.equal((await cast(alice,g,0)).status,200);assert.equal((await detail(alice,other.id)).hasVoted,false);
d=await detail(bob,g.id);assert.equal(d.counts,null);assert.equal(d.members.find(m=>m.nickname==='Alice').choice,null);assert.equal(d.answered,1);
await cast(bob,g,1);d=await detail(bob,g.id);assert.deepEqual(d.counts,[1,1]);assert.equal(d.members.find(m=>m.nickname==='Alice').choice,0);assert.equal(d.members.some(m=>'player' in m),false);
await cast(bob,g,0);assert.deepEqual((await detail(bob,g.id)).counts,[1,1]);await cast(alice,other,1);assert.deepEqual((await detail(alice,other.id)).counts,[0,1]);assert.deepEqual((await detail(alice,g.id)).counts,[1,1]);
assert.equal((await post(eve,{action:'leave',group:g.id})).status,403);assert.equal((await post(bob,{action:'leave',group:g.id})).status,200);assert.equal((await get(bob,'&group='+g.id)).status,403);assert.equal((await detail(alice,g.id)).members.length,1);assert.equal((await post(bob,{action:'join',invite:g.invite,nickname:'Bob'})).status,200);assert.equal((await detail(bob,g.id)).hasVoted,true);
// Only the creator can delete; all group data and invitations are removed.
assert.equal((await detail(alice,g.id)).group.isOwner,true);
assert.equal((await detail(bob,g.id)).group.isOwner,false);
assert.equal('owner' in (await detail(bob,g.id)).group,false);
for(const player of [bob,eve])assert.equal((await post(player,{action:'delete',group:g.id})).status,403);
assert.equal((await detail(alice,g.id)).members.length,2);
assert.equal((await post(alice,{action:'delete',group:'bad'})).status,400);
assert.equal((await post(alice,{action:'delete',group:g.id})).status,200);
for(const table of ['friend_groups','group_members','group_votes','group_questions'])assert.equal(db.prepare(`SELECT COUNT(*) AS n FROM ${table} WHERE ${table==='friend_groups'?'id':'group_id'}=?`).get(g.id).n,0);
assert.equal((await get(alice)).data.groups.length,1);
assert.equal((await get(bob)).data.groups.length,0);
assert.equal((await get(bob,'&invite='+g.invite)).status,404);
assert.equal((await post(bob,{action:'join',invite:g.invite,nickname:'Bob'})).status,404);
assert.equal((await post(bob,{action:'vote',group:g.id,choice:0})).status,403);
assert.equal((await post(alice,{action:'delete',group:g.id})).status,404);
assert.equal((await detail(alice,other.id)).hasVoted,true);
// Same-day uniqueness, persistent refresh, and no reuse across 2000 days.
const today=new Date('2027-01-01T12:00:00Z');let ids=new Set();for(let i=0;i<100;i++){const a=await assignment('group-test-'+i,today);assert.ok(a);assert.ok(!ids.has(a.index));ids.add(a.index);assert.equal((await assignment('group-test-'+i,today)).index,a.index)}
ids=new Set();for(let i=0;i<2000;i++){const now=new Date(Date.UTC(2030,0,1+i,12));const a=await assignment('long-lived-group',now);assert.ok(a,'Expected an unused question at day '+i);assert.ok(!ids.has(a.index));ids.add(a.index)}assert.equal(ids.size,2000);assert.equal(await assignment('long-lived-group',new Date(Date.UTC(2030,0,2002,12))),null);
// No silent duplicate when all same-day slots are allocated.
const day='2050-06-01';const insert=db.prepare('INSERT INTO group_questions(group_id,day,question) VALUES(?,?,?)');for(let i=0;i<2000;i++)insert.run('full-day-'+i,day,i);assert.equal(await assignment('one-more-group',new Date(day+'T12:00:00Z')),null);
console.log('PASS 2000 unique dilemmas; independent group questions/votes; membership/privacy; stale-vote protection; idempotency; 100 distinct groups; 2000 days without repetition; explicit exhaustion');db.close();
})().catch(e=>{console.error(e);process.exit(1)});
