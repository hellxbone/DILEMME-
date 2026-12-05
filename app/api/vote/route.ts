import {participationRewardStatement} from '../../lightning';
import {env} from 'cloudflare:workers';
import {questions} from '../../questions';
import {nextParisMidnight,parisDay} from '../../daily';
import {publicAssignment} from '../../group-daily';
import {displayQuestion,canonicalChoice,reversed} from '../../question-order';
const headers={'Cache-Control':'no-store'};
const valid=(s:unknown)=>typeof s==='string'&&/^[-a-zA-Z0-9]{20,64}$/.test(s);
async function snapshot(player:string,now:Date){
 const daily=await publicAssignment(player,now);
 if(!daily)return {day:parisDay(now),index:null,question:null,choice:null,counts:null,nextAt:nextParisMidnight(now),serverNow:now.toISOString(),exhausted:true};
 const {day,index}=daily;
 const own=await env.DB!.prepare("SELECT choice FROM dilemma_votes_v3 WHERE context='public' AND day=? AND player=? AND question=?").bind(day,player,index).first();
 const result:any={day,index,question:displayQuestion(index,daily.context),choice:own?canonicalChoice(Number(own.choice),index,daily.context):null,counts:null,nextAt:nextParisMidnight(now),serverNow:now.toISOString()};
 if(own){const rows=await env.DB!.prepare("SELECT choice,COUNT(*) AS n FROM dilemma_votes_v3 WHERE context='public' AND day=? AND question=? GROUP BY choice").bind(day,index).all();result.counts=[0,0];for(const row of rows.results)result.counts[Number(row.choice)]=Number(row.n);if(reversed(index,daily.context))result.counts.reverse()}return result;
}
export async function GET(req:Request){const player=new URL(req.url).searchParams.get('player');if(!valid(player))return Response.json({error:'Identifiant invalide'},{status:400,headers});try{return Response.json(await snapshot(player!,new Date()),{headers})}catch{return Response.json({error:'Impossible de charger le dilemme. Réessaie dans un instant.'},{status:503,headers})}}
export async function POST(req:Request){try{
 const {day,choice,player,questionId}:any=await req.json();
 if(!valid(player)||![0,1].includes(choice))return Response.json({error:'Vote invalide'},{status:400,headers});
 const now=new Date(),current=await publicAssignment(player,now);
 if(!current||day!==current.day||questionId!==current.index)return Response.json({error:'Le dilemme a changé. Recharge la question avant de voter.'},{status:409,headers});
 await env.DB!.batch([env.DB!.prepare("INSERT OR IGNORE INTO dilemma_votes_v3(context,day,player,question,choice) VALUES ('public',?,?,?,?)").bind(current.day,player,current.index,canonicalChoice(choice,current.index,current.context)),participationRewardStatement(player,now)]);
 return Response.json(await snapshot(player,now),{headers});
}catch{return Response.json({error:'Vote non enregistré. Vérifie ta connexion puis réessaie.'},{status:503,headers})}}
