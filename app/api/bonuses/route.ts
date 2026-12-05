import {env} from 'cloudflare:workers';
import {parisDay,nextParisMidnight} from '../../daily';
import {CUSTOM_COST,validPlayer,lightningWallet,participationRewardStatement} from '../../lightning';
const headers={'Cache-Control':'no-store','Referrer-Policy':'no-referrer'};
const reply=(data:unknown,status=200)=>Response.json(data,{status,headers});
const clean=(s:unknown,max:number)=>typeof s==='string'?s.trim().replace(/\s+/g,' ').slice(0,max+1):'';
const normalize=(s:string)=>s.normalize('NFKC').toLocaleLowerCase('fr');
async function member(group:string,player:string){return env.DB!.prepare('SELECT nickname FROM group_members WHERE group_id=? AND player=?').bind(group,player).first()}
export async function GET(req:Request){try{
 const u=new URL(req.url),player=u.searchParams.get('player'),group=u.searchParams.get('group');
 if(!validPlayer(player)||!validPlayer(group))return reply({error:'Identifiant invalide'},400);
 if(!await member(group,player))return reply({error:'Rejoins ce groupe pour voir ses bonus.'},403);
 const day=parisDay();
 const rows=await env.DB!.prepare(`SELECT d.id,d.nickname,d.prompt,d.option_a,d.option_b,d.day,
  v.choice,(SELECT COUNT(*) FROM custom_votes c WHERE c.dilemma_id=d.id AND c.choice=0) AS a,
  (SELECT COUNT(*) FROM custom_votes c WHERE c.dilemma_id=d.id AND c.choice=1) AS b
  FROM custom_dilemmas d LEFT JOIN custom_votes v ON v.dilemma_id=d.id AND v.player=?
  WHERE d.group_id=? AND d.day=? ORDER BY d.created_at DESC,d.id`).bind(player,group,day).all();
 return reply({bonuses:rows.results.map(r=>({id:r.id,author:r.nickname,prompt:r.prompt,options:[r.option_a,r.option_b],day:r.day,choice:r.choice===null?null:Number(r.choice),answered:Number(r.a)+Number(r.b),counts:r.choice===null?null:[Number(r.a),Number(r.b)]})),wallet:await lightningWallet(player),nextAt:nextParisMidnight()});
}catch{return reply({error:'Impossible de charger les bonus.'},503)}}
export async function POST(req:Request){try{
 const b:any=await req.json();
 if(!validPlayer(b.player)||!validPlayer(b.group))return reply({error:'Identifiant invalide'},400);
 const membership=await member(b.group,b.player);if(!membership)return reply({error:'Rejoins ce groupe pour participer.'},403);
 const now=new Date(),day=parisDay(now);
 if(b.action==='publish'){
  const prompt=clean(b.prompt,160),a=clean(b.optionA,140),c=clean(b.optionB,140);
  if(!validPlayer(b.requestId)||prompt.length<6||prompt.length>160||a.length<2||a.length>140||c.length<2||c.length>140)return reply({error:'Écris une question de 6 à 160 caractères et deux choix de 2 à 140 caractères.'},400);
  if(normalize(a)===normalize(c))return reply({error:'Les deux choix doivent être différents.'},400);
  const existing=await env.DB!.prepare('SELECT author,group_id,prompt,option_a,option_b FROM custom_dilemmas WHERE id=?').bind(b.requestId).first();
  if(existing){if(existing.author!==b.player||existing.group_id!==b.group||existing.prompt!==prompt||existing.option_a!==a||existing.option_b!==c)return reply({error:'Cette publication a déjà été utilisée. Ouvre un nouveau brouillon.'},409);return reply({id:b.requestId,wallet:await lightningWallet(b.player,now),alreadyPublished:true})}
  const wallet=await lightningWallet(b.player,now);if(wallet.balance<CUSTOM_COST)return reply({error:'Il te faut 15 éclairs pour publier ton dilemme.',wallet},409);
  // The balance check, publication and spending ledger run in one transaction.
  // Spending survives group deletion and the request ID makes retries safe.
  await env.DB!.batch([
   env.DB!.prepare(`INSERT OR IGNORE INTO custom_dilemmas(id,group_id,author,nickname,day,created_at,prompt,option_a,option_b)
    SELECT ?,?,?,?,?,?,?,?,? WHERE
    (SELECT COUNT(*) FROM lightning_daily WHERE player=?)-(SELECT COALESCE(SUM(amount),0) FROM lightning_spends WHERE player=?)>=?
    AND EXISTS(SELECT 1 FROM group_members WHERE group_id=? AND player=?)
    AND NOT EXISTS(SELECT 1 FROM lightning_spends WHERE id=?)`).bind(b.requestId,b.group,b.player,membership.nickname,day,now.getTime(),prompt,a,c,b.player,b.player,CUSTOM_COST,b.group,b.player,b.requestId),
   env.DB!.prepare(`INSERT OR IGNORE INTO lightning_spends(id,player,amount)
    SELECT id,author,? FROM custom_dilemmas WHERE id=? AND author=? AND group_id=?`).bind(CUSTOM_COST,b.requestId,b.player,b.group)
  ]);
  const published=await env.DB!.prepare('SELECT id FROM custom_dilemmas WHERE id=? AND author=? AND group_id=?').bind(b.requestId,b.player,b.group).first();
  if(!published)return reply({error:'Publication impossible : solde insuffisant ou groupe devenu indisponible.',wallet:await lightningWallet(b.player,now)},409);
  return reply({id:b.requestId,wallet:await lightningWallet(b.player,now)},201);
 }
 if(b.action==='vote'){
  if(!validPlayer(b.bonusId)||![0,1].includes(b.choice))return reply({error:'Vote invalide'},400);
  const d=await env.DB!.prepare('SELECT id FROM custom_dilemmas WHERE id=? AND group_id=? AND day=?').bind(b.bonusId,b.group,day).first();
  if(!d)return reply({error:'Ce bonus n’est plus disponible. Les bonus changent à minuit.'},409);
  await env.DB!.batch([env.DB!.prepare(`INSERT OR IGNORE INTO custom_votes(dilemma_id,player,day,choice)
   SELECT ?,?,?,? WHERE EXISTS(SELECT 1 FROM custom_dilemmas WHERE id=? AND group_id=? AND day=?)
   AND EXISTS(SELECT 1 FROM group_members WHERE group_id=? AND player=?)`).bind(b.bonusId,b.player,day,b.choice,b.bonusId,b.group,day,b.group,b.player),participationRewardStatement(b.player,now)]);
  return reply({ok:true,wallet:await lightningWallet(b.player,now)});
 }
 return reply({error:'Action inconnue'},400);
}catch{return reply({error:'Impossible d’enregistrer le bonus. Réessaie.'},503)}}
