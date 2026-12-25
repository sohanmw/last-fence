'use strict';
/* ---------- drawing ---------- */
const Mz=new THREE.Matrix4(),Qz=new THREE.Quaternion(),Qp=new THREE.Quaternion(),Sz=new THREE.Vector3(),Pz=new THREE.Vector3(),white=new THREE.Color(3,2.4,2),zero=new THREE.Matrix4().makeScale(0,0,0);
const Zq=new THREE.Vector3(0,0,1);
function drawZombies(){
  let i=0;const root=new THREE.Vector3();
  const part=(mesh,lx,ly,lz,rz,s,col)=>{Pz.set(lx,ly,lz).multiplyScalar(s).applyQuaternion(Qz).add(root);Qp.setFromAxisAngle(Zq,rz).premultiply(Qz);mesh.setMatrixAt(i,Mz.compose(Pz,Qp,Sz));mesh.setColorAt(i,col)};
  // p = {lean, armL, armR, hipL, hipR, kneeL, kneeR}
  const put=(x,y,z,s,roll,tilt,yaw,p,col)=>{
    Qz.setFromEuler(E.set(roll,yaw,tilt,'YXZ'));Sz.setScalar(s);root.set(x,y,z);
    part(zm.torso,0,.68,0,p.lean,s,col);
    part(zm.armL,.06,1.2,-.27,p.armL,s,col);part(zm.armR,.06,1.2,.27,p.armR,s,col);
    for(const[th,sh,side,h,k]of[[zm.thL,zm.shL,-.12,p.hipL,p.kneeL],[zm.thR,zm.shR,.12,p.hipR,p.kneeR]]){
      part(th,0,.69,side,h,s,col);part(sh,Math.sin(h)*.34,.69-Math.cos(h)*.34,side,h+k,s,col)}
    i++};
  const P0={};
  for(const z of zombies){if(z.kind=='boss'||i>=CAP)continue;
    const run=z.kind=='runner',t=time*z.speed*(run?3:4)+z.ph,sn=Math.sin(t),climb=z.atk&&z.y>.3,hit=z.flash>0?-.2:0;
    if(climb){const c=Math.sin(time*9+z.ph);Object.assign(P0,{lean:-.35,armL:1+c*.6,armR:1-c*.6,hipL:1+c*.5,hipR:1-c*.5,kneeL:-1.3,kneeR:-1.3})}
    else if(z.atk){const c=Math.sin(time*7+z.ph);Object.assign(P0,{lean:-.12-Math.max(0,c)*.3,armL:.35+c*.7,armR:.35-c*.7,hipL:.25,hipR:-.3,kneeL:-.3,kneeR:-.1})}
    else{const amp=run?1:.55;Object.assign(P0,{lean:(run?-.35:-z.lean)+sn*.06*z.wob+hit,armL:(run?sn*.9-.3:-.1+sn*.18),armR:(run?-sn*.9-.3:-.25-sn*.18*z.wob),
      hipL:sn*amp,hipR:-sn*amp*z.limp,kneeL:-Math.max(0,Math.cos(t))*amp*1.5,kneeR:-Math.max(0,-Math.cos(t))*amp*1.5*z.limp})}
    put(z.x,z.y+Math.abs(Math.cos(t))*.05,z.z,z.scale,Math.sin(t*.5)*.09*z.wob,0,z.over?z.yaw:clamp((z.tz-z.z)*-.15,-.5,.5)+Math.sin(t*.23)*.18,P0,z.flash>0?white:z.tint)}
  for(const c of corpses){if(c.boss){c.boss.position.set(c.x,c.t<1?(c.t-1)*2:0,c.z);c.boss.rotation.z=clamp((5-c.t)*1.6,0,1)**2*1.5;continue}
    if(i>=CM)break;const fl=c.y>.1?Math.sin(time*14+c.x)*.9:.2;Object.assign(P0,{lean:0,armL:fl,armR:-fl*.6+.3,hipL:fl*.5,hipR:-.2,kneeL:-.4,kneeR:-.2});
    const lie=Math.min(1,Math.abs(c.rx)/1.5);put(c.x+Math.sin(c.rx)*.6*c.scale*(c.y>.1?1:0),c.y+lie*.2*c.scale+(c.t<.8?(c.t-.8)*.5:0),c.z,c.scale,0,c.rx,0,P0,c.tint)}
  for(const m of Object.values(zm)){m.count=i;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}
  if(boss&&bossObj){bossObj.position.set(boss.x,Math.abs(Math.sin(time*3))*.25,boss.z);bossObj.rotation.set(Math.sin(time*1.5)*.08,0,boss.atk?-Math.max(0,Math.sin(time*3))*.25:Math.sin(time*3)*.06)}
}
let decT=0;
function drawFx(dt){
  for(let i=0;i<TR;i++){const t=tracers[i];t.life-=dt;const a=clamp(t.life/.09,0,1);trCol.set([a,a*.75,a*.25,a*.9,a*.45,a*.1],i*6)}
  trGeo.attributes.position.needsUpdate=trGeo.attributes.color.needsUpdate=true;
  for(let i=0;i<300;i++){const b=bits[i];if(b.life>0){b.life-=dt;b.v.y-=14*dt;b.p.addScaledVector(b.v,dt);if(b.p.y<.07){b.p.y=.07;b.v.set(0,0,0)}bitMesh.setMatrixAt(i,Mz.makeTranslation(b.p.x,b.p.y,b.p.z));bitMesh.setColorAt(i,b.c)}else bitMesh.setMatrixAt(i,zero)}
  bitMesh.instanceMatrix.needsUpdate=true;if(bitMesh.instanceColor)bitMesh.instanceColor.needsUpdate=true;
  for(const b of booms)if(b.life>0){b.life-=dt;const f=1-b.life/.45;b.s.scale.setScalar(b.size*(.35+f*.8));b.s.material.opacity=clamp(b.life*3,0,1);if(b.life<=0)b.s.visible=false}
  water.offset.y-=dt*.25;
  for(const c of civ){c.t+=dt*.4;c.m.position.x=c.x+Math.sin(c.t)*2;c.m.rotation.y=Math.cos(c.t)>0?Math.PI:0;walkPose(c.m,c.t*14,.7)}
  updateSky(dt);updatePlanks(dt);ambience(dt);
  for(let i=fires.length;i--;){const f=fires[i];if((f.t-=dt)<=0){fires.splice(i,1);continue}if(Math.random()<dt*9){smoke(f.x+rnd(-.3,.3),.4,f.z+rnd(-.3,.3),rnd(.7,1.4),Math.random()<.45?'#ff8a1e':'#3a342e',.9,1.8,.85)}}
  for(const p of puffs)if(p.life>0){p.life-=dt;const f=1-p.life/p.max;p.s.position.addScaledVector(p.v,dt);p.s.scale.setScalar(p.size*(.5+f*.9));p.s.material.opacity=p.a*Math.min(1,f*6)*clamp(p.life/p.max,0,1);if(p.life<=0)p.s.visible=false}
  for(let i=0;i<NC;i++){const c=cases[i];if(c.life>0){c.life-=dt;if(c.p.y>.06){c.v.y-=12*dt;c.p.addScaledVector(c.v,dt);c.r+=dt*14}else c.p.y=.05;caseMesh.setMatrixAt(i,Mz.compose(c.p,Qp.setFromEuler(E.set(1.57,c.r,0)),Sz.set(1,1,1)))}else caseMesh.setMatrixAt(i,zero)}
  caseMesh.instanceMatrix.needsUpdate=true;
  if(decDirty&&(decT-=dt)<=0){decDirty=false;decT=.2;decTex.needsUpdate=true}
  marker.visible=!!(focus&&!focus.dead);if(marker.visible){marker.position.set(focus.x,.2,focus.z);marker.scale.setScalar(focus.kind=='boss'?4:1.5*focus.scale)}
  }

/* ---------- camera ---------- */
const fx=$('fx'),ctx=fx.getContext('2d');let W=0,H=0,zoom=1,slow=0,follow=0,qualityLow=false;const camBase=new THREE.Vector3(),pan=new THREE.Vector3(),slowAt=new THREE.Vector3(),look=new THREE.Vector3();
function resize(){
  W=innerWidth;H=innerHeight;renderer.setSize(W,H,false);
  const d=Math.min(devicePixelRatio,2);renderer.setPixelRatio(pixelRatio);fx.width=W*d;fx.height=H*d;ctx.setTransform(d,0,0,d,0,0);
  const portrait=H>W*1.1,asp=W/H;
  const az=portrait?1.45:.3,el=portrait?.98:.78; // portrait: horde arrives from the top
  const target=new THREE.Vector3(portrait?-1:-1,0,0);
  const vw=portrait?27:clamp(30*asp,44,60);
  const vh=vw/asp;
  camera.left=-vw/2;camera.right=vw/2;camera.top=vh/2;camera.bottom=-vh/2;camera.updateProjectionMatrix();
  camBase.set(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)).multiplyScalar(100).add(target);
  camera.position.copy(camBase);camera.lookAt(target);camBase.sub(target);baseTarget.copy(target);
}
const baseTarget=new THREE.Vector3();
addEventListener('resize',()=>resize());resize();
function setZoom(z){zoom=clamp(z,1,3);if(zoom<=1.01)pan.set(0,0,0);$('bHome').hidden=zoom<=1.01}

const P=new THREE.Vector3();
function project(x,y,z){P.set(x,y,z).project(camera);return[(P.x+1)/2*W,(1-P.y)/2*H]}
function bar(x,y,z,w,f,col){const[a,b]=project(x,y,z);ctx.fillStyle='#000a';ctx.fillRect(a-w/2-1,b-1,w+2,7);ctx.fillStyle=col;ctx.fillRect(a-w/2,b,w*clamp(f,0,1),5)}
function overlay(dt){
  ctx.clearRect(0,0,W,H);
  for(const u of units)if(u.type=='soldier'&&u.hp<.99)bar(u.x,2.3,u.z,24,u.hp,'#ffb020');
  if(boss)bar(boss.x,6.4,boss.z,Math.min(150,W*.3),boss.hp/boss.max,'#e3261b');
  for(const z of zombies)if(z.kind=='brute'&&z.hp<z.max)bar(z.x,3.2,z.z,28,z.hp/z.max,'#e3261b');
  if(phase!='menu')bar(-.3,4.6,0,70,G.hp/maxHp(),G.hp/maxHp()>.35?'#54d63c':'#ff5136');
  ctx.textAlign='center';ctx.lineJoin='round';
  for(let i=nums.length;i--;){const n=nums[i];n.t-=dt;if(n.t<=0){nums.splice(i,1);continue}
    const[a,b]=project(n.x,n.y+(.7-n.t)*2.4,n.z);ctx.globalAlpha=Math.min(1,n.t*3);ctx.font=`900 italic ${n.big?19:13}px system-ui,sans-serif`;ctx.lineWidth=3;ctx.strokeStyle='#000';ctx.fillStyle=n.big?'#ffd23f':'#fff';ctx.strokeText('-'+n.v,a,b);ctx.fillText('-'+n.v,a,b);ctx.globalAlpha=1}
}
