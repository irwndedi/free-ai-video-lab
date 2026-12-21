import {DRACOLoader} from 'three/addons/loaders/DRACOLoader.js'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {homefront} from './homefront.js'
import {lane} from './lane.js'
import {ball,box,line,mesh,group} from './dolls.js'
const library=window.art||{}
const pi=Math.PI
let seed=435
export function rand(){return (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296}
const lit=color=>new T.MeshBasicMaterial({color})
export async function world(scene){
 let tex=document.createElement('canvas');tex.width=tex.height=128
 let c=tex.getContext('2d'),gr=c.createRadialGradient(64,64,0,64,64,64)
 for(let [p,a] of [[0,1],[.12,.78],[.4,.34],[.78,.055],[1,0]])gr.addColorStop(p,'rgba(255,255,255,'+a+')')
 c.fillStyle=gr;c.fillRect(0,0,128,128)
 let map=new T.CanvasTexture(tex)
 function halo(x,y,z,size,opacity,color=0xff9a21){
 let a=new T.Sprite(new T.SpriteMaterial({map,fog:false,transparent:true,blending:T.AdditiveBlending,opacity,color,depthWrite:false}))
 a.position.set(x,y,z);a.scale.set(size,size,1);scene.add(a);return a
 }
 function pool(x,y,z,w,d,color,alpha,add=true){
 let pl=mesh(scene,new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map,color,transparent:true,opacity:alpha,depthWrite:false,blending:add?T.AdditiveBlending:T.NormalBlending}),x,y,z)
 pl.rotation.x=-pi*.5;return pl
 }
 const shadow=(x,y,z,w,d)=>pool(x,y,z,w,d,0x1c1027,.68,false)
 const light=(x,y,z,color,intensity,distance)=>{let a=new T.PointLight(color,intensity,distance,1.7);a.position.set(x,y,z);scene.add(a);return a}
 scene.background=new T.Color(0x19294f)
 scene.fog=new T.FogExp2(0x203b67,.047)
 scene.add(new T.HemisphereLight(0xffedff,0xffba90,1.25))
 let moon=new T.DirectionalLight(0x98c7ff,1.47);moon.position.set(-5,6,-4);scene.add(moon)
 let portrait=new T.DirectionalLight(0xffe6cd,1.47);portrait.position.set(1.8,3,5);scene.add(portrait);let fill=new T.DirectionalLight(0xffe1c5,.74);fill.position.set(-3,1,2);scene.add(fill)
 light(0,2.7,.1,0xffad51,4.2,5.4)
 light(0,1.52,-1.34,0xff9a42,4.3,3.4)
 let moving=light(-2,2.4,3.8,0xffcc90,3.7,4.5)
 homefront(T,scene)
 const alley=group(scene)
 lane(T,alley)
 alley.traverse(o=>{if(o.material){o.material=o.material.clone();o.material.color.multiplyScalar(o.material.isMeshBasicMaterial?.18:.16)}})
 box(scene,new T.MeshStandardMaterial({color:0x182e44,roughness:.25,metalness:.52}),0,-.071,0,55,.14,24)
 halo(0,2.79,.1,2.19,.65);pool(0,.235,-.3,3.9,3.2,0xffad43,.29)
 for(let side of [-1,1]){
 halo(side*.9,2.44,-1.22,1.28,.58);halo(side*1.83,1.56,-1.2,4,.34)
 pool(side*1.78,.009,2.88,1.6,6,0xff9e42,.39)
 }
 // A narrow switch plate beside the doorway, small enough for a child to reach.
 const switches=group(scene,-.9,1.28,-1.34)
 box(switches,0x79553f,0,0,0,.35,.245,.053)
 box(switches,0xffefcd,0,.008,.028,.337,.227,.039)
 for(let i=-1;i<=1;i++){
 box(switches,0x624427,i*.099,.007,.051,.092,.157,.01)
 box(switches,0xfff2cb,i*.099,.009,.068,.079,.14,.034).rotation.x=.21
 box(switches,lit(0xff7218),i*.099,.046,.096,.039,.011,.008)
 }
 const assets={}, gltf=new GLTFLoader().setDRACOLoader(new DRACOLoader().setDecoderPath('./node_modules/three/examples/jsm/libs/draco/gltf/'))
 for(let [k,str] of Object.entries(library)){
  const g=await gltf.parseAsync(Uint8Array.from(atob(str),x=>x.charCodeAt(0)).buffer,'')
  assets[k]=g.scene
 }
 function art(k,x,y,z,h,rot=0){
 if(!assets[k])return
 let g=assets[k].clone(),bounds=new T.Box3().setFromObject(g),size=bounds.getSize(new T.Vector3()),anchor=bounds.getCenter(new T.Vector3())
 let pivot=group(scene,x,y,z);g.position.sub(new T.Vector3(anchor.x,bounds.min.y,anchor.z));pivot.add(g);pivot.scale.setScalar(h/size.y);pivot.rotation.y=rot
 shadow(x,y+.012,z,h*.89,h*.56);return pivot
 }
 for(let j of [-1,1]){
 art('coconut-palm',j*3.78,0,-1.6,j<0?7.34:6.35,j*.21)
 art('tree-oak-01',j*8.31,0,-2.2,5.9,j*.58)
 art('potted-plant',j*2.26,.239,-.57,j<0?.85:.91,j)
 art('potted-plant',j*2.51,.239,-.18,.61,j*.5)
 art('lineside-shrub',j*3.3,.05,.21,.65)
 art('bush-round-01',j*3.2,.03,.65,.56)
 art('streetlamp-01',j*5.67,0,.91,3.45,j*.62)
 art('sedan-01',j*11.56,0,3.84,1.44,1.55)
 art('tree-oak-01',j*4.55,0,5.2,5.4)
 for(let i=0;i<3;i++){
 let x=j*(4.8+i*5.69)
 ball(scene,lit(0xffeeb2),x,3.3,1,.085);halo(x,3.3,1,2.16,.74)
 pool(x,.012,2.26,1.2,5.4,0xffba77,.44)
 }
 }
 art('armchair',-1.78,.24,-.66,.86,.34)
 for(let i=0;i<42;i++){
 let x=rand()*36-18,z=-6-rand()*9,h=1.7+rand()*5.6
 box(scene,0x142638,x,h/2,z,1.48,h,1.8)
 for(let j=0;j<3;j++)box(scene,lit(j%2?0xffc477:0x8093a7),x-.36+j*.38,h-.43-rand(),z+.92,.18,.24,.03)
 }
 for(let j=0;j<260;j++){
 let x=(rand()-.5)*15,z=1+rand()*4.7
 let glint=ball(scene,lit(Math.abs(x)<2.42&&rand()>.5?0xbd7a43:0x526588),x,.01,z,.025+.16*rand(),.004,.007+.017*rand());glint.rotation.y=.14*(rand()-.5)
 }
 for(let j=0;j<3;j++)line(scene,0x121c31,[[-12,6,.9+j*.17],[0,5.12+j*.09,.9],[12,5.9,.9+j*.17]],.022)
 let mat=new T.LineBasicMaterial({color:0xc2e4fc,transparent:true,opacity:.21,depthWrite:false})
 let drops=Array.from({length:1500},()=>[rand()*25-15,rand()*8,rand()*10+.79,.04+.18*rand()]),buf=new Float32Array(6*drops.length)
 let g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(buf,3));let rain=new T.LineSegments(g,mat);rain.frustumCulled=false;scene.add(rain)
 const ripple=[]
 for(let j=0;j<33;j++){
 const ring=mesh(scene,new T.RingGeometry(.89,1,25),new T.MeshBasicMaterial({color:0xbcd8ff,transparent:true,opacity:.15,side:T.DoubleSide,depthWrite:false}),rand()*11-7,.021,rand()*3.81+1.12)
 ring.rotation.x=-pi*.5
 ripple.push(ring)
 }
 for(let side of [-1,1]){
 for(let i=0;i<2;i++){
 let x=side*(3.92+i*5.88)
 box(scene,0x352a35,x,2.45,.57,.13,4.9,.13)
 box(scene,0x322936,x,4.74,.57,.16,.08,.98)
 for(let j=0;j<3;j++)line(scene,0x17162b,[[x,4.78,.27+.33*j],[x+side*2.94,4.44,.27+.33*j],[x+side*5.88,4.78,.27+.33*j]],.014)
 }
 }
 for(let i=0;i<6;i++)box(scene,i%2?0x563934:0x956439,.12,.239,-.50+i*.066,1.1,.008,.066)
 const m=shadow(0,.02,0,1.18,.73),b=shadow(0,.245,0,.83,.57)
 return (t,mom,kid)=>{
 ripple.forEach((r,j)=>{let f=(j*.36+t*(1.46+(j%3)*.32))%1;r.scale.setScalar(.008+.13*f);r.material.opacity=.35*(1-f)})
 let wide=t<12.98||t>29
 mat.opacity=wide?.23:.044
 for(let j=0;j<drops.length;j++){
 let [x,y,z,h]=drops[j],v=(y+800-t*(6+h*19))%8
 if(t<4.42&&Math.abs(x-mom.root.position.x)<1&&Math.abs(z-2.64)<.93&&v<2.1)v=-5
 buf.set([x,v,z,x+.20*h,v+h,z],6*j)
 }
 g.attributes.position.needsUpdate=true
 m.position.copy(mom.root.position);m.position.y+=.018
 b.position.copy(kid.root.position);b.position.y+=.018
 moving.position.x=mom.root.position.x-.4;moving.intensity=t<4.42?4.5:.48
 }
}
