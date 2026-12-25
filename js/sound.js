'use strict';
/* ---------- sound ---------- */
let ac,soundOn=true,noiseBuf,master,amb,lastShot=0,groanT=1,cricketT=0;
function audio(){if(ac){ac.resume();return}try{ac=new(window.AudioContext||window.webkitAudioContext)();
  const comp=ac.createDynamicsCompressor();comp.threshold.value=-14;comp.connect(ac.destination);master=ac.createGain();master.gain.value=soundOn?1:0;master.connect(comp);
  noiseBuf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  // wind bed
  const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),o=ac.createOscillator(),og=ac.createGain();s.buffer=noiseBuf;s.loop=true;f.type='bandpass';f.frequency.value=320;f.Q.value=.7;g.gain.value=.05;o.frequency.value=.09;og.gain.value=180;o.connect(og).connect(f.frequency);s.connect(f).connect(g).connect(master);s.start();o.start();
}catch(e){}}
function noise(dur,freq,vol,type='lowpass',delay=0){if(!ac||!soundOn)return;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),t=ac.currentTime+delay;s.buffer=noiseBuf;f.type=type;f.frequency.value=freq;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f).connect(g).connect(master);s.start(t,Math.random()*1.2,dur)}
function tone(f1,f2,dur,vol,type='sawtooth',delay=0){if(!ac||!soundOn)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+delay;o.type=type;o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(master);o.start(t);o.stop(t+dur)}
function shot(kind){ // crack, body, thump and a distant echo
  const big=kind=='sniper';noise(.025,2500,big?.3:.16,'highpass');noise(big?.22:.09,big?1100:1900,big?.3:.15);tone(big?150:190,45,big?.18:.08,big?.25:.12,'sine');noise(big?.5:.2,600,big?.07:.03,'lowpass',.09)}
function crack(){noise(.06,1800,.35,'bandpass');noise(.25,500,.3,'lowpass',.02);tone(120,50,.15,.2,'square')}
function groan(vol=.09){if(!ac||!soundOn)return;const t=ac.currentTime,o=ac.createOscillator(),l=ac.createOscillator(),lg=ac.createGain(),f=ac.createBiquadFilter(),g=ac.createGain(),base=rnd(70,125),dur=rnd(.6,1.4);
  o.type='sawtooth';o.frequency.setValueAtTime(base,t);o.frequency.linearRampToValueAtTime(base*rnd(.6,1.25),t+dur);l.frequency.value=rnd(18,32);lg.gain.value=base*.09;l.connect(lg).connect(o.frequency);
  f.type='bandpass';f.Q.value=5;f.frequency.setValueAtTime(rnd(350,650),t);f.frequency.linearRampToValueAtTime(rnd(250,900),t+dur);g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(vol*3,t+dur*.25);g.gain.exponentialRampToValueAtTime(.001,t+dur);
  o.connect(f).connect(g).connect(master);o.start(t);l.start(t);o.stop(t+dur);l.stop(t+dur)}
function siren(){for(let i=0;i<3;i++){tone(320,720,.9,.07,'sawtooth',i*1.4);tone(720,320,.5,.07,'sawtooth',i*1.4+.9)}}
function ambience(dt){if(!ac||!soundOn||paused)return;
  if((groanT-=dt)<=0&&zombies.length){groanT=clamp(14/zombies.length,.25,2)*rnd(.6,1.4);groan(rnd(.04,.09))}
  if(lamp>.6&&(cricketT-=dt)<=0){cricketT=rnd(.4,1.1);for(let i=0;i<3;i++)tone(4300,4200,.04,.012,'sine',i*.07)}}
