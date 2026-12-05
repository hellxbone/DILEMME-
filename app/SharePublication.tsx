"use client";
import {useState} from 'react';
export const promotionText='⚡ Tu crois connaître tes potes ? Viens vérifier !\n\nDILEMME : crée ton groupe, invite ta bande et réponds chaque jour à un dilemme du quotidien. Deux choix, puis découvrez qui pense comme qui ! 😏\n\nhttps://hellxbone.github.io/DILEMME-/?apercu=2\n\n#Dilemme #EntrePotes #JeuEntreAmis #TuChoisisQuoi #JeuGratuit';
export default function SharePublication({text=promotionText}:{text?:string}){
const [message,setMessage]=useState('');
async function copy(){try{await navigator.clipboard.writeText(text);setMessage('Texte, lien et hashtags copiés. Colle-les dans ta publication Facebook.')}catch{setMessage('Sélectionne le texte ci-dessous et copie-le.')}}
async function share(){try{if(navigator.share)await navigator.share({title:'DILEMME',text});else await copy()}catch{setMessage('Tu peux aussi copier le texte ci-dessous.')}}
return <details className="panel publication-panel"><summary>📣 Texte et hashtags à partager</summary><p className="quiet">Sur Facebook, colle ce texte dans « Quoi de neuf ? ».</p><label className="group-label">Publication prête à copier<textarea className="publication-text" readOnly value={text} onFocus={e=>e.target.select()} rows={8}/></label><button className="secondary" onClick={copy}>Copier le texte + hashtags</button><button className="share" onClick={share}>Partager le texte complet</button><p className="quiet" role="status">{message}</p></details>
}
