// Ejecutar desde la raíz del proyecto con Node 22 o superior y playwright instalado.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import path from 'node:path'
import {once} from 'node:events'
import {toursFor} from '../rutas.js'
import {catalogViews,library} from '../clases.js'
import {systems,names,slug} from '../catalogo.js'

const types={'.js':'application/javascript','.html':'text/html','.css':'text/css','.glb':'model/gltf-binary'}
const root=process.cwd()
const server=createServer(async (req,res)=>{
 const pathname=new URL(req.url,'http://localhost').pathname
 const file=path.resolve(root,'.'+(pathname==='/'?'/index.html':pathname)),type=types[path.extname(file)]
 try{
   if(!file.startsWith(root+path.sep)||!type)throw Error()
   const data=await readFile(file)
   res.writeHead(200,{'Content-Type':type});res.end(data)
 }catch{res.writeHead(404);res.end()}
})
server.listen(0,'127.0.0.1')
await once(server,'listening')
const url='http://127.0.0.1:'+server.address().port+'/'
const errors=[]
let browser
try{
 browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN||undefined,args:['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']})
 const remote=process.env.ONLINE==='1'
 const page=await browser.newPage({viewport:{width:1400,height:880}})
 page.on('pageerror',err=>{errors.push(err.message);console.error(err.message)})
 page.on('console',msg=>{if(msg.type()==='error'&&!msg.text().includes('Failed to load resource'))errors.push(msg.text())})
 const allowed=['https://cdn.humanatlas.io/hra-releases/','https://cdn.jsdelivr.net/npm/open-anatomy-3d@0.1.0/models/','https://raw.githubusercontent.com/MervinR07/open-anatomy-3d/','https://raw.githubusercontent.com/hubmapconsortium/ccf-releases/','https://cdn.jsdelivr.net/gh/hubmapconsortium/ccf-releases@main/']
 let online=false
 await page.route('**/*',route=>{
   const req=route.request().url()
   return (req.startsWith(url)||online&&allowed.some(s=>req.startsWith(s)))?route.continue():route.abort()
 })
 page.on('response',r=>{if(online&&r.url().endsWith('.glb'))console.log(r.status(),r.url())})
 async function capture(name,selector){
   if(!process.env.SNAPSHOTS)return
   const jpg=await (selector?page.locator(selector):page).screenshot({type:'jpeg',quality:69})
   const text=jpg.toString('base64')
   for(let j=0;j<text.length;j+=5000)console.log('IMG_'+name+' '+text.slice(j,j+5000))
 }
 const ready=async()=>{
   await page.locator('#stage[aria-busy=false]').waitFor({timeout:online?60000:16000})
   await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))
   assert.equal(await page.locator('#failure').isVisible(),false,await page.locator('#title').textContent())
   assert.equal(await page.locator('#partlist button').count(),await page.locator('#pins .pin').count())
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,'desborde horizontal')
 }
 await page.goto(url);await ready();await capture('inicio')
 assert.equal(await page.locator('#title').textContent(),'Hígado')
 const search=async(term,title)=>{
   await page.fill('#search',term);await page.press('#search','Enter');await ready()
   assert.match(await page.locator('#explain').innerText(),title)
 }
 await page.click('#model')
 assert.equal(await page.locator('#partlist button[aria-pressed=true]').count(),1)
 await page.click('#all')
 const rect=await page.locator('#model').boundingBox()
 await page.mouse.move(rect.x+rect.width/2,rect.y+rect.height/2)
 await page.mouse.down()
 await page.mouse.move(rect.x+rect.width*.65,rect.y+rect.height*.61,{steps:5})
 await page.mouse.up()
 assert.equal(await page.locator('#partlist button[aria-pressed=true]').count(),0)
 await page.click('#home')
 await page.click('#expand')
 assert.equal(await page.locator('#expand').getAttribute('aria-pressed'),'true')
 await page.keyboard.press('Escape')
 await page.locator('#pins .pin:visible').first().click()
 assert.equal(await page.locator('#partlist button[aria-pressed=true]').count(),1)
 await page.click('#all')
 await page.locator('#model').press('ArrowRight')
 await page.locator('#model').press('+')
 await page.click('#home')
 await page.click('#tags');assert.equal(await page.locator('.pin:visible').count(),0)
 await page.click('#tags')
 await search('glisson',/Glisson/)
 await page.click('#isolate');assert.equal(await page.locator('#isolate').getAttribute('aria-pressed'),'true')
 await page.click('#home')
 await search('TA2 5502',/Reil/)
 await search('Caput pancreatis',/Cabeza/)
 await search('insulina',/Insulina/)
 await search('reil',/Reil/)
 await capture('reil')
 await page.getByRole('button',{name:'Ver giros de la ínsula →',exact:true}).click()
 await ready()
 await page.locator('[data-tab="quiz"]').click()
 assert.equal(await page.locator('.pin:visible').count(),0)
 await page.locator('.answer').first().click()
 assert.equal(await page.locator('.answer[data-ok=true]').count(),1)
 await page.locator('[data-tab="parts"]').click()
 console.log('Búsqueda, selección, aislamiento y repaso verificados')
 let total=0,steps=0
 for(const n of new Set(Object.values(systems).flat())){
   const topics=catalogViews(n),guides=toursFor(n,topics)
   assert(guides.length>0,names[n])
   for(const guide of guides){
     total++
     for(const {j,i,prompt} of guide.stops){
       assert(topics[j]?.parts[i]&&prompt,names[n]+' · '+guide.title)
       steps++
     }
   }
 }
 console.log('Guías y pasos enlazados',total,steps)
 await page.goto(url+'#higado/superficie')
 await ready()
 await page.click('[data-tab="lesson"]')
 await page.locator('.tour-start').first().click()
 await ready()
 assert.match(await page.locator('.tour-card h2').textContent(),/Glisson/)
 await capture('pasos')
 for(let i=0;i<3;i++){await page.click('.tour-nav .primary');await ready()}
 assert.match(await page.locator('.tour-card h2').textContent(),/vena porta/)
 await page.reload();await ready()
 assert.match(await page.locator('.tour-card h2').textContent(),/vena porta/)
 await page.click('.tour-nav button:first-child');await ready()
 assert.match(await page.locator('.tour-card h2').textContent(),/Caudado/)
 await page.click('#tour .begin')
 assert(await page.locator('#notes').isVisible())
 console.log('Recorrido por tres escalas, enlace directo y regreso verificados')
 await page.emulateMedia({reducedMotion:'reduce'})
 for(const [name,hash] of Object.entries({lobulillo:'higado/lobulillo',bilis:'higado/lobulillo',hormonas:'pancreas/islote',acinos:'pancreas/acinos',axones:'cerebro/neurona',filtrado:'rinon/nefrona'})){
   await page.goto(url+'?demo='+name+'#'+hash);await ready()
   const action=page.locator('#flow button').nth(name==='bilis'?1:0)
   await action.click()
   assert.equal(await action.getAttribute('aria-pressed'),'true')
   const anim=page.locator('#flow button').last()
   assert.equal(await anim.textContent(),'Animar')
   if(['lobulillo','bilis','filtrado'].includes(name))await capture(name,'.canvas-area')
   await anim.click();await page.waitForTimeout(300)
   assert.equal(await anim.textContent(),'Pausar')
   await anim.click();await action.click()
   assert.equal(await action.getAttribute('aria-pressed'),'false')
 }
 await page.emulateMedia({reducedMotion:'no-preference'})
 console.log('Flujos, pausa y movimiento reducido verificados')
 if(process.env.SNAPSHOTS)for(const [name,hash] of Object.entries({braquial:'plexo-braquial',lumbar:'plexo-lumbosacro',espinal:'nervios-espinales',limbico:'cerebro/limbico',cerebro:'cerebro/giros',pancreas:'pancreas/regiones',pulmon:'pulmones',segmentos:'higado/segmentos',corazon:'corazon'})){
   await page.goto(url+'?ver='+name+'#'+hash);await ready()
   await capture(name,'.canvas-area')
 }
 const textPage=await browser.newPage()
 await textPage.addInitScript(()=>{
   const get=HTMLCanvasElement.prototype.getContext
   HTMLCanvasElement.prototype.getContext=function(k,...args){
     return k.startsWith('webgl')?null:get.call(this,k,...args)
   }
 })
 await textPage.goto(url+'#pancreas/islote')
 await textPage.locator('#failure:visible').waitFor()
 await textPage.locator('#partlist button').first().click()
 assert.match(await textPage.locator('#explain').innerText(),/insulina/i)
 await textPage.click('[data-tab="quiz"]')
 assert(await textPage.locator('.answer').first().isVisible())
 await textPage.close()
 console.log('Consulta de fichas y repaso sin WebGL verificados')
 for(const width of [320,375,412,768,1024,1440]){
   await page.setViewportSize({width,height:840})
   for(const item of ['higado','pancreas/islote','cerebro/lobulos']){
     await page.goto(url+'?prueba='+width+'-'+item.split('/')[0]+'#'+item)
     await page.waitForFunction(name=>document.querySelector('h1').textContent.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()===name,item.split('/')[0])
     await ready()
     if(width===375||width===1440&&item.includes('cerebro'))await capture(item.split('/')[0]+width)
     const info=await page.evaluate(()=>{
       const stage=document.querySelector('#stage').getBoundingClientRect()
       const boxes=[...document.querySelectorAll('.pin:not([hidden])')].map(p=>p.getBoundingClientRect())
       return {stage:[stage.width,stage.height],tags:boxes.length,collisions:boxes.some((r,i)=>boxes.slice(i+1).some(b=>!(r.right<=b.left||r.left>=b.right||r.bottom<=b.top||r.top>=b.bottom)))}
     })
     console.log(width,item,info)
     assert(info.stage[0]>235&&info.stage[1]>135)
     assert(!info.collisions)
     assert(info.tags>=4,'Faltan señaladores en '+item)
   }
 }
 if(process.env.FULL_AUDIT==='1'){
   await page.setViewportSize({width:1366,height:850})
   const done=new Set()
   for(const [s,ids] of Object.entries(systems))for(const id of ids){
     if(done.has(id))continue
     done.add(id)
     for(const v of catalogViews(id)){
       if(v.body||v.source==='Eye_L')continue
       await page.goto(url+'?curso='+slug(s)+'#'+slug(names[id])+'/'+v.key)
       await ready()
       assert.equal(await page.locator('#views [aria-pressed=true]').textContent(),v.title)
       assert.equal(await page.locator('#pins button').count(),v.parts.length)
       await page.locator('#partlist button:first-child').click()
       assert(await page.locator('#isolate').isEnabled())
     }
     console.log('Tema revisado',names[id])
   }
   for(const [k,arr] of Object.entries(library)){
     await page.goto(url+'?curso='+k+'#'+arr[0].key)
     for(let i=0;i<arr.length;i++){
       await page.evaluate(x=>{const select=document.querySelector('#organ');select.value=String(x);select.dispatchEvent(new Event('change'))},i)
       await ready()
     }
     console.log('Colección revisada',k)
   }
 }
 if(process.env.DEEP_AUDIT==='1'){
   await page.setViewportSize({width:390,height:844})
   let visited=0,reviewed=0
   const done=new Set()
   for(const [s,ids] of Object.entries(systems))for(const n of ids){
     if(done.has(n))continue
     done.add(n)
     const topics=catalogViews(n),guides=toursFor(n,topics)
     for(const [index,guide] of guides.entries()){
       let pos=0
       for(const {j,i} of guide.stops){
         const v=topics[j]
         if(pos===0)await page.goto(url+'?curso='+slug(s)+'&guia='+(index+1)+'&paso=1#'+slug(names[n])+'/'+v.key)
         else await page.locator('.tour-nav .primary').click()
         pos++
         const name=v.parts[i].name
         await page.waitForFunction(name=>document.querySelector('.tour-card h2')?.textContent===name,name,{timeout:5000})
         if(!v.body&&v.source!=='Eye_L'){
           await ready()
           assert(await page.locator('#isolate').isEnabled(),names[n]+' · '+name)
           assert.equal(await page.locator('[aria-pressed=true].choice span').textContent(),name)
           assert.equal(await page.locator('.pin:visible').count(),1,names[n]+' · '+name+' sin señalador')
         }
         assert.equal(await page.locator('#tour progress').getAttribute('value'),String(pos))
         visited++
       }
       reviewed++
     }
     console.log('Guías en teléfono',names[n],reviewed,visited)
   }
   assert.equal(reviewed,total)
   assert.equal(visited,steps)
 }
 if(remote){
   online=true
   await page.setViewportSize({width:1280,height:850})
   await page.goto(url+'?online=1#cerebro/insula')
   await ready()
   console.log('Ínsula',await page.locator('#status').innerText())
   await capture('allen')
   assert.match(await page.locator('#status').innerText(),/Allen/)
   const visited=new Set()
   for(const n of Object.values(systems).flat()){
     if(visited.has(n))continue
     visited.add(n)
     for(const v of catalogViews(n)){
       if(!v.body&&v.source!=='Eye_L')continue
       await page.goto(url+'?curso='+slug(Object.keys(systems).find(s=>systems[s].includes(n)))+'#'+slug(names[n])+'/'+v.key)
       await page.waitForFunction(name=>document.querySelector('h1')?.textContent===name,names[n])
       await page.locator('#stage[aria-busy=false]').waitFor({timeout:60000})
       console.log(names[n],await page.locator('#status').innerText(),await page.locator('.pin').count())
       try{await ready()}catch(e){errors.push('Vista externa de '+names[n]+', '+e.message)}
     }
   }
   for(const [sex,system,key,re] of [['male','Digestivo','liver',/Hígado/],['female','Reproductor','ovary_l',/Ovario/]]){
     await page.goto(url+'?modelo='+sex+'&sistema='+system+'&pieza='+key)
     await page.waitForURL('**/atlas.html?*')
     await page.locator('#clase:visible, #msg.warn').first().waitFor({timeout:60000}).catch(()=>{})
     console.log('Atlas',sex,await page.locator('#title').textContent(),await page.locator('#msg').textContent(),await page.locator('#clase').getAttribute('href'))
     if(!re.test(await page.locator('#title').textContent()))errors.push('Selección del atlas '+key)
   }
   for(const key of ['corazon','nefrona','alveolos','limbico','neurona','linfa','inmune']){
     await page.goto(url+'laboratorio.html#'+key)
     await page.waitForFunction(()=>document.querySelector('#part')?.textContent)
     await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))
     console.log('Laboratorio',key,await page.locator('#heading').innerText(),await page.locator('#part').innerText())
     let before=await page.locator('#part').innerText()
     await page.click('#next')
     assert.notEqual(await page.locator('#part').innerText(),before)
   }
 }
 assert.deepEqual(errors,[])
 console.log('Pruebas completadas')
}finally{await browser?.close();server.close()}
