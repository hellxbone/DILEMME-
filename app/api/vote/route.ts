import {env} from 'cloudflare:workers';
import {questions} from '../../questions';
import {dailyQuestion,nextParisMidnight} from '../../daily';
const headers={'Cache-Control':'no-store'};
const valid=(s:unknown)=>typeof s==='string'&&/^[-a-zA-Z0-9]{20,64}$/.test(s);
async function snapshot(player:string,now:Date){const {day,index}=dailyQuestion(questions.length,now);
const own=await env.DB.prepare('SELECT choice FROM daily_votes WHERE day=? AND player=?').bind(day,player).first();
const result:any={day,index,question:questions[index],choice:own?Number(own.choice):null,counts:null,nextAt:nextParisMidnight(now),serverNow:now.toISOString()};
if(own){const rows=await env.DB.prepare('SELECT choice,COUNT(*) AS n FROM daily_votes WHERE day=? GROUP BY choice').bind(day).all();result.counts=[0,0];for(const row of rows.results)result.counts[Number(row.choice)]=Number(row.n)}return result}
export async function GET(req:Request){const player=new URL(req.url).searchParams.get('player');if(!valid(player))return Response.json({error:'Identifiant invalide'},{status:400,headers});try{return Response.json(await snapshot(player!,new Date()),{headers})}catch{return Response.json({error:'Impossible de charger le dilemme. Réessaie dans un instant.'},{status:503,headers})}}
export async function POST(req:Request){try{const {day,choice,player}=await req.json();if(!valid(player)||![0,1].includes(choice))return Response.json({error:'Vote invalide'},{status:400,headers});const now=new Date(),current=dailyQuestion(questions.length,now);if(day!==current.day)return Response.json({error:'Un nouveau dilemme est arrivé. Recharge la question.'},{status:409,headers});await env.DB.prepare('INSERT OR IGNORE INTO daily_votes (day,player,question,choice) VALUES (?,?,?,?)').bind(current.day,player,current.index,choice).run();return Response.json(await snapshot(player,now),{headers})}catch{return Response.json({error:'Vote non enregistré. Vérifie ta connexion puis réessaie.'},{status:503,headers})}}
