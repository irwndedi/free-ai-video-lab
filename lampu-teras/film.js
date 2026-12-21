import * as T from 'three'
import {world} from './world.js'
import {doll} from './dolls.js'
const lerp=(a,b,f)=>a+(b-a)*f,q=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))),ease=t=>t*t*(3-2*t)
async function make(){
 const w=+(new URLSearchParams(location.search).get('w')||720),h=w*16/9
 let gl=new T.WebGLRenderer({preserveDrawingBuffer:true,antialias:true})
 gl.setSize(w,h);document.body.appendChild(gl.domElement)
 let scene=new T.Scene(),cam=new T.PerspectiveCamera(47,9/16,.032,95)
 let animate=await world(scene),mother=doll(scene,false),child=doll(scene,true)
 function draw(t){
 let h=ease(q(t,25.36,26.96)),x=-6.44+t*1.18
 if(t<4.42)mother.go(t,x,0,2.64,1.16-.44*q(t,2.1,4.33),1,true)
 else if(t<12.98)mother.go(t,-1.67+1.3*ease(q(t,4.42,7.8)),0,3.08-2.02*ease(q(t,4.42,8.35)),2.73,1-q(t,7.25,8.31),t<8.28)
 else mother.go(t,-.70+.465*h,.238-.334*h,.04-.111*h,.987+.84*h,0,false,h)
 child.go(t,.391-.211*h,.238,-.456+.122*h,-.826-1.13*h,0,false,h)
 child.root.visible=t>=11.88
 if(t>=12.98&&t<19.62){mother.neck.rotation.x+=.20;mother.neck.rotation.y-=.108}
 if(t>=16.65&&t<19.62)mother.arms[0].rotation.x-=.78*Math.sin(q(t,16.65,19.62)*Math.PI)
 if(t>19.62&&t<25.7)child.neck.rotation.y+=.15
 if(t>25.5){
 mother.neck.position.z=-.115*h;mother.neck.position.x=-.144*h;mother.neck.position.y=1.322+.012*h;child.neck.position.z=-.11*h
 mother.neck.rotation.y-=h*1.04
 child.neck.rotation.y+=h*.41
 child.neck.rotation.x-=.15*h
 }
 animate(t,mother,child)
 function shot(a,b,from,to,p,r){
 let e=q(t,a,b);let f=.48*e+.52*ease(e)
 cam.position.fromArray(from.map((v,i)=>lerp(v,to[i],f)))
 cam.lookAt(...p.map((v,i)=>lerp(v,r[i],f)))
 }
 if(t<4.42){
 let f=q(t,0,4.42)
 cam.position.set(x+2.69-.93*f,1.27+.22*f,4.10+.44*f)
 cam.lookAt(x+.1,1.22+.053*f,2.64)
 }else if(t<8.28)shot(4.42,8.28,[-3.3,2.36,11.98],[-1.06,3.61,10.76],[-.3,1.63,0],[0,1.68,-.28])
 else if(t<9.86)shot(8.28,9.86,[-2.26,1.29,2.55],[-1.82,1.38,2.22],[-1.79,1.3,-1.33],[-1.8,1.34,-1.3])
 else if(t<10.94)shot(9.86,10.94,[2.57,1.06,1.53],[2.31,1.33,1.21],[1.74,1.32,-1.43],[1.75,1.35,-1.43])
 else if(t<11.88)shot(10.94,11.88,[.29,1.63,1.69],[.05,1.72,1.42],[0,2.65,0],[0,2.69,0])
 else if(t<12.98)shot(11.88,12.98,[.73,2.75,10.48],[.7,2.38,11.2],[0,1.71,0],[0,1.6,0])
 else if(t<16.82)shot(12.98,16.82,[.89,1.05,2.29],[.62,1.26,1.86],[-.71,1.26,.02],[-.69,1.33,.03])
 else if(t<19.62)shot(16.82,19.62,[.05,1.04,4.3],[-.21,1.25,4.48],[-.05,1.08,-.25],[-.1,1.06,-.25])
 else if(t<22.03)shot(19.62,22.03,[-.54,1.46,1.49],[-.58,1.33,1.19],[.49,1.048,-.45],[.5,1.068,-.45])
 else if(t<23.14)shot(22.03,23.14,[-.69,1.176,-.64],[-.79,1.28,-.69],[-.90,1.246,-1.34],[-.90,1.246,-1.34])
 else if(t<25.57)shot(23.14,25.57,[-.22,1.17,1.55],[-.58,1.28,1.36],[.46,1.069,-.45],[.47,1.068,-.45])
 else if(t<29.16)shot(25.57,29.16,[.31,1.51,3.74],[.25,1.24,3.48],[-.085,1.16,-.25],[-.126,1.09,-.28])
 else shot(29.16,32,[.18,1.58,4.28],[-1.65,3.05,11.88],[0,1.15,-.29],[0,1.54,0])
 gl.render(scene,cam)
 }
 draw(0);window.grab=t=>{draw(t);return gl.domElement.toDataURL('image/jpeg',.955).split(',')[1]}
 const audio=document.querySelector('audio')
 if(audio)audio.onplay=()=>{function tick(){draw(audio.currentTime);if(!audio.paused)requestAnimationFrame(tick)}tick()}
}
make()
