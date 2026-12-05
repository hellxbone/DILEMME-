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
assert.equal(questions.length,2000);
const canon=q=>q[6]+'|'+[q[0],q[2]].sort().join('|');
assert.equal(new Set(questions.map(canon)).size,2000);
assert.equal(new Set(questions.map(q=>q[7])).size,20);
assert.ok(questions.every(q=>q[0].length>12&&q[2].length>12&&q[0]!==q[2]));
assert.ok(questions.every(q=>!/(tu diriges|tu coordonnes|tu pilotes)/i.test(q.join(' '))));
assert.equal((await get(alice)).data.groups.length,0);
assert.equal((await post(alice,{action:'create',nickname:'A',name:'X'})).status,400);
const g=(await post(alice,{action:'create',nickname:'Alice',name:'Les copains'})).data.group;
const other=(await post(alice,{action:'create',nickname:'Alice',name:'Autre bande'})).data.group;
assert.equal((await post(bob,{action:'join',invite:g.invite,nickname:'Bobby'})).status,200);
assert.equal((await get(eve,'&group='+g.id)).status,403);
const preview=await get(bob,'&invite='+g.invite);assert.deepEqual(Object.keys(preview.data.group),['name']);
let d=await detail(alice,g.id),o=await detail(alice,other.id);
assert.ok(d.available);assert.ok(o.available);assert.notEqual(d.questionId,o.questionId);
assert.equal((await detail(bob,g.id)).questionId,d.questionId);
assert.equal((await detail(alice,g.id)).questionId,d.questionId);
assert.equal(d.counts,null);assert.equal(d.members.length,2);
assert.equal((await cast(alice,g,0,{day:'2000-01-01'})).status,409);
assert.equal((await cast(alice,g,0,{questionId:o.questionId})).status,409);
assert.equal((await post(eve,{action:'vote',group:g.id,day:d.day,questionId:d.questionId,choice:0})).status,403);
assert.equal((await cast(alice,g,0)).status,200);
d=await detail(bob,g.id);assert.equal(d.counts,null);assert.equal(d.members.find(m=>m.nickname==='Alice').choice,null);
await cast(bob,g,1);d=await detail(bob,g.id);assert.deepEqual(d.counts,[1,1]);
assert.equal(d.members.some(m=>'player' in m),false);assert.equal('owner' in d.group,false);assert.equal(d.group.isOwner,false);
assert.equal((await detail(alice,g.id)).group.isOwner,true);
await cast(bob,g,0);assert.deepEqual((await detail(bob,g.id)).counts,[1,1]);
await post(bob,{action:'leave',group:g.id});assert.equal((await get(bob,'&group='+g.id)).status,403);
await post(bob,{action:'join',invite:g.invite,nickname:'Bob'});assert.equal((await detail(bob,g.id)).hasVoted,true);
assert.equal((await post(bob,{action:'nickname',group:g.id,nickname:'Bobby Nouveau'})).status,200);assert.equal((await detail(bob,g.id)).members.find(m=>m.self).nickname,'Bobby Nouveau');assert.equal((await post(eve,{action:'nickname',group:g.id,nickname:'Eve'})).status,403);assert.equal((await post(bob,{action:'nickname',group:g.id,nickname:'X'})).status,400);
// Public and private questions share a permanent personal exclusion history.
const pubReq=p=>new Request('https://example.test/api/vote?player='+p);
let pub=await (await vote.GET(pubReq(alice))).json();
assert.ok(pub.question);assert.notEqual(pub.index,d.questionId);assert.notEqual(pub.index,o.questionId);
const publicPost=body=>vote.POST(new Request('https://example.test/api/vote',{method:'POST',body:JSON.stringify({player:alice,...body})}));
assert.equal((await publicPost({day:pub.day,questionId:-1,choice:0})).status,409);
assert.equal((await publicPost({day:pub.day,questionId:pub.index,choice:0})).status,200);
assert.equal((await detail(alice,other.id)).hasVoted,false);
// Existing assignments stay stable when a joining member has seen that question elsewhere.
const late=(await post(eve,{action:'create',nickname:'Eve',name:'Groupe déjà commencé'})).data.group;
const lateD=await detail(eve,late.id);
db.prepare('INSERT OR IGNORE INTO dilemma_seen_v3(player,question,context) VALUES(?,?,?)').run(bob,lateD.questionId,'public:earlier');
await post(bob,{action:'join',invite:late.invite,nickname:'Bob'});
const blocked=await detail(bob,late.id);assert.equal(blocked.available,false);assert.equal(blocked.question,null);assert.equal(blocked.questionId,null);assert.ok(blocked.members.length===2);assert.ok(blocked.group.invite);
assert.equal((await detail(eve,late.id)).questionId,lateD.questionId);
assert.equal((await post(bob,{action:'vote',group:late.id,day:lateD.day,questionId:lateD.questionId,choice:0})).status,409);
// Group deletion cannot reset someone's history.
for(const p of [bob,eve])assert.equal((await post(p,{action:'delete',group:g.id})).status,403);
assert.equal((await post(alice,{action:'delete',group:g.id})).status,200);
for(const table of ['friend_groups','group_members','group_questions_v3','group_votes','group_questions'])assert.equal(db.prepare(`SELECT COUNT(*) AS n FROM ${table} WHERE ${table==='friend_groups'?'id':'group_id'}=?`).get(g.id).n,0);
assert.equal(db.prepare('SELECT COUNT(*) AS n FROM dilemma_votes_v3 WHERE context=?').get(g.id).n,0);
assert.ok(db.prepare('SELECT 1 FROM dilemma_seen_v3 WHERE player=? AND question=?').get(alice,d.questionId));
assert.equal((await get(bob,'&invite='+g.invite)).status,404);
const recreated=(await post(alice,{action:'create',nickname:'Alice',name:'Les copains'})).data.group;
const fresh=await detail(alice,recreated.id);assert.notEqual(fresh.questionId,d.questionId);assert.notEqual(fresh.questionId,pub.index);
// A question is reserved for everyone, even members who have not opened it yet.
assert.ok(db.prepare('SELECT 1 FROM dilemma_seen_v3 WHERE player=? AND question=?').get(bob,d.questionId));
// 100 different groups on one day, with real membership and stable assignment.
const {publicAssignment}=load('app/group-daily.ts');
function seedGroup(id,player){db.prepare('INSERT INTO friend_groups(id,name,invite,owner) VALUES(?,?,?,?)').run(id,id,'invite-'+id,player);db.prepare('INSERT INTO group_members(group_id,player,nickname) VALUES(?,?,?)').run(id,player,'Test')}
const today=new Date('2027-01-01T12:00:00Z');let ids=new Set();
for(let i=0;i<100;i++){const id='group-test-'+i;seedGroup(id,'member-'+i);const a=await assignment(id,today);assert.ok(a);assert.ok(!ids.has(a.index));ids.add(a.index);assert.equal((await assignment(id,today)).index,a.index)}
// One player keeps exclusion history across new groups and deletions.
const traveller='travelling-player-identifier';const seen=new Set();
for(let i=0;i<30;i++){const id='traveller-group-'+i;seedGroup(id,traveller);const a=await assignment(id,new Date(Date.UTC(2028,0,1+i,12)));assert.ok(a);assert.ok(!seen.has(a.index));seen.add(a.index);db.prepare('DELETE FROM group_members WHERE group_id=?').run(id);db.prepare('DELETE FROM group_questions_v3 WHERE group_id=?').run(id);db.prepare('DELETE FROM friend_groups WHERE id=?').run(id)}
// A complete catalogue is used exactly once, then explicit exhaustion.
seedGroup('long-lived-group','long-lived-player');ids=new Set();let sequential=0,previous=-1;const initialFamilies=new Set();
for(let i=0;i<2000;i++){const now=new Date(Date.UTC(2030,0,1+i,12));const a=await assignment('long-lived-group',now);assert.ok(a,'Expected unused question at day '+i);assert.ok(!ids.has(a.index));ids.add(a.index);if(i<400){assert.ok(!initialFamilies.has(Math.floor(a.index/5)));initialFamilies.add(Math.floor(a.index/5))}if(a.index===previous+1)sequential++;previous=a.index}
assert.equal(ids.size,2000);assert.ok(sequential<30);assert.equal(await assignment('long-lived-group',new Date(Date.UTC(2030,0,2002,12))),null);
// Public exhaustion never silently recycles a question.
const exhausted='exhausted-player-identifier';const ins=db.prepare('INSERT INTO dilemma_seen_v3(player,question,context) VALUES(?,?,?)');for(let i=0;i<2000;i++)ins.run(exhausted,i,'past');
assert.equal(await publicAssignment(exhausted,today),null);
// Legacy votes and group assignments are not repurposed by the new catalogue.
assert.equal(db.prepare('SELECT COUNT(*) AS n FROM daily_votes').get().n,0);
console.log('PASS 2000 everyday dilemmas; privacy; idempotency; shared question; stale-vote checks; cross-group/public history; unseen-member reservation; join conflict hidden; deletion retains history; random order; 2000 days; exhaustion');db.close();
})().catch(e=>{console.error(e);process.exit(1)});
