'use strict';
/* ---------- state ---------- */
const ICONS={"food": "<path fill=\"#e8432e\" d=\"M12 7c5 0 9 2.6 9 7.200C21 19 17 22 12 22s-9-3-9-7.800C3 9.6 7 7 12 7z\"/><path fill=\"#5fb83d\" d=\"M12 9 7 8l3-1.500L9 3l3 2.500L15 3l-1 3.500L17 8z\"/>", "water": "<path fill=\"#3fa9f5\" d=\"M12 2s7 8 7 13a7 7 0 0 1-14 0c0-5 7-13 7-13z\"/>", "wood": "<rect x=\"2\" y=\"7\" width=\"17\" height=\"10\" rx=\"3\" fill=\"#a9713f\"/><ellipse cx=\"18.5\" cy=\"12\" rx=\"3.5\" ry=\"5\" fill=\"#dfb57d\"/><ellipse cx=\"18.5\" cy=\"12\" rx=\"1.5\" ry=\"2.3\" fill=\"#a9713f\"/>", "scrap": "<path fill=\"#aab4bc\" fill-rule=\"evenodd\" d=\"M10 2h4l.500 3 1.7.700 2.5-1.8 2.8 2.8-1.8 2.5.700 1.7 3 .500v4l-3 .500-.700 1.7 1.8 2.5-2.8 2.8-2.5-1.8-1.7.700L14 22h-4l-.500-3-1.7-.700-2.5 1.8-2.8-2.8 1.8-2.5-.700-1.7-3-.500v-4l3-.500.7-1.7-1.8-2.5 2.8-2.8 2.5 1.800L9.5 5zM12 8.500a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z\"/>", "ammo": "<path fill=\"#e8b13a\" d=\"M4 10c0-4 2-7 3-8 1 1 3 4 3 8v9H4zM14 10c0-4 2-7 3-8 1 1 3 4 3 8v9h-6z\"/><path fill=\"#a8761c\" d=\"M4 20h6v2H4zM14 20h6v2h-6z\"/>", "meds": "<rect x=\"2\" y=\"5\" width=\"20\" height=\"16\" rx=\"3\" fill=\"#eee\"/><path fill=\"#d93a34\" d=\"M10 8h4v3h3v4h-3v3h-4v-3H7v-4h3z\"/>", "fence": "<path fill=\"#c99a62\" d=\"M3 6l2-3 2 3v15H3zM10 6l2-3 2 3v15h-4zM17 6l2-3 2 3v15h-4z\"/><path fill=\"#8a6238\" d=\"M1 9h22v2.500H1zM1 15h22v2.500H1z\"/>", "people": "<g fill=\"currentColor\"><circle cx=\"8.5\" cy=\"7\" r=\"3.5\"/><path d=\"M2 20c0-5 3-8 6.5-8s6.5 3 6.5 8z\"/><circle cx=\"17\" cy=\"8\" r=\"2.8\"/><path d=\"M16 12.500c3.5-.500 6 2.5 6 7h-5c0-3-.300-5-1-7z\"/></g>", "hammer": "<path fill=\"#aab4bc\" d=\"M8 3h7l4 4-2 2-2-2-2 2-6-4z\"/><path fill=\"#b5773f\" d=\"M11 7.500l2.5 2.5-8.5 11.5-3-3z\"/>", "moon": "<path fill=\"#ffd766\" d=\"M14 2a10 10 0 1 0 8 14A8 8 0 0 1 14 2z\"/>", "sun": "<circle cx=\"12\" cy=\"12\" r=\"5\" fill=\"#ffbf2f\"/><path stroke=\"#ffbf2f\" stroke-width=\"2.2\" stroke-linecap=\"round\" d=\"M12 1v3M12 20v3M1 12h3M20 12h3M4 4l2 2M18 18l2 2M20 4l-2 2M6 18l-2 2\"/>", "skull": "<path fill=\"#e8e2d4\" fill-rule=\"evenodd\" d=\"M12 2c-5.5 0-9 3.6-9 8.5 0 3 1.5 5 3.5 6V21h11v-4.500c2-1 3.5-3 3.5-6C21 5.6 17.5 2 12 2zM8.3 9a2.3 2.3 0 1 1 0 4.6 2.3 2.3 0 0 1 0-4.600zm7.4 0a2.3 2.3 0 1 1 0 4.6 2.3 2.3 0 0 1 0-4.600zM12 14l1.5 3h-3z\"/>", "warn": "<path fill=\"#ffc31f\" d=\"M12 2 23 21H1z\"/><path fill=\"#2b1c00\" d=\"M10.8 8h2.400v7h-2.400zM10.8 16.500h2.400v2.500h-2.400z\"/>", "walk": "<path stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" d=\"M3 12h13M11 6l6 6-6 6M21 3v18\"/>", "join": "<g fill=\"#7ddc6a\"><circle cx=\"9\" cy=\"7\" r=\"4\"/><path d=\"M2 21c0-5 3-8 7-8s7 3 7 8zM17 7h2v3h3v2h-3v3h-2v-3h-3v-2h3z\"/></g>", "burst": "<path fill=\"#ff7a2f\" d=\"m12 1 2.5 6 6-3-2.5 6 6 2-6 2.5 2.5 6.5-6-3-2.5 5-2.5-5-6 3 2.5-6.5-6-2.5 6-2-2.5-6 6 3z\"/>", "target": "<g fill=\"none\" stroke=\"#ff6a55\" stroke-width=\"2.4\"><circle cx=\"12\" cy=\"12\" r=\"8\"/><circle cx=\"12\" cy=\"12\" r=\"2.5\"/><path d=\"M12 1v6M12 17v6M1 12h6M17 12h6\"/></g>", "turret": "<path fill=\"#aab4bc\" d=\"M11 6h11v3H11zM11 10.500h11v2H11z\"/><path fill=\"#6f7d88\" d=\"M3 7a5 5 0 0 1 8-2v10H3z\"/><path fill=\"#8a6238\" d=\"M5 15h5l4 7h-3l-3.5-4L4 22H1z\"/>", "soldier": "<path fill=\"#7d8c4a\" d=\"M3 15C3 8 7 4 12 4s9 4 9 11z\"/><path fill=\"#56622f\" d=\"M1.5 15h21v3h-21z\"/><path fill=\"#d9a877\" d=\"M7 18h10c0 3-2 4-5 4s-5-1-5-4z\"/>", "wall": "<path fill=\"#b9563d\" d=\"M2 4h9v4.500H2zM13 4h9v4.500h-9zM2 10h4v4.500H2zM8 10h9v4.500H8zM19 10h3v4.500h-3zM2 16h9v4.500H2zM13 16h9v4.500h-9z\"/>", "coin": "<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#f2b51d\"/><circle cx=\"12\" cy=\"12\" r=\"6.5\" fill=\"none\" stroke=\"#ffe27a\" stroke-width=\"2\"/>", "horn": "<path fill=\"currentColor\" d=\"M3 9h4l11-6v18L7 15H3zM6 16h3l1.5 6h-3z\"/><path stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" fill=\"none\" d=\"M20.5 8.500v7\"/>", "play": "<path fill=\"currentColor\" d=\"M6 3l15 9-15 9z\"/>", "pause": "<path fill=\"currentColor\" d=\"M5 4h5v16H5zM14 4h5v16h-5z\"/>", "restart": "<path fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" d=\"M5 12a7 7 0 1 0 2.5-5.4\"/><path fill=\"currentColor\" d=\"M3 3l8 1.5-6 6z\"/>", "sound": "<path fill=\"currentColor\" d=\"M3 9h4l6-5v16l-6-5H3z\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" d=\"M16 8.500a5 5 0 0 1 0 7M18.5 5.500a9 9 0 0 1 0 13\"/>", "mute": "<path fill=\"currentColor\" d=\"M3 9h4l6-5v16l-6-5H3z\"/><path stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" d=\"m16 9 6 6M22 9l-6 6\"/>", "expand": "<path fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7\"/>", "heart": "<path fill=\"#f0524a\" d=\"M12 21C5 16 2 12.5 2 8.500A5 5 0 0 1 12 6a5 5 0 0 1 10 2.500C22 12.5 19 16 12 21z\"/>", "mood": "<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#ffd23f\"/><circle cx=\"8.5\" cy=\"9.5\" r=\"1.6\" fill=\"#3a2a00\"/><circle cx=\"15.5\" cy=\"9.5\" r=\"1.6\" fill=\"#3a2a00\"/><path d=\"M7.5 14.500q4.5 4 9 0\" fill=\"none\" stroke=\"#3a2a00\" stroke-width=\"2\" stroke-linecap=\"round\"/>"};
const ic=n=>`<svg class="vi" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;
const SHOP=[
  {k:'turret',ic:ic('turret'),name:'Turret',max:12,base:90,grow:1.42,sub:l=>l<4?`gun ${l+1} of 4`:`power ${l-3}`},
  {k:'sniper',ic:ic('target'),name:'Towers',max:10,base:70,grow:1.45,sub:l=>l<2?`shooter ${l+1} of 2`:`rifle ${l-1}`},
  {k:'soldier',ic:ic('soldier'),name:'Soldiers',max:14,base:45,grow:1.24,sub:l=>`${l} on duty`},
  {k:'wall',ic:ic('wall'),name:'Wall',max:12,base:60,grow:1.38,sub:l=>`level ${l+1}`},
  {k:'farm',ic:ic('food'),name:'Farm',max:8,base:80,grow:1.5,sub:l=>`+${25+l*22} a wave`}
];
const fresh=()=>({wave:1,coins:160,kills:0,lv:{turret:1,sniper:1,soldier:2,wall:0,farm:0},hp:600,won:false});
let G=fresh(),units=[],zombies=[],corpses=[],queue=[],boss=null,bossObj=null;
let phase='menu',paused=false,speed=1,spawnT=0,strikeCd=0,rallyCd=0,rallyT=0,arming=false,strikes=[],focus=null,shake=0,time=0,nextT=0;
const maxHp=()=>600+G.lv.wall*260;
const cost=s=>Math.round(s.base*Math.pow(s.grow,s.k=='soldier'?G.lv[s.k]-2:s.k=='turret'||s.k=='sniper'?G.lv[s.k]-1:G.lv[s.k]));
const turretSlots=[-3.2,3.2,-10,10],soldierSlot=i=>{const col=i%7,row=i/7|0;return[5+row*2.2,-5+col*1.55+row*.7]};

function syncUnits(){
  const want={turret:Math.min(G.lv.turret,4),sniper:Math.min(G.lv.sniper,2),soldier:G.lv.soldier};
  for(const type in want){
    let have=units.filter(u=>u.type==type).length;
    for(let i=have;i<want[type];i++){
      if(type=='turret'){const z=turretSlots[i];units.push(makeUnit(type,wallX(z)+.5,i<2?2.3:1.2,z));if(!units.at(-1).stand){const x=wallX(z)+.5,y=i<2?2.3:1.2;const s=mesh([box(1.3,.2,1.3,'#6f5233',x,y-.1,z),box(.2,y,.2,'#4d3822',x+.45,y/2,z-.45),box(.2,y,.2,'#4d3822',x+.45,y/2,z+.45)]);scene.add(s);units.at(-1).stand=s}}
      else if(type=='sniper'){const z=towerZ[i];units.push(makeUnit(type,wallX(z)+.6,3.5,z))}
      else{const[x,z]=soldierSlot(i);units.push(makeUnit(type,x,0,z))}
    }
  }
}
function resetUnits(){for(const u of units){scene.remove(u.g,u.ring,u.flash);if(u.stand)scene.remove(u.stand)}units=[];syncUnits()}

function clearBattle(){for(const c of corpses)if(c.boss)scene.remove(c.boss);paintBase();fires.length=0;dawnT=0;slow=0;for(const c of cases)c.life=0;for(const p of puffs){p.life=0;p.s.visible=false}zombies=[];corpses=[];queue=[];strikes=[];focus=null;arming=false;aim.visible=false;marker.visible=false;if(bossObj){scene.remove(bossObj);bossObj=null}boss=null;strikeCd=rallyCd=rallyT=0;for(const t of tracers)t.life=0}

/* ---------- save ---------- */
const KEY='lastfence.v1';
let saved=null;
const snap=()=>JSON.parse(JSON.stringify(G));
function save(){saved=snap();try{localStorage.setItem(KEY,JSON.stringify(saved))}catch(e){}}

/* ---------- waves ---------- */
function startWave(){
  if(phase!='build')return;
  save();audio();if(skyFor(G.wave)=='night')siren();else tone(220,440,.5,.15,'square');
  const w=G.wave,n=Math.min(28+w*17,400);queue=[];
  for(let i=0;i<n;i++){const r=Math.random();queue.push(w>=4&&r<Math.min(.02+w*.004,.09)?'brute':w>=2&&r<.22?'runner':'walker')}
  if(w%4==0)queue.splice(n*.45|0,0,'boss');
  spawnT=0;phase='wave';
  toast(w%4==0?'NIGHT FALLS. SOMETHING BIG':'ZOMBIES APPROACHING');
}
function spawn(kind){
  const k=KIND[kind],w=G.wave;
  const z0=clamp(rnd(-15,15)+rnd(-3,3),-15,15);
  const z={kind,k,x:rnd(-37,-31),z:z0,tz:kind=='boss'?0:clamp(z0*.75+rnd(-1.5,1.5),-13,13),
    hp:k.hp*(kind=='boss'?1+(w/4-1)*1.15:1+(w-1)*.12),speed:k.speed*rnd(.8,1.2),ph:rnd(0,6),scale:k.scale*rnd(.9,1.12),off:rnd(0,1.1),tint:k.tint||TINT[Math.random()*TINT.length|0],flash:0,dead:false,y:0,over:false,fall:0,limp:rnd(.4,1),lean:rnd(-.1,.25),wob:rnd(.6,1.4)};
  z.max=z.hp;
  if(kind=='boss'){boss=z;bossObj=bossMesh();z.x=-28;z.z=z.tz=rnd(-3,3);tone(90,40,1.4,.35)}
  zombies.push(z);
}
function endWave(){
  const w=G.wave,bonus=40+w*9+(G.lv.farm?3+G.lv.farm*22:0);
  G.coins+=bonus;G.hp=Math.min(maxHp(),G.hp+maxHp()*.22);
  G.wave++;phase='build';nextT=18;save();if((w%4)==0)dawnT=7;for(const u of units)if(u.state!=undefined){u.hp=1;u.state=u.state=='post'?'post':'back'}
  tone(520,1040,.35,.12,'triangle');
  if(w==20&&!G.won){G.won=true;save();paused=true;screen('THE FARM HELD','20 WAVES SURVIVED',`You put down ${G.kills} zombies. The horde does not stop from here, so carry on for as long as you can.`,'Keep going',true)}
  else toast(`WAVE ${w} CLEARED  +${bonus}`);
}
function lose(){
  phase='over';boom(0,0,14);shake=1;noise(1,500,.6);
  screen('OVERRUN',`THE FENCE FELL ON WAVE ${G.wave}`,`${G.kills} zombies put down. Retry this wave with the same defences, or start over.`,'Retry wave',true);
}

/* ---------- combat ---------- */
const nums=[];
function hurt(z,d,show,blast){
  if(z.dead)return;z.hp-=d;z.flash=.1;
  if(show&&(z.kind!='walker'||Math.random()<.35)&&nums.length<40)nums.push({x:z.x+rnd(-.6,.6),y:(z.kind=='boss'?rnd(3,5):2*z.scale),z:z.z+rnd(-.6,.6),t:.7,v:Math.round(d),big:d>=45});
  if(z.hp<=0){z.dead=true;G.kills++;G.coins+=z.k.coin;spray(z.x,1,z.z,'#7d1f16',z.kind=='boss'?60:5,z.kind=='boss'?7:2.5);
    stain(z.x,z.z,z.kind=='boss'?3:rnd(.35,.8)*z.scale,'#4a0f0a',.55);
    if(z.kind=='boss'){boom(z.x,z.z,11);shake=.8;noise(.9,400,.6);groan(.3);corpses.push({x:z.x,y:0,z:z.z,t:5,boss:bossObj,vx:0,vy:0,vz:0,rx:0,w:0});bossObj=null;boss=null;slow=2.2;slowAt.set(z.x,0,z.z);toast('BRUTE DOWN')}
    else{const c={x:z.x,y:z.y,z:z.z,t:5,scale:z.scale,tint:z.tint,vx:rnd(-.6,.2),vy:0,vz:rnd(-.4,.4),rx:0,w:Math.random()<.5?5:-5};
      if(blast){const dx=z.x-blast.x,dz=z.z-blast.z,d=Math.hypot(dx,dz)||1,f=(8-Math.min(d,7))*1.5;c.vx=dx/d*f;c.vz=dz/d*f;c.vy=rnd(5,11);c.w=rnd(-12,12)}
      corpses.push(c);if(corpses.length>90)corpses.shift()}
    if(focus==z)focus=null}
}
const STATS={
  turret:()=>({dmg:8*(1+Math.max(0,G.lv.turret-4)*.3),rate:.13,range:19}),
  sniper:()=>({dmg:42*(1+Math.max(0,G.lv.sniper-2)*.34),rate:.9,range:28}),
  soldier:()=>({dmg:11*(1+G.wave*.025),rate:.6,range:17})
};
const A=new THREE.Vector3(),B=new THREE.Vector3();
const MEDIC=[22,5.6];
function moveTo(u,x,z,dt,sp){const dx=x-u.x,dz=z-u.z,d=Math.hypot(dx,dz);if(d<.15)return true;const s=Math.min(d,sp*dt);u.x+=dx/d*s;u.z+=dz/d*s;u.g.position.set(u.x,u.y,u.z);u.head.rotation.y=Math.atan2(dz,-dx);u.walk=(u.walk||0)+dt*10;walkPose(u.head,u.walk,1);u.ring.position.set(u.x,u.y+.06,u.z);return false}
function fire(u,dt){
  const st=STATS[u.type]();u.cd-=dt*(rallyT>0?2:1);
  if(u.barrel&&phase=='wave'&&zombies.length)u.barrel.rotation.x+=dt*25;
  if(u.flash.visible&&(u.ft-=dt)<=0)u.flash.visible=false;
  if(u.type!='turret'){
    u.ring.visible=u.hp>.99;
    if(u.state=='toMedic'){if(moveTo(u,MEDIC[0]+rnd(-.1,.1),MEDIC[1],dt,4.5))u.state='healing';return}
    if(u.state=='healing'){u.head.body.position.y=-.3;u.hp+=dt*(.14+G.lv.farm*.02);if(u.hp>=1){u.hp=1;u.state='back'}return}
    if(u.state=='back'){u.head.body.position.y=0;if(moveTo(u,u.hx,u.hz,dt,4.5)){u.state='post';walkPose(u.head,0,0)}return}
    if(u.reload>0){u.reload-=dt*(rallyT>0?2:1);u.head.body.rotation.z=.35;u.head.body.position.y=-.16;if(u.reload<=0){u.mag=u.type=='sniper'?5:14;u.head.body.rotation.z=0;u.head.body.position.y=0}return}
    u.head.body.position.x+=(0-u.head.body.position.x)*Math.min(1,dt*14);
  }
  if(u.cd>0)return;
  const t=pick(u,st.range);if(!t){u.cd=.2;return}
  u.cd=st.rate*rnd(.9,1.1);
  const dx=t.x-u.x,dz=t.z-u.z,ang=Math.atan2(dz,-dx),d=Math.hypot(dx,dz);
  u.head.rotation.y=ang;
  A.set(u.x+dx/d*u.muzzle,u.y+u.mh,u.z+dz/d*u.muzzle);
  B.set(t.x+rnd(-.2,.2),t.kind=='boss'?rnd(1.5,4):t.y+1*t.scale,t.z+rnd(-.2,.2));
  tracer(A,B);u.flash.position.copy(A);u.flash.scale.setScalar(u.type=='turret'?1.6:1);u.flash.visible=true;u.ft=.05;
  casing(u.x,u.y+u.mh,u.z);spray(B.x,B.y,B.z,'#8f1d12',2,1.8);if(Math.random()<.08)smoke(A.x,A.y,A.z,.7,'#bdb6a8',.7,.6,.4);
  if(u.type!='turret'){u.head.body.position.x=.09;if(--u.mag<=0){u.reload=u.type=='sniper'?2:1.6;noise(.05,3000,.1,'highpass');noise(.05,2000,.1,'bandpass',.35)}}
  hurt(t,st.dmg,u.type!='soldier'||t.kind=='boss');
  if(time-lastShot>.075){lastShot=time;shot(u.type)}
}
function pick(u,range){
  if(focus&&!focus.dead&&Math.hypot(focus.x-u.x,focus.z-u.z)<range+8)return focus;
  let best=null,bs=1e9;
  for(const z of zombies){if(z.dead)continue;const d=Math.hypot(z.x-u.x,z.z-u.z);if(d>range)continue;
    let s=(wallX(z.z)-z.x)+Math.abs(z.z-u.z)*.35+Math.random()*2.5;
    if(z.over)s=-200+d;
    if(u.type=='sniper')s-=z.kind=='boss'?100:z.kind=='brute'?60:0;else if(z.kind=='boss')s-=5;
    if(s<bs){bs=s;best=z}}
  return best;
}

function step(dt){
  time+=dt;
  if(phase=='build'&&G.wave>1&&(nextT-=dt)<=0)startWave();
  if(phase=='wave'){
    spawnT-=dt;
    const rate=Math.min(3.5+G.wave*1.1,20);
    while(spawnT<=0&&queue.length&&zombies.length<CAP){spawn(queue.shift());spawnT+=1/rate*rnd(.4,1.6)}
    if(spawnT<0&&!queue.length)spawnT=0;
  }
  strikeCd=Math.max(0,strikeCd-dt);rallyCd=Math.max(0,rallyCd-dt);rallyT=Math.max(0,rallyT-dt);
  let dmgWall=0,attackers=0,climbers=0;
  // crowding: bodies push each other apart and pile up at the fence
  const grid=new Map(),lanes=new Map();
  for(const z of zombies){if(z.dead||z.kind=='boss')continue;const key=(Math.round(z.x/.8)+200)*1000+Math.round(z.z/.8)+200;let a=grid.get(key);if(!a)grid.set(key,a=[]);
    z.rank=a.length;for(let i=0;i<a.length&&i<4;i++){const o=a[i];let dx=z.x-o.x,dz=z.z-o.z,d=Math.hypot(dx,dz);if(d<.6){if(d<.01){dx=rnd(-1,1);dz=rnd(-1,1);d=1}const f=(.6-d)*dt*3/d;z.z+=dz*f;o.z-=dz*f;if(!z.atk){z.x+=dx*f;o.x-=dx*f}}}a.push(z)}
  for(const z of zombies)if(z.over)climbers++;
  for(const z of zombies){
    if(z.dead)continue;z.flash-=dt;
    if(z.over){ // inside the fence: hunt the nearest defender on foot
      z.y=Math.max(0,z.y-dt*5);let t=null,bd=1e9;for(const u of units)if(u.type=='soldier'&&u.state!='toMedic'&&u.state!='healing'){const d=Math.hypot(u.x-z.x,u.z-z.z);if(d<bd){bd=d;t=u}}
      const tx=t?t.x-.6:14,tz=t?t.z:0,dx=tx-z.x,dz=tz-z.z,d=Math.hypot(dx,dz);
      z.yaw=Math.atan2(-dz,dx);
      if(d>.7){z.x+=dx/d*z.speed*1.2*dt;z.z+=dz/d*z.speed*1.2*dt;z.atk=false}
      else{z.atk=true;if(t){t.hp-=dt*.8*z.k.dmg/2.2;if(Math.random()<dt*3)spray(t.x,1.1,t.z,'#8f1d12',3,2);if(t.hp<=0){t.hp=0;t.state='toMedic';t.reload=0;t.head.body.rotation.z=0;toast('SOLDIER HURT')}}else dmgWall+=z.k.dmg*dt*.5}
      continue}
    const stop=wallX(z.z)-(z.kind=='boss'?2.6:.75+Math.min(z.off,.5));
    if(z.x<stop){
      z.x+=Math.min(z.speed*(.75+.35*Math.max(0,Math.sin(time*z.speed*4+z.ph)))*dt,stop-z.x);
      z.z+=clamp(z.tz-z.z,-1,1)*z.speed*.3*dt;z.atk=false;z.y=Math.max(0,z.y-dt*3);
    }else{z.atk=true;attackers++;dmgWall+=z.k.dmg*(z.kind=='boss'?1:clamp(1+(G.wave-1)*.04,1,2))*dt*(attackers>45&&z.kind=='walker'?.1:.5);
      if(z.kind=='boss'){if(Math.sin(time*3)>.98){shake=Math.max(shake,.25);if(Math.random()<.1)crack()}}
      else{ // climb on the backs of the others, then over the top
        const lane=Math.round(z.z/1.2),ahead=lanes.get(lane)||0;lanes.set(lane,ahead+1);const lift=Math.min(Math.floor(ahead/2),4)*.55;z.y+=clamp(lift-z.y,-dt*2,dt*.9);
        if(z.y>.9&&Math.abs(z.z)<6.5&&climbers<3&&G.wave>=2&&Math.random()<dt*.09){z.over=true;z.x=wallX(z.z)+1.8;z.y=2.4;z.hp*=4;z.max*=4;z.speed=Math.max(z.speed*1.6,2.8);toast('THEY ARE OVER THE FENCE');climbers++}}
    }
  }
  if(dmgWall>0&&phase=='wave'){
    G.hp-=dmgWall;if(Math.random()<dt*14){const a=zombies.find(z=>z.atk&&Math.random()<.1);if(a){spray(wallX(a.z),rnd(.5,2),a.z,'#8a6238',3,2);if(Math.random()<.3)noise(.12,300,.18)}}
    if(G.hp<=0){G.hp=0;lose()}
  }
  if(phase=='wave'||phase=='build')for(const u of units)fire(u,dt);
  for(let i=strikes.length;i--;){const s=strikes[i];if((s.t-=dt)<=0){
    boom(s.x,s.z,13);for(let k=0;k<3;k++)boom(s.x+rnd(-3,3),s.z+rnd(-3,3),rnd(4,7));spray(s.x,.5,s.z,'#5a3a1a',60,9);shake=.9;noise(1.4,500,.9);noise(.15,3000,.4,'highpass');tone(90,28,.9,.6,'sine');
    scorch(s.x,s.z,5);for(let k=0;k<14;k++)smoke(s.x+rnd(-3,3),rnd(.3,2),s.z+rnd(-3,3),rnd(2.5,5),k%3?'#4b4137':'#a8865a',2.6,1.6,.8);for(let k=0;k<4;k++)fires.push({x:s.x+rnd(-3,3),z:s.z+rnd(-3,3),t:rnd(3,6)});
    for(const z of zombies)if(Math.hypot(z.x-s.x,z.z-s.z)<6+(z.kind=='boss'?2:0))hurt(z,z.kind=='boss'?350+G.wave*25:220+G.wave*22,z.kind!='walker',s);
    strikes.splice(i,1)}}
  zombies=zombies.filter(z=>!z.dead);
  for(let i=corpses.length;i--;){const c=corpses[i];c.t-=dt;
    if(c.y>0||c.vy>0){c.vy-=20*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.z+=c.vz*dt;c.rx+=c.w*dt;if(c.y<=0){c.y=0;c.vy=c.vy<-6?-c.vy*.2:0;if(!c.vy){c.rx=c.w>0?1.5:-1.5;if(!c.boss)stain(c.x,c.z,.4,'#4a0f0a',.4)}}}
    else if(!c.boss&&Math.abs(c.rx)<1.5)c.rx=clamp(c.rx+(c.w>0?1:-1)*dt*5,-1.5,1.5);
    if(c.t<=0){if(c.boss)scene.remove(c.boss);corpses.splice(i,1)}}
  if(phase=='wave'&&!queue.length&&!zombies.length)endWave();
}
