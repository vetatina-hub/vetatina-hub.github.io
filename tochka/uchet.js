// Учёт результатов: хранится только в браузере, на сервер ничего не уходит.
import{TR}from'./temy.js?v=1';
export{TR};
const KEY='tochka-otchet',DAY=864e5;
export const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
export const all=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'[]').filter(good)}catch{return[]}};
export const put=l=>{try{localStorage.setItem(KEY,JSON.stringify(l))}catch{}};
// код ситуации: a верно со сверкой, b верно без сверки, c исправил, d неверно, - не проходил
const good=r=>{if(!r||!Object.hasOwn(TR,r.f)||!/^[a-z0-9]{6,14}$/.test(r.id)||typeof r.n!=='string'||r.n.length>40||!Number.isFinite(r.d))return false;const c=new RegExp('^[a-d-]{'+TR[r.f].c.length+'}$');return c.test(r.r)&&Array.isArray(r.p)&&r.p.length<30&&r.p.every(q=>Array.isArray(q)&&Number.isFinite(q[0])&&c.test(q[1]))&&Array.isArray(r.m)&&r.m.length<10&&r.m.every(Number.isInteger)};
export const code=log=>x=>{const l=log[x];return!l?'-':l.ok?(l.skip.length?'b':'a'):l.fix?'c':'d'};
export const now=r=>[...r.r].map((c,k)=>r.p.reduce((v,q)=>q[1][k]==='-'?v:q[1][k],c));
export const weak=r=>now(r).map((c,k)=>c==='a'||c==='-'?-1:k).filter(k=>k>=0);
const first=r=>[...r.r].map((c,k)=>c==='a'||c==='-'?-1:k).filter(k=>k>=0);
// завтра, через неделю, а если и тогда трудно, то снова на следующий день
export const next=r=>{const n=r.p.length;if(!first(r).length)return null;if(n===0)return r.d+DAY;if(n===1)return r.d+7*DAY;return weak(r).length?r.p[n-1][0]+DAY:null};
export const topics=r=>{const w=weak(r);return w.length?w:first(r)};
export const status=r=>weak(r).length?['r','нужен повтор']:r.m.length>=TR[r.f].m.length?['a','готов к смене']:['w','ждёт наставника'];
export const names=(f,l)=>l.map(k=>low(TR[f].c[k])).join(', ');
export const low=s=>/^[А-ЯЁ][а-яё ]/.test(s)?s[0].toLowerCase()+s.slice(1):s;
export const day=t=>new Date(t).toLocaleDateString('ru-RU',{day:'numeric',month:'long'});
const root=()=>location.href.split(/[?#]/)[0].replace(/[^/]*$/,'');
export const again=r=>`${root()}${r.f}.html?povtor=${topics(r).join('-')}&id=${r.id}`;
export const pack=r=>btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(r)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
export const unpack=s=>{try{const r=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));return good(r)?{id:r.id,n:r.n,f:r.f,d:r.d,r:r.r,p:r.p,m:r.m}:null}catch{return null}};
export const add=r=>{const l=all(),o=l.find(x=>x.id===r.id);if(o){o.n=r.n||o.n;if(/^-+$/.test(o.r)){o.r=r.r;o.d=r.d}o.p=[...o.p,...r.p.filter(q=>!o.p.some(x=>x[0]===q[0]))].sort((a,b)=>a[0]-b[0]);o.m=[...new Set([...o.m,...r.m])]}else l.push(r);put(l);return o||r};
export const share=async t=>{if(navigator.share&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({text:t});return}catch(e){if(e.name==='AbortError')return}}window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank','noopener')};
// напоминание: завтра и через неделю в 10:00, одним событием с повтором
const z=n=>String(n).padStart(2,'0'),stamp=(t,h,m)=>{const d=new Date(t);return`${d.getFullYear()}${z(d.getMonth()+1)}${z(d.getDate())}T${z(h)}${z(m)}00`};
const ev=r=>{const n=next(r),two=r.p.length===0;return{a:stamp(n,10,0),b:stamp(n,10,10),rule:two?'RRULE:FREQ=DAILY;INTERVAL=6;COUNT=2':'',t:'Повторить: '+names(r.f,topics(r)),u:again(r)}};
export const google=r=>{const e=ev(r);return'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(e.t)+`&dates=${e.a}/${e.b}&details=`+encodeURIComponent('Пара минут с телефона: '+e.u)+(e.rule?'&recur='+encodeURIComponent(e.rule):'')};
export const ics=r=>{const e=ev(r),x=s=>s.replace(/([\\;,])/g,'\\$1'),fold=l=>{let o='',b=0;for(const c of l){const n=new TextEncoder().encode(c).length;if(b+n>73){o+='\r\n ';b=1}o+=c;b+=n}return o};
 return['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Tochka v tochku//RU','BEGIN:VEVENT','UID:'+r.id+'-'+r.p.length+'@tochka','DTSTAMP:'+new Date().toISOString().replace(/[-:]|\.\d+/g,''),'DTSTART:'+e.a,'DTEND:'+e.b,e.rule,'SUMMARY:'+x(e.t),'DESCRIPTION:'+x('Пара минут с телефона: '+e.u),'URL:'+e.u,'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+x(e.t),'TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR'].filter(Boolean).map(fold).join('\r\n')+'\r\n'};
export const saveIcs=r=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics(r)],{type:'text/calendar;charset=utf-8'}));a.download='povtorenie.ics';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)};

// часть для самих обучений
export const file=location.pathname.split('/').pop().replace('.html','');
const q=new URLSearchParams(location.search),T=TR[file];
let rid=q.get('id');
export let todo=T?T.c.map((_,k)=>k):[],repeat=false;
const pov=(q.get('povtor')||'').split('-').filter(x=>/^\d$/.test(x)).map(Number).filter(k=>T&&k<T.c.length);
export const set=l=>{repeat=!!l;todo=l||T.c.map((_,k)=>k)};
if(pov.length)set([...new Set(pov)]);
// начало: либо повторение по ссылке, либо напоминание, что пора повторить
export const intro=()=>{if(repeat)return`<h1>Повторение</h1><p class="lead">Возвращаемся к тому, что в прошлый раз было трудно. Это пара минут.</p><ul class="std">${todo.map(k=>`<li>${T.c[k]}</li>`).join('')}</ul><button class="go" id="go">Повторить</button><p class="note">Верный ответ со сверкой закроет тему, результат попадёт в общий отчёт.</p>`;
 const r=all().filter(r=>r.f===file&&next(r)&&next(r)<=Date.now()).pop();return r?`<div class="due"><b>Пора повторить: ${names(file,topics(r))}</b><a href="${again(r)}">Начать повторение</a></div>`:''};
export function done(log){const c=T.c.map((_,k)=>code(log)(k)).join(''),l=all();let r=repeat&&l.find(x=>x.id===rid&&x.f===file);if(r)r.p.push([Date.now(),c]);else if(repeat&&/^[a-z0-9]{6,14}$/.test(rid||'')&&!l.some(x=>x.id===rid)){r={id:rid,n:'',f:file,d:Date.now(),r:'-'.repeat(c.length),p:[[Date.now(),c]],m:[]};l.push(r)}else{r={id:Date.now().toString(36)+Math.random().toString(36).slice(2,5),n:'',f:file,d:Date.now(),r:c,p:[],m:[]};l.push(r)}rid=r.id;put(l);return r}
export const panel=r=>{const n=next(r);return`${n?`<div class="men rem"><b>Напоминание: ${names(file,topics(r))}</b><p>${r.p.length===0?`Повторить ${day(n)} и ${day(r.d+7*DAY)}, по паре минут.`:`Следующее повторение ${day(n)}.`}</p><div class="btn"><button data-u="ics">В календарь телефона</button><a href="${esc(google(r))}" target="_blank" rel="noopener">В Google Календарь</a></div></div>`:''}<div class="men send"><b>Результат в общий отчёт</b><label for="nm">Имя сотрудника</label><input id="nm" maxlength="40" autocomplete="off" value="${esc(r.n)}"><div class="btn"><button data-u="send">Отправить руководителю</button><a href="otchet.html">Открыть общий отчёт</a></div><p>Руководитель откроет ссылку, и результат встанет в его отчёт. На этом сайте он хранится только в браузере.</p></div>`};
export const bind=r=>{const g=s=>document.querySelector(s),nm=g('#nm');const keep=()=>{r.n=nm.value.trim();const l=all(),o=l.find(x=>x.id===r.id);if(o){o.n=r.n;put(l)}};nm.oninput=keep;const i=g('[data-u=ics]');if(i)i.onclick=()=>saveIcs(r);
 g('[data-u=send]').onclick=()=>{keep();if(!r.n){nm.focus();nm.placeholder='Напишите имя';return}share(`${r.n}: ${T.h.toLowerCase()}, ${status(r)[1]}. Результат в общий отчёт: ${root()}otchet.html#r=${pack(r)}`)}};
