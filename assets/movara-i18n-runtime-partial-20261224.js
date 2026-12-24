/* MOVARA localization draft. Translates only bundled, explicitly reviewed public
   UI strings; never sends text, diary records or user input to a service.
   Clinical source data, exercise state, timers, storage keys and route ids stay Catalan. */
(function(){
"use strict";
const D=window.MOVARA_LOCALE_CATALOG||{}, languages={ca:"Català",es:"Español",en:"English",ar:"العربية"}, labels={ca:"Idioma",es:"Idioma",en:"Language",ar:"اللغة"};
const key="movara.language.v1",embedded=window.MOVARA_EMBEDDED===true;let lang=Object.hasOwn(languages,window.MOVARA_INITIAL_LANGUAGE)?window.MOVARA_INITIAL_LANGUAGE:"ca";if(!embedded)try{const v=localStorage.getItem(key);if(Object.hasOwn(languages,v))lang=v}catch{}
const MISS=new Set(), sourceText=new WeakMap(), sourceAttr=new WeakMap(), scopeSelectors="script,style,noscript,textarea,input,[contenteditable=true],#movara-language-picker";
const attributes=["aria-label","aria-description","aria-valuetext","title","alt","placeholder"];
const normalize=s=>s.trim().replace(/\s+/g," ");
const isNumeric=s=>/^[\d\s×·+–—:;%,./()º°′″'’✓◐–·→←≥≤]+$/.test(s);
const bidi=s=>lang==='ar'?s.replace(/[≥≤]?[0-9]+(?:[.,:/][0-9]+)*(?:\s*[×+→←–-]\s*[0-9]+(?:[.,:/][0-9]+)*)*(?:[°″+])?/g,n=>'\u2066'+n+'\u2069'):s;
const partialLabels={
 "En part":{ca:"Sessió parcial",es:"Sesión parcial",en:"Partial session",ar:"جلسة جزئية"},
 "Desar en part":{ca:"Desar sessió parcial",es:"Guardar sesión parcial",en:"Save partial session",ar:"حفظ جلسة جزئية"},
 "Fets o en part":{ca:"Fets o parcials",es:"Completados o parciales",en:"Completed or partial",ar:"مكتملة أو جزئية"},
 "entrenaments fets o en part":{ca:"entrenaments fets o parcials",es:"entrenamientos completados o parciales",en:"completed or partial workouts",ar:"تمارين مكتملة أو جزئية"},
 "✓ Feta · ◐ En part · – Avui no · · Sense marca":{ca:"✓ Feta · ◐ Sessió parcial · – Avui no · · Sense marca",es:"✓ Hecha · ◐ Sesión parcial · – Hoy no · · Sin marcar",en:"✓ Completed · ◐ Partial session · – Not today · · Not marked",ar:"✓ مكتملة · ◐ جلسة جزئية · – ليس اليوم · · غير مسجّلة"}
};
const sourceLookup=s=>partialLabels[s]||partialLabels[normalize(s)]||D[s]||D[normalize(s)];
function caPartial(s){
 if(partialLabels[s])return partialLabels[s].ca;
 if(/^\d+ entrenaments? fets? o en part$/.test(s))return s.replace(/o en part$/,'o parcials');
 if(/^Aquesta sessió: En part(?: · \d+ entrenaments? avui\.?)?$/.test(s)||/^(dilluns|dimarts|dimecres|dijous|divendres|dissabte|diumenge), \d+ de [^:]+: En part$/i.test(s))return s.replace('En part','Sessió parcial');
 return s;
}
function t(input,{track=true}={}){if(typeof input!=="string"||!input.trim())return input;if(lang==='ca'){const normalized=normalize(input),next=caPartial(normalized);return next===normalized?input:input.replace(input.trim(),next);}
 let text=normalize(input);if(isNumeric(text))return bidi(input);let known=sourceLookup(text), value=known?.[lang];
 if(typeof value==='string'&&value.trim())return input.replace(input.trim(),bidi(value));
 const dynamic=templates(text);
 if(dynamic!==null)return input.replace(input.trim(),bidi(dynamic));
 if(track&&!isNumeric(text)&&/[A-Za-zÀ-ÿ]{2}/.test(text))MISS.add(text);
 return input;
}
function choose(ca,es,en,ar){return {ca,es,en,ar}[lang]}
const lookup=k=>sourceLookup(k)?.[lang]||k;
function templates(s){let m;
 // Deliberately finite patterns for dynamic controls. Numeric operands are copied, not translated.
 if(m=s.match(/^Del (\d+\/\d+) al (\d+\/\d+)$/))return choose(s,'Del '+m[1]+' al '+m[2],'From '+m[1]+' to '+m[2],'من '+m[1]+' إلى '+m[2]);
 if(m=s.match(/^(\d+) sess\.$/))return choose(s,m[1]+' ses.',m[1]+' sess.',m[1]+' جلسة');
 if(m=s.match(/^Dolor:\s*(\d+)\s*→\s*(\d+)$/))return lookup('Dolor')+': '+m[1]+' → '+m[2];
 if(m=s.match(/^(Dilluns|Dimarts|Dimecres|Dijous|Divendres|Dissabte|Diumenge), (\d+) de (gener|febrer|març|abril|maig|juny|juliol|agost|setembre|octubre|novembre|desembre)$/i)){let full=templates(m[1].toLowerCase()+', '+m[2]+' de '+m[3]+': Sense marca');return full?full.split(': ')[0]:null}
 if(m=s.match(/^(\d+) entrenaments?$/))return choose(s,m[1]+(m[1]==='1'?' entrenamiento':' entrenamientos'),m[1]+(m[1]==='1'?' workout':' workouts'),m[1]+' جلسة تمرين');
 if(m=s.match(/^(\d+) min$/))return choose(s,m[1]+' min',m[1]+' min',m[1]+' دقيقة');
 if(m=s.match(/^(\d+) sèries de (\d+) a (\d+) repeticions · (\d+) s de descans entre sèries$/))return choose(s,m[1]+' series de '+m[2]+' a '+m[3]+' repeticiones · '+m[4]+' s de descanso entre series',m[1]+' sets of '+m[2]+' to '+m[3]+' reps · '+m[4]+' s rest between sets',m[1]+' مجموعات من '+m[2]+' إلى '+m[3]+' تكرارًا · '+m[4]+' ثانية راحة بين المجموعات');
 if(m=s.match(/^(.+?)\. Veure programa i nivells disponibles$/)){let name=lookup(m[1].replace(/!\.$/,'!'));if(name!==m[1]||sourceLookup(m[1]))return name+choose('. Veure programa i nivells disponibles','. Ver programa y niveles disponibles','. View program and available levels','. عرض البرنامج والمستويات المتاحة')}
 if(m=s.match(/^Nivell (\d+): (.+?)\. (\d+) exercicis · (sessió guiada|circuit guiat)\.$/)){let name=lookup(m[2]), type=lookup(m[4]);return choose('Nivell','Nivel','Level','المستوى')+' '+m[1]+': '+name+'. '+m[3]+' '+lookup('Exercicis').toLocaleLowerCase()+' · '+type+'.'}
 if(m=s.match(/^Contingut de la sessió (.+)$/))return choose('Contingut de la sessió ','Contenido de la sesión ','Session contents: ','محتوى الجلسة: ')+lookup(m[1]);
 if(m=s.match(/^Progrés de la sessió: exercici (\d+) de (\d+)$/))return choose('Progrés de la sessió: exercici ','Progreso de la sesión: ejercicio ','Session progress: exercise ','تقدّم الجلسة: التمرين ')+templates(m[1]+' de '+m[2]);
 if((m=s.match(/^(.+?): (.+)$/))&&sourceLookup(m[1])&&sourceLookup(m[2]))return lookup(m[1])+': '+lookup(m[2]);
 if(m=s.match(/^(dilluns|dimarts|dimecres|dijous|divendres|dissabte|diumenge), (\d+) de (gener|febrer|març|abril|maig|juny|juliol|agost|setembre|octubre|novembre|desembre): (.+)$/)){const days=['dilluns','dimarts','dimecres','dijous','divendres','dissabte','diumenge'];const months=['gener','febrer','març','abril','maig','juny','juliol','agost','setembre','octubre','novembre','desembre'];const di=days.indexOf(m[1]),mi=months.indexOf(m[3]);const d=choose(days,['lunes','martes','miércoles','jueves','viernes','sábado','domingo'],['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],['الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت','الأحد'])[di];const mo=choose(months,['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],['January','February','March','April','May','June','July','August','September','October','November','December'],['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'])[mi];return d+', '+m[2]+choose(' de ',' de ',' ',' ')+mo+': '+lookup(m[4]);}
 if(m=s.match(/^(\d+)\. (.+)$/)){let n=lookup(m[2]);if(n!==m[2]||sourceLookup(m[2]))return m[1]+'. '+n}
 if(m=s.match(/^(\d+) s per al canvi$/))return choose(s,m[1]+' s para el cambio',m[1]+' s until change',m[1]+' ثانية حتى التغيير');
 if(m=s.match(/^Casella (\d+), (.+)$/))return choose('Casella','Casilla','Square','الخانة')+' '+m[1]+', '+lookup(m[2]);
 if(s.includes(' · ')){let parts=s.split(' · ');if(parts.every(x=>sourceLookup(x)||isNumeric(x)))return parts.map(x=>lookup(x)).join(' · ');}
 if(m=s.match(/^(\d+) exercicis(?: · (?:Sessió|sessió) guiada)?$/i)){let tail=s.includes('·')?' · '+lookup('Sessió guiada'):'';return m[1]+' '+lookup('Exercicis').toLocaleLowerCase()+tail}
 if(m=s.match(/^(\d+) sèries fetes · (\d+) exercicis saltats\.$/))return choose(s,m[1]+' series hechas · '+m[2]+' ejercicios saltados.',m[1]+' sets completed · '+m[2]+' exercises skipped.',m[1]+' مجموعات مكتملة · '+m[2]+' تمارين تم تجاوزها.');
 if(m=s.match(/^ADAPTACIÓ (\d+) DE (\d+)$/i))return choose(s,'ADAPTACIÓN '+m[1]+' DE '+m[2],'ADAPTATION '+m[1]+' OF '+m[2],'التكييف '+m[1]+' من '+m[2]);
 if(m=s.match(/^Següent:\s*(.+)$/)){let next=sourceLookup(m[1])?lookup(m[1]):templates(m[1]);if(next)return choose('Següent:','Siguiente:','Next:','التالي:')+' '+next}
 if(m=s.match(/^Següent exercici (\d+) de (\d+)$/))return lookup('Següent exercici')+' '+templates(m[1]+' de '+m[2]);
 if(m=s.match(/^Inicia (\d+)″$/))return choose(s,'Inicia '+m[1]+'″','Start '+m[1]+'″','ابدأ '+m[1]+' ثانية');
 if(m=s.match(/^Direccions · (\d+) indicacions$/))return choose(s,'Direcciones · '+m[1]+' indicaciones','Directions · '+m[1]+' prompts','الاتجاهات · '+m[1]+' إشارات');
 if(m=s.match(/^(\d+) s per canvi$/))return choose(s,m[1]+' s por cambio',m[1]+' s per change',m[1]+' ثانية لكل تغيير');
 if(m=s.match(/^Canvi cada (\d+) segons$/))return choose(s,'Cambio cada '+m[1]+' segundos','Changes every '+m[1]+' seconds','تغيير كل '+m[1]+' ثانية');
 if(m=s.match(/^([0-9+×–″\s]+?)(?: (per costat|per cama))? · descans (\d+:\d+)(?: · (\d+) s entre blocs)?$/)){let result=m[1].trim()+(m[2]?' '+lookup(m[2]):'')+' · '+choose('descans','descanso','rest','راحة')+' '+m[3];if(m[4])result+=' · '+m[4]+choose(' s entre blocs',' s entre bloques',' s between blocks',' ثانية بين الأجزاء');return result}
 if(m=s.match(/^· (\d+) repeticions amb bona velocitat\. (\d+) s entre blocs · (\d+:\d+) entre sèries\.$/))return choose(s,'· '+m[1]+' repeticiones con buena velocidad. '+m[2]+' s entre bloques · '+m[3]+' entre series.','· '+m[1]+' reps at good speed. '+m[2]+' s between blocks · '+m[3]+' between sets.','· '+m[1]+' تكرارات بسرعة جيدة. '+m[2]+' ثانية بين الأجزاء · '+m[3]+' بين المجموعات.');
 if(m=s.match(/^(\d+) sèries de (\d+(?:[–-]\d+)?) segons per cama$/))return choose(s,m[1]+' series de '+m[2]+' segundos por pierna',m[1]+' sets of '+m[2]+' seconds per leg',m[1]+' مجموعات مدة كل منها '+m[2]+' ثانية لكل ساق');
 if(m=s.match(/^(\d+) de (\d+)$/))return choose(s,m[1]+' de '+m[2],m[1]+' of '+m[2],m[1]+' من '+m[2]);
 if(m=s.match(/^(Exercici|Sèrie|Volta|Ronda|Bloc|Costat) (\d+) de (\d+)(.*)$/)){let label=lookup(m[1]);let tail=m[4];if(tail){let tm=tail.match(/^\s*·\s*(Braç|Cama) (dret|dreta|esquerre|esquerra)$/);if(tm){tail=' · '+(lang==='en'?lookup(tm[2])+' '+lookup(tm[1]).toLowerCase():lookup(tm[1])+' '+lookup(tm[2]));}else {const k=tail.replace(/^\s*·\s*/,'').trim();tail=sourceLookup(k)?' · '+lookup(k):t(tail,{track:false})}}return label+' '+m[2]+choose(' de ',' de ',' of ',' من ')+m[3]+tail}
 if(m=s.match(/^(\d+) (dies|dia) amb exercici$/))return choose(s,m[1]+(m[1]==='1'?' día con ejercicio':' días con ejercicio'),m[1]+(m[1]==='1'?' active day':' active days'),m[1]+' يومًا مع تمرين');
 if(m=s.match(/^(\d+) entrenaments? fets? o en part$/))return choose(s,m[1]+' entrenamientos completados o parciales',m[1]+' completed or partial workouts',m[1]+' جلسة مكتملة أو جزئية');
 if(m=s.match(/^(\d+) entrenaments? avui\.?$/))return choose(s,m[1]+(m[1]==='1'?' entrenamiento hoy':' entrenamientos hoy'),m[1]+(m[1]==='1'?' workout today':' workouts today'),m[1]+' جلسة تمرين اليوم');
 if(m=s.match(/^(.+?) · Nivell (\d+)$/)){let name=lookup(m[1]);if(name!==m[1]||sourceLookup(m[1]))return name+' · '+choose('Nivell','Nivel','Level','المستوى')+' '+m[2]}
 if(m=s.match(/^Nivell (\d+)$/i))return choose('Nivell','Nivel','Level','المستوى')+' '+m[1];
 if(m=s.match(/^Demostració:\s*(.+)$/)){let n=lookup(m[1]);if(n!==m[1]||sourceLookup(m[1]))return choose('Demostració:','Demostración:','Demonstration:','عرض توضيحي:')+' '+n}
 if(m=s.match(/^Aquesta sessió:\s*(.+?)\s*·\s*(\d+) entrenaments? avui\.?$/)){const status=lookup(m[1]);let n=m[2];if(status!==m[1]||sourceLookup(m[1]))return choose('Aquesta sessió:','Esta sesión:','This session:','هذه الجلسة:')+' '+status+' · '+templates(n+' entrenaments avui')+'.'}
 if(m=s.match(/^Aquesta sessió encara no està marcada\.\s*·\s*(\d+) entrenaments? avui\.?$/))return lookup('Aquesta sessió encara no està marcada.')+' · '+templates(m[1]+' entrenaments avui')+'.';
 if(m=s.match(/^([0-9–+×\s]+)\s+(repeticions|segons|minuts|moviments|passos|sèries|voltes)(.*)$/)){let u=lookup(m[2]);if(u!==m[2]||sourceLookup(m[2])){let tail=m[3].trim();if(!tail||sourceLookup(tail))return m[1].trim()+' '+u+(tail?' '+lookup(tail):'')}}
 if(m=s.match(/^(←|→)\s*(.+)$/)){let translated=lookup(m[2]);if(translated!==m[2]||sourceLookup(m[2]))return (m[1]=== '←'&&lang==='ar'?'→':m[1])+' '+translated}
 return null;
}
function scope(node){const el=node.nodeType===Node.ELEMENT_NODE?node:node.parentElement;return el&&!el.closest(scopeSelectors);}
function localText(node){if(!scope(node))return;if(node.parentElement?.tagName==='OPTION'&&!node.parentElement.hasAttribute('value'))node.parentElement.value=node.parentElement.value;let cur=node.nodeValue||'', rec=sourceText.get(node);
 if(!rec||cur!==rec.last){rec={src:cur,last:cur};sourceText.set(node,rec);}
 let next=t(rec.src);rec.last=next;if(cur!==next)node.nodeValue=next;
}
function localAttrs(el){if(!scope(el))return;let rec=sourceAttr.get(el);if(!rec){rec={};sourceAttr.set(el,rec)}
 for(let a of attributes){let cur=el.getAttribute(a);if(cur===null)continue;let r=rec[a];if(!r||cur!==r.last)r=rec[a]={src:cur,last:cur};let next=t(r.src);r.last=next;if(next!==cur)el.setAttribute(a,next);}
}
function visit(node){if(node.nodeType===Node.TEXT_NODE){localText(node);return}if(node.nodeType!==Node.ELEMENT_NODE||!scope(node))return;localAttrs(node);const walker=document.createTreeWalker(node,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,{acceptNode(n){return scope(n)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}});let cur;while(cur=walker.nextNode()){if(cur.nodeType===Node.TEXT_NODE)localText(cur);else localAttrs(cur)}}
const uk='<svg viewBox="0 0 60 40" preserveAspectRatio="xMidYMid slice"><rect width="60" height="40" fill="#163875"/><path d="M0 0L60 40M60 0L0 40" stroke="#fff" stroke-width="9"/><path d="M0 0L60 40M60 0L0 40" stroke="#d52437" stroke-width="3"/><path d="M30 0V40M0 20H60" stroke="#fff" stroke-width="13"/><path d="M30 0V40M0 20H60" stroke="#d52437" stroke-width="7"/></svg>';
function flag(l){const e=document.createElement('span');e.className='movara-lang-flag movara-lang-'+l;e.setAttribute('aria-hidden','true');if(l==='en')e.innerHTML=uk;if(l==='ar')e.textContent='ع';return e}
function makePicker(){const picker=document.createElement('details');picker.id='movara-language-picker';picker.className='movara-lang-picker';picker.innerHTML='<summary class="movara-lang-current"><span class="movara-current-name"></span><span class="movara-lang-chevron" aria-hidden="true">⌄</span></summary><div class="movara-lang-menu" role="group"></div>';
 const menu=picker.querySelector('.movara-lang-menu');for(let l of Object.keys(languages)){const btn=document.createElement('button');btn.type='button';btn.dataset.lang=l;btn.lang=l;btn.append(flag(l));const name=document.createElement('span');name.textContent=languages[l];name.dir=l==='ar'?'rtl':'ltr';btn.append(name);menu.append(btn);btn.addEventListener('click',()=>{setLanguage(l);picker.open=false;picker.querySelector('summary').focus()})}
 return picker}
function updatePicker(){const p=document.querySelector('#movara-language-picker');if(!p)return;const s=p.querySelector('summary'),old=s.querySelector('.movara-lang-flag');if(old)old.remove();s.prepend(flag(lang));s.querySelector('.movara-current-name').textContent=languages[lang];s.setAttribute('aria-label',labels[lang]+': '+languages[lang]);p.querySelector('.movara-lang-menu').setAttribute('aria-label',labels[lang]);for(let btn of p.querySelectorAll('button[data-lang]'))btn.setAttribute('aria-pressed',String(btn.dataset.lang===lang))}
function mountPicker(){if(embedded||!document.body)return;let p=document.querySelector('#movara-language-picker');let header=document.querySelector('.public-beta-app:has(.movara-shoulder3-focus) .patient-route-header')||document.querySelector('.public-beta-topbar,.shell>.header,main>.header,main>header,body>header');
 if(!header){let wrapper=document.querySelector('#movara-lang-fallback');if(!wrapper){wrapper=document.createElement('div');wrapper.id='movara-lang-fallback';document.body.prepend(wrapper)}header=wrapper}
 if(p&&p.parentNode===header)return;if(!p)p=makePicker();header.append(p);updatePicker();}
function apply(){document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.documentElement.dataset.movaraLang=lang;MISS.clear();if(document.body)visit(document.body);mountPicker();updatePicker();if(!document.__movaraTitle)document.__movaraTitle=document.title;document.title=t(document.__movaraTitle);}
function setLanguage(l){if(!Object.hasOwn(languages,l))return;lang=l;if(!embedded)try{localStorage.setItem(key,l)}catch{}apply();document.dispatchEvent(new CustomEvent('movara-language-changed',{detail:{lang}}));if(!embedded)for(const iframe of document.querySelectorAll('iframe'))try{iframe.contentWindow.postMessage({type:'movara-language',lang},'*')}catch{}}
let pending=false;const changed=new Set();
function schedule(){if(pending)return;pending=true;queueMicrotask(()=>{pending=false;for(let n of changed){if(n.isConnected)visit(n)}changed.clear();mountPicker()})}
function start(){if(!document.body)return;apply();const observer=new MutationObserver(records=>{for(let r of records){if(r.type==='characterData'){if(scope(r.target))changed.add(r.target)}else if(r.type==='attributes'){if(scope(r.target))changed.add(r.target)}else {for(let n of r.addedNodes)if(scope(n))changed.add(n)}}schedule()});observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attributes});document.addEventListener('click',e=>{const p=document.querySelector('#movara-language-picker');if(p&&!p.contains(e.target))p.open=false});document.addEventListener('keydown',e=>{if(e.key==='Escape'){const p=document.querySelector('#movara-language-picker');if(p?.open){p.open=false;p.querySelector('summary').focus()}}})}
function embed(source){if(embedded||typeof source!=='string')return source;const payload=window.MOVARA_LOCALE_FRAME_CODE;if(!payload)return source;const cfg='window.MOVARA_EMBEDDED=true;window.MOVARA_INITIAL_LANGUAGE='+JSON.stringify(lang)+';window.MOVARA_LOCALE_CATALOG='+JSON.stringify(payload.catalog).replace(/</g,'\\u003c')+';';const scriptOpen='<scr'+'ipt>',scriptClose='</scr'+'ipt>';return source.replace('</head>','<style>'+payload.css+'</style>'+scriptOpen+cfg+payload.code.replace(/<\/script/gi,'<\\/script')+scriptClose+'</head>');}
window.MovaraLocale={t,setLanguage,embed,get language(){return lang},missing:()=>[...MISS],get locale(){return {ca:'ca-ES',es:'es-ES',en:'en-GB',ar:'ar'}[lang]}};
if(embedded)window.addEventListener('message',e=>{if(e.source===window.parent&&e.data?.type==='movara-language'&&Object.hasOwn(languages,e.data.lang))setLanguage(e.data.lang)});
document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
