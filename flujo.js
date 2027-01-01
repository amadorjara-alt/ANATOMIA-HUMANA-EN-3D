import * as T from 'three'

// Reutilizar las curvas de las mallas evita que las flechas se separen al girar,
// ampliar o cambiar el encuadre. La velocidad orienta, no expresa una medición.
const tracks={
 lobulillo:[
   ['Sangre','Desde el espacio porta hacia la vena central.',[4]],
   ['Bilis','Desde los hepatocitos hacia los conductos biliares periféricos.',[6]]
 ],
 islote:[['Salida hormonal','Las hormonas pasan a los capilares. Se ilustra una dirección posible del flujo sanguíneo.',[5]]],
 acinos:[['Salida exocrina','De los acinos a los conductos que recogen el jugo pancreático.',[3]]],
 neurona:[['Impulso nervioso','Desde el inicio del axón hacia las terminaciones nerviosas.',[2,4]]],
 nefrona:[['Recorrido del filtrado','Túbulo proximal → asa → túbulo distal → colector.',[2,3,4,5]]]
}
const y=new T.Vector3(0,1,0)
export function stream(scene,gl,camera,reset){
 const panel=document.getElementById('flow'),hint=document.getElementById('hint')
 const group=new T.Group()
 scene.add(group)
 const mesh=new T.ConeGeometry(.069,.167,14)
 const outer=new T.MeshBasicMaterial({color:0x103845,depthTest:false,depthWrite:false})
 const inner=new T.MeshBasicMaterial({color:0xfff484,depthTest:false,depthWrite:false})
 const media=matchMedia('(prefers-reduced-motion: reduce)')
 let active=-1,request=0,paused=true,runners=[],pause,oldHint='',phase=0,last=0
 function step(now){
   if(paused)return
   if(now-last>=40){
     phase=(phase+Math.min(90,now-last)/2750)%1
     last=now;place();gl.render(scene,camera)
   }
   request=requestAnimationFrame(step)
 }
 function place(){
   for(const {curve,obj,offset,reverse} of runners){
     const u=(offset+phase)%1,t=reverse?1-u:u
     obj.position.copy(curve.getPointAt(t))
     obj.quaternion.setFromUnitVectors(y,curve.getTangentAt(t).multiplyScalar(reverse?-1:1))
   }
 }
 function playing(on){
   cancelAnimationFrame(request);paused=!on
   if(pause)pause.textContent=on?'Pausar':'Animar'
   if(on){last=performance.now();request=requestAnimationFrame(step)}
 }
 function stop(){
   playing(false);group.clear();runners=[]
   if(active>=0)hint.textContent=oldHint
   active=-1
   for(const b of panel.querySelectorAll('[aria-pressed]'))b.setAttribute('aria-pressed','false')
   if(pause)pause.hidden=true
 }
 function add(curve,reverse,count){
   for(let j=0;j<count;j++){
     const obj=new T.Group()
     for(const [m,r,z] of [[outer,1,9],[inner,.70,10]]){
       const cone=new T.Mesh(mesh,m);cone.renderOrder=z;cone.scale.setScalar(r)
       obj.add(cone)
     }
     group.add(obj);runners.push({curve,obj,offset:(j+.39)/count,reverse})
   }
 }
 function setup(key,items,center,scale){
   stop();panel.replaceChildren();pause=null
   const entries=tracks[key]
   panel.hidden=!entries
   if(!entries)return
   group.scale.setScalar(scale);group.position.copy(center).multiplyScalar(-scale)
   // Las coordenadas de las curvas se conservan aunque se combinen las mallas.
   const paths=items.map(({g,i})=>({i,c:g.parameters?.path})).filter(p=>p.c)
   if(key==='nefrona')paths.push({i:5,c:new T.LineCurve3(new T.Vector3(1.42,.33,0),new T.Vector3(1.42,-1.72,0))})
   for(const [k,[label,note,ids]] of entries.entries()){
     const b=document.createElement('button')
     b.textContent='→ '+label;b.setAttribute('aria-pressed','false')
     b.onclick=()=>{
       const same=active===k
       stop()
       if(same){gl.render(scene,camera);return}
       reset()
       oldHint=hint.textContent;hint.textContent=note
       active=k;b.setAttribute('aria-pressed','true')
       for(const {i,c} of paths){
         if(!ids.includes(i))continue
         if(key==='lobulillo'&&c.points[0].y<.4)continue
         if(key==='islote'&&c.points.length<6)continue
         add(c,key==='acinos'&&c.points.length===3,Math.max(1,Math.round(c.getLength()/1.08)))
       }
       phase=0;place();gl.render(scene,camera)
       pause.hidden=false;playing(!media.matches)
     }
     panel.append(b)
   }
   pause=document.createElement('button');pause.hidden=true;pause.onclick=()=>playing(paused)
   panel.append(pause)
 }
 return {setup,stop,group,clear(){stop();panel.hidden=true;panel.replaceChildren();pause=null}}
}
