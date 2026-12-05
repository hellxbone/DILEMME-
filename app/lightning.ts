import {env} from 'cloudflare:workers';
import {parisDay} from './daily';
export const CUSTOM_COST=15;
export const validPlayer=(s:unknown):s is string=>typeof s==='string'&&/^[-a-zA-Z0-9]{20,80}$/.test(s);
// Rewards come exclusively from accepted server votes. The key is player+Paris
// day, so retries, several groups and bonus votes can never multiply the gain.
export function participationRewardStatement(player:string,now=new Date()){
 const day=parisDay(now);
 return env.DB!.prepare(`INSERT OR IGNORE INTO lightning_daily(player,day)
  SELECT ?,? WHERE EXISTS(SELECT 1 FROM dilemma_votes_v3 WHERE player=? AND day=?)
  OR EXISTS(SELECT 1 FROM custom_votes WHERE player=? AND day=?)`).bind(player,day,player,day,player,day);
}
export async function rewardParticipation(player:string,now=new Date()){await participationRewardStatement(player,now).run()}
export async function lightningWallet(player:string,now=new Date()){
 await rewardParticipation(player,now);
 const row=await env.DB!.prepare(`SELECT
  (SELECT COUNT(*) FROM lightning_daily WHERE player=?) AS earned,
  (SELECT COALESCE(SUM(amount),0) FROM lightning_spends WHERE player=?) AS spent,
  EXISTS(SELECT 1 FROM lightning_daily WHERE player=? AND day=?) AS earned_today`).bind(player,player,player,parisDay(now)).first();
 return {balance:Number(row?.earned??0)-Number(row?.spent??0),earnedToday:!!row?.earned_today,cost:CUSTOM_COST};
}
