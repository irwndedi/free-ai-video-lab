import {homefront} from './homefront.js'
export function lane(T,scene){
 for(let i of [-3,-2,-1,1,2,3]){
 let g=new T.Group();g.position.set(i*7.26,.001,-1.02);scene.add(g)
 homefront(T,g)
 }
}
