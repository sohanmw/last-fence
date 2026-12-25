// loads three.js, then the game files in order (they share one scope)
import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
window.THREE=THREE;
window.mergeGeometries=mergeGeometries;
for(const name of ['core', 'world', 'characters', 'effects', 'sound', 'game', 'render', 'ui', 'main']){
  const s=document.createElement('script');
  s.src=`js/${name}.js`;s.async=false;
  s.onerror=()=>{document.getElementById('sText').textContent='A game file did not load. Refresh the page.'};
  document.body.appendChild(s);
}
