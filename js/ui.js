'use strict';
/* ---------- UI ---------- */
const shopEl=$('shop'),btns=SHOP.map(s=>{const b=document.createElement('button');b.className='buy';b.innerHTML=`<span class="ic">${s.ic}</span><b>${s.name}</b><small></small><em></em>`;shopEl.appendChild(b);
  b.onclick=()=>{audio();const l=G.lv[s.k],c=cost(s);if(phase=='over'||phase=='menu'||l>=s.max||G.coins<c)return;
    G.coins-=c;G.lv[s.k]++;if(s.k=='wall')G.hp=Math.min(maxHp(),G.hp+260+maxHp()*.15);syncUnits();tone(600,900,.12,.1,'square');hud();if(phase=='build')save()};
  return b});
function hud(){
  $('waveTxt').textContent='Wave '+G.wave;
  $('leftTxt').textContent=phase=='wave'?(queue.length+zombies.length)+' left':'ready';
  const f=G.hp/maxHp();$('wallfill').style.width=f*100+'%';$('wallfill').style.background=f>.35?'#54d63c':'#ff5136';
  $('coinTxt').textContent=G.coins;$('killTxt').textContent=G.kills;
  SHOP.forEach((s,i)=>{const b=btns[i],l=G.lv[s.k],maxed=l>=s.max,c=cost(s),can=!maxed&&G.coins>=c;
    b.disabled=!can;b.classList.toggle('can',can);b.querySelector('small').textContent=maxed?'full':s.sub(l);b.querySelector('em').textContent=maxed?'MAX':c});
  const w=$('bWave');w.hidden=phase!='build';const wl=(G.wave>1?`Wave ${G.wave} in ${Math.ceil(nextT)}s `:'Start wave ')+ic('play');if(w.dataset.l!=wl)w.innerHTML=w.dataset.l=wl;
  $('bStrike').querySelector('i').style.width=strikeCd/24*100+'%';$('bRally').querySelector('i').style.width=rallyCd/35*100+'%';
  $('bStrike').classList.toggle('armed',arming);$('bRally').classList.toggle('armed',rallyT>0);
}
let toastT;function toast(t){const e=$('toast');e.textContent=t;e.style.opacity=1;e.style.fontSize=`clamp(18px,${Math.min(6,150/t.length)}vw,46px)`;clearTimeout(toastT);toastT=setTimeout(()=>e.style.opacity=0,1900)}
function screen(t,s,p,go,neu){$('sTitle').textContent=t;$('sSub').textContent=s;$('sText').textContent=p;$('sGo').textContent=go;$('sGo').hidden=false;$('sNew').hidden=!neu;$('screen').style.display='flex';document.body.classList.add('menu')}
function begin(state){
  audio();clearBattle();G=state;resetUnits();phase='build';paused=false;nextT=18;$('screen').style.display='none';document.body.classList.remove('menu');$('bPause').innerHTML=ic('pause');hud();
  if(G.wave==1)toast('BUY DEFENCES, THEN START');
}
$('sGo').onclick=()=>{
  if(G.won&&paused&&phase=='build'){paused=false;nextT=18;$('screen').style.display='none';document.body.classList.remove('menu');return}
  if(phase=='menu'&&paused){paused=false}
  begin(saved?JSON.parse(JSON.stringify(saved)):fresh());
  if(G.hp<maxHp()*.5)G.hp=maxHp()*.5;
};
$('sNew').onclick=()=>{saved=null;try{localStorage.removeItem(KEY)}catch(e){}begin(fresh())};
$('bWave').onclick=()=>{startWave();hud()};
$('bSpeed').onclick=()=>{speed=speed==1?2:speed==2?3:1;$('bSpeed').textContent=speed+'×'};
$('bPause').onclick=()=>{paused=!paused;$('bPause').innerHTML=ic(paused?'play':'pause')};
$('bSound').onclick=()=>{soundOn=!soundOn;$('bSound').innerHTML=ic(soundOn?'sound':'mute');audio();if(master)master.gain.value=soundOn?1:0};
$('bStrike').onclick=()=>{audio();if(phase!='wave'){toast('SAVE IT FOR A WAVE');return}if(strikeCd>0)return;arming=!arming;if(arming)toast('TAP THE HORDE');else aim.visible=false;hud()};
$('bRally').onclick=()=>{audio();if(phase!='wave'){toast('SAVE IT FOR A WAVE');return}if(rallyCd>0)return;rallyT=8;rallyCd=35;tone(300,600,.4,.2,'square');toast('DOUBLE FIRE RATE');hud()};

const ray=new THREE.Raycaster(),plane=new THREE.Plane(new THREE.Vector3(0,1,0),-.8),hit=new THREE.Vector3(),ndc=new THREE.Vector2();
function ground_at(e){ndc.set(e.clientX/W*2-1,1-e.clientY/H*2);ray.setFromCamera(ndc,camera);return ray.ray.intersectPlane(plane,hit)}
const pointers=new Map();let drag=null,pinch=0;
function tap(e){
  if(phase!='wave'||paused||!ground_at(e))return;
  if(arming){strikes.push({x:hit.x,z:hit.z,t:.6});arming=false;strikeCd=24;aim.position.set(hit.x,.15,hit.z);aim.scale.setScalar(8);aim.visible=true;setTimeout(()=>aim.visible=false,600);tone(1400,300,.6,.12,'sine');return}
  let best=null,bd=60;for(const z of zombies){const[a,b]=project(z.x,z.kind=='boss'?3:z.y+1,z.z),d=Math.hypot(a-e.clientX,b-e.clientY)-(z.kind=='boss'?50:z.kind=='brute'?20:0);if(d<bd){bd=d;best=z}}
  focus=best;
}
const gl=$('gl');
gl.addEventListener('pointerdown',e=>{gl.setPointerCapture(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pointers.size==1)drag={x:e.clientX,y:e.clientY,moved:false};else{drag=null;const[a,b]=[...pointers.values()];pinch=Math.hypot(a.x-b.x,a.y-b.y)}});
gl.addEventListener('pointermove',e=>{const p=pointers.get(e.pointerId);if(!p)return;const ox=p.x,oy=p.y;p.x=e.clientX;p.y=e.clientY;
  if(pointers.size==2){const[a,b]=[...pointers.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(pinch)setZoom(zoom*d/pinch);pinch=d;return}
  if(drag&&(drag.moved||Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>10)){drag.moved=true;if(zoom>1.01){
    const k=(camera.right-camera.left)/W/zoom,r=new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld,0),f=new THREE.Vector3(-r.z,0,r.x).normalize();
    pan.addScaledVector(r,-(e.clientX-ox)*k).addScaledVector(f,-(oy-e.clientY)*k*1.3);pan.x=clamp(pan.x,-18,18);pan.z=clamp(pan.z,-14,14)}}});
const up=e=>{if(!pointers.delete(e.pointerId))return;if(drag&&!drag.moved&&e.type=='pointerup')tap(e);drag=null;pinch=0};
gl.addEventListener('pointerup',up);gl.addEventListener('pointercancel',up);
gl.addEventListener('wheel',e=>{e.preventDefault();setZoom(zoom*Math.exp(-e.deltaY*.0015))},{passive:false});
$('bHome').onclick=()=>setZoom(1);
addEventListener('keydown',e=>{if(e.key==' '&&phase!='menu'){e.preventDefault();phase=='build'?startWave():$('bPause').click()}if(e.key=='1')$('bStrike').click();if(e.key=='2')$('bRally').click()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&phase=='wave'&&!paused)$('bPause').click()});
