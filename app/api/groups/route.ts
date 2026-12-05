import {participationRewardStatement} from '../../lightning';
import {env} from 'cloudflare:workers';
import {groupSnapshot,assignment} from '../../group-daily';
import {canonicalChoice} from '../../question-order';
const headers={'Cache-Control':'no-store','Referrer-Policy':'no-referrer'};
const reply=(data:unknown,status=200)=>Response.json(data,{status,headers});
const valid=(s:unknown)=>typeof s==='string'&&/^[-a-zA-Z0-9]{20,80}$/.test(s);
const clean=(s:unknown,max:number)=>typeof s==='string'?s.trim().replace(/\s+/g,' ').slice(0,max+1):'';
async function member(group:string,player:string){return env.DB!.prepare('SELECT nickname FROM group_members WHERE group_id=? AND player=?').bind(group,player).first()}
export async function GET(req:Request){try{const u=new URL(req.url),player=u.searchParams.get('player'),invite=u.searchParams.get('invite'),id=u.searchParams.get('group');if(!valid(player))return reply({error:'Identifiant invalide'},400);
if(invite){if(!valid(invite))return reply({error:'Invitation invalide'},400);const g=await env.DB!.prepare('SELECT id,name FROM friend_groups WHERE invite=?').bind(invite).first();if(!g)return reply({error:'Ce lien d’invitation est introuvable.'},404);return reply({group:{name:g.name},joined:!!await member(String(g.id),player!)})}
if(id){if(!valid(id)||!await member(id,player!))return reply({error:'Rejoins ce groupe avec son invitation pour voir ses membres.'},403);const g=await env.DB!.prepare('SELECT id,name,invite,owner FROM friend_groups WHERE id=?').bind(id).first();if(!g)return reply({error:'Groupe introuvable'},404);const snapshot=await groupSnapshot(g as {id:unknown,name:unknown,invite:unknown,owner:unknown},player!);return snapshot?reply(snapshot):reply({error:'Aucun dilemme inédit disponible pour ce groupe aujourd’hui. Le catalogue doit être enrichi avant de pouvoir continuer sans répétition.'},409)}
const rows=await env.DB!.prepare('SELECT g.id,g.name,(SELECT COUNT(*) FROM group_members m WHERE m.group_id=g.id) AS members FROM friend_groups g JOIN group_members own ON own.group_id=g.id WHERE own.player=? ORDER BY g.name COLLATE NOCASE').bind(player).all();return reply({groups:rows.results})
}catch{return reply({error:'Impossible de charger les groupes. Réessaie.'},503)}}
export async function POST(req:Request){try{const b:any=await req.json();if(!valid(b.player))return reply({error:'Identifiant invalide'},400);const nickname=clean(b.nickname,24);if(['create','join'].includes(b.action)&&(nickname.length<2||nickname.length>24))return reply({error:'Choisis un pseudo de 2 à 24 caractères.'},400);
if(b.action==='nickname'){if(!valid(b.group)||!await member(b.group,b.player))return reply({error:'Groupe introuvable'},403);if(nickname.length<2||nickname.length>24)return reply({error:'Choisis un pseudo de 2 à 24 caractères.'},400);await env.DB!.prepare('UPDATE group_members SET nickname=? WHERE group_id=? AND player=?').bind(nickname,b.group,b.player).run();return reply({ok:true})}
if(b.action==='vote'){
 if(!valid(b.group)||!await member(b.group,b.player))return reply({error:'Rejoins ce groupe avant de voter.'},403);
 if(![0,1].includes(b.choice))return reply({error:'Choix invalide'},400);
 const now=new Date(),daily=await assignment(b.group,now);
 if(!daily)return reply({error:'Aucun dilemme inédit commun à tous les membres.'},409);
 const seen=await env.DB!.prepare('SELECT context FROM dilemma_seen_v3 WHERE player=? AND question=?').bind(b.player,daily.index).first();
 if(seen?.context!==daily.context)return reply({error:'Tu as déjà rencontré ce dilemme dans un autre groupe. Reviens demain.'},409);
 if(b.day!==daily.day||b.questionId!==daily.index)return reply({error:'La question a changé. Actualise le groupe avant de voter.'},409);
 await env.DB!.batch([env.DB!.prepare('INSERT OR IGNORE INTO dilemma_votes_v3(context,day,player,question,choice) VALUES(?,?,?,?,?)').bind(b.group,daily.day,b.player,daily.index,canonicalChoice(b.choice,daily.index,daily.context)),participationRewardStatement(b.player,now)]);
 const group=await env.DB!.prepare('SELECT id,name,invite,owner FROM friend_groups WHERE id=?').bind(b.group).first();
 return reply(await groupSnapshot(group as {id:unknown,name:unknown,invite:unknown,owner:unknown},b.player,now));
}
if(b.action==='create'){const name=clean(b.name,40);if(name.length<2||name.length>40)return reply({error:'Le nom du groupe doit contenir 2 à 40 caractères.'},400);const n=await env.DB!.prepare('SELECT COUNT(*) AS n FROM group_members WHERE player=?').bind(b.player).first();if(Number(n?.n)>=20)return reply({error:'Tu peux rejoindre jusqu’à 20 groupes.'},400);const id=crypto.randomUUID(),invite=crypto.randomUUID()+crypto.randomUUID();await env.DB!.batch([env.DB!.prepare('INSERT INTO friend_groups(id,name,invite,owner) VALUES(?,?,?,?)').bind(id,name,invite,b.player),env.DB!.prepare('INSERT INTO group_members(group_id,player,nickname) VALUES(?,?,?)').bind(id,b.player,nickname)]);return reply({group:{id,name,invite}},201)}
if(b.action==='join'){if(!valid(b.invite))return reply({error:'Invitation invalide'},400);const g=await env.DB!.prepare('SELECT id,name,invite FROM friend_groups WHERE invite=?').bind(b.invite).first();if(!g)return reply({error:'Ce lien d’invitation est introuvable.'},404);const existing=await member(String(g.id),b.player);if(!existing){const n=await env.DB!.prepare('SELECT COUNT(*) AS n FROM group_members WHERE player=?').bind(b.player).first();if(Number(n?.n)>=20)return reply({error:'Tu peux rejoindre jusqu’à 20 groupes.'},400);const size=await env.DB!.prepare('SELECT COUNT(*) AS n FROM group_members WHERE group_id=?').bind(g.id).first();if(Number(size?.n)>=100)return reply({error:'Ce groupe a atteint 100 membres.'},400);await env.DB!.prepare('INSERT OR IGNORE INTO group_members(group_id,player,nickname) VALUES(?,?,?)').bind(g.id,b.player,nickname).run()}return reply({group:g})}
if(b.action==='delete'){
 if(!valid(b.group))return reply({error:'Groupe invalide'},400);
 const g=await env.DB!.prepare('SELECT owner FROM friend_groups WHERE id=?').bind(b.group).first();
 if(!g)return reply({error:'Groupe introuvable'},404);
 if(g.owner!==b.player)return reply({error:'Seul le créateur peut supprimer ce groupe.'},403);
 await env.DB!.batch([
  env.DB!.prepare('DELETE FROM custom_votes WHERE dilemma_id IN (SELECT id FROM custom_dilemmas WHERE group_id=?) AND EXISTS(SELECT 1 FROM friend_groups WHERE id=? AND owner=?)').bind(b.group,b.group,b.player),
  env.DB!.prepare('DELETE FROM custom_dilemmas WHERE group_id=? AND EXISTS(SELECT 1 FROM friend_groups WHERE id=? AND owner=?)').bind(b.group,b.group,b.player),
  ...['group_votes','group_questions','group_questions_v3','group_members'].map(table=>env.DB!.prepare(`DELETE FROM ${table} WHERE group_id=? AND EXISTS(SELECT 1 FROM friend_groups WHERE id=? AND owner=?)`).bind(b.group,b.group,b.player)),
  env.DB!.prepare('DELETE FROM dilemma_votes_v3 WHERE context=? AND EXISTS(SELECT 1 FROM friend_groups WHERE id=? AND owner=?)').bind(b.group,b.group,b.player),
  env.DB!.prepare('DELETE FROM friend_groups WHERE id=? AND owner=?').bind(b.group,b.player)
 ]);
 return reply({ok:true});
}
if(b.action==='leave'){if(!valid(b.group)||!await member(b.group,b.player))return reply({error:'Groupe introuvable'},403);await env.DB!.prepare('DELETE FROM group_members WHERE group_id=? AND player=?').bind(b.group,b.player).run();return reply({ok:true})}
return reply({error:'Action inconnue'},400)
}catch{return reply({error:'Impossible d’enregistrer. Réessaie dans un instant.'},503)}}
