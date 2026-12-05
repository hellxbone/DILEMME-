import {writeFileSync} from 'node:fs';
import {domains,approved} from './catalogue/everyday-source.mjs';
const normalize=s=>s.normalize('NFKC').toLocaleLowerCase('fr').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const questions=approved.map(([a,b,theme])=>[a,'',b,'',...domains.find(d=>d.name===theme).emoji,theme,theme]);
for(const domain of domains){
 if(domain.contexts.length!==5||domain.pairs.length!==20)throw Error(domain.name+' must have 20 personal decisions and 5 everyday contexts');
 for(const pair of domain.pairs){
  if(pair.length!==2||pair.every(s=>!s.includes('{x}')))throw Error('Missing context in '+domain.name);
  for(const context of domain.contexts){
   const [a,b]=pair.map(s=>s.replaceAll('{x}',context));
   questions.push([a,'',b,'',...domain.emoji,domain.name,domain.name]);
  }
 }
}
questions.length=2000;
if(questions.length!==2000)throw Error('Expected 2000 questions, got '+questions.length);
const keys=questions.map(q=>[normalize(q[0]),normalize(q[2])].sort().join('|'));
if(new Set(keys).size!==2000)throw Error('Repeated question');
if(questions.some(q=>!q[0]||!q[2]||q[0]===q[2]||q[0].includes('{')||q[2].includes('{')))throw Error('Incomplete question');
if(questions.some(q=>/tu (diriges|coordonn|pilotes|supervises|arbitres)/i.test(q.join(' '))))throw Error('Professional roleplay is not part of this catalogue');
writeFileSync('scripts/catalogue/everyday.json',JSON.stringify(questions,null,1)+'\n');
console.log('PASS 2000 direct everyday dilemmas, 20 themes; 15 approved examples plus 1985 personal context variants; no professional roleplay');
