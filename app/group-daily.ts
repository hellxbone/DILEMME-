import {env} from 'cloudflare:workers';
import {dailyQuestion,nextParisMidnight,parisDay} from './daily';
import {questions} from './questions';
import {displayQuestion,canonicalChoice,reversed} from './question-order';
export const groupContext=(group:string,day:string)=>'group:'+group+':'+day;

// D1 executes each batch atomically. Reserve for ALL current members before
// another group can assign a question. History deliberately survives deletion.
export async function assignment(group:string,now=new Date()){
 const {day,index:publicQuestion}=dailyQuestion(questions.length,now),context=groupContext(group,day);
 for(let retry=0;retry<3;retry++){
  await env.DB!.batch([
   env.DB!.prepare(`INSERT OR IGNORE INTO group_questions_v3(group_id,day,question)
    SELECT ?,?,b.id FROM question_bank b
    WHERE b.id<?
    AND EXISTS(SELECT 1 FROM friend_groups WHERE id=?)
    AND NOT EXISTS(SELECT 1 FROM group_questions_v3 h WHERE h.group_id=? AND h.question=b.id)
    AND NOT EXISTS(SELECT 1 FROM group_questions_v3 t WHERE t.day=? AND t.question=b.id)
    AND NOT EXISTS(SELECT 1 FROM group_members m JOIN dilemma_seen_v3 s ON s.player=m.player AND s.question=b.id WHERE m.group_id=?)
    AND NOT EXISTS(SELECT 1 FROM group_questions_v3 x WHERE x.group_id=? AND x.day=?)
    ORDER BY (SELECT COUNT(*) FROM group_members gm JOIN dilemma_seen_v3 hs ON hs.player=gm.player
     WHERE gm.group_id=? AND hs.question BETWEEN (b.id/5)*5 AND (b.id/5)*5+4),
    CASE WHEN b.id=? THEN 1 ELSE 0 END,RANDOM() LIMIT 1`).bind(group,day,questions.length,group,group,day,group,group,day,group,publicQuestion),
   env.DB!.prepare(`INSERT OR IGNORE INTO dilemma_seen_v3(player,question,context)
    SELECT m.player,q.question,? FROM group_members m JOIN group_questions_v3 q ON q.group_id=m.group_id
    WHERE m.group_id=? AND q.day=?`).bind(context,group,day)
  ]);
  const row=await env.DB!.prepare('SELECT question FROM group_questions_v3 WHERE group_id=? AND day=?').bind(group,day).first();
  if(row)return {day,index:Number(row.question),nextAt:nextParisMidnight(now),context};
 }
 return null;
}

export async function publicAssignment(player:string,now=new Date()){
 const {day,index:preferred}=dailyQuestion(questions.length,now),context='public:'+day;
 await env.DB!.batch([
  env.DB!.prepare(`INSERT OR IGNORE INTO public_questions_v3(player,day,question)
   SELECT ?,?,b.id FROM question_bank b WHERE b.id<?
   AND NOT EXISTS(SELECT 1 FROM dilemma_seen_v3 s WHERE s.player=? AND s.question=b.id)
   AND NOT EXISTS(SELECT 1 FROM public_questions_v3 p WHERE p.player=? AND p.day=?)
   ORDER BY (SELECT COUNT(*) FROM dilemma_seen_v3 hs WHERE hs.player=? AND hs.question BETWEEN (b.id/5)*5 AND (b.id/5)*5+4),
   CASE WHEN b.id=? THEN 0 ELSE 1 END,RANDOM() LIMIT 1`).bind(player,day,questions.length,player,player,day,player,preferred),
  env.DB!.prepare(`INSERT OR IGNORE INTO dilemma_seen_v3(player,question,context)
   SELECT player,question,? FROM public_questions_v3 WHERE player=? AND day=?`).bind(context,player,day)
 ]);
 const row=await env.DB!.prepare('SELECT question FROM public_questions_v3 WHERE player=? AND day=?').bind(player,day).first();
 return row?{day,index:Number(row.question),nextAt:nextParisMidnight(now),context}:null;
}

export async function groupSnapshot(group:{id:unknown,name:unknown,invite:unknown,owner:unknown},player:string,now=new Date()){
 const daily=await assignment(String(group.id),now),day=parisDay(now);
 const seen=daily?await env.DB!.prepare('SELECT context FROM dilemma_seen_v3 WHERE player=? AND question=?').bind(player,daily.index).first():null;
 const available=!!daily&&seen?.context===daily.context;
 const own=available?await env.DB!.prepare('SELECT choice FROM dilemma_votes_v3 WHERE context=? AND day=? AND player=? AND question=?').bind(String(group.id),day,player,daily!.index).first():null;
 const rows=await env.DB!.prepare(`SELECT m.nickname,m.player,v.choice FROM group_members m
  LEFT JOIN dilemma_votes_v3 v ON v.player=m.player AND v.context=m.group_id AND v.day=? AND v.question=?
  WHERE m.group_id=? ORDER BY m.nickname COLLATE NOCASE`).bind(day,daily?.index??-1,group.id).all();
 const counts=own?[0,0]:null;let answered=0;
 const members=rows.results.map(r=>{const voted=r.choice!==null;if(voted){answered++;if(counts)counts[Number(r.choice)]++}return {nickname:r.nickname,self:r.player===player,voted,choice:own&&voted?canonicalChoice(Number(r.choice),daily!.index,daily!.context):null}});
 return {group:{id:group.id,name:group.name,invite:group.invite,isOwner:group.owner===player},day,questionId:available?daily!.index:null,question:available?displayQuestion(daily!.index,daily!.context):null,nextAt:nextParisMidnight(now),members,answered,counts:counts&&reversed(daily!.index,daily!.context)?counts.reverse():counts,hasVoted:!!own,choice:own?canonicalChoice(Number(own.choice),daily!.index,daily!.context):null,available,unavailableReason:available?null:daily?'Tu as déjà rencontré le dilemme de ce groupe ailleurs. Reviens demain pour un inédit commun à tous les membres.':'Aucun dilemme encore inédit pour tous les membres. Le catalogue doit être enrichi avant de continuer sans répétition.'};
}
