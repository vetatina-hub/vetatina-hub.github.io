import * as T from 'three';
import{RoundedBoxGeometry}from'three/addons/geometries/RoundedBoxGeometry.js';
import{RoomEnvironment}from'three/addons/environments/RoomEnvironment.js';
import{GLTFLoader}from'three/addons/loaders/GLTFLoader.js';
import{MeshoptDecoder}from'three/addons/libs/meshopt_decoder.module.js';
export{T,RoundedBoxGeometry};
document.body.innerHTML='<div id="stage"><div id="lens"></div><div id="who"><b></b><p></p></div><div id="load">Загружаем</div><div id="res" role="status"></div><div id="tools"></div></div><main id="pan"><div id="in"></div></main><a id="home" href="index.html">Другие сферы</a>';
export const $=s=>document.querySelector(s),F='"Golos Text",Arial',st=$('#stage');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,R=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;st.prepend(R.domElement);
export const S=new T.Scene,C=new T.PerspectiveCamera(32,1,.1,60);
S.environment=new T.PMREMGenerator(R).fromScene(new RoomEnvironment,.03).texture;S.environmentIntensity=.75;
const key=new T.DirectionalLight('#fff3dc',2.5);key.position.set(3,5,5);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-3.5,right:3.5,top:3.5,bottom:-3.5,far:16});key.shadow.bias=-.0006;key.shadow.radius=6;S.add(key);
export const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
export const mat=(color,roughness=.4,metalness=0,o={})=>new T.MeshPhysicalMaterial({color,roughness,metalness,...o});
export const mesh=(g,m,x=0,y=0,z=0)=>{const q=new T.Mesh(g,m);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;return q};
export const box=(w,h,d,m,x,y,z,r=.03)=>mesh(new RoundedBoxGeometry(w,h,d,5,Math.min(r,w/2.01,h/2.01,d/2.01)),m,x,y,z);
export const cyl=(a,b,h,m,x,y,z,n=48)=>mesh(new T.CylinderGeometry(a,b,h,n),m,x,y,z);
export const lathe=(p,m,x,y,z)=>(m.side=T.DoubleSide)&&mesh(new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),96),m,x,y,z);
export const plane=(w,h,map,x,y,z,o={})=>{const q=mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map,roughness:.6,color:'#e4e4e4',...o}),x,y,z);q.castShadow=false;return q};
// лист с крупным текстом: строки [подпись, значение]
export const paper=(w,h,title,rows,o={})=>{const g=new T.Group,W=Math.max(620,Math.round(335*w)),H=Math.round(1000*h/w);g.add(box(w,h,.03,mat('#f6f4ee',.8),0,0,0,.012));g.add(plane(w*.99,h*.99,cv(W,H,c=>{c.fillStyle=o.bg||'#fbfaf5';c.fillRect(0,0,W,H);c.fillStyle='#17201d';c.font='700 54px '+F;c.fillText(title,56,100);c.font='500 28px '+F;c.fillStyle='#5b6762';c.fillText('учебный образец',56,146);const s=(H-190)/rows.length;rows.forEach(([a,b],i)=>{const y=190+s*i;c.strokeStyle='#d8dcd6';c.lineWidth=2;c.beginPath();c.moveTo(56,y);c.lineTo(W-56,y);c.stroke();c.fillStyle='#34403b';c.font='500 36px '+F;c.fillText(a,56,y+s/2+12);c.fillStyle='#17201d';c.font='700 44px '+F;c.textAlign='right';c.fillText(b,W-56,y+s/2+15);c.textAlign='left'})}),0,0,.018));return g};
const map={},man=new T.LoadingManager;man.setURLModifier(x=>map[x]||x);
const GL=new GLTFLoader(man).setMeshoptDecoder(MeshoptDecoder),memo={};
// модель, приведённая к размеру size по самой длинной стороне и поставленная серединой в ноль
export const load=async(url,size,axis)=>{memo[url]??=(async()=>{const n=url.match(/polyhaven.*gltf\/1k\/(\w+)\//);if(n){const f=(await(await fetch('https://api.polyhaven.com/files/'+n[1])).json()).gltf['1k'].gltf,b=f.url.replace(/[^/]+$/,'');for(const k in f.include)map[b+k]=f.include[k].url;url=f.url}return GL.loadAsync(url)})();const g=(await memo[url]).scene.clone(true),b=new T.Box3().setFromObject(g),v=b.getSize(new T.Vector3),c=b.getCenter(new T.Vector3),k=size/(axis?v[axis]:Math.max(v.x,v.y,v.z)),o=new T.Group;g.position.sub(c).multiplyScalar(k);g.scale.multiplyScalar(k);g.traverse(n=>{if(n.isMesh){n.castShadow=n.receiveShadow=true;n.material=n.material.clone();if(n.material.transmission){n.material.transmission=0;n.material.transparent=true;n.material.opacity=.35}}});o.add(g);return o};
// снимок отдельной сцены тем же рисовальщиком
export const shot=(sc,cam,w,h)=>{sc.environment=S.environment;R.setPixelRatio(1);R.setSize(w,h,false);R.render(sc,cam);const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(R.domElement,0,0);size();return c};
// движение: tw(секунды, k=>…)
const tws=new Set;export const tw=(d,f,ease=k=>1-Math.pow(1-k,3))=>new Promise(r=>{if(calm){f(1);return r()}tws.add({t:0,d,f,ease,r})});
export const bounce=k=>{const n=7.5625,d=2.75;if(k<1/d)return n*k*k;if(k<2/d)return n*(k-=1.5/d)*k+.75;if(k<2.5/d)return n*(k-=2.25/d)*k+.9375;return n*(k-=2.625/d)*k+.984375};
let P,cur,cs,i=-1,used,log=[],t0,rx=0,ry=0,vx=0,vy=0,drag,V=[0,0,1],v=[0,0,1],lens=0,rt,busy;
export const tell=(x,keep)=>{const r=$('#res');r.textContent=x;r.classList.add('on');clearTimeout(rt);if(!keep)rt=setTimeout(()=>r.classList.remove('on'),4200)};
export const view=(x=0,y=0,z=1)=>{V=[x,y,z]};
export const spin=(a,b)=>{rx=a;ry=b;vx=vy=0};
function setLens(on){lens=on;st.classList.toggle('loupe',on);document.querySelectorAll('[data-t]').forEach(b=>b.dataset.l&&b.setAttribute('aria-pressed',on));V=on?[...(cs.lens||[0,0]),cs.lz||2.6]:[0,0,1]}
const size=()=>{const w=st.clientWidth,h=st.clientHeight;R.setPixelRatio(Math.min(devicePixelRatio,2));R.setSize(w,h,false);C.aspect=w/h};new ResizeObserver(size).observe(st);
const el=R.domElement;el.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY];el.setPointerCapture(e.pointerId)});
el.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag[0],dy=e.clientY-drag[1];drag=[e.clientX,e.clientY];if(lens&&!cs?.lensSpin){V[0]=Math.max(-2,Math.min(2,V[0]-dx*.006));V[1]=Math.max(-1.6,Math.min(1.6,V[1]+dy*.006))}else{vy=dx*.008;vx=dy*.006}});
for(const n of['pointerup','pointercancel'])el.addEventListener(n,()=>drag=null);
const ck=new T.Clock;let tt=0;R.setAnimationLoop(()=>{const d=Math.min(ck.getDelta(),.05);tt+=d;for(const q of tws){q.t=Math.min(1,q.t+d/q.d);q.f(q.ease(q.t));if(q.t===1){tws.delete(q);q.r()}}
 rx+=vx;ry+=vy;vx*=.9;vy*=.9;const L=cs?.lim||[.5,1];rx=Math.max(-L[0],Math.min(L[0],rx));if(L[1]<9)ry=Math.max(-L[1],Math.min(L[1],ry));for(let a=0;a<3;a++)v[a]+=(V[a]-v[a])*Math.min(1,d*6);
 if(cur){const k=(cur.userData.z||1)*Math.min(1,C.aspect*(cur.userData.wide||.86));cur.scale.setScalar(k);cur.rotation.set(rx,ry+(calm||drag||V[2]>1?0:Math.sin(tt*.7)*.045),0);cur.position.y=(cur.userData.y||0)-(document.body.className?0:.16);cur.userData.tick?.(tt,d);C.position.set(v[0]*k,(v[1]+.0)*k+(cs?.cam??.5)/v[2],7);C.lookAt(v[0]*k,v[1]*k,0)}
 C.fov=32/v[2];C.updateProjectionMatrix();R.render(S,C)});
async function setObj(c){cs=c;const o=new T.Group;o.userData.z=c.z||1;o.userData.y=c.y||0;o.userData.wide=c.wide;$('#load').classList.add('on');if(cur)S.remove(cur);cur=null;await c.mk(o);$('#load').classList.remove('on');if(cs!==c)return;[rx,ry]=c.rot||[0,0];vx=vy=0;V=[0,0,1];v=[0,0,.7];S.add(cur=o);c.obj=o}
const put=h=>{$('#in').innerHTML=h;$('#pan').scrollTop=0},m=n=>Math.round(n).toLocaleString('ru-RU')+' '+(P.cur||'₸');
const head=(a,b)=>{$('#who b').textContent=a;$('#who p').textContent=b};
export function run(p){P=p;const s=document.documentElement.style;p.bg.forEach((c,n)=>s.setProperty('--b'+(n+1),c));s.setProperty('--g',p.accent);if(p.dark)$('#who').classList.add('dark');document.title=p.h+'. Точка в точку';window.__s={spin,view:(...a)=>view(...a),ans,open:open_,P,get o(){return cur}};size();document.fonts.load('600 40px "Golos Text"').finally(start)}
const clear=()=>{st.classList.remove('loupe');lens=0;$('#tools').innerHTML='';$('#res').classList.remove('on');head('','')};
function start(){document.body.className='';clear();setObj({...P.cases[P.cover||0],...P.coverOpt});put(`<h1>${P.h}</h1><p class="lead">${P.lead}</p><button class="go" id="go">${P.go||'Начать смену'}</button><p class="note">${P.note}</p>`);$('#go').onclick=()=>{log=[];t0=Date.now();open_(0)}}
function open_(n){i=n;const c=P.cases[n];used=new Set;busy=0;document.body.className='';clear();head(`${P.one||'Клиент'} ${n+1} из ${P.cases.length}`,c.say);setObj(c);
 $('#tools').innerHTML=c.tools.map((t,k)=>`<button data-t="${k}" ${t.lens?'data-l="1"':''}>${t.t}</button>`).join('');
 document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{if(!cur)return;const t=c.tools[b.dataset.t];used.add(t.t);if(t.lens){setLens(!lens);if(lens)tell(t.say||'Ведите лупу пальцем');return}if(lens&&!t.keep)setLens(false);if(t.say)tell(t.say,1);t.f?.(cur)});
 put(`<h2>${c.q}</h2><p class="sub">${c.hint||'Сначала проверьте. Предмет можно поворачивать.'}</p><div id="list"></div>`);const L=$('#list');
 if(c.num){let q=c.num[0];L.innerHTML=`<div class="num"><button aria-label="Меньше">−</button><b>${q}</b><button aria-label="Больше">+</button><span>${c.num[1]}</span></div><button class="go">Готово</button>`;const[a,b,g]=L.querySelectorAll('button');const up=z=>{q=Math.max(0,q+z);L.querySelector('b').textContent=q;c.numF?.(cur,q)};a.onclick=()=>up(-1);b.onclick=()=>up(1);g.onclick=()=>ans(c.check(q));return}
 const pick=[];c.o.forEach((x,k)=>{const b=document.createElement('button');b.className='o';b.innerHTML=x.t;b.onclick=()=>{if(busy)return;if(!c.multi&&!c.order)return ans(x);const n=pick.indexOf(k);n<0?pick.push(k):pick.splice(n,1);L.querySelectorAll('.o').forEach((e,z)=>{const w=pick.indexOf(z);e.setAttribute('aria-pressed',w>-1);e.querySelector('i')?.remove();if(c.order&&w>-1)e.insertAdjacentHTML('afterbegin',`<i>${w+1}</i>`)});c.pickF?.(cur,pick);g.disabled=c.order?pick.length<c.o.length:!pick.length};L.append(b)});
 let g;if(c.multi||c.order){g=document.createElement('button');g.className='go w';g.textContent='Готово';g.disabled=true;g.onclick=()=>{if(c.order){const ok=pick.every((k,n)=>c.o[k].n===n+1);return ans({ok,l:ok?0:c.loss})}const miss=c.o.filter((x,k)=>x.ok&&!pick.includes(k)).length,ex=c.o.filter((x,k)=>!x.ok&&pick.includes(k)),l=ex.reduce((a,x)=>a+(x.l||0),0)+miss*(c.missL||0);ans({ok:!miss&&!ex.length,l})};L.append(g)}}
async function ans(x){if(busy||!cur)return;busy=1;setLens(false);$('#res').classList.remove('on');const c=P.cases[i];document.querySelectorAll('#list button').forEach(b=>b.disabled=true);
 const f=x.f||c.f;if(f)await Promise.race([f(cur,x),new Promise(r=>setTimeout(r,2600))]);const skip=(c.need||[]).filter(k=>!used.has(k));log[i]={k:c.k,ok:!!x.ok,l:x.ok?0:x.l||0,skip};
 put(`<p class="v ${x.ok?'y':'x'}">${x.ok?'Верно':x.l?'Потеря '+m(x.l):x.v||'Можно было лучше'}</p><p class="lead" style="margin-top:12px">${x.why||c.why}</p>${x.ok&&skip.length?`<p class="tag">Угадали, но не проверили: ${skip.join(', ').toLowerCase()}. В работе так везёт не всегда.</p>`:''}<button class="go" id="nx">${i<P.cases.length-1?'Дальше':'Посмотреть итог'}</button>`);
 $('#nx').onclick=()=>{const e=P.cases.findIndex((_,n)=>!log[n]);e<0?end():open_(e)}}
function end(){document.body.className='fin';clear();const N=P.cases.length,L=log.reduce((a,b)=>a+b.l,0),ok=log.filter(l=>l.ok).length,s=Math.round((Date.now()-t0)/1000);setObj({...P.cases[P.cover||0],...P.coverOpt});
 const bad=log.filter(l=>!l.ok||l.skip.length).map(l=>l.k.toLowerCase());
 put(`<h1>${L?(P.lost||'Смена обошлась в')+' '+m(L):ok===N?'Без единой потери':'Денег не потеряли'}</h1><p class="sub">Верных решений ${ok} из ${N}. Время ${Math.floor(s/60)} мин ${s%60} с.</p><ul class="sk">${log.map((l,n)=>`<li><span>${l.k}${l.ok&&!l.skip.length?'':`<br><button class="lk" data-r="${n}">Попробовать ещё раз</button>`}</span><span class="${l.ok?'y':'x'}">${l.ok?(l.skip.length?'угадано':'верно'):l.l?'−'+m(l.l):'ошибка'}</span></li>`).join('')}</ul><div class="boss"><b>Что увидит руководитель:</b> ${bad.length?'повторить: '+bad.join(', ')+'.':P.ready}</div><div class="row"><button class="go" id="re">Пройти заново</button><a href="https://wa.me/77781436982">Хочу такой для своей компании</a></div><p class="note">${P.end||'Цены и случаи здесь учебные. Ваш тренажёр соберём на ваших товарах, правилах и ошибках новичков.'}${P.credit?'<br>'+P.credit:''}</p>`);
 $('#re').onclick=()=>{log=[];t0=Date.now();open_(0)};document.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{log[+b.dataset.r]=undefined;open_(+b.dataset.r)})}