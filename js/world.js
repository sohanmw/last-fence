'use strict';
/* ---------- ground ---------- */
const sandMat=new THREE.MeshStandardMaterial({map:tex('sand',18,14),normalMap:tex('sand_n',18,14,false),color:0xf2d7a8,roughness:1});
{const m=new THREE.Mesh(new THREE.PlaneGeometry(140,110),sandMat);m.rotation.x=-Math.PI/2;m.receiveShadow=true;scene.add(m)}
{const sh=new THREE.Shape();sh.moveTo(wallX(-15)+.3,15);for(let z=-14;z<=15;z++)sh.lineTo(wallX(z)+.3,-z);sh.lineTo(29,-15);sh.lineTo(29,15);
  const g=new THREE.ShapeGeometry(sh),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)/9,u.getY(i)/9);
  const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:tex('grass'),color:0xb9c98a,roughness:1}));m.rotation.x=-Math.PI/2;m.position.y=.02;m.receiveShadow=true;scene.add(m)}
/* decal layer: paths, tyre tracks, blood, scorch. It fades and is repainted during play */
const DW=90,DH=44,DX=-22,DP=12,decC=document.createElement('canvas');decC.width=DW*DP;decC.height=DH*DP;
const dg=decC.getContext('2d'),dX=x=>(x-DX+DW/2)*DP,dZ=z=>(z+DH/2)*DP;
const decTex=new THREE.CanvasTexture(decC);decTex.colorSpace=THREE.SRGBColorSpace;
{const m=new THREE.Mesh(new THREE.PlaneGeometry(DW,DH),new THREE.MeshStandardMaterial({map:decTex,transparent:true,roughness:1,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));
  m.rotation.x=-Math.PI/2;m.position.set(DX,.045,0);m.receiveShadow=true;scene.add(m)}
let decDirty=true;
function stain(x,z,r,col,a){dg.globalAlpha=a;dg.fillStyle=col;for(let i=0;i<5;i++){dg.beginPath();dg.ellipse(dX(x+rnd(-r,r)*.7),dZ(z+rnd(-r,r)*.7),r*DP*rnd(.25,.7),r*DP*rnd(.2,.5),rnd(0,3),0,7);dg.fill()}dg.globalAlpha=1;decDirty=true}
function scorch(x,z,r){const g=dg.createRadialGradient(dX(x),dZ(z),0,dX(x),dZ(z),r*DP);g.addColorStop(0,'rgba(20,12,6,.85)');g.addColorStop(.55,'rgba(40,24,10,.55)');g.addColorStop(1,'rgba(60,40,20,0)');dg.fillStyle=g;dg.fillRect(dX(x-r),dZ(z-r),2*r*DP,2*r*DP);for(let i=0;i<60;i++){const a=rnd(0,7),d=rnd(0,r);dg.globalAlpha=rnd(.2,.6);dg.fillStyle='#150d06';dg.fillRect(dX(x+Math.cos(a)*d),dZ(z+Math.sin(a)*d),rnd(2,5),rnd(2,4))}dg.globalAlpha=1}
function paintBase(){
  dg.clearRect(0,0,decC.width,decC.height);dg.lineCap='round';
  const path=(col,w,a)=>{dg.globalAlpha=a;dg.strokeStyle=col;dg.lineWidth=w*DP;dg.beginPath();dg.moveTo(dX(.8),dZ(0));dg.bezierCurveTo(dX(8),dZ(3),dX(12),dZ(-3),dX(23),dZ(-3));dg.stroke()};
  path('#8a6a43',3,.55);path('#a98a5e',2.2,.8);
  for(const o of[-.55,.55]){dg.globalAlpha=.3;dg.strokeStyle='#4a3520';dg.lineWidth=.32*DP;dg.beginPath();dg.moveTo(dX(.8),dZ(o));dg.bezierCurveTo(dX(8),dZ(3+o),dX(12),dZ(-3+o),dX(23),dZ(-3+o));dg.stroke()
    dg.beginPath();dg.moveTo(dX(-40),dZ(9+o));dg.bezierCurveTo(dX(-25),dZ(2+o),dX(-14),dZ(6+o),dX(-2),dZ(o));dg.stroke()}
  for(let i=0;i<500;i++){dg.globalAlpha=rnd(.15,.5);dg.fillStyle=Math.random()<.5?'#6d5434':'#e6cf9e';dg.fillRect(dX(rnd(-60,-1)),dZ(rnd(-21,21)),rnd(1,5),rnd(1,4))}
  dg.globalAlpha=1;decDirty=true;
}
paintBase();
/* grass tufts and pebbles */
{const tuft=mergeGeometries([0,1,2,3,4].map(i=>{const g=new THREE.ConeGeometry(.05,rnd(.3,.55),3);g.translate(0,.2,0);g.rotateZ(rnd(-.4,.4));g.rotateX(rnd(-.4,.4));g.translate(rnd(-.18,.18),0,rnd(-.18,.18));return g}));
  const scatter=(geo,color,n,fn,sc)=>{const m=new THREE.InstancedMesh(geo,new THREE.MeshStandardMaterial({color,roughness:1}),n);const o=new THREE.Object3D();
    for(let i=0;i<n;i++){const[x,z]=fn();o.position.set(x,0,z);o.rotation.set(0,rnd(0,6),0);o.scale.setScalar(rnd(.5,sc));o.updateMatrix();m.setMatrixAt(i,o.matrix)}m.receiveShadow=true;scene.add(m)};
  scatter(tuft,0x6d8c36,700,()=>[rnd(3,27),rnd(-13.6,13.6)],1);
  scatter(tuft,0x97824a,420,()=>[rnd(-55,-2),rnd(-40,40)],1.3);
  scatter(new THREE.DodecahedronGeometry(.16),0x8d7c62,350,()=>[rnd(-55,0),rnd(-35,35)],1.6)}

/* ---------- river ---------- */
let water;
{
  const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');
  g.fillStyle='#2b9fc4';g.fillRect(0,0,128,128);g.strokeStyle='#bdf0ff';g.lineWidth=2;
  for(let i=0;i<40;i++){const x=rnd(0,128),y=rnd(0,128);g.globalAlpha=rnd(.3,.9);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+6,y-3,x+14,y);g.stroke()}
  water=new THREE.CanvasTexture(c);water.wrapS=water.wrapT=THREE.RepeatWrapping;water.colorSpace=THREE.SRGBColorSpace;
  const pts=[[24,-13],[16,-12.3],[10,-11],[6.5,-8],[4.2,-4.5]];
  const curve=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(p[0],0,p[1])));
  const pos=[],uv=[],idx=[],N=60,banks=[];
  for(let i=0;i<=N;i++){const p=curve.getPoint(i/N),t=curve.getTangent(i/N),nx=-t.z,nz=t.x;
    pos.push(p.x+nx*.9,.04,p.z+nz*.9,p.x-nx*.9,.04,p.z-nz*.9);uv.push(0,i/5,1,i/5);
    if(i<N){const a=i*2;idx.push(a,a+2,a+1,a+1,a+2,a+3)}
    if(i%2==0)for(const s of[1.05,-1.05])banks.push(box(rnd(.5,.9),rnd(.18,.34),rnd(.35,.6),'#8d877a',p.x+nx*s,.1,p.z+nz*s,0,Math.atan2(t.x,t.z)+1.57,0));
  }
  const g2=new THREE.BufferGeometry();g2.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g2.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g2.setIndex(idx);g2.computeVertexNormals();
  scene.add(new THREE.Mesh(g2,new THREE.MeshStandardMaterial({map:water,side:THREE.DoubleSide,roughness:.15,metalness:.3})));
  scene.add(mesh(banks));
}

/* ---------- chain link fence ---------- */
const linkTex=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.strokeStyle='#4a453c';g.lineWidth=6;
  for(let i=-64;i<=128;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i+64,64);g.moveTo(i+64,0);g.lineTo(i,64);g.stroke()}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;return t})();
const linkMat=new THREE.MeshStandardMaterial({map:linkTex,alphaTest:.35,side:THREE.DoubleSide});
const fort=[];
function fence(ax,az,bx,bz,h=2){
  const len=Math.hypot(bx-ax,bz-az),ry=-Math.atan2(bz-az,bx-ax),cx=(ax+bx)/2,cz=(az+bz)/2;
  const g=new THREE.PlaneGeometry(len,h-.3),u=g.attributes.uv;
  for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*len,u.getY(i)*h);
  const m=new THREE.Mesh(g,linkMat);m.position.set(cx,h/2+.1,cz);m.rotation.y=ry;m.castShadow=true;scene.add(m);
  fort.push(box(len,.1,.1,'#5a5144',cx,h,cz,0,ry,0),box(len,.3,.25,'#6d675c',cx,.15,cz,0,ry,0));
  const n=Math.ceil(len/2);for(let i=0;i<=n;i++)fort.push(box(.17,h+.3,.17,'#4b3b29',ax+(bx-ax)*i/n,(h+.3)/2,az+(bz-az)*i/n));
}
for(const s of[-1,1]){
  for(let z=7;z<14;z+=3.5)fence(wallX(z),z*s,wallX(z+3.5),(z+3.5)*s,2.2);
  fence(wallX(14),14*s,28,14*s);
}
fence(28,-14,28,14);

/* ---------- static scenery ---------- */
{
  const p=fort;
  const sandbags=(x,z,n,ry)=>{for(let r=0;r<3;r++)for(let i=0;i<n-r;i++){const g=new THREE.SphereGeometry(.45,7,5);g.scale(1.25,.55,.75);p.push(place(paint(g,['#b9a57c','#a9946a','#c4b189'][(i+r)%3]),x+Math.cos(ry)*(i+r*.5)*1,.25+r*.4,z-Math.sin(ry)*(i+r*.5)*1,0,ry+rnd(-.1,.1),0))}};
  sandbags(-.4,12.6,4,1.3);sandbags(-.4,-9,3,1.4);sandbags(6,15,5,0);sandbags(15,15,4,0);
  // house
  const hx=19,hz=-7.2;
  p.push(box(7,3.4,5,'#8c6b4a',hx,1.7,hz),box(7.2,.25,5.2,'#5b432d',hx,3.5,hz),box(3.4,2.6,3,'#99775a',hx+4.6,1.3,hz+.6),box(3.8,.25,3.4,'#5f3f31',hx+4.6,2.75,hz+.6),
    box(1.1,2,.12,'#4a3322',hx-1.6,1,hz+2.55),box(1.3,1.1,.12,'#2e4250',hx+1.4,1.9,hz+2.55),box(1.5,.12,.2,'#d8c9a3',hx+1.4,1.3,hz+2.6),box(1.1,.9,.12,'#2e4250',hx+4.8,1.6,hz+2.16));
  for(let y=.5;y<3.3;y+=.5)p.push(box(7.06,.05,5.06,'#6f5238',hx,y,hz));
  for(let i=0;i<=7;i++){const x=hx-3.4+i*.97;p.push(box(.14,3,.14,'#4b3726',x,4.45,hz+1.25,-.98,0,0),box(.14,3,.14,'#4b3726',x,4.45,hz-1.25,.98,0,0))}
  for(const[y,o]of[[3.95,2],[4.6,1.05],[5.3,0]])for(const s of o?[1,-1]:[1])p.push(box(7.2,.12,.14,'#6a4e34',hx,y,hz+s*o));
  // medic tent
  const tx=24,tz=3.5;
  p.push(box(5,1.5,3.6,'#9a9c86',tx,.75,tz),cyl(2.2,2.2,5,'#b7b8a0',tx,1.5,tz,0,0,Math.PI/2,3),box(1.4,1.3,.1,'#3c3a30',tx-.8,.65,tz+1.84),
    box(1.5,.1,1.5,'#f4f1e6',tx+1,2.5,tz+1.05,1.05,0,0),box(1,.12,.3,'#2f9e57',tx+1,2.56,tz+1.09,1.05,0,0),box(.3,.12,1,'#2f9e57',tx+1,2.56,tz+1.09,1.05,0,0));
  // rusty 4x4
  const car=(x,z,ry,body,y=0)=>{const q=[box(3.6,.8,1.8,body,0,.85,0),box(2.1,.75,1.7,body,-.35,1.62,0),box(1.9,.45,1.73,'#22303a',-.35,1.68,0),box(2.2,.12,1.8,body,-.35,2.05,0),box(.2,.5,1.9,'#2b2722',1.85,.75,0),box(.12,.2,.35,'#ffe9a8',1.82,1,.55),box(.12,.2,.35,'#ffe9a8',1.82,1,-.55)];
    for(const a of[-1.2,1.2])for(const b of[-.92,.92])q.push(cyl(.5,.5,.35,'#1d1b19',a,.5,b,Math.PI/2,0,0,12),cyl(.22,.22,.38,'#8a857c',a,.5,b,Math.PI/2,0,0,8));
    for(const g of q){place(g,x,y,z,0,0,0);g.translate(-x,0,-z);g.rotateY(ry);g.translate(x,0,z);p.push(g)}};
  car(11,-5.4,.25,'#8a5329');car(-19,-19,2.4,'#566a78',-.15);car(-24,20,.9,'#7a4a34',-.15);
  // farm beds
  for(let bx=0;bx<3;bx++)for(let bz=0;bz<2;bz++){const x=10+bx*5,z=5.4+bz*5;
    p.push(box(4,.25,3.6,'#5d4127',x,.12,z));
    for(const s of[-1,1])p.push(box(4.2,.12,.1,'#a97f4d',x,.55,z+s*1.85),box(.1,.12,3.7,'#a97f4d',x+s*2.1,.55,z));
    for(let i=0;i<=4;i++)for(const s of[-1,1])p.push(box(.12,.65,.12,'#8d673d',x-2.1+i*1.05,.32,z+s*1.85));
    for(let i=0;i<4;i++)for(let j=0;j<3;j++){const a=x-1.45+i*.97,b=z-1.1+j*1.1;
      if(bx==2){p.push(cyl(.05,.07,1.5,'#b99a3a',a,.95,b),ball(.22,'#d9b64a',a,1.6,b),box(.7,.05,.14,'#c9a93f',a,1,b,0,rnd(0,3),.4))}
      else{p.push(ball(.42,'#3f7a2a',a,.62,b),ball(.3,'#56933a',a+.1,.95,b));for(let k=0;k<4;k++)p.push(ball(.11,'#d9331f',a+rnd(-.35,.35),rnd(.6,1.05),b+rnd(.2,.42)))}}}
  for(const[x,z]of[[7.2,9.6],[7.3,11.2],[7,6.4]]){p.push(box(1,.5,1,'#9a7444',x,.25,z));for(let k=0;k<9;k++)p.push(ball(.15,'#e03a22',x-.3+(k%3)*.3,.6,z-.3+(k/3|0)*.3))}
  // trees, barrels, crates, bushes
  for(const[x,z,s]of[[26,-11,1.3],[13,-13,.9],[26,10,1],[33,-6,1.4],[34,9,1.2],[-30,-24,1],[5,-19,1.1],[20,19,1.2]]){
    p.push(cyl(.2*s,.35*s,2.4*s,'#5c4128',x,1.2*s,z));for(let k=0;k<6;k++)p.push(ball(rnd(.8,1.3)*s,k%2?'#4f7a2c':'#67923a',x+rnd(-.9,.9)*s,rnd(2.4,3.8)*s,z+rnd(-.9,.9)*s))}
  for(const[x,z]of[[15.2,-4],[16,-3.7],[3.5,13],[25,-3]])p.push(cyl(.42,.42,1.1,'#7b6a55',x,.55,z),cyl(.45,.45,.1,'#3f372d',x,.8,z));
  for(const[x,z]of[[23,7.5],[24.2,7.2],[23.5,-1],[9,-9.5],[-6,16]])p.push(box(.9,.9,.9,'#94703f',x,.45,z,0,rnd(0,1),0),box(.95,.12,.95,'#6b4f2c',x,.75,z));
  for(let i=0;i<90;i++){const x=rnd(-55,45),z=Math.random()<.5?rnd(-38,-16):rnd(16.5,38);for(let k=0;k<3;k++)p.push(cyl(0,.12,rnd(.4,.9),'#8f7b3e',x+rnd(-.4,.4),.3,z+rnd(-.4,.4),rnd(-.3,.3),0,rnd(-.3,.3),4))}
  // signs, tyres
  for(const[x,z]of[[1.4,6.6],[1.2,-6.8],[9,13.8]])p.push(cyl(.07,.07,2.4,'#555',x,1.2,z),cyl(.65,.65,.12,'#eee',x,2.5,z,1.5708,0,0),cyl(.55,.55,.15,'#c9251b',x,2.5,z,1.5708,0,0),box(.7,.16,.18,'#fff',x,2.5,z));
  const tyre=new THREE.TorusGeometry(.5,.2,6,14);p.push(place(paint(tyre,'#1c1a18'),wallX(9)-.3,1.2,9,0,1.9,0));
  const by={wood:[],rust:[],std:[]},c=new THREE.Color();
  for(const g of p){const a=g.attributes.color;c.setRGB(a.getX(0),a.getY(0),a.getZ(0));const h={};c.getHSL(h,THREE.SRGBColorSpace);
    by[h.h>.03&&h.h<.12&&h.s>.18&&h.l<.55?(g.parameters&&0?'rust':'wood'):h.s<.18&&h.l>.25&&h.l<.6?'rust':'std'].push(g)}
  scene.add(mesh(by.wood,woodMat),mesh(by.rust,rustMat),mesh(by.std));
}

/* ---------- gate wall: every plank can break off ---------- */
const planks=[];
for(let z=-6.8;z<=6.8;z+=.55){const x=wallX(z),h=rnd(2.5,3.1),c=Math.random()<.5?'#a87b4e':'#c0925f';
  const m=mesh([box(.4,h,.46,c,0,0,0),cyl(0,.19,.5,'#8a6038',0,h/2+.24,0,0,0,0,4)],woodMat);
  m.position.set(x,h/2,z);m.rotation.z=rnd(-.04,.04);scene.add(m);
  planks.push({m,x,z,h,rz:m.rotation.z,broken:false,v:new THREE.Vector3(),w:new THREE.Vector3(),rest:false,ord:Math.random()})}
const planksByOrder=[...planks].sort((a,b)=>a.ord-b.ord);
{const p=[];
  for(const y of[.7,2.1])for(let z=-7;z<7;z+=2)p.push(box(.2,.25,2.1,'#9a8d7d',(wallX(z)+wallX(z+2))/2-.3,y,z+1,0,Math.atan((wallX(z+2)-wallX(z))/2),0));
  for(let z=-6;z<=6;z+=2)p.push(cyl(0,.18,1.3,'#c49058',wallX(z)-.9,.55,z,0,0,1.1,5));
  scene.add(mesh(p,woodMat))}
function breakPlank(p){p.broken=true;p.rest=false;p.v.set(rnd(1,5),rnd(3,7),rnd(-2,2));p.w.set(rnd(-6,6),rnd(-4,4),rnd(-7,7));spray(p.x,1.4,p.z,'#8a6238',14,4);smoke(p.x,.6,p.z,1.6,'#8d7350');crack()}
function updatePlanks(dt){
  const lost=phase=='over'?planks.length:Math.floor(clamp(1-G.hp/maxHp(),0,1)*planks.length*.75);
  planksByOrder.forEach((p,i)=>{
    if(i<lost&&!p.broken)breakPlank(p);
    else if(i>=lost&&p.broken){p.broken=false;p.m.position.set(p.x,p.h/2,p.z);p.m.rotation.set(0,0,p.rz)}
    if(p.broken&&!p.rest){p.v.y-=18*dt;p.m.position.addScaledVector(p.v,dt);p.m.rotation.x+=p.w.x*dt;p.m.rotation.y+=p.w.y*dt;p.m.rotation.z+=p.w.z*dt;
      if(p.m.position.y<.25){p.m.position.y=.22;p.m.rotation.set(rnd(-.05,.05),rnd(0,6),Math.PI/2);p.rest=true}}
  });
}
const towerZ=[-6.4,6.4];
for(const z of towerZ){const x=wallX(z)+.6,p=[];
  for(const a of[-.9,.9])for(const b of[-.9,.9])p.push(box(.22,4.4,.22,'#8c6a46',x+a,2.2,z+b));
  p.push(box(2.3,.22,2.3,'#b08a60',x,3.4,z),box(.14,2.9,.14,'#94704a',x,1.8,z-.9,.72,0,0),box(.14,2.9,.14,'#94704a',x,1.8,z+.9,.72,0,0));
  for(const b of[-1.1,1.1])p.push(box(2.3,.14,.14,'#c49a6c',x,4.3,z+b));
  p.push(box(.14,.14,2.3,'#c49a6c',x+1.1,4.3,z),box(.15,.5,2.3,'#e3b52a',x-1.14,3.75,z));
  scene.add(mesh(p,woodMat));
}
