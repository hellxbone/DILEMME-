import {env} from 'cloudflare:workers';
import {dailyQuestion,nextParisMidnight} from './daily';
import {questions} from './questions';

// A persisted assignment is stable on refresh and never reused in this group.
// A second unique index also prevents two groups sharing a question on the same day.
export async function assignment(group:string,now=new Date()){
 const {day,index:publicQuestion}=dailyQuestion(questions.length,now);
 let row=await env.DB!.prepare('SELECT question FROM group_questions WHERE group_id=? AND day=?').bind(group,day).first();
 if(!row){
  const seed=[...(group+day)].reduce((n,c)=>(Math.imul(n,31)+c.charCodeAt(0))>>>0,2166136261)%questions.length;
  await env.DB!.prepare(`INSERT OR IGNORE INTO group_questions(group_id,day,question)
   SELECT ?,?,b.id FROM question_bank b
   WHERE b.id<? AND b.id<>?
   AND NOT EXISTS(SELECT 1 FROM group_questions h WHERE h.group_id=? AND h.question=b.id)
   AND NOT EXISTS(SELECT 1 FROM group_questions t WHERE t.day=? AND t.question=b.id)
   ORDER BY (b.id-?+?) % ? LIMIT 1`).bind(group,day,questions.length,publicQuestion,group,day,seed,questions.length,questions.length).run();
  row=await env.DB!.prepare('SELECT question FROM group_questions WHERE group_id=? AND day=?').bind(group,day).first();
 }
 return row?{day,index:Number(row.question),nextAt:nextParisMidnight(now)}:null;
}

export async function groupSnapshot(group:{id:unknown,name:unknown,invite:unknown,owner:unknown},player:string,now=new Date()){
 const daily=await assignment(String(group.id),now);
 if(!daily)return null;
 const own=await env.DB!.prepare('SELECT choice FROM group_votes WHERE group_id=? AND day=? AND player=? AND question=?').bind(group.id,daily.day,player,daily.index).first();
 const rows=await env.DB!.prepare(`SELECT m.nickname,m.player,v.choice FROM group_members m
  LEFT JOIN group_votes v ON v.player=m.player AND v.group_id=m.group_id AND v.day=? AND v.question=?
  WHERE m.group_id=? ORDER BY m.nickname COLLATE NOCASE`).bind(daily.day,daily.index,group.id).all();
 const counts=own?[0,0]:null;let answered=0;
 const members=rows.results.map(r=>{const voted=r.choice!==null;if(voted){answered++;if(counts)counts[Number(r.choice)]++}return {nickname:r.nickname,self:r.player===player,voted,choice:own&&voted?Number(r.choice):null}});
 return {group:{id:group.id,name:group.name,invite:group.invite,isOwner:group.owner===player},day:daily.day,questionId:daily.index,question:questions[daily.index],nextAt:daily.nextAt,members,answered,counts,hasVoted:!!own,choice:own?Number(own.choice):null};
}
