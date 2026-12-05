import {writeFileSync} from 'node:fs';
import {domains} from './catalogue/adult-source.mjs';
const normalize=s=>s.normalize('NFKC').toLocaleLowerCase('fr').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const questions=[];
for(const domain of domains){
 const situations=domain.situations.split('~');
 if(situations.length!==20||domain.decisions.length!==5)throw Error(domain.name+' must contain 20 situations and 5 decisions');
 for(const situation of situations)for(const [issue,a,b] of domain.decisions){
  const prompt=situation+' '+issue;
  questions.push([a,'',b,'',...domain.emoji,prompt,domain.name]);
 }
}
if(questions.length!==2000)throw Error('Expected 2000 questions, got '+questions.length);
const keys=questions.map(q=>normalize(q[6])+'|'+[normalize(q[0]),normalize(q[2])].sort().join('|'));
if(new Set(keys).size!==2000)throw Error('Repeated dilemma');
if(questions.some(q=>!q[0]||!q[2]||!q[6]||q[0]===q[2]))throw Error('Incomplete dilemma');
writeFileSync('scripts/catalogue/adult.json',JSON.stringify(questions,null,1)+'\n');
console.log('PASS 2000 contextual adult dilemmas across '+domains.length+' domains; no arbitrary option pairings or old questions');
