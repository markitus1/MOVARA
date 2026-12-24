/* Local-only diary session storage. Never uses network or cookies. */
(()=>{'use strict';
 const LEGACY='movara.patient-home-diary.v1',KEY='movara.patient-home-sessions.v1';
 const statuses=['done','partial','none'],active=r=>r?.status==='done'||r?.status==='partial';
 const validPain=x=>Number.isInteger(x)&&x>=0&&x<=10?x:null;
 function day(d=new Date()){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
 function validDay(k){if(typeof k!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(k))return false;const [y,m,d]=k.split('-').map(Number),x=new Date(y,m-1,d,12);return x.getFullYear()===y&&x.getMonth()===m-1&&x.getDate()===d&&k<=day()}
 function raw(key){const x=JSON.parse(localStorage.getItem(key)??'{}');if(!x||typeof x!=='object'||Array.isArray(x))throw Error('Invalid diary');return x}
 function normalize(r){if(!r||typeof r!=='object'||typeof r.id!=='string'||!r.id||r.id.length>120)return null;return {id:r.id,label:typeof r.label==='string'&&r.label.trim()?r.label.slice(0,100):'Entrenament',status:statuses.includes(r.status)?r.status:null,before:validPain(r.before),after:validPain(r.after)}}
 function validRow(r){return r&&(r.status!==null||r.before!==null||r.after!==null)}
 function legacy(k,r){if(!r||typeof r!=='object')return [];const row=normalize({id:'legacy-'+k,label:'Registre anterior',status:r.status,before:r.before,after:r.after});return validRow(row)?[row]:[]}
 function getAll(){const v1=raw(LEGACY),v2=raw(KEY),out={};for(const k of Object.keys(v1))if(validDay(k)){const rows=legacy(k,v1[k]);if(rows.length)out[k]=rows}
  for(const [k,list] of Object.entries(v2)){if(!validDay(k)||!Array.isArray(list))continue;const unique=new Set(),rows=list.map(normalize).filter(r=>validRow(r)&&!unique.has(r.id)&&unique.add(r.id));if(rows.length)out[k]=rows;else delete out[k]}
  return out}
 function read(){try{return getAll()}catch{return {}}}
 function rows(date){return read()[date]??[]}
 function summary(){const result={};for(const [date,list] of Object.entries(read())){const status=list.some(r=>r.status==='done')?'done':list.some(r=>r.status==='partial')?'partial':list.some(r=>r.status==='none')?'none':null;const measured=[...list].reverse().find(r=>r.before!==null||r.after!==null);result[date]={status,before:measured?.before??null,after:measured?.after??null}}return result}
 function signal(){window.dispatchEvent(new Event('movara-diary-changed'))}
 function commit(date,list){if(!validDay(date))return false;try{const v2=raw(KEY),v1=raw(LEGACY);v2[date]=list;localStorage.setItem(KEY,JSON.stringify(v2));if(Object.hasOwn(v1,date)){delete v1[date];try{Object.keys(v1).length?localStorage.setItem(LEGACY,JSON.stringify(v1)):localStorage.removeItem(LEGACY)}catch{/* v2 retains the migrated record */}}signal();return true}catch{return false}}
 function id(){return globalThis.crypto?.randomUUID?.()??('s-'+Date.now()+'-'+Math.random().toString(36).slice(2))}
 function save(date,sessionId,label,patch){try{const list=(getAll()[date]??[]).slice(),i=list.findIndex(x=>x.id===sessionId),row=normalize({...list[i],id:sessionId,label:list[i]?.label??label,...patch});if(!row)return false;if(!validRow(row)){if(i<0)return true;list.splice(i,1)}else if(i<0)list.push(row);else list[i]=row;return commit(date,list)}catch{return false}}
 function remove(date,sessionId){try{const list=getAll()[date]??[];if(!list.some(r=>r.id===sessionId))return true;return commit(date,list.filter(r=>r.id!==sessionId))}catch{return false}}
 function count(dates){const all=read();return dates.reduce((sum,k)=>sum+(all[k]??[]).filter(active).length,0)}
 function erase(){try{localStorage.removeItem(KEY);localStorage.removeItem(LEGACY);signal();return true}catch{return false}}
 window.MovaraSessions=Object.freeze({day,read,rows,summary,active,count,id,save,remove,erase});
})();
