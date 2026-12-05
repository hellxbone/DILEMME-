// The GitHub Pages interface shares the existing DILEMME database.
const backend = 'https://dilemme-fred.nutmegfoam4.chatgpt.site';
export function apiFetch(path:string, init?:RequestInit){
  const remote = typeof location !== 'undefined' && location.hostname === 'hellxbone.github.io';
  return fetch(remote ? backend + path : path, {...init, credentials:'omit'});
}
export function appUrl(){return new URL('./', location.href).href;}

export function assetUrl(name:string){return typeof location==='undefined'?'/'+name:new URL(name,appUrl()).href}
