export const PUBLIC_APP_URL='https://hellxbone.github.io/DILEMME-/';
const valid=(s:string)=>/^[-a-zA-Z0-9]{20,80}$/.test(s);
export function invitationToken(value:string){
 const text=value.trim();if(valid(text))return text;
 try{const u=new URL(text,PUBLIC_APP_URL),token=u.searchParams.get('join')||new URLSearchParams(u.hash.slice(1)).get('join')||'';return valid(token)?token:''}catch{return ''}
}
export function invitationLink(token:string){return PUBLIC_APP_URL+'?join='+encodeURIComponent(token)}
export function cleanInvitationUrl(value:string,hash=''){
 const u=new URL(value);u.searchParams.delete('join');u.hash=hash;
 return u.pathname+u.search+u.hash;
}
export function guestNickname(player:string){return 'Pote-'+player.slice(-6).toUpperCase()}
