import {build} from 'vite';
import react from '@vitejs/plugin-react';
import {resolve} from 'node:path';
import {writeFile,readFile} from 'node:fs/promises';
const outDir=resolve('dist/pages');
await build({configFile:false,root:resolve('pages'),base:'/DILEMME-/',publicDir:resolve('public'),plugins:[react()],build:{outDir,emptyOutDir:true},css:{postcss:{plugins:[]}}});
const manifest=JSON.parse(await readFile('public/manifest.webmanifest','utf8'));
manifest.id=manifest.start_url=manifest.scope='./';
for(const icon of manifest.icons)icon.src=icon.src.replace(/^\//,'./');
await writeFile(resolve(outDir,'manifest.webmanifest'),JSON.stringify(manifest));
await writeFile(resolve(outDir,'.nojekyll'),'');
// Resolve notification links against the service worker scope, including the repository path.
let sw=await readFile('public/sw.js','utf8');
sw=sw.replaceAll("'/mascot-icon-192-v1.png'","new URL('mascot-icon-192-v1.png',self.registration.scope).href")
.replaceAll("url:'/'","url:self.registration.scope")
.replaceAll("client.navigate('/')","client.navigate(self.registration.scope)")
.replaceAll("self.clients.openWindow('/')","self.clients.openWindow(self.registration.scope)");
await writeFile(resolve(outDir,'sw.js'),sw);
