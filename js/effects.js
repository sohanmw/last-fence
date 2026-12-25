'use strict';
/* ---------- effects ---------- */
const TR=260,trPos=new Float32Array(TR*6),trCol=new Float32Array(TR*6),tracers=Array.from({length:TR},()=>({life:0}));
const trGeo=new THREE.BufferGeometry();trGeo.setAttribute('position',new THREE.BufferAttribute(trPos,3));trGeo.setAttribute('color',new THREE.BufferAttribute(trCol,3));
const trLines=new THREE.LineSegments(trGeo,new THREE.LineBasicMaterial({vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));trLines.frustumCulled=false;scene.add(trLines);
let trI=0;function tracer(a,b){const t=tracers[trI=(trI+1)%TR];t.life=.09;trPos.set([a.x,a.y,a.z,b.x,b.y,b.z],trI*6)}
const bits=Array.from({length:300},()=>({life:0,p:new THREE.Vector3(),v:new THREE.Vector3(),c:new THREE.Color()}));
const bitMesh=new THREE.InstancedMesh(new THREE.BoxGeometry(.14,.14,.14),new THREE.MeshBasicMaterial(),300);bitMesh.frustumCulled=false;bitMesh.count=300;scene.add(bitMesh);
let bitI=0;function spray(x,y,z,color,n,sp=3){for(let i=0;i<n;i++){const b=bits[bitI=(bitI+1)%300];b.life=rnd(.25,.6);b.p.set(x,y,z);b.v.set(rnd(-sp,sp),rnd(.5,sp*1.6),rnd(-sp,sp));b.c.set(color)}}
/* smoke, dust and fire puffs */
const puffTex=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');for(let i=0;i<14;i++){const x=rnd(18,46),y=rnd(18,46),r=g.createRadialGradient(x,y,0,x,y,rnd(10,18));r.addColorStop(0,'rgba(255,255,255,.35)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64)}return new THREE.CanvasTexture(c)})();
const puffs=Array.from({length:90},()=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:puffTex,transparent:true,depthWrite:false}));s.visible=false;scene.add(s);return{s,life:0,max:1,size:1,v:new THREE.Vector3(),a:.7}});
let puffI=0;function smoke(x,y,z,size,color,life=1.4,rise=1,a=.75){const p=puffs[puffI=(puffI+1)%90];p.life=p.max=life*rnd(.8,1.2);p.size=size;p.a=a;p.s.position.set(x,y,z);p.s.material.color.set(color);p.s.material.rotation=rnd(0,6);p.v.set(rnd(-.4,.4)+.35,rise*rnd(.5,1.3),rnd(-.4,.4));p.s.visible=true}
const fires=[];
/* brass casings */
const NC=140,cases=Array.from({length:NC},()=>({life:0,p:new THREE.Vector3(),v:new THREE.Vector3(),r:0}));
const caseMesh=new THREE.InstancedMesh(new THREE.CylinderGeometry(.035,.035,.16,6),new THREE.MeshStandardMaterial({color:0xd9a83c,metalness:.7,roughness:.35}),NC);caseMesh.frustumCulled=false;scene.add(caseMesh);
let caseI=0;function casing(x,y,z){const c=cases[caseI=(caseI+1)%NC];c.life=4;c.p.set(x,y,z);c.v.set(rnd(.3,1.6),rnd(1.5,3),rnd(-1.2,1.2));c.r=rnd(0,6)}
const booms=Array.from({length:10},()=>{const s=new THREE.Sprite(addMat(boomTex));s.visible=false;scene.add(s);return{s,life:0,size:1}});
function boom(x,z,size){const b=booms.find(b=>b.life<=0)||booms[0];b.life=.45;b.size=size;b.s.position.set(x,1.2,z);b.s.visible=true}
const marker=ring(0,.1,0);marker.visible=false;marker.material=new THREE.MeshBasicMaterial({color:0xff3b2f,side:THREE.DoubleSide,transparent:true,depthTest:false});
const aim=ring(0,.12,0);aim.visible=false;aim.material=new THREE.MeshBasicMaterial({color:0xffd23f,side:THREE.DoubleSide,transparent:true,opacity:.9,depthTest:false});

/* ---------- day, dusk, night, dawn ---------- */
const SKY={
  day:{bg:'#c9a870',sky:'#fff1d6',gnd:'#6b4f33',hi:1.35,sun:'#ffe6b8',si:2.6,dir:[-18,34,20],lamp:0,exp:1.1},
  dusk:{bg:'#a4654a',sky:'#ffb48a',gnd:'#4a2f33',hi:1.0,sun:'#ff8a3d',si:2.5,dir:[-38,13,14],lamp:.45,exp:1.1},
  night:{bg:'#18223a',sky:'#6f86c4',gnd:'#1a1a2a',hi:.85,sun:'#9db8ff',si:.85,dir:[14,30,-16],lamp:1,exp:1.25},
  dawn:{bg:'#b98f7c',sky:'#ffd9c4',gnd:'#4d3b44',hi:1.1,sun:'#ffc08a',si:2.0,dir:[30,15,18],lamp:.2,exp:1.1}
};
const skyFor=w=>['day','day','dusk','night'][(w-1)%4];
let lamp=0,dawnT=0;
const lamps=[],barrelFires=[];
for(const z of towerZ){const x=wallX(z)+.6,l=new THREE.SpotLight(0xfff0cc,0,60,.5,.6,0);l.position.set(x,6.2,z);l.target.position.set(x-17,0,z*.5);scene.add(l,l.target);
  const s=new THREE.Sprite(addMat(glowTex));s.position.set(x-.6,4.8,z);s.scale.setScalar(2.4);scene.add(s);scene.add(mesh([cyl(.06,.06,1.6,'#2b2b2b',x,4.9,z+.9),box(.4,.35,.5,'#3a3a3a',x-.1,5.7,z+.9)]));lamps.push({l,s,z})}
for(const[x,z]of[[3.2,-8.4],[3.2,8.4]]){const l=new THREE.PointLight(0xff8a2a,0,16,1.4);l.position.set(x,2,z);scene.add(l,mesh([cyl(.45,.4,1,'#6a3a22',x,.5,z)],rustMat));
  const s=new THREE.Sprite(addMat(boomTex));s.position.set(x,1.35,z);scene.add(s);barrelFires.push({l,s,x,z})}
const curSky={bg:new THREE.Color(SKY.day.bg),sky:new THREE.Color(SKY.day.sky),gnd:new THREE.Color(SKY.day.gnd),sun:new THREE.Color(SKY.day.sun),dir:new THREE.Vector3(...SKY.day.dir),hi:1.35,si:2.6,lamp:0,exp:1.1},want=new THREE.Color(),wantV=new THREE.Vector3();
function updateSky(dt){
  const t=SKY[dawnT>0?'dawn':phase=='menu'?'dusk':skyFor(G.wave)];dawnT-=dt;
  const k=1-Math.exp(-dt*.9);
  for(const n of['bg','sky','gnd','sun'])curSky[n].lerp(want.set(t[n]),k);
  curSky.dir.lerp(wantV.set(...t.dir),k);for(const n of['hi','si','lamp','exp'])curSky[n]+=(t[n]-curSky[n])*k;
  scene.background.copy(curSky.bg);scene.fog.color.copy(curSky.bg);hemi.color.copy(curSky.sky);hemi.groundColor.copy(curSky.gnd);hemi.intensity=curSky.hi;
  sun.color.copy(curSky.sun);sun.intensity=curSky.si;sun.position.copy(curSky.dir);renderer.toneMappingExposure=curSky.exp;lamp=curSky.lamp;
  for(const[i,a]of lamps.entries()){a.l.intensity=lamp*3.2;a.s.material.opacity=lamp;a.s.visible=lamp>.05;a.l.target.position.z=a.z*.5+Math.sin(time*.5+i*3)*7}
  for(const f of barrelFires){const fl=.85+Math.sin(time*13+f.x)*.08+rnd(-.08,.08);f.l.intensity=(4+lamp*22)*fl;f.s.scale.set(1.3*fl,1.9*fl,1);
    if(Math.random()<dt*5)smoke(f.x,1.8,f.z,.8,'#4a443d',1.6,1.4,.4)}
  if(Math.random()<dt*2.5)smoke(rnd(-40,0),rnd(.3,1.5),rnd(-22,22),rnd(4,8),'#c8ab7c',5,.1,.16*(1-lamp*.7));
}
