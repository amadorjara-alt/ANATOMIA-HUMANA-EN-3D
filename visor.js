import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {esquema} from './esquemas.js'
import {stream} from './flujo.js'

const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
const library=new Map()
export function urls(v){
 const src=v.source
 if(src.startsWith('bp/'))return ['./piezas/'+src.slice(3)+'.glb']
 if(src==='body'){
   const name='anatomy-'+(v.body.sex||'male')+'.glb'
   return ['https://cdn.jsdelivr.net/npm/open-anatomy-3d@0.1.0/models/'+name,
     'https://raw.githubusercontent.com/MervinR07/open-anatomy-3d/c050aa7b1bc56ceed668199b01ea017341928d7b/packages/open-anatomy-3d/models/'+name]
 }
 const name=src.includes('/')?src:'v1.3/models/'+(src.endsWith('.glb')?src:'VH_M_'+src+'.glb')
 const paths=['https://cdn.humanatlas.io/hra-releases/','https://raw.githubusercontent.com/hubmapconsortium/ccf-releases/main/','https://cdn.jsdelivr.net/gh/hubmapconsortium/ccf-releases@main/'].map(p=>p+name)
 if(src!=='Eye_L'&&!src.includes('allen-brain'))paths.unshift('./modelos/'+name.split('/').pop())
 return paths
}
async function asset(v){
 const paths=urls(v),key=paths[0]
 if(library.has(key))return library.get(key)
 const pending=(async()=>{
   for(const url of paths){
     const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),15000)
     try{
       const r=await fetch(url,{signal:ctl.signal})
       if(!r.ok)continue
       const {scene}=await loader.parseAsync(await r.arrayBuffer(),'')
       scene.updateMatrixWorld(true)
       return scene
     }catch(err){console.warn('Modelo no disponible',url,err.message)}
     finally{clearTimeout(timer)}
   }
   throw Error('No se pudo descargar el modelo.')
 })()
 library.set(key,pending)
 if(library.size>3)library.delete(library.keys().next().value)
 try{return await pending}catch(e){library.delete(key);throw e}
}
export function identify(obj,v){
 for(let p=obj;p;p=p.parent){
   if(v.body){const i=v.parts.findIndex(part=>(part.node||v.body.key)===p.name);if(i>=0)return i;continue}
   if(v.ids){if(v.ids.has(p.name))return v.ids.get(p.name);continue}
   const id=v.parts.findIndex(part=>part.test.test(p.name.toLowerCase()))
   if(id>=0)return id
 }
 return -1
}
async function segment(v){
 const scene=await asset(v),items=[]
 scene.traverse(o=>{
   if(!o.isMesh)return
   const i=identify(o,v)
   if(i<0)return
   const g=o.geometry.clone()
   // Las mallas cuantizadas usan enteros normalizados. Pasar a coma flotante antes de aplicar la transformación.
   for(const k of Object.keys(g.attributes))if(!['position','normal'].includes(k))g.deleteAttribute(k)
   for(const k of ['normal','position']){
     const a=g.attributes[k]
     if(!a||(!a.isInterleavedBufferAttribute&&a.array instanceof Float32Array))continue
     const attr=new T.BufferAttribute(new Float32Array(a.count*3),3)
     for(let j=0;j<a.count;j++)attr.setXYZ(j,a.getX(j),a.getY(j),a.getZ(j))
     g.setAttribute(k,attr)
   }
   g.applyMatrix4(o.matrixWorld)
   if(!g.attributes.normal)g.computeVertexNormals()
   items.push({i,g})
 })
 if(!items.length)throw Error('Esta versión no contiene las piezas previstas.')
 return items
}
// Combinar células por material reduce las llamadas de dibujo.
export function batch(items){
 const sets=new Map()
 for(const {i,g,shade=1} of items){
   if(!sets.has(i))sets.set(i,[])
   if(!g.attributes.color)g.setAttribute('color',new T.BufferAttribute(new Float32Array(g.attributes.position.count*3).fill(shade),3))
   for(const k of Object.keys(g.attributes))if(!['position','normal','color'].includes(k))g.deleteAttribute(k)
   sets.get(i).push(g)
 }
 return [...sets].map(([i,geos])=>{
   const indexed=geos.every(g=>g.index)
   const g=geos.length===1?geos[0]:mergeGeometries(geos.map(o=>indexed||!o.index?o:o.toNonIndexed()))
   return {i,g}
 })
}
const concise={"Lóbulo cuadrado":"Cuadrado","Lóbulo caudado":"Caudado","Hilio hepático":"Hilio","Cápsula de Glisson":"Glisson","δ · Somatostatina":"Células δ","Células centroacinares":"Centroacinares","Proceso unciforme":"Unciforme","Conducto biliar":"C. biliar","Vena central":"V. central","Célula estrellada de Ito":"Célula de Ito","Célula de Kupffer":"Kupffer","Endotelio fenestrado":"Endotelio","Cápsula fibrosa":"Cápsula","Giro parahipocampal":"Parahipocampal","Giro del cíngulo":"Cíngulo","Músculos papilares":"Papilares","Tabique interventricular":"Tabique","Cuerpos mamilares":"Mamilares","Limen de la ínsula":"Limen","Ventrículo izquierdo":"Ventrículo izq.","Ventrículo derecho":"Ventrículo der.","Aurícula izquierda":"Aurícula izq.","Aurícula derecha":"Aurícula der."}
function labelFor(p,small){
 const label=small?concise[p.name]||p.short||p.name:p.short||p.name
 const lung=p.name.match(/^Lóbulo (superior|medio|inferior) del pulmón (derecho|izquierdo)$/)
 if(lung){
   const part=lung[1][0].toUpperCase()+lung[1].slice(1)
   return (small?part.slice(0,3)+'.':part)+(lung[2]==='derecho'?' der.':' izq.')
 }
 return label.replace(/^Giro corta accesoria|^Giro corto accesorio de la ínsula/,'Giro accesorio')
   .replace('Lobulillo parietal superior y precúneo','Parietal sup.')
   .replace(/^Giro temporal superior/,'Temporal sup.'+(p.name.includes('anterior')?' ant.':' post.'))
   .replace(/^Giro /,small?'':'Giro ').replace(/^Músculo /,'').replace(/^Arteria /,'A. ').replace(/^Vena /,'V. ')
}
const $=s=>document.getElementById(s),vec=(...v)=>new T.Vector3(...v)
export function viewer(onPick){
 const cv=$('model'),host=$('stage'),pins=$('pins'),lines=$('leaders')
 const gl=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true})
 const camera=new T.PerspectiveCamera(31,1,.005,110),orbit=new OrbitControls(camera,cv)
 const scene=new T.Scene(),group=new T.Group(),ray=new T.Raycaster(),plane=new T.Plane(vec(0,0,-1),0)
 gl.setPixelRatio(Math.min(devicePixelRatio,2));gl.localClippingEnabled=true
 scene.add(camera,group,new T.HemisphereLight(0xfff9ef,0xd4e7ff,1.34))
 for(const [x,y,z,c,p] of [[-4,6,4,0xfff1ed,2.02],[5,2,2,0xe2fbff,.69],[1,3,-4,0xfff3e5,2.45]]){
   const light=new T.DirectionalLight(c,p)
   light.position.set(x,y,z);camera.add(light,light.target)
 }
 orbit.enablePan=false
 let current,token=0,focus=-1,isolated=false,tags=true,cut=0,photos=[],angle,requested=0,dist=6,down,hover=-1,testing=false
 const flow=stream(scene,gl,camera,()=>{
   if(focus>=0)onPick(-1)
   cut=0;isolated=false;repaint();frame(true)
 })
 function render(){
   if(requested)return
   requested=requestAnimationFrame(()=>{requested=0;gl.render(scene,camera);labels()})
 }
 function clear(){
   flow.clear()
   for(const m of group.children){m.userData.pick.dispose();m.material.dispose();m.geometry.dispose()}
   group.clear();photos=[];pins.replaceChildren();lines.replaceChildren()
 }
 const point=vec()
 const mapW=200,mapH=150,mask=new T.WebGLRenderTarget(mapW,mapH,{minFilter:T.NearestFilter,magFilter:T.NearestFilter})
 const pixels=new Uint8Array(mapW*mapH*4)
 function load(items,real){
   clear()
   const data=batch(items),box=new T.Box3()
   for(const {g} of data){g.computeBoundingBox();box.union(g.boundingBox)}
   const center=box.getCenter(vec()),scale=3.4/Math.max(...box.getSize(vec()).toArray())
   flow.setup(current.key,items,center,scale)
   for(const {g,i} of data){
     g.translate(-center.x,-center.y,-center.z).scale(scale,scale,scale)
     const material=new T.MeshStandardMaterial({color:current.parts[i].color,vertexColors:true,side:T.DoubleSide,roughness:.52,metalness:0})
     const m=new T.Mesh(g,material)
     m.userData.i=i
     m.userData.pick=new T.MeshBasicMaterial({side:T.DoubleSide,color:new T.Color((i+1)/255,0,0),toneMapped:false})
     group.add(m)
     const pts=[],pos=g.attributes.position,n=g.index?.count||pos.count
     for(let j=0;j<n;j+=Math.max(1,Math.floor(n/450)))pts.push(vec().fromBufferAttribute(pos,g.index?g.index.getX(j):j))
     const pin=document.createElement('button'),line=document.createElementNS('http://www.w3.org/2000/svg','path')
     pin.hidden=true;pin.className='pin';pin.style.setProperty('--ink',current.parts[i].color)
     const name=current.parts[i].name
     pin.textContent=current.parts[i].short||name
     pin.onclick=()=>onPick(i);pin.setAttribute('aria-label','Señalar '+name);pin.title=name
     pins.append(pin);line.setAttribute('stroke',current.parts[i].color);lines.append(line)
     photos.push({m,i,pts,pin,line,material})
   }
   angle=(!real&&current.fallbackAngle)||current.angle||({lobulillo:[.1,1.66,1],tubo:[.23,.68,1],osteona:[.23,.68,1],haz:[.5,.55,1],piel:[.55,.36,1],capas:[.54,.29,1]})[current.shape||current.key]||[.08,.09,1]
   repaint();frame(true)
 }
 function frame(reset=false){
   if(!photos.length||!host.clientWidth)return
   const box=new T.Box3(),active=photos.filter(x=>x.m.visible)
   for(const {m} of active)box.union(m.geometry.boundingBox)
   if(box.isEmpty())return
   const dir=reset?vec(...angle).normalize():camera.position.clone().sub(orbit.target).normalize()
   const c=box.getCenter(vec()),right=vec().crossVectors(camera.up,dir).normalize(),up=vec().crossVectors(dir,right)
   let d=0
   const pad=tags&&!testing?(host.clientWidth>=570?1.40:1.39):1.11
   for(const {pts} of active)for(const p of pts){
     point.copy(p).sub(c)
     d=Math.max(d,point.dot(dir)+Math.max(Math.abs(point.dot(right))*pad/camera.aspect,Math.abs(point.dot(up))*1.22)/Math.tan(camera.fov*Math.PI/360))
   }
   dist=Math.max(.16,d);orbit.minDistance=dist*.29;orbit.maxDistance=dist*2.1
   orbit.target.copy(c);camera.position.copy(c).addScaledVector(dir,dist);orbit.update();render()
 }
 function resize(){
   const w=host.clientWidth,h=host.clientHeight
   if(!w||!h)return
   camera.aspect=w/h;camera.updateProjectionMatrix();gl.setSize(w,h,false);frame();render()
 }
 const observer=new ResizeObserver(resize);observer.observe(host);resize()
 function repaint(){
   pins.hidden=lines.hidden=testing||!tags
   plane.constant=1.71-cut*.0342
   for(let m of group.children){
     const i=m.userData.i,hot=focus===i,shell=current.shell?.includes(i)
     const fade=focus>=0&&!hot
     m.visible=(!isolated||focus<0||hot)&&(!shell||hot||!!current.showShell)
     const mat=m.material
     mat.opacity=fade?.094:shell&&!isolated?(hot?.57:.23):1
     mat.transparent=mat.opacity<1;mat.depthWrite=!mat.transparent
     mat.emissive.set(current.parts[i].color);mat.emissiveIntensity=i===hover?.19:hot?.075:0
     mat.clippingPlanes=cut?[plane]:[];m.userData.pick.clippingPlanes=mat.clippingPlanes;m.renderOrder=fade?2:shell?1:0
   }
   $('isolate').disabled=focus<0||!photos.some(x=>x.i===focus)
   $('isolate').setAttribute('aria-pressed',isolated)
   $('tags').setAttribute('aria-pressed',tags&&!testing)
   $('tags').disabled=testing
   for(const b of $('flow').children)b.disabled=testing
   $('slice').value=cut
   cv.title=''
   render()
 }
 // Un mapa de identificadores de baja resolución resuelve las oclusiones sin lanzar
 // un rayo por etiqueta contra todo el órgano. Cada extremo apunta a un píxel visible.
 function labels(){
   if(testing||!tags||!photos.length)return
   const w=host.clientWidth,h=host.clientHeight,small=w<570
   const slots=[[],[]],areas=new Map()
   for(const pic of photos){
     const {m,i,pin,line}=pic
     pin.hidden=true;line.style.display='none'
     if(!m.visible)continue
     if(focus>=0&&i!==focus||focus<0&&m.material.transparent)m.visible=false
     m.material=m.userData.pick
     areas.set(i,{x:0,y:0,pts:[],pic})
   }
   flow.group.visible=false
   gl.setRenderTarget(mask)
   gl.render(scene,camera)
   gl.readRenderTargetPixels(mask,0,0,mapW,mapH,pixels)
   gl.setRenderTarget(null)
   flow.group.visible=true
   for(const {m,material,i} of photos){
     m.material=material
     m.visible=(!isolated||focus<0||focus===i)&&(!current.shell?.includes(i)||focus===i||!!current.showShell)
   }
   for(let j=0;j<pixels.length;j+=4){
     const a=areas.get(pixels[j]-1)
     if(!a)continue
     const x=(j/4%mapW+.5)*w/mapW,y=h-(Math.floor(j/4/mapW)+.5)*h/mapH
     a.x+=x;a.y+=y;a.pts.push({x,y})
   }
   for(const {pic,x,y,pts} of areas.values()){
     if(!pts.length||focus<0&&(pts.length<10||current.hidden?.includes(pic.i)))continue
     const cx=x/pts.length,cy=y/pts.length,side=cx>w/2?1:0
     let best=Infinity,pt
     for(const t of pts){
       const score=((t.x-cx)/w)**2+((t.y-cy)/h)**2
       if(score<best){pt=t;best=score}
     }
     slots[side].push({pic,pt,weight:pts.length})
   }
   for(let side=0;side<2;side++){
     const gap=small?32:40,margin=small?19:23
     const capacity=Math.max(1,Math.min(small?3:5,Math.floor((h-4)/gap)))
     const sorted=slots[side].sort((a,b)=>b.weight-a.weight).slice(0,capacity)
     sorted.sort((a,b)=>a.pt.y-b.pt.y)
     let last=margin-gap
     for(const [k,{pic,pt}] of sorted.entries()){
       const {pin,line,i}=pic,p=current.parts[i]
       let y=Math.max(last+gap,Math.min(h-margin-(sorted.length-k-1)*gap,pt.y))
       if(y>h-margin+1)continue
       pin.hidden=false;pin.classList.toggle('hot',i===focus)
       const label=labelFor(p,small)
       pin.textContent=label
       pin.style[side?'left':'right']='auto';pin.style[side?'right':'left']=small?'5px':'14px'
       if(pin.scrollWidth>pin.clientWidth)pin.textContent='N.º '+(i+1)
       const edge=side?w-(small?5:14)-pin.offsetWidth:pin.offsetWidth+(small?5:14)
       const near=side?edge<pt.x+12:edge>pt.x-12
       if(near&&Math.abs(pt.y-y)<25){
         if(pt.y-39>=last+gap&&pt.y>=margin+39)y=pt.y-39
         else if(pt.y+39<=h-margin-(sorted.length-k-1)*gap)y=pt.y+39
         else if(focus===-1){pin.hidden=true;continue}
       }
       pin.style.top=y+'px';last=y;line.style.display=''
       const x=near?(side?Math.min(w-8,edge+12):Math.max(8,edge-12)):edge
       const mx=near?x:x+(pt.x-x)*.29
       line.setAttribute('d','M'+x+' '+y+' H'+mx+' L'+pt.x+' '+pt.y+' m-2.6 0 a2.6 2.6 0 1 0 5.2 0 a2.6 2.6 0 1 0 -5.2 0')
     }
   }
 }
 function hit(e){
   const b=cv.getBoundingClientRect()
   ray.setFromCamera({x:(e.clientX-b.left)/b.width*2-1,y:1-(e.clientY-b.top)/b.height*2},camera)
   const hits=ray.intersectObjects(group.children.filter(m=>m.visible),false).filter(a=>!cut||plane.distanceToPoint(a.point)>=0)
   const best=hits.find(a=>a.object.userData.i===focus)||hits.find(a=>!a.object.material.transparent)||hits[0]
   return best?.object.userData.i??-1
 }
 cv.onpointerdown=e=>{down=e.isPrimary?[e.clientX,e.clientY]:null}
 cv.onpointercancel=()=>down=null
 cv.onpointerup=e=>{
   if(!testing&&down&&Math.hypot(e.clientX-down[0],e.clientY-down[1])<5){
     const i=hit(e)
     if(i>=0||focus>=0)onPick(i)
   }
   down=null
 }
 cv.onpointermove=e=>{
   if(down||testing||e.pointerType==='touch')return
   const i=hit(e)
   if(i!==hover){hover=i;cv.style.cursor=i<0?'grab':'pointer';repaint();cv.title=current?.parts[i]?.name||''}
 }
 cv.onpointerleave=()=>{hover=-1;repaint()}
 function zoom(f){
   const dir=camera.position.clone().sub(orbit.target)
   camera.position.copy(orbit.target).add(dir.multiplyScalar(f));orbit.update()
 }
 orbit.addEventListener('change',render)
 $('plus').onclick=()=>zoom(.79);$('minus').onclick=()=>zoom(1.27)
 $('home').onclick=()=>{flow.stop();isolated=false;cut=0;repaint();frame(true)}
 $('tags').onclick=()=>{tags=!tags;repaint();frame()}
 $('isolate').onclick=()=>{isolated=!isolated;cut=0;repaint();frame()}
 $('slice').oninput=e=>{flow.stop();cut=+e.target.value;repaint()}
 cv.onkeydown=e=>{
   if(e.key==='+'||e.key==='-')zoom(e.key==='+'?.8:1.25)
   if(e.key.startsWith('Arrow')){
     e.preventDefault()
     const axis=e.key==='ArrowLeft'||e.key==='ArrowRight'?vec(0,1,0):vec(1,0,0).applyQuaternion(camera.quaternion)
     camera.position.sub(orbit.target).applyAxisAngle(axis,/Left|Up/.test(e.key)?.16:-.16).add(orbit.target)
     orbit.update()
   }
 }
 return {
   select(i,exam=false){flow.stop();focus=i;testing=exam;cut=0;const prior=isolated;isolated=false;hover=-1;repaint();if(prior)frame()},
   available(){return photos.map(x=>x.i)},
   async show(v,part){
     const seq=++token;current=v;focus=part;isolated=testing=false;hover=-1;cut=0
     clear();repaint()
     const note=$('status')
     $('failure').hidden=$('retry').hidden=true
     note.textContent='Cargando modelo…'
     host.setAttribute('aria-busy','true')
     try{
       if(!v.source){load(esquema(v),false);note.textContent='Esquema 3D ampliado'}
       else{
         const data=await segment(v)
         if(token!==seq)return
         load(data,true)
         note.textContent=v.body?'Open Anatomy 3D':v.ids?'BodyParts3D · A. Parrón':v.source.includes('brain')?'Allen · HuBMAP':'Human Reference Atlas'
         if(photos.length<v.parts.length)note.textContent+=' · Hay piezas solo en la guía'
       }
     }catch(err){
       if(token!==seq)return
       if(v.fallback){
         load(esquema({...v,shape:v.fallback}),false)
         note.textContent='Esquema 3D · Referencia sin conexión'
         $('retry').hidden=false
         return
       }
       note.textContent='No se pudo cargar la vista'
       $('failure').textContent='La guía sigue disponible. Comprueba la conexión o prueba otra vista.'
       $('failure').hidden=false;$('retry').hidden=false
       console.warn(err)
     }finally{if(token===seq)host.setAttribute('aria-busy','false')}
   }
 }
}
