'use strict';
/* ---------- jointed people ---------- */
const cap=(r,len,c,x,y,z,rx,ry,rz)=>place(paint(new THREE.CapsuleGeometry(r,len,2,7),c),x,y,z,rx,ry,rz);
const orb=(r,c,x,y,z,sx=1,sy=1,sz=1)=>{const g=new THREE.SphereGeometry(r,9,7);g.scale(sx,sy,sz);return place(paint(g,c),x,y,z)};
function human(shirt,pants,hat,gun=true){ // faces -x
  const g=new THREE.Group(),body=new THREE.Group();g.add(body);
  body.add(mesh([cap(.2,.34,shirt,0,1.02,0),cap(.16,.1,pants,0,.72,0),orb(.17,'#d9a47c',-.02,1.53,0,1,1.12,.95),orb(.2,hat,0,1.62,0,1.05,.7,1.05),box(.08,.05,.3,hat,-.19,1.6,0),
    orb(.035,'#222222',-.17,1.54,-.06),orb(.035,'#222222',-.17,1.54,.06),box(.22,.34,.36,'#3b4030',.2,1.08,0),box(.06,.07,.44,'#2a2a22',-.19,.83,0)]));
  g.legs=[-.13,.13].map(s=>{const l=new THREE.Group();l.position.set(0,.72,s);l.add(mesh([cap(.095,.24,pants,0,-.18,0),cap(.08,.22,pants,0,-.48,0),box(.3,.12,.17,'#2b221a',-.05,-.66,0)]));g.add(l);return l});
  if(gun){body.add(mesh([cap(.065,.28,shirt,-.12,1.14,-.25,0,0,-1.1),cap(.055,.26,'#d9a47c',-.38,1.04,-.12,0,-.6,-1.55),cap(.065,.24,shirt,-.06,1.1,.24,0,0,-.7),cap(.055,.24,'#d9a47c',-.3,1.02,.14,0,.3,-1.5),
      box(.6,.1,.08,'#23252a',-.42,1.08,.04),cyl(.028,.028,.5,'#17181c',-.92,1.11,.04,0,0,Math.PI/2),box(.1,.24,.06,'#17181c',-.42,.93,.04,0,0,.25),box(.28,.16,.07,'#5a3c22',-.05,1.06,.06)]))}
  else body.add(mesh([cap(.065,.55,shirt,0,1,-.27),cap(.065,.55,shirt,0,1,.27)]));
  g.body=body;return g;
}
function walkPose(h,t,amt){h.legs[0].rotation.z=Math.sin(t)*.6*amt;h.legs[1].rotation.z=-Math.sin(t)*.6*amt;h.body.position.y=Math.abs(Math.cos(t))*.05*amt}
function sprite(col){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);
  r.addColorStop(0,'#fff');r.addColorStop(.25,col);r.addColorStop(1,'rgba(255,80,0,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)}
const flashTex=sprite('#ffd34d'),boomTex=sprite('#ff7a1a'),glowTex=sprite('#ffc46a');
const addMat=t=>new THREE.SpriteMaterial({map:t,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true});

/* ---------- civilians ---------- */
const civ=[[14,-1],[21,1],[12,8]].map(([x,z],i)=>{const m=human(['#a8432f','#c87b2a','#4c7a9b'][i],'#3a332b','#4a3020',false);m.position.set(x,0,z);scene.add(m);return{m,x,z,t:i*2}});

/* ---------- defenders ---------- */
const ringGeo=new THREE.RingGeometry(.62,.75,24),ringMat=new THREE.MeshBasicMaterial({color:0x58ff5a,transparent:true,opacity:.8,side:THREE.DoubleSide});
function ring(x,y,z){const r=new THREE.Mesh(ringGeo,ringMat);r.rotation.x=-Math.PI/2;r.position.set(x,y,z);scene.add(r);return r}
function makeUnit(type,x,y,z){
  const g=new THREE.Group();g.position.set(x,y,z);const u={type,g,cd:rnd(0,.5),x,y,z};
  if(type=='turret'){
    g.add(mesh([cyl(.3,.45,.8,'#444a52',0,.4,0),box(.5,.3,.5,'#2e3238',0,.9,0)]));
    u.head=new THREE.Group();u.head.position.y=1.2;g.add(u.head);
    u.head.add(mesh([box(.9,.55,.6,'#2476d9',.15,0,0),box(.45,.3,.75,'#1a58a8',.3,-.05,0),box(.3,.25,.25,'#c9d3dd',.1,.36,0)]));
    const b=[];for(let i=0;i<6;i++){const a=i*1.047;b.push(cyl(.055,.055,1.1,'#5fa8ef',-.8,Math.cos(a)*.17,Math.sin(a)*.17,0,0,1.5708,5))}
    b.push(cyl(.24,.24,.12,'#173f70',-1.2,0,0,0,0,1.5708,10));u.barrel=mesh(b);u.head.add(u.barrel);u.muzzle=1.45;u.mh=1.2;
  }else{
    u.head=type=='sniper'?human('#d9d2bf','#4a3a2a','#2b1d12'):human('#3d5a3a','#2e3428','#55663d');
    u.hp=1;u.mag=type=='sniper'?5:14;u.reload=0;u.hx=x;u.hz=z;u.state='post';
    g.add(u.head);u.muzzle=1.1;u.mh=1.1;
  }
  u.flash=new THREE.Sprite(addMat(flashTex));u.flash.visible=false;scene.add(u.flash);
  u.ring=ring(x,y+.06,z);scene.add(g);return u;
}

/* ---------- zombies: torso, two arms, thighs, shins ---------- */
const CAP=380,CM=CAP+90;
function inst(geo,n,mat=stdMat){const m=new THREE.InstancedMesh(geo,mat,n);m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false;m.count=0;scene.add(m);return m}
const SKIN='#93a882',SKIN2='#7d9270';
const zg={
  torso:mergeGeometries([cap(.2,.3,'#8c8479',.02,.3,0,0,0,-.3),cap(.17,.08,'#55504a',-.04,.04,0),orb(.17,SKIN,.24,.77,0,1,1.1,.95),orb(.09,'#4a2a22',.37,.69,0,.5,.7,1),orb(.04,'#f5e27a',.39,.81,-.065),orb(.04,'#f5e27a',.39,.81,.065),
    orb(.17,SKIN2,.21,.84,0,.9,.55,1),box(.12,.2,.18,'#6e1a12',.21,.35,.07,0,0,-.3),box(.1,.14,.14,SKIN2,.14,.47,-.15,0,0,-.3)]),
  arm:mergeGeometries([cap(.065,.2,'#8c8479',.12,-.04,0,0,0,1.25),cap(.052,.26,SKIN,.42,-.07,0,0,0,1.62),orb(.065,SKIN2,.63,-.09,0,1.2,.6,1)]),
  thigh:cap(.095,.2,'#55504a',0,-.17,0),
  shin:mergeGeometries([cap(.075,.2,'#4a463f',0,-.16,0),box(.27,.11,.16,SKIN2,.06,-.33,0)])
};
const zm={torso:inst(zg.torso,CM),armL:inst(zg.arm,CM),armR:inst(zg.arm,CM),thL:inst(zg.thigh,CM),thR:inst(zg.thigh,CM),shL:inst(zg.shin,CM),shR:inst(zg.shin,CM)};
const TINT=['#ffffff','#d9c9b0','#b8c4d0','#e5b7a6','#c6d8a8','#a9a9a9'].map(c=>new THREE.Color(c));
const KIND={
  walker:{hp:30,speed:1.5,dmg:2.2,scale:1,coin:2,tint:null},
  runner:{hp:20,speed:3.3,dmg:1.8,scale:.85,coin:3,tint:new THREE.Color('#ff9a7a')},
  brute:{hp:190,speed:1.1,dmg:9,scale:1.7,coin:12,tint:new THREE.Color('#9a86b8')},
  boss:{hp:2400,speed:.8,dmg:45,scale:1,coin:150,tint:null}
};
function bossMesh(){
  const lump=(r,c,x,y,z,sx=1,sy=1,sz=1)=>{const g=new THREE.IcosahedronGeometry(r,1);g.scale(sx,sy,sz);return place(paint(g,c),x,y,z)};
  const p=[lump(1.5,'#d98a78',0,2.6,0,1,1.15,1.1),lump(.85,'#c8705f',.45,2.2,.2),lump(.75,'#e6a08c',.3,4.1,0),lump(.2,'#5a0f0c',.95,4.2,-.27),lump(.2,'#5a0f0c',.95,4.2,.27),lump(.35,'#611915',.9,3.75,0,.6,.5,1.4)];
  for(const s of[-1,1]){p.push(lump(.8,'#d27f6c',0,3.4,s*1.6),lump(.55,'#c87362',.45,2.4,s*2),lump(.75,'#b85a48',1,1.5,s*2,1.1,1,1),cyl(.55,.4,1.6,'#a9604f',0,.8,s*.75))}
  for(let i=0;i<22;i++)p.push(lump(rnd(.18,.42),['#b7443a','#e8b0a0','#9c3b33'][i%3],rnd(-.5,1.2),rnd(1.7,3.7),rnd(-1.4,1.4)));
  const m=mesh(p);scene.add(m);return m;
}
