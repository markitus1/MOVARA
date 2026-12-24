/* Local help only: no data, no network, no changes to exercise prescription. */
(function(){
"use strict";
const copy={
rir:{
 title:["Què és el RIR?","¿Qué es el RIR?","What is RIR?","ما المقصود بـ RIR؟"],
 short:["Quantes repeticions més creus que podries fer amb bona tècnica.","Cuántas repeticiones más crees que podrías hacer con buena técnica.","How many more repetitions you think you could do with good technique.","عدد التكرارات التي تعتقد أنك تستطيع أداءها بعدُ بتقنية سليمة."],
 example:["Exemple: RIR 3 vol dir que acabes la sèrie quan creus que encara podries fer 3 repeticions més, però no les fas.","Ejemplo: RIR 3 significa que terminas la serie cuando crees que aún podrías hacer 3 repeticiones más, pero no las haces.","Example: RIR 3 means you end the set when you think you could still do 3 more repetitions, but you do not do them.","مثال: RIR 3 يعني أنك تنهي المجموعة عندما تعتقد أنك تستطيع أداء 3 تكرارات إضافية، لكنك لا تؤديها."],
 note:["No cal arribar a 0. Si dubtes, marca «No ho sé». Registre opcional, sense gràfic al diari.","No hace falta llegar a 0. Si dudas, marca «No lo sé». Registro opcional, sin gráfico en el diario.","You don't need to reach 0. If unsure, select “I don't know”. Optional logging, no diary chart.","لا يلزم الوصول إلى 0. إذا لم تكن متأكدًا، اختر «لا أعرف». التسجيل اختياري، دون رسم بياني في اليوميات."]
},
borg:{
 title:["Què és l’escala de Borg?","¿Qué es la escala de Borg?","What is the Borg scale?","ما هو مقياس بورغ؟"],
 short:["És una escala per valorar l’esforç global que has sentit durant l’entrenament.","Es una escala para valorar el esfuerzo global que has sentido durante el entrenamiento.","A scale to rate how hard the whole workout felt.","مقياس لتقييم مقدار الجهد الذي شعرت به خلال التمرين ككل."],
 example:["0 = cap esforç · 10 = esforç màxim. Tria el número que descriu millor com t’has sentit.","0 = ningún esfuerzo · 10 = esfuerzo máximo. Elige el número que mejor describa cómo te has sentido.","0 = no effort · 10 = maximum effort. Choose the number that best describes how you felt.","0 = لا جهد · 10 = أقصى جهد. اختر الرقم الذي يصف إحساسك بالجهد على أفضل وجه."],
 note:["És opcional. No és una escala de dolor.","Es opcional. No es una escala de dolor.","Optional. This is not a pain scale.","اختياري. ليس مقياسًا للألم."]
},
cluster:{
 title:["Què és un clúster?","¿Qué es un clúster?","What is a cluster set?","ما هي المجموعة العنقودية؟"],
 short:["Una sèrie dividida en petits blocs amb pauses curtes entre ells.","Una serie dividida en pequeños bloques con pausas cortas entre ellos.","A set divided into small blocks with short breaks between them.","مجموعة مقسمة إلى كتل صغيرة تتخللها فترات راحة قصيرة."],
 example:["Exemple: 2 + 2 + 2 repeticions. Fes 2 repeticions, descansa el temps indicat i continua amb el bloc següent.","Ejemplo: 2 + 2 + 2 repeticiones. Haz 2 repeticiones, descansa el tiempo indicado y continúa con el siguiente bloque.","Example: 2 + 2 + 2 repetitions. Do 2 reps, rest for the displayed time, then continue with the next block.","مثال: 2 + 2 + 2 تكرارًا. نفّذ تكرارين (2)، واسترح للمدة المحددة، ثم انتقل إلى الكتلة التالية."],
 note:["Mantén la velocitat i el control. Respecta els descansos indicats.","Mantén la velocidad y el control. Respeta los descansos indicados.","Maintain speed and control. Follow the indicated rest periods.","حافظ على السرعة والتحكم، والتزم بفترات الراحة المحددة."]
},
variant:{
 title:["Què és una variant?","¿Qué es una variante?","What is a variation?","ما هو الخيار البديل؟"],
 short:["Una altra manera de fer el mateix exercici, adaptada a les teves capacitats.","Otra forma de hacer el mismo ejercicio, adaptada a tus capacidades.","Another way to do the same exercise, adapted to your abilities.","طريقة أخرى لأداء التمرين نفسه بما يناسب قدراتك."],
 example:["Pots triar la pauta base o una variant que ja hagis practicat.","Puedes elegir la pauta base o una variante que ya hayas practicado.","Choose the original exercise or a variation you have already practised.","يمكنك اختيار التمرين الأساسي أو خيار بديل سبق أن تدربت عليه."],
 note:["Segueix la pauta acordada amb el fisio.","Sigue la pauta acordada con el fisio.","Follow the plan agreed with your physiotherapist.","اتبع الخطة المتفق عليها مع اختصاصي العلاج الطبيعي."]
}};
const dict=window.MOVARA_LOCALE_CATALOG||{};for(const entry of Object.values(copy))for(const row of Object.values(entry))dict[row[0]]={es:row[1],en:row[2],ar:row[3]};
for(const row of [["Entesos","Entendido","Got it","فهمت"],["Borg 0–10 (opcional)","Borg 0–10 (opcional)","Borg 0–10 (optional)","بورغ 0–10 (اختياري)"],["RIR","RIR","RIR","RIR"]])dict[row[0]]={es:row[1],en:row[2],ar:row[3]};
const icon='<span class="movara-help-icon" aria-hidden="true">i</span>';
window.movaraHelpButton=(key)=>'<button type="button" class="movara-help-btn" data-help="'+key+'" aria-haspopup="dialog" aria-label="'+copy[key].title[0]+'">'+icon+'</button>';
window.movaraHelpDose=(value)=>'<button type="button" class="dosebox movara-help-dose" data-help="rir" aria-haspopup="dialog"><strong>'+value+'</strong><small>RIR '+icon+'</small></button>';
let tip,dialog,anchor=null;
function hide(){if(tip){tip.remove();tip=null}anchor=null}
function show(b){if(!b||dialog?.open)return;hide();anchor=b;tip=document.createElement('div');tip.className='movara-help-tooltip';tip.setAttribute('role','tooltip');tip.textContent=copy[b.dataset.help].short[0];document.body.append(tip);const r=b.getBoundingClientRect(),t=tip.getBoundingClientRect();tip.style.left=Math.max(12,Math.min(innerWidth-t.width-12,r.left+r.width/2-t.width/2))+'px';tip.style.top=(r.bottom+t.height+8<innerHeight?r.bottom+8:Math.max(8,r.top-t.height-8))+'px'}
function open(b){hide();const c=copy[b.dataset.help];if(!c)return;dialog=document.createElement('dialog');dialog.className='movara-help-dialog';dialog.setAttribute('aria-labelledby','movara-help-heading');dialog.innerHTML='<h2 id="movara-help-heading"></h2><p></p><p class="movara-help-example"></p><p></p><button type="button" class="movara-help-close">Entesos</button>';[c.title,c.short,c.example,c.note].forEach((v,i)=>dialog.children[i].textContent=v[0]);document.body.append(dialog);const d=dialog;d.querySelector('button').addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});d.addEventListener('close',()=>{d.remove();dialog=null;if(b.isConnected)b.focus({preventScroll:true});hide()},{once:true});d.showModal()}
function button(e){return e.target.closest?.('[data-help]')}
document.addEventListener('pointerover',e=>{const b=button(e);if(b&&e.pointerType==='mouse'&&!b.contains(e.relatedTarget))show(b)});
document.addEventListener('pointerout',e=>{const b=button(e);if(b===anchor&&!b?.contains(e.relatedTarget))hide()});
document.addEventListener('focusin',e=>{const b=button(e);if(b)show(b)});
document.addEventListener('focusout',e=>{if(button(e)===anchor)hide()});
document.addEventListener('click',e=>{const b=button(e);if(b){e.preventDefault();open(b)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()});
window.addEventListener('scroll',hide,{passive:true,capture:true});window.addEventListener('resize',hide);
document.addEventListener('movara-language-changed',()=>{if(anchor){const b=anchor;hide();show(b)}});
})();
