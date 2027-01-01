import {names,db,organs,systems,slug,norm,classUrl} from './catalogo.js'
import {fichas,lecturas,recorridos} from './estudio.js'
import {catalogViews,library,alias,labs,extras,ta,vocab,termFor} from './clases.js'

import {toursFor} from './rutas.js'

const $=id=>document.getElementById(id)
const el=(tag,txt='',cls='')=>{const e=document.createElement(tag);if(txt)e.textContent=txt;if(cls)e.className=cls;return e}
const button=(name,click,cls)=>{const e=el('button',name,cls);e.onclick=click;return e}
const pressed=(e,on)=>e.setAttribute('aria-pressed',String(on))
const link=(name,url,cls='')=>{
 const a=el('a',name,cls);a.href=url
 if(url.startsWith('https://')){a.target='_blank';a.rel='noopener noreferrer'}
 return a
}
const normalSystems=Object.keys(systems),collections=Object.keys(library)
const allIds=[...new Set(Object.values(systems).flat())]
const inCollection=k=>Object.hasOwn(library,k)
const sysName=k=>inCollection(k)?library[k][0].system:k
const groupName=(s,id)=>inCollection(s)?library[s][id].group:names[id]
const idsFor=s=>inCollection(s)?library[s].map((_,i)=>i):systems[s]
const listFor=(s,id)=>inCollection(s)?[library[s][id]]:catalogViews(id)
const titleOf=(s,id)=>inCollection(s)?'Piezas · '+groupName(s,id):names[id]
const nameToId=Object.fromEntries(allIds.map(i=>[slug(names[i]),i]))
const rowFor=id=>db.find(r=>r.i===id)
const partKey=(v,i)=>v.parts[i]?.bp||String(i+1)
const labNames={limbico:'Circuito límbico',neurona:'Neurona',corazon:'Corazón y ECG',alveolos:'Alvéolos',nefrona:'Nefrona',linfa:'Ganglio linfático',inmune:'Defensas'}
const $sys=$('system'),$organ=$('organ'),$content=$('content'),$search=$('search'),results=$('results')
let tours=[],route=null
let sys,id,topic,views,view,part=-1,tab='parts',model,serial=0,quizStep=0,quizScore=0,quizIndices=[],lastCourse
const isLib=()=>inCollection(sys)
const courseFor=(n,prefer=sys)=>systems[prefer]?.includes(n)?prefer:normalSystems.find(s=>systems[s].includes(n))

for(const [label,keys] of [['Clases por sistema',normalSystems],['934 piezas por región',collections]]){
 const group=el('optgroup');group.label=label
 for(const s of keys)group.append(new Option((inCollection(s)?'Piezas · ':'')+sysName(s),s))
 $sys.append(group)
}
function readLocation(){
 const params=new URLSearchParams(location.search),course=params.get('curso')
 const [organ,key,focus]=location.hash.slice(1).split('/')
 let s=normalSystems.find(x=>slug(x)===course)||'Digestivo'
 if(inCollection(course)){
   s=course
   let n=library[s].findIndex(v=>v.key===organ)
   if(n<0)n=0
   return [s,n,0,library[s][n].parts.findIndex(p=>p.bp===key)]
 }
 const n=Object.hasOwn(nameToId,organ)?nameToId[organ]:systems[s][0]
 s=courseFor(n,s)
 const vv=catalogViews(n),j=Math.max(0,vv.findIndex(v=>v.key===key))
 return [s,n,j,vv[j].parts.findIndex((p,i)=>partKey(vv[j],i)===focus)]
}
function writeLocation(push){
 const hash=isLib()?view.key:slug(names[id])+'/'+view.key
 const step=route?'&guia='+(route.index+1)+'&paso='+(route.pos+1):''
 const url='?curso='+slug(sys)+step+'#'+hash+(part>=0?'/'+partKey(view,part):'')
 if(location.search+location.hash!==url)history[push?'pushState':'replaceState']({},'',url)
}
function options(){
 $sys.value=sys
 const ids=idsFor(sys)
 $organ.replaceChildren();$('organs').replaceChildren()
 $('num').textContent=ids.length
 const label=isLib()?'Regiones':'Órganos y estructuras'
 document.querySelector('.listhead .eyebrow').textContent=label
 document.querySelector('label[for="organ"]').textContent=isLib()?'Región':'Estructura'
 ids.forEach((n,i)=>{
   const name=groupName(sys,n)
   $organ.add(new Option(name,String(n)))
   const b=button(name,()=>go(sys,n))
   b.prepend(el('em',String(i+1).padStart(2,'0')));pressed(b,id===n)
   $('organs').append(b)
 })
 $organ.value=String(id)
 const current=$('organs').children[ids.indexOf(id)]
 if(current&&current.offsetHeight){
   const panel=$('organs')
   if(current.offsetTop<panel.scrollTop||current.offsetTop+current.offsetHeight>panel.scrollTop+panel.clientHeight)
     panel.scrollTop=current.offsetTop-panel.clientHeight*.33
 }
 const labelLib=isLib()?'Volver a las clases':'Explorar 934 piezas'
 $('library').querySelector('span').textContent=labelLib
 $('library').setAttribute('aria-label',labelLib)
 $('library').title=labelLib
}
function labLink(){
 const row=rowFor(id),sex=row?.sex||'male'
 const target=isLib()?'Cuerpo 3D':sys
 const piece=isLib()?'':'&pieza='+encodeURIComponent([47,93].includes(id)?id:(row?.key||id))
 return './atlas.html?modelo='+sex+'&sistema='+encodeURIComponent(target)+piece
}
function go(s,n=idsFor(s)[0],k=0,sel=-1,push=true){
 const moved=sys!==s||id!==n
 sys=s;id=n;views=listFor(sys,id);topic=k;view=views[k];part=sel
 route=null;tours=isLib()?[]:toursFor(id,views)
 $('tour').hidden=true;$('notes').hidden=false
 if(!isLib())lastCourse=[s,n,k,sel]
 closeSearch();$search.value=''
 if(moved)options()
 document.title=groupName(sys,id)+' · Anatomía 3D'
 $('title').textContent=groupName(sys,id)
 $('crumb').textContent=(isLib()?'Colección':'Sistema')+'  /  '+sysName(sys)
 $('context').href=labLink()
 const bar=$('views');bar.replaceChildren()
 if(isLib()){
   const b=button('‹ Clases',backToClass);bar.append(b,el('span',view.parts.length+' piezas · '+sysName(s),'item-note'))
 }else{
   views.forEach((v,j)=>{
     const b=button(v.title,()=>go(sys,id,j))
     pressed(b,j===k);bar.append(b)
   })
   const current=bar.children[k]
   bar.scrollLeft=Math.max(0,current.offsetLeft+(current.offsetWidth-bar.clientWidth)/2)
 }
 writeLocation(push)
 $('model').setAttribute('aria-label',groupName(sys,id)+' en 3D. Usa las flechas para girar y más o menos para el zoom.')
 $('hint').textContent='Arrastra para girar · Toca una pieza para estudiarla'
 details();entries();display('parts');loadView()
 if(innerWidth<=760&&scrollY>$('viewer').offsetTop)$('viewer').scrollIntoView({block:'start'})
}
function loadView(){
 const seq=++serial
 if(!model)return
 $('retry').hidden=true
 model.show(view,part).then(()=>{
   if(seq!==serial)return
   if(tab==='quiz')startQuiz()
   else if(part>=0&&!model.available().includes(part))$('hint').textContent='Esta parte se describe en la guía. No hay una malla visible.'
 })
}
function backToClass(){go(...(lastCourse||['Digestivo',45]))}
function browse(){
 if(isLib()){backToClass();return}
 const map={'Óseo':'esq',Muscular:'mus',Nervioso:'ner',Sentidos:'ner',Respiratorio:'res',Cardiovascular:'car',Digestivo:'dig',Urinario:'uri',Reproductor:'rep',Endocrino:'end',Tegumentario:'teg',Articulaciones:'esq','Linfático e inmunitario':'lin'}
 const s=map[sys]||'ner'
 const n=library[s].findIndex(v=>v.parts.some(p=>norm(p.name).startsWith(norm(names[id]))))
 go(s,Math.max(0,n))
}
function choose(i){
 if(!view||i>=view.parts.length)return
 part=i
 if(!isLib())lastCourse=[sys,id,topic,part]
 writeLocation(false)
 if(tab!=='parts')display('parts')
 model?.select(i)
 explain()
 $content.scrollTop=0
 if(i>=0&&model&&!model.available().includes(i)&&$('stage').getAttribute('aria-busy')==='false')
   $('hint').textContent='Consulta la guía de esta pieza. La geometría no está disponible.'
 else $('hint').textContent=i<0?'Arrastra para girar · Toca una pieza para estudiarla':'Pulsa Aislar para ver la pieza por separado'
 if(innerWidth<=760&&!document.body.classList.contains('wide')){
   const box=$('viewer').getBoundingClientRect()
   if(box.top<0||box.bottom>innerHeight*.72)$('viewer').scrollIntoView({block:'start'})
 }
}
function entries(){
 const list=$('partlist');list.replaceChildren()
 $('partTitle').textContent='Partes · '+view.parts.length
 view.parts.forEach((p,i)=>{
   const b=button('',()=>choose(i),'choice');b.append(el('small',String(i+1),'ordinal'),el('span',p.name))
   b.style.setProperty('--ink',p.color);list.append(b)
 })
 explain()
}
function explain(){
 const target=$('explain'),p=view.parts[part]
 target.replaceChildren()
 target.toggleAttribute('data-pick',!!p)
 $('all').hidden=!p
 for(const [j,b] of Array.from($('partlist').children).entries())pressed(b,part===j)
 if(p){
   target.style.setProperty('--ink',p.color)
   target.append(el('small','PIEZA '+(part+1)+' DE '+view.parts.length,'eyebrow'),el('h2',p.name))
   const term=termFor(id,view,p.name)
   if(term)target.append(el('span',term[1]+' · TA2 '+term[0],'item-note'))
   if(p.bp)target.append(el('span',p.en+' · '+p.bp,'item-note'))
   target.append(el('p',p.location))
   if(p.role)target.append(el('h3',p.bp?'Datos de la pieza':'Función y relaciones'),el('p',p.role))
   if(id===32&&topic===0&&part===4&&!isLib())target.append(button('Ver giros de la ínsula →',()=>go(sys,id,views.findIndex(v=>v.key==='insula')),'route'))
 }else{
   target.style.removeProperty('--ink')
   target.append(el('h2',isLib()?'Guía de la región':view.title),el('p',view.guide))
   if(!isLib())target.append(button('Empezar clase guiada →',()=>display('lesson'),'begin'))
   if(vocab[view.title])target.append(el('span',vocab[view.title][1]+' · TA2 '+vocab[view.title][0],'item-note'))
 }
 const next=$('continue')
 if(p&&part+1<view.parts.length){
   next.textContent='Siguiente pieza →';next.onclick=()=>choose(part+1)
 }else if(topic+1<views.length){
   next.textContent='Siguiente · '+views[topic+1].title+' →';next.onclick=()=>go(sys,id,topic+1)
 }else{
   next.textContent='Repasar esta vista →';next.onclick=()=>display('quiz')
 }
}
function details(){
 const lesson=$('notes'),links=$('readMore'),refs=$('refs').querySelector('div')
 lesson.replaceChildren();links.replaceChildren();refs.replaceChildren();$('refs').open=false
 if(!isLib()){
   const [term,parts,role,sources]=fichas[id]
   lesson.append(el('small','CLASE · '+sys.toUpperCase(),'eyebrow'),el('h2',names[id]),el('span',ta[id]?ta[id][1]+' · TA2 '+ta[id][0]:term,'item-note'))
   lesson.append(el('h3','Clase paso a paso'))
   tours.forEach(({title,stops},j)=>{
     const b=button('',()=>walk(j,0,true),'tour-start')
     b.append(el('span',title),el('small',stops.length+' pasos →'))
     lesson.append(b)
   })
   const row=rowFor(id)
   if(row?.d)lesson.append(el('h3','Ubicación y relaciones'),el('p',row.d))
   lesson.append(el('h3','Organización'),el('p',parts),el('h3','Función'),el('p',role))
   const detail=organs[id]||[]
   if(detail.length){
     lesson.append(el('h3','Componentes internos'))
     for(const [n,d] of detail){
       const det=el('details');det.append(el('summary',n),el('p',d));lesson.append(det)
     }
   }
   if(views.length>1){
     lesson.append(el('h3','Recorrido en 3D'))
     views.forEach((v,i)=>lesson.append(button((i+1)+'. '+v.title+' →',()=>go(sys,id,i),'route')))
   }
   const route=recorridos[sys]
   if(route){
     lesson.append(el('h3','Relación con el sistema'),el('p',route[1]))
     const det=el('details');det.append(el('summary',route[2]),el('p',route[3]));lesson.append(det)
   }
   for(const key of labs[id]||[])links.append(link('Laboratorio · '+labNames[key]+' ↗','./laboratorio.html#'+key,'route'))
   for(const [title,url] of extras[id]||[])refs.append(link('NCBI · '+title+' ↗',url))
   for(const idx of sources){const [title,author,url]=lecturas[idx];refs.append(link(author+' · '+title+' ↗',url))}
 }else{
   lesson.append(el('small','COLECCIÓN · '+sysName(sys),'eyebrow'),el('h2',view.group),el('p',view.guide))
   view.parts.forEach((p,i)=>{const item=el('details');item.append(el('summary',p.name),el('p',p.location),button('Señalar en el modelo',()=>choose(i),'route'));lesson.append(item)})
 }
 const info=view.ids?'BodyParts3D © DBCLS. Adaptación de Alexis Parrón, CC BY-SA 4.0. Modelo masculino.':!view.source?'Esquema educativo ampliado, sin escala real.':view.body?'Open Anatomy 3D · BodyParts3D.':view.source.includes('allen')?'Allen Institute y HuBMAP. Modelo de hemisferio reflejado.':'Human Reference Atlas · HuBMAP. Geometría de referencia, CC BY 4.0.'
 refs.append(el('p',info+' Colores de estudio. Sin uso diagnóstico.'),link('Créditos y licencias ↗','https://github.com/amadorjara-alt/ANATOMIA-HUMANA-EN-3D/blob/main/FUENTES.md'))
}
// Una guía se puede compartir en cualquier paso y conserva el color de la pieza.
function walk(index,pos,push=false){
 const tour=tours[index],stop=tour?.stops[pos]
 if(!stop)return
 const {j,i,prompt}=stop
 const changed=topic!==j
 if(changed)go(sys,id,j,i,push)
 else {
   part=i
   if(!isLib())lastCourse=[sys,id,topic,part]
   explain()
 }
 route={index,pos};writeLocation(push&&!changed)
 display('lesson',true)
 $('notes').hidden=true
 const panel=$('tour'),p=view.parts[i]
 panel.hidden=false;panel.replaceChildren()
 const nav=el('div','','tour-nav')
 const prev=button('‹ Atrás',()=>walk(index,pos-1))
 prev.disabled=pos===0
 const last=pos+1===tour.stops.length
 const next=button(last?'Repasar esta vista':'Siguiente →',()=>last?display('quiz'):walk(index,pos+1),'primary')
 nav.append(prev,next)
 const header=el('div','','parthead')
 header.append(el('small','PASO '+(pos+1)+' DE '+tour.stops.length,'eyebrow'),button('Salir',()=>display('lesson'),'begin'))
 const progress=el('progress')
 progress.max=tour.stops.length;progress.value=pos+1;progress.setAttribute('aria-label','Avance de la guía')
 const result=el('div','','tour-card')
 result.style.setProperty('--ink',p.color)
 result.append(el('h2',p.name),el('p',p.location))
 if(p.role)result.append(el('p',p.role))
 panel.append(header,progress,el('h3',tour.title),el('p',prompt),nav,result)
 $('hint').textContent='Paso '+(pos+1)+' · '+p.name
 if(innerWidth<=760)$('viewer').scrollIntoView({block:'start'})
 $content.scrollTop=0
 next.focus({preventScroll:true})
}
function openLocation(){
 const params=new URLSearchParams(location.search)
 const index=Number(params.get('guia'))-1,pos=Number(params.get('paso')||1)-1
 go(...readLocation(),false)
 if(Number.isInteger(index)&&Number.isInteger(pos)&&tours[index]?.stops[pos])walk(index,pos)
}
function display(which,inTour=false){
 if(route&&!inTour){
   route=null;writeLocation(false)
   $('tour').hidden=true;$('notes').hidden=false
   $('hint').textContent='Arrastra para girar · Toca una pieza para estudiarla'
 }
 tab=which
 for(const b of document.querySelectorAll('[data-tab]')){
   pressed(b,b.dataset.tab===which);$(b.dataset.tab).hidden=b.dataset.tab!==which
 }
 $('readMore').hidden=$('refs').hidden=tab==='quiz'
 $content.scrollTop=0
 if(which==='quiz')startQuiz()
 else model?.select(part)
}
function shuffle(a){
 for(let j=a.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[a[j],a[k]]=[a[k],a[j]]}
 return a
}
function startQuiz(){
 const usable=model?.available()||[]
 quizScore=quizStep=0
 quizIndices=shuffle(usable.length>1?usable:view.parts.map((_,i)=>i)).slice(0,5)
 question(usable.length>1)
}
function question(visual){
 const root=$('quiz');root.replaceChildren()
 if(quizStep>=quizIndices.length){
   model?.select(-1)
   root.append(el('h2','Resultado · '+quizScore+' de '+quizStep),el('p','Vuelve a practicar o elige otra vista del órgano.'),button('Intentar de nuevo',startQuiz,'primary'),button('Volver a explorar',()=>display('parts'),'route'));return
 }
 const correct=quizIndices[quizStep],p=view.parts[correct]
 model?.select(visual?correct:-1,true)
 root.append(el('small','PREGUNTA '+(quizStep+1)+' DE '+quizIndices.length,'eyebrow'),el('h2',visual?'¿Qué estructura está resaltada?':'Identifica la estructura'))
 if(!visual)root.append(el('p',p.location))
 if(view.parts.length===1){
   root.append(button('Comprobar respuesta',()=>{root.append(el('h3',p.name),el('p',p.role||p.location),button('Volver a explorar',()=>display('parts'),'route'));root.querySelector('button').disabled=true},'primary'))
   return
 }
 const options=shuffle([correct,...shuffle(view.parts.map((_,i)=>i).filter(i=>i!==correct)).slice(0,3)])
 for(const i of options){
   const b=button(view.parts[i].name,()=>{
     for(const opt of root.querySelectorAll('.answer'))opt.disabled=true
     root.querySelectorAll('.answer')[options.indexOf(correct)].dataset.ok='true'
     const ok=i===correct
     if(ok)quizScore++;else b.dataset.ok='false'
     model?.select(correct)
     root.append(el('h3',(ok?'Correcto · ':'Respuesta correcta · ')+p.name),el('p',p.role||p.location),
       button(quizStep+1===quizIndices.length?'Ver resultado':'Siguiente pregunta →',()=>{quizStep++;question(visual);$content.scrollTop=0},'primary'))
   },'answer')
   root.append(b)
 }
}

// Buscar nombres antes que menciones en el texto. Los resultados guardan la vista y la pieza.
const searchIndex=[]
function register(title,subtitle,words,target,weight=0){
 searchIndex.push({title,subtitle,name:norm(title),words:norm([title,subtitle,words].join(' ')),target,weight})
}
for(const s of normalSystems)register(s,'Sistema · '+systems[s].length+' temas','sistema '+s,[s,systems[s][0],0,-1],1)
for(const n of allIds){
 const group=courseFor(n)
 register(names[n],group,[fichas[n][0],alias[n]||'',ta[n]?.join(' ')||''].join(' '),[group,n,0,-1])
 catalogViews(n).forEach((v,j)=>{
   register(v.title,names[n],vocab[v.title]?.join(' ')||'',[group,n,j,-1],2)
   v.parts.forEach((p,i)=>{
     const words=[termFor(n,v,p.name)?.join(' '),p.location,p.role,p.en,p.bp,(n===45&&p.name.includes('Glisson'))?'gibson cápsula de gibson':''].join(' ')
     register(p.name,names[n]+' · '+v.title,words,[group,n,j,i],3)
   })
 })
}
for(const k of collections)library[k].forEach((v,n)=>v.parts.forEach((p,i)=>register(p.name,'Piezas · '+v.group,p.bp+' '+p.en,[k,n,0,i],6)))
function matches(input){
 const raw=norm(input.trim()).replace(/\bgibson\b/g,'glisson').replace(/^ta2\s*[-·:]?\s*(?=\d+$)/,'')
 const q=({'islotes':'islote de langerhans','islotes de langerhans':'islote de langerhans','lobulillos hepaticos':'lobulillo','lobulillo hepatico':'lobulillo','conducto de wirsung':'wirsung','celulas de kupffer':'kupffer','celula de ito':'ito','hemisferios cerebrales':'cerebro','lobulos cerebrales':'lobulos','celula beta':'insulina','celula alfa':'glucagon','valvula mitral':'mitral','valvula tricuspide':'tricuspide','tejido hepatico':'hepatocitos'})[raw]||raw
 const words=String(q).split(/\s+/)
 if(typeof q!=='string'||!q)return []
 const found=[]
 for(const row of searchIndex){
   if(!words.every(word=>row.words.includes(word)))continue
   const relatedName=row.target[1]===49&&q==='wirsung'||row.target[1]===32&&q==='lobulos'
   const score=(row.name===q?0:row.name.startsWith(q)?10:row.name.includes(q)?20:row.words.includes(q)?30:40)+row.weight-(relatedName?4:0)
   found.push({...row,score})
 }
 return found.sort((a,b)=>a.score-b.score).slice(0,22)
}
function closeSearch(){
 results.hidden=true;results.replaceChildren();$search.setAttribute('aria-expanded','false')
}
function search(){
 closeSearch()
 if(!$search.value.trim())return
 const items=matches($search.value)
 if(!items.length)results.append(el('p','Sin coincidencias. Prueba «ínsula», «insulina» o «Kupffer».'))
 for(const row of items){
   const b=button(row.title,()=>{
     const [s,n,j,i]=row.target
     $search.blur();go(inCollection(s)?s:courseFor(n,sys===s||row.weight===1?s:sys),n,j,i)
   })
   b.append(el('small',row.subtitle));results.append(b)
 }
 results.hidden=false;$search.setAttribute('aria-expanded','true')
}
$search.oninput=search;$search.onfocus=search
$('searchbar').onkeydown=e=>{
 if(e.key==='Escape'){closeSearch();$search.focus();closeSearch();e.stopPropagation()}
 if(e.key==='Enter'&&e.target===$search){e.preventDefault();results.querySelector('button')?.click()}
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){
   e.preventDefault()
   const a=[$search,...results.querySelectorAll('button')],dir=e.key==='ArrowDown'?1:-1
   a[(a.indexOf(e.target)+dir+a.length)%a.length].focus()
 }
}
document.addEventListener('pointerdown',e=>{if(!$('searchbar').contains(e.target))closeSearch()})
document.addEventListener('focusin',e=>{if(!$('searchbar').contains(e.target))closeSearch()})
$sys.onchange=()=>go($sys.value)
$organ.onchange=()=>go(sys,idsFor(sys)[$organ.selectedIndex])
$('library').onclick=browse
$('help').onclick=()=>$('guide').showModal()
$('openLibrary').onclick=()=>{$('guide').close();if(!isLib())browse()}
$('retry').onclick=loadView
$('all').onclick=()=>choose(-1)
for(const b of document.querySelectorAll('[data-tab]'))b.onclick=()=>display(b.dataset.tab)
function widen(on){
 document.body.classList.toggle('wide',on);pressed($('expand'),on)
 $('expand').setAttribute('aria-label',on?'Reducir modelo':'Ampliar modelo')
}
$('expand').onclick=()=>widen(!document.body.classList.contains('wide'))
document.addEventListener('keydown',e=>{
 if($('guide').open)return
 if(e.key==='Escape'){
   if(document.body.classList.contains('wide'))widen(false)
   else if(tab!=='parts')display('parts')
   else if(part>=0)choose(-1)
 }
 if(e.key==='/'&&e.target!==$search){e.preventDefault();widen(false);$search.focus();$search.select()}
})
window.addEventListener('popstate',openLocation)
openLocation()
import('./visor.js').then(({viewer})=>{
 model=viewer(choose);loadView()
}).catch(err=>{
 $('stage').setAttribute('aria-busy','false')
 $('status').textContent='Vista de lectura'
 $('failure').textContent='Necesitas WebGL 2 para girar el modelo. Puedes seguir estudiando con las fichas.'
 $('failure').hidden=false
 for(const c of document.querySelectorAll('.controls button, .controls input'))c.disabled=true
 $('hint').textContent='Selecciona una pieza en la guía'
 console.warn(err)
})
