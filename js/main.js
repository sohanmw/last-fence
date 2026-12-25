'use strict';
/* ---------- loop ---------- */
let last=performance.now(),hudT=0;
function render(dt,real=dt){
  drawZombies();drawFx(dt);
  // ease toward the fallen brute, then back
  follow+=((slow>0?1:0)-follow)*Math.min(1,real*5);
  look.copy(baseTarget).add(pan).lerp(slowAt,follow*.8);
  camera.position.copy(camBase).add(look);camera.lookAt(look);
  const z=zoom*(1+follow*.55);if(Math.abs(camera.zoom-z)>.001){camera.zoom=z;camera.updateProjectionMatrix()}
  if(shake>0){shake-=real*1.6;camera.position.x+=rnd(-1,1)*shake*.5;camera.position.y+=rnd(-1,1)*shake*.5}
  camera.updateMatrixWorld();renderer.render(scene,camera);overlay(dt);
}
let fpsT=0,fpsN=0;
function frame(now){
  const real=Math.min(.05,(now-last)/1000);
  // drop detail once if the device struggles
  if(!qualityLow&&!document.hidden){fpsT+=(now-last)/1000;if(++fpsN>=120){if(fpsN/fpsT<32){qualityLow=true;pixelRatio=1;sun.shadow.mapSize.set(1024,1024);sun.shadow.map?.dispose();sun.shadow.map=null;resize()}fpsT=fpsN=0}}
  last=now;const k=slow>0?.3:1;if(slow>0&&!paused)slow-=real;
  if(!paused&&phase!='menu'){for(let i=0;i<speed;i++)if(!paused)step(real*k)}
  render(paused?0:real*k*(phase=='menu'?1:speed),real);
  if((hudT-=real)<=0){hudT=.1;hud()}
  requestAnimationFrame(frame);
}

function boot(hot){
  if(hot&&hot.saved)saved=hot.saved;else try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.lv&&s.wave)saved=s}catch(e){}
  syncUnits();
  // menu backdrop: a horde already on the way
  for(let i=0;i<150;i++){spawn(i%11==0?'runner':'walker');const z=zombies.at(-1);z.x=rnd(-30,-3)}
  spawn('boss');boss.x=-9;
  screen('LAST FENCE','HOLD THE FARM',saved?`Your defences are waiting at wave ${saved.wave}.`:'Spend coins on guns, soldiers, crops and the wall. Tap a zombie to focus fire. Pinch or scroll to zoom in. Every fourth wave comes at night.',saved?'Continue':'Play',!!saved);
  requestAnimationFrame(t=>{last=t;frame(t)});
}
window.claude?.hot?.snapshot(()=>({saved}));
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);
window.__t={get G(){return G},setZoom,pan,set slow(v){slow=v},get units(){return units},get zombies(){return zombies},get phase(){return phase},get n(){return zombies.length},step,render,startWave,stop(){window.requestAnimationFrame=()=>0},buy:i=>btns[i].click(),hud,shop:SHOP,cost,strike(x,z){if(strikeCd<=0){strikes.push({x,z,t:.6});strikeCd=24}},get boss(){return boss}};
