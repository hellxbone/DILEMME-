import {questions} from './questions';
// Stable while answering, varied between questions and contexts.
export function reversed(index:number,context:string){let hash=2166136261;for(const c of context+':'+index)hash=Math.imul(hash^c.charCodeAt(0),16777619)>>>0;return (hash&1)===1}
export function displayQuestion(index:number,context:string){const q=questions[index];return reversed(index,context)?[q[2],q[3],q[0],q[1],q[5],q[4],...q.slice(6)]:q}
export const canonicalChoice=(choice:number,index:number,context:string)=>reversed(index,context)?1-choice:choice;
