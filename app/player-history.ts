export const HISTORY_CATALOGUE='everyday-v3';
export const HISTORY_KEY='dilemme-daily-history';
export type HistoryEntry={question:string[],choice:number,catalogueVersion:string};

// Only the visible decision diary is cleaned. Player identity, membership,
// notification preferences and the server's exclusion history are untouched.
export function loadHistory(storage:Pick<Storage,'getItem'|'setItem'>):Record<string,HistoryEntry>{
 const clean:Record<string,HistoryEntry>={};
 try{
  const raw=JSON.parse(storage.getItem(HISTORY_KEY)||'{}');
  if(raw&&typeof raw==='object'&&!Array.isArray(raw)){
   for(const [day,value] of Object.entries(raw)){
    const entry=value as Partial<HistoryEntry>|null;
    if(/^\d{4}-\d{2}-\d{2}$/.test(day)&&entry?.catalogueVersion===HISTORY_CATALOGUE&&
     Array.isArray(entry.question)&&entry.question.length>=4&&entry.question.every(q=>typeof q==='string')&&
     (entry.choice===0||entry.choice===1))clean[day]=entry as HistoryEntry;
   }
  }
 }catch{/* An invalid diary must not interrupt restoring the player's identity. */}
 try{storage.setItem(HISTORY_KEY,JSON.stringify(clean))}catch{}
 return clean;
}
