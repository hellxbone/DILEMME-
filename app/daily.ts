export function parisDay(now=new Date()){return new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Paris'}).format(now)}
export function dailyQuestion(length:number,now=new Date()){const day=parisDay(now);const ordinal=Math.floor(Date.parse(day+'T00:00:00Z')/86400000);return {day,index:(((ordinal-20790)*1531+739)%length+length)%length}}
export function nextParisMidnight(now=new Date()){const today=parisDay(now);let lo=now.getTime(),hi=lo+27*3600000;while(hi-lo>1){let mid=Math.floor((hi+lo)/2);if(parisDay(new Date(mid))===today)lo=mid;else hi=mid}return new Date(hi).toISOString()}
