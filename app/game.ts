export type History=Record<string,{choice:number,counts:number[]}>;
export type Progress={history:History,parties:number,days:string[],daily:string[]};
export const empty:Progress={history:{},parties:0,days:[],daily:[]};
export function shuffled(ids:number[],random= Math.random){let a=[...ids];for(let i=a.length-1;i>0;i--){let j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
export function dayKey(){return new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Paris'}).format(new Date())}
export function dailyIds(length:number,day=dayKey()){let seed=[...day].reduce((a,c)=>Math.imul(a,31)+c.charCodeAt(0)|0,7);return shuffled(Array.from({length},(_,i)=>i),()=>{seed=(Math.imul(1664525,seed)+1013904223)|0;return (seed>>>0)/4294967296}).slice(0,10)}
export function agreement(h:History){let a=Object.values(h).filter(v=>v.counts[0]+v.counts[1]>1);return {known:a.length,agree:a.filter(v=>v.counts[v.choice]>v.counts[1-v.choice]).length}}
