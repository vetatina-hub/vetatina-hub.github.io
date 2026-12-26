// предметы аптеки; H это набор помощников из trener.js или osnova.js
export default H=>{const{T,cv,mat,mesh,box,cyl,plane,lathe,tw,paper,F}=H;
	const steel=()=>mat('#cfd5da',.22,.9),bar=o=>o.add(box(4.8,.16,2,mat('#ffffff',.25,0,{clearcoat:.7}),0,-1.05,0,.05));
	const face=(w,h,f)=>cv(700,Math.round(700*h/w),f);
	// упаковка: низ в нуле; крупно назначение, мелко состав
	const pack=(w,h,d,col,name,sub,small,side)=>{const g=new T.Group;g.add(box(w,h,d,mat('#fdfdfb',.45,0,{clearcoat:.3}),0,h/2,0,.03));
		g.add(plane(w*.985,h*.985,face(w,h,(c,W,Y)=>{c.fillStyle='#fdfdfb';c.fillRect(0,0,W,Y);c.fillStyle=col;c.fillRect(0,0,W,Y*.56);c.fillStyle='#fff';c.globalAlpha=.16;c.beginPath();c.arc(W*.86,Y*.08,W*.42,0,7);c.fill();c.globalAlpha=1;c.textAlign='left';name.forEach((t,k)=>{let s=112;c.font=`700 ${s}px `+F;while(c.measureText(t).width>W-100)c.font=`700 ${--s}px `+F;c.fillText(t,50,Y*.2+k*118)});c.font='500 46px '+F;c.fillText(sub,50,Y*.49);c.fillStyle='#17201d';small.forEach((t,k)=>{c.font=(k?'500 42px ':'700 50px ')+F;c.fillText(t,50,Y*.68+k*64)})}),0,h/2,d/2+.004));
		if(side){const s=plane(d*.96,h*.985,face(d,h,(c,W,Y)=>{c.fillStyle=col;c.fillRect(0,0,W,Y);c.fillStyle='#fff';c.fillRect(40,Y*.22,W-80,Y*.5);c.fillStyle='#c01c1c';c.textAlign='center';side.forEach((t,k)=>{c.font='700 92px '+F;c.fillText(t,W/2,Y*.35+k*Y*.12)})}),w/2+.004,h/2,0);s.rotation.y=Math.PI/2;g.add(s)}return g};
	const row=(o,L,step)=>{bar(o);L.forEach((g,k)=>{g.position.set((k-(L.length-1)/2)*step,-.97,0);o.add(g);o.userData['b'+k]=g})};
	const lift=(...n)=>o=>tw(.7,t=>n.forEach(k=>{const g=o.userData['b'+k];g.position.z=t*.55;g.position.y=-.97+Math.sin(t*1.57)*.22}));
	const cold=o=>row(o,[pack(1.3,1.75,.55,'#e2432a',['ОТ','ПРОСТУДЫ'],'порошок',['Парацетамол 500 мг','Витамин C 50 мг']),pack(1.3,1.75,.55,'#1769d2',['ОТ ЖАРА'],'таблетки',['Парацетамол 500 мг','20 таблеток']),pack(1.3,1.75,.55,'#0a9f92',['ДЛЯ НОСА'],'спрей',['Морская вода','без лекарств'])],1.5);
	const rx=o=>row(o,[pack(1.75,2.05,.95,'#6a35c9',['АНТИ-','БИОТИК'],'капсулы',['Учебный препарат','14 капсул'],['ТОЛЬКО','ПО','РЕЦЕПТУ'])],1);
	const dates=o=>row(o,[['10.2026'],['02.2027'],['11.2028']].map(([d])=>pack(1.3,1.75,.6,'#f08a00',['ВИТАМИНЫ'],'90 капсул',['Годен до',d])),1.5);
	// флакон
	const vial=col=>{const g=new T.Group,w=lathe([[0,0],[.3,0],[.33,.04],[.33,.8],[.29,.92],[.16,1],[.16,1.14]],mat('#fff',.03,0,{transparent:true,opacity:.22,clearcoat:1,depthWrite:false,envMapIntensity:2.4}),0,0,0);w.renderOrder=5;w.castShadow=false;const q=cyl(.295,.295,.66,mat(col,.2,0,{clearcoat:.8}),0,.37,0);g.add(w,q,cyl(.21,.21,.2,steel(),0,1.2,0),cyl(.2,.2,.06,mat('#1769d2',.3),0,1.32,0));g.userData.q=q;return g};
	// экран датчика
	const gauge=(w,h)=>{const g=new T.Group;g.add(box(w,h,.16,mat('#14202b',.3,0,{clearcoat:.8}),0,0,0,.08));const s=plane(w*.9,h*.8,null,0,0,.085,{emissive:'#fff',emissiveIntensity:.9,roughness:.3});g.add(s);let last;g.userData.show=n=>{if(n===last)return;last=n;s.material.map=s.material.emissiveMap=cv(560,Math.round(560*h*.8/(w*.9)),(c,W,Y)=>{const bad=n>8;c.fillStyle=bad?'#c81e1e':'#063b3a';c.fillRect(0,0,W,Y);c.fillStyle='#fff';c.textAlign='center';c.font=`700 ${Y*.56}px `+F;c.fillText('+'+n+'°',W/2,Y*.6);c.font=`600 ${Y*.17}px `+F;c.fillText('норма 2–8°',W/2,Y*.87)});s.material.needsUpdate=true};return g};
	const FR='#8fdcf2',BD='#b98a4a',mix=t=>new T.Color(FR).lerp(new T.Color(BD),t);
	const cooler=o=>{bar(o);const g=new T.Group;g.position.set(-.55,-.97,0);o.add(g);const m=()=>mat('#f4f7f8',.75);g.add(box(2.5,.14,1.5,m(),0,.07,0),box(2.5,.95,.14,m(),0,.5,-.68),box(2.5,.62,.14,m(),0,.33,.68),box(.14,.95,1.5,m(),-1.18,.5,0),box(.14,.95,1.5,m(),1.18,.5,0));for(let k=0;k<8;k++){const v=vial(FR);v.scale.setScalar(.86);v.position.set((k%4-1.5)*.56,.15,k<4?-.28:.28);g.add(v)}
		const t=gauge(1.15,.95);t.position.set(1.5,-.42,.55);t.rotation.y=-.2;o.add(t);t.userData.show(14);o.userData.away=()=>tw(.9,k=>{g.position.x=-.55-k*.35;g.position.z=-k*.4})};
	const back=o=>{row(o,[pack(1.45,1.8,.6,'#d42a6b',['СИРОП'],'150 мл',['Упаковка целая','годен до 08.2028'])],1);o.userData.b0.position.x=-.85;const p=paper(1.35,1.75,'ЧЕК',[['Дата','26.12'],['Время','09:15'],['Итого','12 400 ₸']]);p.position.set(.95,-.08,.1);p.rotation.y=-.12;o.add(p)};
	// вход: флаконы греются, препарат мутнеет, партию списывают
	const entry=o=>{const t=gauge(2.5,1.5);t.position.set(0,.95,-.55);o.add(t);const V=[-1.2,0,1.2].map((x,k)=>{const v=vial(FR);v.scale.setScalar(1.15);v.position.set(x,-1.15,.45);o.add(v);return v});
		const set=k=>{t.userData.show(Math.round(5+17*k));V.forEach(v=>v.userData.q.material.color.copy(mix(k)))};set(0);
		o.userData.pre=()=>{set(0);V.forEach(v=>{v.position.y=-1.15;v.rotation.z=0})};
		o.userData.go=async hit=>{await tw(1.5,set,k=>k);hit();await tw(.8,k=>V.forEach((v,n)=>{v.position.y=-1.15+Math.sin(k*Math.PI)*(.5+n*.12);v.rotation.z=Math.sin(k*Math.PI*2)*.35*(n-1||.6)}),k=>k)}};
	return{cold,rx,dates,cooler,back,entry,lift}}
