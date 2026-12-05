import {lightningWallet,validPlayer} from '../../lightning';
export async function GET(req:Request){
 const player=new URL(req.url).searchParams.get('player');
 if(!validPlayer(player))return Response.json({error:'Identifiant invalide'},{status:400});
 try{return Response.json(await lightningWallet(player),{headers:{'Cache-Control':'no-store'}})}
 catch{return Response.json({error:'Impossible de charger tes éclairs.'},{status:503,headers:{'Cache-Control':'no-store'}})}
}
