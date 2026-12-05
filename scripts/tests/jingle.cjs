const fs=require('node:fs'),ts=require('typescript'),assert=require('node:assert/strict');
async function scenario(props,{reject=false}={}){
 const effects=[],refs=[],states=[],listeners=new Map(),audioEvents=new Map();let calls=0,pauses=0;
 const track={currentTime:7,volume:.1,src:'',getAttribute(){return this.src||null},pause(){pauses++},play(){calls++;return reject?Promise.reject(Error('autoplay')):Promise.resolve()},addEventListener(k,f){audioEvents.set(k,f)},removeEventListener(k){audioEvents.delete(k)}};
 const document={visibilityState:'visible',addEventListener(k,f){listeners.set(k,f)},removeEventListener(k){listeners.delete(k)}};
 const module={exports:{}};
 const code=ts.transpileModule(fs.readFileSync('app/SuspenseJingle.tsx','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX}}).outputText;
 new Function('require','exports','module','document',code)((name)=>name==='react'?{useRef:()=>{const r={current:null};refs.push(r);return r},useEffect:f=>effects.push(f),useState:()=>[false,v=>states.push(v)]}:name==='./api-client'?{appUrl:()=> 'https://example.test/DILEMME-/'}:require(name),module.exports,module,document);
 module.exports.default(props);refs[0].current=track;const cleanup=effects[0]();await new Promise(r=>setImmediate(r));
 return {track,states,listeners,audioEvents,document,cleanup,unblock(){reject=false},calls:()=>calls,pauses:()=>pauses};
}
(async()=>{
 let s=await scenario({questionKey:'day-1',active:true,muted:false});assert.equal(s.calls(),1);assert.equal(s.track.volume,1);assert.equal(s.track.src,'https://example.test/DILEMME-/dilemme-suspense.mp3');
 s.listeners.get('pointerdown')();assert.equal(s.calls(),1);
 s.document.visibilityState='hidden';s.listeners.get('visibilitychange')();assert.equal(s.pauses(),2);
 s.document.visibilityState='visible';s.listeners.get('visibilitychange')();assert.equal(s.calls(),2);
 s.audioEvents.get('ended')();s.listeners.get('pointerdown')();assert.equal(s.calls(),2);
 s.cleanup();assert.equal(s.track.currentTime,0);assert.equal(s.listeners.size,0);assert.equal(s.audioEvents.size,0);
 for(const props of [{active:false,muted:false},{active:true,muted:true}]){s=await scenario({questionKey:'day',...props});assert.equal(s.calls(),0);assert.equal(s.listeners.size,0)}
 s=await scenario({questionKey:'day',active:true,muted:false},{reject:true});assert.equal(s.states.at(-1),true);s.unblock();s.listeners.get('pointerdown')();await new Promise(r=>setImmediate(r));assert.equal(s.states.at(-1),false);assert.equal(s.calls(),2);s.cleanup();
 console.log('PASS jingle: full volume, single play, background pause/resume, mute/inactive silence, autoplay recovery, cleanup');
})().catch(e=>{console.error(e);process.exit(1)});
