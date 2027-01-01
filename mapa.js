// Mapa didáctico del exterior. Las fronteras entre regiones son orientativas.
const zones=[
["Cabeza","Región que comprende el cráneo y la cara. La cavidad craneal contiene el encéfalo.","El cráneo protege el encéfalo y sostiene las estructuras que permiten ver, oír, oler y saborear.",[76,32,36,38,106],[14,79]],
["Cara","Parte anterior de la cabeza. Incluye frente, ojos, nariz, mejillas, labios y mentón.","Interviene en la expresión, la masticación y el habla. El trigémino conduce gran parte de la sensibilidad facial. El facial mueve los músculos de la expresión.",[38,69,78,58,28],[14,4,41]],
["Cuello","Región cervical entre cabeza y tórax. Contiene siete vértebras, vasos, nervios y vías respiratorias y digestivas.","Sostiene y orienta la cabeza. El aire pasa por laringe y tráquea. Los alimentos pasan al esófago, que está detrás de la tráquea.",[64,20,44,59,37,90],[0,36,37,42]],
["Hombro","Conjunto de articulaciones que une el miembro superior al tronco. La cabeza del húmero encaja en la cavidad glenoidea de la escápula.","Permite levantar y girar el brazo. Al alcanzar un estante alto, el deltoides eleva el brazo, el manguito rotador centra la cabeza humeral y la escápula gira.",[4,10,23,65,75,81],[17,21,23]],
["Tórax","Región entre cuello y diafragma. Costillas, esternón y columna torácica rodean los pulmones y el mediastino, donde está el corazón.","La caja torácica protege los órganos y cambia de volumen al respirar. El diafragma desciende al inspirar y los intercostales ayudan a mover las costillas.",[73,77,41,46,11,19],[5,19,34,72]],
["Brazo","Región braquial entre hombro y codo. El húmero es su único hueso. Bíceps y braquial están delante y tríceps detrás.","Permite acercar y alejar la mano del cuerpo. El bíceps colabora al flexionar el codo y girar la palma hacia arriba. El tríceps extiende el codo.",[81,27,101,87],[15,23,76]],
["Codo","Complejo articular donde se encuentran húmero, radio y cúbito o ulna. El olécranon es la prominencia que se palpa por detrás.","Funciona como una bisagra al doblar y estirar el brazo. La articulación radiocubital proximal permite que el radio gire al orientar la palma.",[1,81,67,27],[15,21]],
["Antebrazo","Segmento entre codo y muñeca. Con las palmas hacia delante, el radio queda del lado del pulgar y la ulna del lado del meñique.","Gira la palma hacia arriba o abajo. Sus músculos mueven la muñeca y los dedos mediante tendones que llegan hasta la mano.",[67,13,87,97],[15,23]],
["Muñeca","Unión del antebrazo con la mano. Incluye la articulación radiocarpiana y las articulaciones entre los huesos del carpo.","Orienta la mano al escribir o empujar. En la cara palmar el túnel carpiano da paso al nervio mediano y a tendones flexores.",[5,68,13,16],[15,23]],
["Mano","Extremo del miembro superior. Está formada por ocho huesos del carpo, cinco metacarpianos y catorce falanges, además de músculos, nervios y tendones.","La oposición del pulgar permite hacer una pinza con el índice. Los demás dedos aportan fuerza al agarre y la sensibilidad de la piel ayuda a ajustar la presión.",[68,16,13,101],[15,23,68]],
["Abdomen","Región entre el diafragma y la pelvis. Contiene gran parte del aparato digestivo. Los riñones se sitúan hacia atrás, detrás del peritoneo.","Aquí se digieren alimentos, se absorben nutrientes y se procesa la sangre procedente del intestino. La pared abdominal protege las vísceras y estabiliza el tronco.",[6,45,56,49,54,43,42],[19,40,47,52]],
["Pelvis","El anillo óseo formado por los coxales y el sacro rodea la cavidad pélvica. Dentro se encuentran la vejiga, el recto y órganos reproductores internos.","Transmite el peso del tronco hacia las piernas. Los músculos del suelo pélvico sostienen las vísceras y contribuyen a controlar la salida de orina y heces.",[72,21,61,62,52,48],[18,19,51]],
["Cadera","Articulación de la pelvis con el muslo. La cabeza redondeada del fémur se aloja en una cavidad del hueso coxal llamada acetábulo.","Soporta el peso y permite avanzar, separar y rotar el muslo. Los glúteos mantienen la pelvis nivelada al apoyarse en un solo pie.",[2,72,79,14,17],[18,21,24]],
["Muslo","Región femoral entre cadera y rodilla. Alrededor del fémur se distribuyen el cuádriceps por delante, los aductores por dentro y los isquiotibiales por detrás.","Al levantarte de una silla, el cuádriceps extiende la rodilla. Al caminar, los isquiotibiales ayudan a flexionarla y los aductores acercan el muslo a la línea media.",[79,22,18,15,88],[16,24]],
["Rodilla","Unión del fémur, la tibia y la rótula o patela. Contiene dos meniscos, ligamentos cruzados y ligamentos colaterales.","Se flexiona para avanzar el pie y se extiende al soportar peso. Los meniscos distribuyen las cargas y los ligamentos limitan desplazamientos excesivos.",[3,70,22,79,74],[16,21]],
["Pierna","En anatomía es el segmento entre rodilla y tobillo. La tibia es medial y la fíbula o peroné es lateral.","La tibia transmite gran parte de la carga al tobillo. El tibial anterior eleva la punta del pie para que los dedos no rocen el suelo durante el paso.",[74,24,8,88],[16,24]],
["Tobillo","La tibia y la fíbula forman una pinza ósea alrededor del astrágalo. Sus salientes a ambos lados se llaman maléolos.","Permite levantar el antepié y apuntar los dedos hacia abajo. Las articulaciones vecinas ayudan al pie a adaptarse a un suelo irregular.",[0,74,66,8],[16,21,24]],
["Pie","Extremo del miembro inferior. Incluye tarso, metatarso y falanges. El calcáneo forma el talón y el astrágalo articula con la pierna.","Sus arcos reparten la carga y amortiguan el apoyo. Al dar un paso, el talón se eleva y el antepié ayuda a impulsar el cuerpo.",[66,12,0,8],[16,24]],
["Espalda","Cara posterior del tronco. En la parte superior se encuentran las escápulas, las vértebras torácicas y músculos como el trapecio.","Los músculos del dorso mantienen la postura y controlan la inclinación del tronco. Las escápulas se desplazan sobre el tórax al mover los brazos.",[7,26,75,80,29],[0,17,23]],
["Zona lumbar","Parte baja de la espalda entre las últimas costillas y la pelvis. Incluye cinco vértebras lumbares, discos y musculatura profunda.","Soporta carga y permite flexionar y extender el tronco. El conducto vertebral contiene raíces nerviosas que descienden por debajo del extremo de la médula espinal.",[71,7,29,102],[0,74,3]],
["Glúteos","Región posterior de la cadera. Incluye los músculos glúteo mayor, medio y menor.","El mayor ayuda a extender la cadera al subir escaleras. El medio y el menor estabilizan la pelvis mientras el pie contrario se eleva del suelo.",[14,2,72,79],[18,24]],
["Pantorrilla","Región posterior de la pierna. El gastrocnemio y el sóleo forman el tríceps sural y se unen al calcáneo mediante el tendón de Aquiles.","Al contraerse elevan el talón para ponerte de puntillas. Su contracción durante la marcha también favorece el retorno venoso.",[8,74,98,0],[24,33]],
["Nuca","Superficie posterior del cuello, entre la base del cráneo y el comienzo del dorso. Cubre la columna cervical y músculos profundos.","Participa en el sostén y la orientación de la cabeza. La unión entre el cráneo y el atlas permite asentir y la articulación entre atlas y axis facilita la rotación.",[64,20,26,76,29],[0,14,22]]
];
export function crearMapa(ctx){
 const {T,$,cv,camera,orbit,bodyFrame,pinArea,selectAny,layer,btn,action,sourceLink,fit,frameItems,render,browse,wide}=ctx;
 const dorsal=new Set([18,19,20,21,22]);
 let active=-1,tags=[],fields=[],orientation=0,female=false,origin=-1;
 const xyz=v=>[Math.abs(v.x/bodyFrame.value.y),(v.y-bodyFrame.value.x)/bodyFrame.value.y,v.z/bodyFrame.value.y];
 function region(x,y,z){
  const f=female,back=z<-.012;
  if(y>.871)return y<.95&&z>.017?1:0;
  if(y>.819&&x<.053)return back?22:2;
  if(y>.765&&x>.073)return 3;
  if(y>.407&&x>(y>.68?(f?.089:.094):y>.56?(f?.087:.101):(f?.108:.112))){
   if(y>.682)return 5;if(y>.623)return 6;if(y>.54)return 7;if(y>.502)return 8;return 9
  }
  if(y>.668)return back?18:4;
  if(y>.556)return back?19:10;
  if(y>.47){if(back)return 20;return x>.056?12:11}
  if(y>.299)return 13;if(y>.235)return 14;
  if(y>.079)return z<-.023?21:15;
  return y>.044&&z<.01?16:17
 }
 function prepare(skin){
  fields=[];tags=[];active=-1;origin=-1;female=$('sex').value==='female';
  let H=bodyFrame.value.y,lo=bodyFrame.value.x,v=new T.Vector3();
  function register(g,indices){let c=new T.BufferAttribute(new Float32Array(indices.length*3),3);g.setAttribute('color',c);fields.push({c,indices})}
  for(const m of skin.mesh){
   const old=m.geometry,a=old.attributes.position,idx=old.index,g=new T.BufferGeometry(),pos=new Float32Array(a.count*3),w=new Float32Array(a.count);
   // Decode integer buffers before smoothing the matte teaching figure.
   for(let j=0;j<a.count;j++){
    v.fromBufferAttribute(a,j).applyMatrix4(m.matrixWorld);let [x,y,z]=xyz(v);v.toArray(pos,j*3);
    const soft=(cx,cy,dx,dy)=>Math.exp(-(((x-cx)/dx)**2+((y-cy)/dy)**2));
    w[j]=Math.min(.85,.06+.75*soft(0,.49,.04,.044)+.74*soft(.039,.737,.029,.036)+.37*soft(.015,.925,.034,.04));
   }
   if(idx){
    g.setIndex(idx.clone());const sum=new Float32Array(pos.length),degree=new Uint16Array(a.count);
    for(let k=0;k<idx.count;k++)degree[idx.getX(k)]+=2;
    for(let n=0;n<9;n++){
     sum.fill(0);
     for(let k=0;k<idx.count;k+=3){
      const i=idx.getX(k)*3,b=idx.getX(k+1)*3,c=idx.getX(k+2)*3;
      for(let t=0;t<3;t++){sum[i+t]+=pos[b+t]+pos[c+t];sum[b+t]+=pos[i+t]+pos[c+t];sum[c+t]+=pos[i+t]+pos[b+t]}
     }
     for(let j=0;j<a.count;j++)if(degree[j])for(let t=j*3;t<j*3+3;t++)pos[t]+=w[j]*(sum[t]/degree[j]-pos[t]);
    }
   }
   const ids=new Uint8Array(a.count);
   for(let j=0;j<a.count;j++){v.fromArray(pos,j*3);ids[j]=region(...xyz(v))}
   g.setAttribute('position',new T.BufferAttribute(pos,3));g.computeVertexNormals();g.applyMatrix4(m.matrixWorld.clone().invert());g.computeBoundingBox();g.computeBoundingSphere();
   register(g,ids);m.geometry=g;old.dispose()
  }
  for(const side of [-1,1]){
   const eye=ctx.rows.find(r=>r.i===38&&r.key.endsWith(side>0?'_l':'_r'));if(!eye?.mesh.length)continue;
   let box=new T.Box3();for(const m of eye.mesh)box.expandByObject(m,true);
   if(box.isEmpty())continue;const mid=box.getCenter(new T.Vector3());
   if(female)mid.set(side*.01795*H,lo+.93475*H,.03416*H);
   const g=new T.SphereGeometry(.0084*H,26,18).translate(mid.x,mid.y,mid.z).applyMatrix4(ctx.root.matrixWorld.clone().invert());
   register(g,new Uint8Array(g.attributes.position.count).fill(1));
   const o=new T.Mesh(g,skin.mesh[0].material.clone());o.userData.part=skin;skin.mesh.push(o);ctx.root.add(o)
  }
  ctx.root.updateMatrixWorld(true);mark(-1)
 }
 function mark(id){
  active=id;const neutral=new T.Color(id<0?0x9ab8c7:0x86a1b4),focus=new T.Color(0x4fe5ca);
  for(let {c,indices} of fields){
   for(let j=0;j<indices.length;j++){let col=indices[j]===id?focus:neutral;c.setXYZ(j,col.r,col.g,col.b)}
   c.needsUpdate=true
  }
  for(let b of document.querySelectorAll('[data-zone]')){let on=Number(b.dataset.zone)===id;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on))}
 }
 function initTags(){
  const f=female,arms=f?.117:.137,knee=f?.066:.045;
  const layout=[[0,-1,.017,.966,0],[2,1,.012,.847,0,22],[3,-1,.1,.79,0],[4,1,.043,.73,.034,18],[5,-1,.111,.704,-.01],[6,1,arms-.01,.653,-.014],[10,-1,.028,.619,.033,19],[11,1,.024,.535,.022,20],[9,-1,f?.13:.155,.469,.002],[13,1,.051,.385,-.012],[14,-1,knee,.267,-.023],[15,1,knee,.164,-.02,21],[17,-1,f?.079:.05,.025,.018]];
  tags=[];
  for(const [id,dir,x,y,z,other=id] of layout){let b=document.createElement('button');b.className=dir<0?'lhs':'rhs';b.textContent=zones[id][0];b.dataset.zone=id;b.onclick=()=>open(+b.dataset.zone);pinArea.append(b);tags.push({id,other,dir,x,y,z,b,point:new T.Vector3()})}
  orientation=0
 }
 function place(show){
  if(!show){for(const {b} of tags)b.hidden=true;return}
  const w=cv.clientWidth,h=cv.clientHeight,front=camera.position.z>=orbit.target.z?1:-1,scale=bodyFrame.value.y;
  const prev=[-60,-60],compact=h<365||w<375;
  for(let {b,point,id,other,dir,x,y,z} of tags){
   let k=front>0?id:other;
   if(orientation!==front){b.dataset.zone=k;b.textContent=zones[k][0];b.classList.toggle('on',k===active);b.setAttribute('aria-pressed',String(k===active))}
   let v=point.set(dir*x*front*scale,bodyFrame.value.x+y*scale,(k!==id&&front<0?-.044:z)*scale).project(camera);
   const px=(1+v.x)*w/2,py=(1-v.y)*h/2,s=dir<0?0:1;
   let edge=w/2+dir*Math.min(w/2-(w<450?78:95),h*.245);
   if((edge-px)*dir<9)edge=px+dir*9;
   let off=(compact&&[5,6,11].includes(id)&&active!==k)||py<8||py>h-8||py-prev[s]<(compact?27:32)||edge<Math.min(77,w*.208)||edge>w-Math.min(77,w*.208)||v.z>1||v.z< -1;
   b.hidden=off;if(off)continue;prev[s]=py;
   b.style.top=(py+cv.offsetTop)+'px';b.style.left=edge+'px';b.style.setProperty('--len',Math.max(2,(edge-px)*dir-6)+'px')
  }
  orientation=front
 }
 function list(){
  const panel=$('list');panel.replaceChildren();
  for(let [id,[title]] of zones.entries()){
   let b=document.createElement('button');b.textContent=title;b.dataset.zone=id;b.style.setProperty('--c',dorsal.has(id)?'#8fc2de':'#63dec8');b.onclick=()=>open(id);panel.append(b)
  }
  $('count').textContent=zones.length+' REGIONES DEL CUERPO';$('empty').hidden=true
 }
 function open(id){
  if(!ctx.skinOnly())layer('Exterior');
  const [name,what,job,linked,refs]=zones[id];browse(false);if(document.body.classList.contains('wide'))wide(false);
  const posterior=dorsal.has(id),behind=camera.position.z<orbit.target.z;
  if(behind!==posterior&&(posterior||[1,2,4,10,11,15].includes(id)))fit(frameItems(),[0,0,posterior?-1:1]);
  mark(id);render();
  $('tag').textContent='ANATOMÍA DE SUPERFICIE';$('title').textContent=name;$('desc').textContent='';$('meta').textContent='';$('openLab').hidden=true;$('ref').textContent='';
  const details=$('learn');details.innerHTML='<div class="studyBox"><small>¿QUÉ ES?</small><p>'+what+'</p><small>¿PARA QUÉ SIRVE?</small><p>'+job+'</p></div><small>EXPLORA SUS ESTRUCTURAS</small><div id="deepRegions"></div><details><summary>Lecturas de esta región</summary>'+refs.map(sourceLink).join('')+'<a target="_blank" rel="noopener noreferrer" href="https://openstax.org/books/anatomy-and-physiology-2e/pages/1-6-anatomical-terminology">OpenStax · Regiones anatómicas</a></details>';
  for(const idx of linked){let r=ctx.rows.find(v=>v.i===idx);if(r)btn('deepRegions',r.n.split(' · ')[0],()=>{origin=id;selectAny(r)})}
  $('actions').replaceChildren();action('‹ Anterior',()=>open((id+zones.length-1)%zones.length));action('Siguiente ›',()=>open((id+1)%zones.length));action('Ver todo',()=>layer('Exterior'));
  $('msg').textContent=name+' · Exterior 3D';ctx.article.scrollTop=0;
  lecturasExtra(details,name);
  if(innerWidth<=900)ctx.article.scrollIntoView({block:'start',behavior:'instant'})
 }
 function intro(){
  $('tag').textContent='ANATOMÍA DE SUPERFICIE';$('title').textContent='Exterior 3D';$('desc').textContent='Toca una parte del cuerpo o su nombre para saber qué es, para qué sirve y qué estructuras contiene.';
  $('learn').innerHTML='<small>REGIONES DEL CUERPO</small><div id="zoneLinks"></div><p>Gira la figura para explorar la espalda, la nuca y las pantorrillas. Los colores marcan regiones aproximadas.</p>';
  for(let i of [0,2,4,10,11,18,5,9,13,14,15,17])btn('zoneLinks',zones[i][0],()=>open(i));
  action('Ver el interior',()=>layer('Cuerpo 3D'));action('Estudiar la piel',()=>layer('Tegumentario'))
 }
 function returnToRegion(){if(origin!==-1){let id=origin;origin=-1;action('Volver a '+zones[id][0].toLowerCase(),()=>open(id))}}
 function match(term){if(!term)return;let n=zones.findIndex(r=>ctx.norm(r[0])===term);if(n>=0){$('empty').hidden=true;let b=document.createElement('button');b.textContent=zones[n][0]+' · Región';b.style.setProperty('--c','#78ead3');b.onclick=()=>open(n);$('list').prepend(b)}}
 return {prepare,initTags,list,intro,place,open,match,returnToRegion,clear(){if(active!==-1)mark(-1)},pick(point){let zone=region(...xyz(point));return {zone,n:zones[zone][0]}}}
}

// Consultas opcionales. Se comparte únicamente el término anatómico de la ficha.
const cache=new Map();
function lookup(wiki,term){
 const q=term+' anatomía humana';
 const url=wiki?'https://es.wikipedia.org/w/api.php?'+new URLSearchParams({origin:'*',action:'query',list:'search',srsearch:q,srnamespace:0,srlimit:4,srprop:'',format:'json'}):
  'https://api.crossref.org/works?'+new URLSearchParams({'query.bibliographic':q,filter:'type:journal-article',rows:5});
 if(cache.has(url))return cache.get(url);
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),8000);
 const job=fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal}).then(res=>{
  if(!res.ok)throw Error(res.status);
  return res.json()
 }).then(data=>{
  if(wiki)return data.query.search.filter(x=>Number.isSafeInteger(x.pageid)&&x.pageid>0&&typeof x.title==='string').map(x=>[x.title,'https://es.wikipedia.org/?curid='+x.pageid]);
  return data.message.items.filter(x=>typeof x.title?.[0]==='string'&&/^10\.\d{4,9}\/\S+$/i.test(x.DOI)).map(x=>{
   const year=x.issued?.['date-parts']?.[0]?.[0],journal=x['container-title']?.[0];
   return [x.title[0].replace(/<[^>]+>/g,''),'https://doi.org/'+x.DOI.split('/').map(encodeURIComponent).join('/'),[journal,year].filter(Boolean).join(' · ')]
  })
 }).catch(err=>{cache.delete(url);throw err}).finally(()=>clearTimeout(timer));
 cache.set(url,job);
 return job
}
export function lecturasExtra(target,name){
 const term=name.split(' · ')[0].replace(/ (derech[oa]|izquierd[oa])$/i,'').trim();
 if(!term)return;
 const block=document.createElement('section');block.className='moreSources';
 const add=(parent,tag,label)=>{const el=document.createElement(tag);el.textContent=label;parent.append(el);return el};
 const link=(parent,title,url)=>{let el=add(parent,'a',title);el.href=url;el.target='_blank';el.rel='noopener noreferrer';return el};
 add(block,'small','AMPLÍA TU ESTUDIO');
 const choices=add(block,'div',''),results=add(block,'div','');
 results.setAttribute('aria-live','polite');target.append(block);
 const buttons=[];
 for(const wiki of [true,false]){
  const button=add(choices,'button',wiki?'Wikipedia en español':'Artículos · Crossref');
  buttons.push(button);button.type='button';button.setAttribute('aria-pressed','false');
  button.onclick=async()=>{
   buttons.forEach(b=>{b.disabled=true;b.setAttribute('aria-pressed',String(b===button))});
   results.replaceChildren();const state=add(results,'p','Buscando «'+term+'»…');
   try{
    const items=await lookup(wiki,term);
    state.textContent=items.length?'Resultados automáticos para «'+term+'». Comprueba la relevancia de cada lectura.':'Sin coincidencias para «'+term+'».';
    for(const [title,url,info] of items.slice(0,3)){
     const a=link(results,title,url);
     if(info)add(a,'span',info)
    }
   }catch{
    state.textContent='No se pudo consultar el servicio. Puedes abrir la búsqueda o usar las lecturas de la ficha.'
   }finally{
    link(results,'Abrir búsqueda completa ↗',(wiki?'https://es.wikipedia.org/w/index.php?search=':'https://search.crossref.org/?q=')+encodeURIComponent(term+' anatomía humana'));
    buttons.forEach(b=>b.disabled=false)
   }
  }
 }
}
