"use client";
import {useCallback,useEffect,useRef,useState} from 'react';
import {apiFetch} from './api-client';
export const walletChanged=()=>window.dispatchEvent(new Event('dilemme-wallet'));
export function useLightning(player:string){
 const generation=useRef(0);
 const [wallet,setWallet]=useState<{balance:number,earnedToday:boolean,cost:number}|null>(null),[error,setError]=useState('');
 const refresh=useCallback(async()=>{if(!player)return;const version=++generation.current;try{const r=await apiFetch('/api/lightning?player='+encodeURIComponent(player),{cache:'no-store'});const d:any=await r.json();if(!r.ok)throw Error(d.error);if(version===generation.current){setWallet(d);setError('')}}catch{if(version===generation.current)setError('Tes éclairs sont momentanément indisponibles.')}},[player]);
 useEffect(()=>{setWallet(null);refresh();const focus=()=>{if(document.visibilityState==='visible')refresh()};const timer=setInterval(refresh,60000);window.addEventListener('dilemme-wallet',refresh);document.addEventListener('visibilitychange',focus);return()=>{generation.current++;clearInterval(timer);window.removeEventListener('dilemme-wallet',refresh);document.removeEventListener('visibilitychange',focus)}},[refresh]);
 return {wallet,error,refresh};
}
export function LightningBadge({player,onClick}:{player:string,onClick:()=>void}){const {wallet}=useLightning(player);return <button className="lightning-badge" onClick={onClick} aria-label={wallet?`Mes ${wallet.balance} éclairs`:'Mes éclairs'}>⚡ {wallet?.balance??'…'}</button>}
export function LightningPanel({player}:{player:string}){const {wallet,error,refresh}=useLightning(player);return <section className="panel lightning-panel"><h3>⚡ {wallet?.balance??'…'} éclair{wallet?.balance===1?'':'s'}</h3><p>Un éclair par jour où tu votes, même dans plusieurs groupes.</p><p className="quiet">{wallet?.earnedToday?'Ton éclair du jour est gagné !':'Vote à un dilemme pour gagner ton éclair du jour.'}</p><p><strong>15 ⚡ = ton propre dilemme bonus pour tes potes.</strong></p><p className="quiet">Dans Mes groupes, ouvre un groupe puis « Créer mon dilemme ». Ton bonus s’ajoute à celui du jour.</p>{error&&<p role="alert">{error}<button className="secondary" onClick={refresh}>Réessayer</button></p>}</section>}
