'use strict';
const $=id=>document.getElementById(id);
const rnd=(a,b)=>a+Math.random()*(b-a);
const clamp=(v,a,b)=>v<a?a:v>b?b:v;

/* ---------- renderer ---------- */
const renderer=new THREE.WebGLRenderer({canvas:$('gl'),antialias:true,powerPreference:'high-performance'});
let pixelRatio=Math.min(devicePixelRatio,1.6);renderer.setPixelRatio(pixelRatio);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;
const scene=new THREE.Scene();scene.background=new THREE.Color(0xc2a26e);scene.fog=new THREE.Fog(0xc2a26e,105,165);
const camera=new THREE.OrthographicCamera(-1,1,1,-1,1,300);
const hemi=new THREE.HemisphereLight(0xfff1d6,0x6b4f33,1.5);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xffe2ae,2.4);
sun.position.set(-18,34,20);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-42,right:42,top:34,bottom:-34,near:1,far:110});
sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;sun.shadow.radius=3;scene.add(sun);
const loader=new THREE.TextureLoader();
function tex(name,rx=1,ry=rx,color=true){const t=loader.load('tex/'+name+'.jpg');t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=4;if(color)t.colorSpace=THREE.SRGBColorSpace;return t}
const woodTex=tex('wood'),rustTex=tex('rust');

/* ---------- geometry helpers ---------- */
const tmpC=new THREE.Color(),M=new THREE.Matrix4(),Q=new THREE.Quaternion(),E=new THREE.Euler(),V=new THREE.Vector3(),S=new THREE.Vector3(1,1,1);
function paint(g,color){
  g=g.index?g.toNonIndexed():g;tmpC.set(color);
  const n=g.attributes.position.count,a=new Float32Array(n*3);
  for(let i=0;i<n;i++){a[i*3]=tmpC.r;a[i*3+1]=tmpC.g;a[i*3+2]=tmpC.b}
  g.setAttribute('color',new THREE.BufferAttribute(a,3));return g;
}
/* world-space box projection so textures keep one scale on every part */
function boxUV(g,k){const p=g.attributes.position,nm=g.attributes.normal,uv=new Float32Array(p.count*2);
  for(let i=0;i<p.count;i++){const ax=Math.abs(nm.getX(i)),ay=Math.abs(nm.getY(i)),az=Math.abs(nm.getZ(i));
    let u,v;if(ay>=ax&&ay>=az){u=p.getX(i);v=p.getZ(i)}else if(ax>=az){u=p.getY(i);v=p.getZ(i)}else{u=p.getY(i);v=p.getX(i)}
    uv[i*2]=u*k;uv[i*2+1]=v*k}
  g.setAttribute('uv',new THREE.BufferAttribute(uv,2));return g}
function place(g,x,y,z,rx=0,ry=0,rz=0){g.applyMatrix4(M.compose(V.set(x,y,z),Q.setFromEuler(E.set(rx,ry,rz)),S));return g}
const box=(w,h,d,c,x,y,z,rx,ry,rz)=>place(paint(new THREE.BoxGeometry(w,h,d),c),x,y,z,rx,ry,rz);
const cyl=(a,b,h,c,x,y,z,rx,ry,rz,s=8)=>place(paint(new THREE.CylinderGeometry(a,b,h,s),c),x,y,z,rx,ry,rz);
const ball=(r,c,x,y,z,d=0)=>place(paint(new THREE.IcosahedronGeometry(r,d),c),x,y,z);
const stdMat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85,metalness:0});
const woodMat=new THREE.MeshStandardMaterial({vertexColors:true,map:woodTex,bumpMap:woodTex,bumpScale:1.5,roughness:.9});
const rustMat=new THREE.MeshStandardMaterial({vertexColors:true,map:rustTex,roughness:.65,metalness:.25});
function mesh(parts,mat=stdMat){const g=mergeGeometries(parts);if(mat.map)boxUV(g,.45);const m=new THREE.Mesh(g,mat);m.castShadow=m.receiveShadow=true;return m}

const wallX=z=>z*z*.018;
