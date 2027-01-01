// Ejecutar desde la raíz del proyecto con Node 22 o superior y playwright instalado.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import path from 'node:path'
import {once} from 'node:events'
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
 const page=await browser.newPage({viewport:{width:1400,height:880}})
 page.on('pageerror',err=>{errors.push(err.message);console.error(err.message)})
 page.on('console',msg=>{if(msg.type()==='error'&&!msg.text().includes('Failed to load resource'))errors.push(msg.text())})
 await page.route('**/*',route=>route.request().url().startsWith(url)?route.continue():route.abort())
 async function capture(name){
   if(!process.env.SNAPSHOTS)return
   const jpg=await page.screenshot({type:'jpeg',quality:69})
   const text=jpg.toString('base64')
   for(let j=0;j<text.length;j+=5000)console.log('IMG_'+name+' '+text.slice(j,j+5000))
 }
 const ready=async()=>{
   await page.locator('#stage[aria-busy=false]').waitFor({timeout:16000})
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
 assert.deepEqual(errors,[])
 console.log('Pruebas completadas')
}finally{await browser?.close();server.close()}
