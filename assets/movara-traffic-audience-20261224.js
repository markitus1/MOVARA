/* MOVARA opt-in aggregate audience measurement. No patient diary access, no IDs. */
(()=>{
'use strict';
if(window.top!==window.self)return;
const tag=document.currentScript,endpoint=tag?.dataset.endpoint;
if(!endpoint)return; // Candidate is inert until the approved endpoint is configured.
let url;
try {url=new URL(endpoint);if((url.protocol!=='https:'&&!(tag.dataset.test==='1'&&url.protocol==='http:'&&url.hostname==='127.0.0.1'))||url.search||url.hash||url.username||url.password||url.pathname!=='/event')return;}catch{return;}
const pref='movara.analytics.choice.v1';
let choice=null,begin=null;
const blocked=()=>navigator.globalPrivacyControl===true||navigator.doNotTrack==='1';
try{choice=localStorage.getItem(pref)}catch{}
const permitted=()=>choice==='yes'&&!blocked();
function emit(event, seconds){
 if(!permitted())return false;
 if(event!=='view')return false;
 const payload={v:1,event:'view',seconds};
 try{fetch(url.href,{method:'POST',body:JSON.stringify(payload),headers:{'Content-Type':'text/plain'},credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',redirect:'error',keepalive:true,mode:'cors'}).catch(()=>{});return true;}catch{return false;}
}
function visible(){if(permitted()&&document.visibilityState==='visible'&&begin===null)begin=performance.now()}
function closeView(){
 if(begin===null)return;
 const elapsed=Math.max(0,performance.now()-begin);
 begin=null;
 // Report a visible interval only once. Time is approximate in 30s bins, max 2h.
 const seconds=Math.min(7200,Math.round(elapsed/30000)*30);
 emit('view',seconds);
}
function visibility(){if(document.visibilityState==='visible')visible();else closeView()}
window.addEventListener('pagehide',closeView);window.addEventListener('pageshow',visible);
document.addEventListener('visibilitychange',visibility);
window.addEventListener('storage',e=>{if(e.key===pref||e.key===null){try{choice=localStorage.getItem(pref)}catch{choice=null}begin=null;visible();renderPreference()}});
function updateChoice(value){
 begin=null;
 try{localStorage.setItem(pref,value);choice=value}catch{choice=null;}
 visible();renderPreference();
}
let section=null;
function renderPreference(){
 if(!section)return;
 section.replaceChildren();
 if(choice===null&&!blocked()){document.body.prepend(section);section.style.margin='10px auto';}else{document.body.append(section);section.style.margin='12px auto 68px';}
 const p=document.createElement('p');p.style.margin='0 0 8px';
 const text=blocked()?'El navegador ha indicat que no vol mesurament d’ús.':choice==='yes'?'Estadístiques agregades: activades.':choice==='no'?'Estadístiques agregades: desactivades.':'Ens ajudes a millorar MOVARA? Si vols, permet un recompte de les obertures i del temps visible. És opcional i no afecta els exercicis.';
 p.textContent=text;section.append(p);
 if(blocked())return;
 const detail=document.createElement('details'),sum=document.createElement('summary');sum.textContent='Privadesa d’ús';detail.append(sum);
 const note=document.createElement('p');note.textContent="MOVARA és un projecte personal de Marc Marzo. Si hi dones permís, enviem a Cloudflare només una obertura i una estimació de temps visible, sense cookies d'identificació, nom, programa, dolor ni diari. Cloudflare rep metadades de xarxa (com la IP) per comunicar-se i protegir el servei; no les guardem a la base de dades analítica, restringida a la UE. Els totals diaris es conserven 90 dies i l'allotjament pot mantenir còpies tècniques breus. Pots desactivar-ho en qualsevol moment. Per consultes de privadesa, adreça't a Marc a través del canal pel qual has rebut MOVARA. No enviïs dades de salut al proveïdor.";
 detail.append(note);const link=document.createElement("a");link.href="https://www.cloudflare.com/privacypolicy/";link.target="_blank";link.rel="noopener noreferrer";link.textContent="Política de privadesa de Cloudflare";link.style.color="#285a42";detail.append(link);section.append(detail);
 if(choice!=='yes'){const b=document.createElement('button');b.type='button';b.textContent='Permetre estadístiques';b.style.cssText='padding:9px 12px;border:1px solid #285a42;background:#285a42;color:white;border-radius:10px;font:inherit;cursor:pointer;margin:8px 8px 4px 0';b.onclick=()=>updateChoice('yes');section.append(b)}
 if(choice!=='no'){const b=document.createElement('button');b.type='button';b.textContent=choice==='yes'?'Desactivar estadístiques':'No, gràcies';b.style.cssText='padding:9px 12px;border:1px solid #73877a;background:white;color:#234737;border-radius:10px;font:inherit;cursor:pointer;margin:8px 0 4px';b.onclick=()=>updateChoice('no');section.append(b)}
}
function mount(){
 if(!document.body||section)return;
 section=document.createElement('section');section.setAttribute('aria-label','Preferències de privadesa d’ús');section.style.cssText='box-sizing:border-box;max-width:680px;margin:12px auto 68px;padding:12px 16px;border:1px solid #d5dfd1;border-radius:12px;background:#f7faf4;color:#244a37;font:14px/1.45 system-ui,sans-serif;';document.body.append(section);renderPreference();visible();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
