import * as T from 'three'
import levels from './levels.json'
import {acting} from './acting.js'
const pi=Math.PI,s=Math.sin,c=Math.cos
const mats=new Map(),orb=new T.SphereGeometry(1,28,18),cube=new T.BoxGeometry()
function material(col){
 if(col.isMaterial)return col
 if(!mats.has(col))mats.set(col,new T.MeshStandardMaterial({color:col,roughness:.77}))
 return mats.get(col)
}
export function group(root,x=0,y=0,z=0){const a=new T.Group();a.position.set(x,y,z);root.add(a);return a}
export function mesh(root,geo,col,x,y,z){const o=new T.Mesh(geo,material(col));root.add(o);o.position.set(x,y,z);return o}
export function ball(root,col,x,y,z,w,h=w,d=w){const o=mesh(root,orb,col,x,y,z);o.scale.set(w,h,d);return o}
export function box(root,col,x,y,z,w,h,d){const o=mesh(root,cube,col,x,y,z);o.scale.set(w,h,d);return o}
export function line(root,col,pts,r){return mesh(root,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a))),18,r,7),col,0,0,0)}
function lathe(root,col,pts){return mesh(root,new T.LatheGeometry(pts.map(([y,x])=>new T.Vector2(x,y)),36),col,0,0,0)}
const cream=0xffebc7,black=0x26162a,skin=0xed955b,hair=0x301f28,petrol=0x096869,yell=0xffad13
function umbrella(root){
 let a=group(root);let peak=2.31
 line(a,0x3d2530,[[.32,.79,.305],[.42,1.42,.25],[.42,2.30,.20]],.017)
 line(a,0x792e27,[[.32,.86,.30],[.29,.72,.32],[.23,.76,.32]],.028)
 let b=group(a,.42,peak,.20);b.rotation.z=-.043
 const n=10
 for(let k=0;k<n;k++){
 let points=[],idx=[],at=(u,f)=>{let r=f*1.02,t=(k+u)*pi*2/n;return [s(t)*r,-.30*f*f-.1*f-.065*s(pi*u)*f**3,c(t)*r]}
 for(let j=0;j<=8;j++)for(let i=0;i<=8;i++){
 let p=9*j+i;points.push(...at(i/8,j/8));if(i*j)idx.push(p-10,p-1,p,p-10,p,p-9)
 }
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(points,3));g.setIndex(idx);g.computeVertexNormals()
 let m=new T.MeshStandardMaterial({color:k%2?0xff5828:0xff7d38,side:T.DoubleSide,roughness:.29,emissive:0x571300})
 mesh(b,g,m,0,0,0)
 line(b,0xffbe75,[0,.25,.5,.75,1].map(u=>at(u,1)),.009)
 line(b,0x7a3124,[0,.25,.5,.75,1].map(f=>at(0,f)),.007)
 ball(b,0x64212a,...at(0,1),.019)
 }
 ball(b,0x8b4135,0,0,0,.037,.081,.037)
 return a
}
export function doll(scene,kid){
 const root=group(scene),body=group(root),neck=group(body,0,1.322,0),head=group(neck),shirt=kid?0x26adb0:yell
 if(kid){root.scale.setScalar(.68);head.scale.setScalar(1.14);neck.position.y=1.38}
 ball(body,skin,0,1,0,.128,.25,.128)
 lathe(body,shirt,[[.39,0],[.4,.251],[.45,.27],[.76,.218],[.93,.213],[1,.125],[1.01,0]]).scale.z=.84
 ball(body,kid?0x116575:0x1c314c,0,.42,0,.243,.124,.179)
 const collar=mesh(body,new T.TorusGeometry(.128,.034,12,35),kid?cream:petrol,0,.989,0);collar.rotation.x=pi/2
 let legs=[],arms=[],eyes=[],brows=[]
 for(let side of [-1,1]){
 let a=group(body,side*.198,.902,0),leg=group(body,side*.124,.44,0)
 ball(a,shirt,0,-.19,0,.099,.26,.103);ball(a,skin,0,-.46,.021,.088,.111,.083);ball(a,skin,-side*.058,-.433,.064,.04,.056,.042)
 ball(a,kid?cream:0xec700e,0,-.385,0,.091,.048,.094)
 arms.push(a)
 ball(leg,kid?0x136274:0x1c314c,0,-.185,0,.107,.238,.117)
 ball(leg,kid?skin:black,0,-.369,.053,.117,.083,.164)
 ball(leg,kid?0xf26a42:0x452934,0,-.4,.061,.123,.05,.177)
 if(kid)ball(leg,0xf26a42,0,-.34,.12,.122,.06,.08)
 legs.push(leg)
 }
 if(kid){
 for(let j=0;j<3;j++)for(let k=-1;k<2;k++){
 let x=.132*k,y=.538+.146*j,z=.193-.009*j-.042*Math.abs(k)
 ball(body,cream,x,y,z,.034,.032,.014);ball(body,shirt,x+.012,y+.01,z+.005,.029,.027,.016)
 }
 }else{
 line(body,petrol,[[-.135,.982,.025],[-.119,.887,.159],[.01,.636,.209],[.126,.9,.151],[.128,.985,.02]],.014)
 let id=group(body,.01,.592,.218);id.rotation.z=.1
 box(id,petrol,0,0,0,.158,.192,.02);box(id,cream,0,-.01,.013,.136,.142,.008)
 ball(id,0xc35b3f,0,.016,.022,.029);box(id,0x346071,0,-.046,.022,.087,.011,.006)
 ball(body,0x7b352d,0,.756,-.203,.26,.324,.138)
 }
 ball(head,skin,0,-.005,0,.427,.395,.390)
 for(let i of [-1,1]){
 ball(head,skin,i*.401,-.034,0,.077,.097,.054);ball(head,0xbb5f47,i*.423,-.029,.041,.03,.05,.018)
 ball(head,0xec7e58,i*.239,-.094,.302,.072,.033,.008).rotation.y=i*.59
 let eye=group(head,i*.164,.002,.361);eye.rotation.y=i*.36
 let globe=group(eye)
 ball(globe,0x27131c,0,0,0,.049,.07,.025)
 ball(globe,new T.MeshBasicMaterial({color:0xfffff6}),-.014,.024,.024,.0125)
 ball(globe,0x875132,.011,-.029,.017,.016,.008,.006)
 let shut=line(eye,black,[[-.054,0,.005],[0,.016,.009],[.05,0,.005]],.009)
 eyes.push({globe,shut})
 let br=group(head,i*.17,.111,.335);br.rotation.y=i*.41
 ball(br,hair,0,0,0,.072,.014,.014);brows.push(br)
 if(!kid){ball(head,0xffd88a,i*.423,-.092,.042,.027);ball(head,hair,i*.351,.133,.127,.075,.19,.082)}
 }
 ball(head,0xe28c5a,0,-.062,.384,.046,.034,.031)
 let mouth=group(head,0,-.147,.364)
 let lip=ball(mouth,0x521c2a,0,0,0,.067,.043,.015),tongue=ball(mouth,0xf58378,0,-.022,.013,.036,.016,.006)
 let smile=line(head,0x6b2525,[[-.075,-.133,.36],[0,-.16,.363],[.075,-.133,.36]],.008)
 ball(head,hair,0,.147,-.099,.448,.365,.415)
 if(kid){
 for(let i=-3;i<=3;i++){let u=i*.106;let o=ball(head,i%2?0x301c25:hair,u,.304-.022*Math.abs(i),.248-.014*i*i,.109,.151,.118);o.rotation.z=-.21}
 ball(head,hair,-.15,.467,0,.066,.132,.066).rotation.z=.61
 }else{
 ball(head,hair,0,.339,-.397,.243,.244,.219)
 ball(head,0xeb542d,0,.326,-.315,.238,.092,.18)
 for(let i of [-1,1]){
 let o=ball(head,hair,i*.177,.286,.181,.273,.161,.171);o.rotation.z=-i*.44
 }
 }
 let elbows=[]
 if(!kid)for(let sign of [-1,1]){
 const arc=group(body,sign*.2,.88,.01)
 line(arc,yell,[[0,-.015,0],[sign*.093,-.055,.232],[sign*.031,-.09,.428],[-sign*.087,-.096,.51]],.092)
 ball(arc,0xf77a10,-sign*.087,-.096,.51,.098,.092,.057)
 ball(arc,skin,-sign*.163,-.096,.523,.103,.086,.074)
 elbows.push(arc)
 }
 let umb=kid?null:umbrella(body)
 function go(t,x,y,z,yaw,walk,open,hug=0){
 let [a,values]=levels[kid?'kid':'mom'],level=values[Math.floor((t-a)*24)]||0
 let act=acting(t,kid,level>.035,level)
 let cycle=(t-.31)*Math.PI/.53,step=walk*s(cycle),breath=.009*s(t*3.7)
 root.position.set(x,y,z);root.rotation.y=yaw
 body.position.y=Math.abs(.051*step)+breath
 neck.rotation.z=act.tilt+.038*step+(kid?-.16:.14)*hug;neck.rotation.x=act.nod+(kid?-.09:.11)*(1-hug);neck.rotation.y=.041*s(2.1*t)
 eyes.forEach(({globe,shut},i)=>{
 globe.scale.y=Math.max(.035,1-act.blink);globe.visible=act.blink<.88;shut.visible=!globe.visible;globe.position.x=act.gaze*.011
 brows[i].position.y=.115+.024*act.brow;brows[i].rotation.z=(i*2-1)*(.15*act.brow-.035)
 })
 mouth.scale.y=.18+.96*act.mouth;mouth.scale.x=.6+.43*act.smile+.16*level
 mouth.visible=level>.055;smile.visible=!mouth.visible;smile.scale.x=.52+.52*act.smile;smile.rotation.x=.0
 for(let i=0;i<2;i++){
 let side=2*i-1
 legs[i].rotation.x=side*step*.55+(!kid?1.38*hug:0)
 arms[i].rotation.z=side*(.18+.049*s(t*2.2)+.06*hug);arms[i].scale.y=1+(kid?.26:.03)*hug;arms[i].position.x=side*(.198+.023*hug)
 arms[i].rotation.x=-side*step*.43-.085-hug*(kid?1.73:1.27)
 }
 if(umb){for(let j=0;j<2;j++){elbows[j].visible=hug>.79;arms[j].visible=hug<=.79}umb.visible=open; if(open){arms[1].rotation.x=-1.06;arms[1].rotation.z=.45}}
 }
 return {root,go,neck,arms,body}
}
