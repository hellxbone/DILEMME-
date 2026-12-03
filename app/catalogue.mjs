// 2,000 distinct unordered pairs from authored choices, balanced across themes.
// Original IDs remain stable so existing public votes keep their meaning.
export function createCatalogue(original, themes) {
const normalize=s=>s.normalize('NFKC').toLocaleLowerCase('fr').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const key=q=>[normalize(q[0]+' '+q[1]),normalize(q[2]+' '+q[3])].sort().join('|');
const questions=[...original],seen=new Set(questions.map(key));
const pools=themes.map(([theme,emoji,text])=>{
 const options=text.split('|');if(options.length!==16)throw Error(theme+' needs 16 options');
 const pairs=[];
 for(let gap=1;gap<16;gap++)for(let a=0;a<16;a++){const b=(a+gap)%16;if(a<b)pairs.push([options[a],'',options[b],'',emoji,emoji,theme]);}
 // Interleave shorter and longer gaps rather than following the same option through the list.
 return pairs.sort((a,b)=>{const hash=q=>[...key(q)].reduce((n,c)=>(Math.imul(n,31)+c.codePointAt(0))>>>0,2166136261);return hash(a)-hash(b)});
});
while(questions.length<2000){let added=0;for(const pool of pools){while(pool.length){const q=pool.shift(),k=key(q);if(seen.has(k))continue;questions.push(q);seen.add(k);added++;break;}if(questions.length===2000)break;}if(!added)throw Error('Insufficient unique dilemmas');}
if(seen.size!==2000)throw Error('Duplicate question');

return questions;
}
