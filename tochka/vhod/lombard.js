import{T,cv}from'./osnova.js';
const gold=(c='#f2b94a',o={})=>new T.MeshPhysicalMaterial({color:c,metalness:1,roughness:.17,clearcoat:.4,...o});

function ring(worn,stone){const g=new T.Group,W=.24,P=[];for(let i=0;i<=24;i++){const a=i/24*Math.PI;P.push(new T.Vector2(1+Math.sin(a)*.13,-Math.cos(a)*W))}P.push(new T.Vector2(1,-W));
 const b=new T.Mesh(new T.LatheGeometry(P,160),gold());g.add(b);
 // оттиски внутри кольца
 const stamp=new T.Mesh(new T.CylinderGeometry(.992,.992,.36,40,1,true,Math.PI-.42,.84),new T.MeshStandardMaterial({map:cv(1024,440,(c)=>{c.translate(1024,0);c.scale(-1,1);c.strokeStyle='#5d3a06';c.fillStyle='#5d3a06';c.lineWidth=9;c.font='700 150px Arial';c.textBaseline='middle';c.textAlign='center';c.beginPath();c.ellipse(330,220,185,105,0,0,7);c.stroke();c.fillText('585',330,228);c.strokeRect(640,140,260,160);c.font='700 100px Arial';c.fillText('АЗ 6',770,226)}),transparent:true,side:T.BackSide,metalness:.6,roughness:.5}));g.add(stamp);
 if(worn){const Q=P.slice(0,25).map(v=>new T.Vector2(v.x+.003,v.y));const w=new T.Mesh(new T.LatheGeometry(Q,40,2.2,.75),new T.MeshStandardMaterial({map:cv(512,512,c=>{for(let i=0;i<700;i++){const a=Math.random()*6.28,r=Math.pow(Math.random(),.7),x=256+Math.cos(a)*r*205,y=150+Math.sin(a)*r*105;c.fillStyle=['#777c80','#8d9295','#63686c','#80705f'][i%4];c.globalAlpha=.95;c.beginPath();c.ellipse(x,y,8+Math.random()*24,4+Math.random()*12,Math.random()*3,0,7);c.fill()}}),transparent:true,metalness:.55,roughness:.62}));w.name='worn';g.add(w)}
 if(stone){const s=new T.Group,gm=new T.MeshPhysicalMaterial({color:'#1a53c9',roughness:.02,metalness:.1,clearcoat:1,flatShading:true,envMapIntensity:2.6,emissive:'#0a2a86',emissiveIntensity:.35});
  const top=new T.Mesh(new T.CylinderGeometry(.25,.42,.17,10),gm),bot=new T.Mesh(new T.CylinderGeometry(.42,.03,.36,10),gm);top.position.y=.265;s.add(top,bot);
  for(let i=0;i<6;i++){const a=i/6*6.283,p=new T.Mesh(new T.CapsuleGeometry(.038,.4,4,10),gold());p.position.set(Math.cos(a)*.41,.05,Math.sin(a)*.41);p.rotation.set(Math.sin(a)*-.12,0,Math.cos(a)*.12);s.add(p)}
  s.position.set(0,0,1.3);s.rotation.x=Math.PI/2;g.add(s)}
 const o=new T.Group,q=new T.Group;q.rotation.x=stone?-Math.PI/2:Math.PI/2;q.add(g);o.add(q);o.userData.ax=g;return o}

export{ring};
