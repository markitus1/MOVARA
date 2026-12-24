/* Supplemental information only. No session or privacy changes. */
(function(){
"use strict";
const rows=[
["Informació de la sessió","Información de la sesión","Session information","معلومات الجلسة"],
["Sobre l’objectiu","Sobre el objetivo","About the goal","حول الهدف"],
["Sobre la pauta desada","Sobre la pauta guardada","About the saved plan","حول الخطة المحفوظة"],
["Sobre el programa","Sobre el programa","About the program","حول البرنامج"],
["Entesos","Entendido","Got it","فهمت"],
["Cadira estable. Pausa o escurça si et cal.","Silla estable. Haz una pausa o acorta si lo necesitas.","Stable chair. Pause or shorten if needed.","كرسي ثابت. توقف مؤقتًا أو قصّر المدة إذا احتجت."],
["No cal fer-ho tot.","No hace falta hacerlo todo.","You don't have to do it all.","ليس عليك فعل كل شيء."],
["Comença amb 1 sèrie, segons la teva pauta i energia. Descansa si cal.","Empieza con 1 serie, según tu pauta y energía. Descansa si hace falta.","Start with 1 set, according to your plan and energy. Rest if needed.","ابدأ بمجموعة واحدة (1) وفق خطتك وطاقتك. استرح إذا لزم الأمر."],
["Tria una variant còmoda. Progressa amb marge i bona tècnica.","Elige una variante cómoda. Progresa con margen y buena técnica.","Choose a comfortable variation. Progress with reserve and good technique.","اختر خيارًا مريحًا. تقدّم مع الاحتفاظ بهامش من القدرة وتقنية سليمة."],
["2 sèries. Una més només si ho has acordat i les toleres bé, també l’endemà.","2 series. Una más solo si lo has acordado y las toleras bien, también al día siguiente.","2 sets. Add one only if agreed and well tolerated, including the next day.","مجموعتان (2). أضف مجموعة فقط إذا كان ذلك متفقًا عليه وتحمّلتهما جيدًا، بما في ذلك اليوم التالي."],
["RIR 2–3 · càrrega segons la tècnica.","RIR 2–3 · carga según la técnica.","RIR 2–3 · load according to technique.","RIR 2–3 · الحمل وفق التقنية."],
["Empeny amb decisió, torna amb control. Atura’t si perds velocitat o estabilitat. Només si ja ho has practicat.","Empuja con decisión y vuelve con control. Para si pierdes velocidad o estabilidad. Solo si ya lo has practicado.","Push with intent, return with control. Stop if you lose speed or stability. Only if already practised.","ادفع بقوة مضبوطة، وعد بتحكم. توقف إذا فقدت السرعة أو الثبات. فقط إذا سبق أن تدربت عليه."],
["RIR força: 3–4. Mantén velocitat i control; no busquis fatiga.","RIR fuerza: 3–4. Mantén velocidad y control; no busques fatiga.","Strength RIR: 3–4. Maintain speed and control; don't aim for fatigue.","RIR القوة: 3–4. حافظ على السرعة والتحكم ولا تسعَ إلى الإرهاق."],
["RIR força: 2–3. Progressa només amb bona tècnica i control.","RIR fuerza: 2–3. Progresa solo con buena técnica y control.","Strength RIR: 2–3. Progress only with good technique and control.","RIR القوة: 2–3. تقدّم فقط مع تقنية سليمة وتحكم."],
["No cal seguir un ordre obligatori.","No hay que seguir un orden obligatorio.","No fixed order is required.","لا يلزم اتباع ترتيب محدد."],
["Progressa al teu ritme","Progresa a tu ritmo","Progress at your own pace","تقدّم وفق وتيرتك"]
];
const D=window.MOVARA_LOCALE_CATALOG||{};for(const [ca,es,en,ar] of rows)D[ca]={es,en,ar};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon='<span aria-hidden="true" class="movara-intro-icon">i</span>';
window.movaraIntroButton=(body,title='Informació de la sessió',iconOnly=false)=>'<button type="button" class="movara-intro-button'+(iconOnly?' movara-intro-pin':'')+'" data-intro-text="'+esc(body)+'" data-intro-title="'+esc(title)+'" aria-label="'+esc(title)+'" aria-haspopup="dialog">'+icon+(iconOnly?'':esc(title))+'</button>';
window.movaraIntroLine=(body,short,title='Informació de la sessió')=>'<div class="movara-intro-line"><p>'+esc(short)+'</p>'+movaraIntroButton(body,title,true).replace(' data-intro-text=',(short.includes('RIR')?' data-intro-rir="true"':'')+' data-intro-text=')+'</div>';
let tip=null,dialog=null,anchor=null;
function hide(){tip?.remove();tip=null;anchor=null}
function hover(b){if(!b||dialog?.open)return;hide();anchor=b;tip=document.createElement('div');tip.className='movara-intro-tooltip';tip.setAttribute('role','tooltip');tip.textContent=b.dataset.introText;document.body.append(tip);const r=b.getBoundingClientRect(),t=tip.getBoundingClientRect();tip.style.left=Math.max(12,Math.min(innerWidth-t.width-12,r.left+r.width/2-t.width/2))+'px';tip.style.top=(r.bottom+t.height+8<innerHeight?r.bottom+8:Math.max(8,r.top-t.height-8))+'px'}
function open(b){hide();const d=document.createElement('dialog');dialog=d;d.className='movara-intro-dialog';d.setAttribute('aria-labelledby','movara-intro-heading');d.innerHTML='<h2 id="movara-intro-heading"></h2><p></p><button class="movara-intro-close" type="button">Entesos</button>';d.children[0].textContent=b.dataset.introTitle;d.children[1].textContent=b.dataset.introText;if(b.dataset.introRir){const p=document.createElement('p');p.className='movara-intro-rir-example';p.textContent='Exemple: RIR 3 vol dir que acabes la sèrie quan creus que encara podries fer 3 repeticions més, però no les fas.';d.insertBefore(p,d.querySelector('button'))}document.body.append(d);d.querySelector('button').onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});d.addEventListener('close',()=>{d.remove();dialog=null;if(b.isConnected)b.focus({preventScroll:true});hide()},{once:true});d.showModal()}
const btn=e=>e.target.closest?.('[data-intro-text]');
document.addEventListener('pointerover',e=>{const b=btn(e);if(b&&e.pointerType==='mouse'&&!b.contains(e.relatedTarget))hover(b)});
document.addEventListener('pointerout',e=>{const b=btn(e);if(b===anchor&&!b?.contains(e.relatedTarget))hide()});
document.addEventListener('focusin',e=>{const b=btn(e);if(b)hover(b)});
document.addEventListener('focusout',e=>{if(btn(e)===anchor)hide()});
document.addEventListener('click',e=>{const b=btn(e);if(b){e.preventDefault();open(b)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()});
document.addEventListener('movara-language-changed',()=>{if(anchor){const b=anchor;hide();hover(b)}});
window.addEventListener('scroll',hide,{passive:true,capture:true});window.addEventListener('resize',hide);
})();
