import * as T from 'three'

// Geometría didáctica en coordenadas locales. El índice de cada pieza corresponde a su ficha.
export function esquema(v){
 const items=[], {PI,sin,cos,sqrt}=Math, tau=2*PI
 const add=(i,g,shade=1)=>{items.push({i,g,shade});return g}
 function ball(i,x,y,z,a,b=a,c=a,tilt=0,tone=1){
   const g=new T.SphereGeometry(1,a>.6?48:16,a>.6?32:12)
   return add(i,g.scale(a,b,c).rotateZ(tilt).translate(x,y,z),tone)
 }
 function path(i,r,points,tone=1){
   const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
   return add(i,new T.TubeGeometry(curve,Math.max(10,points.length*4),r,10,false),tone)
 }
 function cell(i,x,y,z,r,t=1){
   ball(i,x,y,z,r,r*.96,r,t,t)
   ball(i,x,y,z+r*.85,r*.43,r*.42,r*.28,0,.49)
 }
 function ring(i,x,y,z,r,w,arc=tau,rot=0){
   return add(i,new T.TorusGeometry(r,w,12,64,arc).rotateZ(rot).translate(x,y,z))
 }
 function tube(i,x,z,r,h,y=0){add(i,new T.CylinderGeometry(r,r,h,32).translate(x,y,z))}
 function patch(i,x,y,z,w,h,d){add(i,new T.BoxGeometry(w,h,d).translate(x,y,z))}
 // Pared volumétrica abierta en un sector. Incluye ambas caras del corte.
 function wall(i,r,thickness,base,top,start=.78,span=4.72){
   const xy=[[r,base],[r+thickness,base],[r+thickness,top],[r,top],[r,base]]
   add(i,new T.LatheGeometry(xy.map(p=>new T.Vector2(...p)),72,start,span))
   for(const a of [start,start+span]){
     add(i,new T.PlaneGeometry(thickness,top-base).rotateY(a-PI/2).translate((r+thickness/2)*sin(a),(base+top)/2,(r+thickness/2)*cos(a)))
   }
 }
 let seed=217
 const random=()=>((seed=seed*16807%2147483647)/2147483647)
 const each=(n,fn)=>{for(let j=0;j<n;j++)fn(tau*j/n,j)}
 const shape=v.shape||v.key
 switch(shape){
 case 'raices': {
   add(0,new T.CylinderGeometry(.552,.55,2.42,44).rotateX(1.1).translate(-1.42,0,0))
   for(let i=-3;i<=3;i++){
     const z=i*.142
     for(const s of [-1,1])path(s===1?1:3,.028,[[-1.17,s*.422+z*.49,-s*.22+z],[-.83,s*.52+z*.42,-s*.19+z*.85],[-.54,s*.49+z*.17,-s*.1+z*.33],[-.34,s*.46,-s*.085]])
   }
   for(const s of [-1,1])path(s===1?1:3,.091,[[-.42,s*.46,-s*.085],[-.08,s*.4,-s*.072],[.32,s*.19,-s*.04],[.56,0,0]])
   ball(2,.02,.34,-.06,.29,.151,.16,-.51)
   path(4,.153,[[.49,0,0],[.77,-.01,.01],[1,0,0]])
   path(5,.088,[[.96,0,0],[1.22,.18,-.08],[1.43,.65,-.17],[1.57,.83,-.33]])
   path(6,.123,[[.96,0,0],[1.22,-.15,.12],[1.61,-.43,.23],[1.96,-.6,.34]])
   break
 }
 case 'braquial': {
   const trunk=[.96,0,-.96],ty=[.84,-.07,-.96]
   for(const [j,y] of [1.31,.68,0,-.68,-1.31].entries()){
     const n=[0,0,1,2,2][j]
     path(0,.065,[[-2.47,y,0],[-2.22,y,0],[-2,y*.51+trunk[n]*.49,0],[-1.79,trunk[n],0]])
   }
   for(let i=0;i<3;i++){
     const y=trunk[i],end=ty[i]
     path(1+i,.101,[[-1.84,y,0],[-1.46,y,0],[-1.06,end,0]])
     const h=i<2?.71:-.87
     path(4,.062,[[-1.1,end,0],[-.83,end+.065,.25],[-.37,(h+end)*.5,.44],[.07,h,.48]])
     path(5,.062,[[-1.1,end,0],[-.84,end-.048,-.25],[-.37,end*.6,-.48],[.07,-.05,-.56]])
   }
   for(const [j,y,z] of [[6,.71,.48],[7,-.05,-.56],[8,-.87,.48]])path(j,.096,[[.02,y,z],[.46,y,z],[.86,y,z]])
   path(9,.059,[[.81,.71,.48],[1.28,1.01,.46],[1.9,1.23,.35],[2.43,1.31,.25]])
   path(11,.068,[[.81,-.87,.48],[1.4,-1.13,.32],[2,-1.24,.29],[2.43,-1.28,.28]])
   for(const h of [.71,-.87])path(10,.053,[[.81,h,.48],[1.05,h*.8,.6],[1.27,h*.35,.64],[1.52,-.04,.69]])
   path(10,.08,[[1.49,-.04,.69],[1.88,-.08,.69],[2.48,-.21,.64]])
   path(12,.062,[[.8,-.05,-.56],[1.2,.17,-.65],[1.64,.59,-.72],[2.37,.72,-.7]])
   path(13,.076,[[.8,-.05,-.56],[1.2,-.42,-.62],[1.76,-.61,-.63],[2.46,-.77,-.7]])
   break
 }
 case 'lumbosacro': {
   for(let i=0;i<3;i++){
     const y=1.53-i*.54
     path(0,.072,[[-2.23,y,0],[-1.92,y,0],[-1.63,y,0]])
     for(const s of [-1,1]){
       const h=s>0?.53:1.38
       path(s>0?2:1,.049,[[-1.68,y,0],[-1.33,y,s*.27],[-.87,(y+h)/2,s*.52],[-.43,h,s*.46]])
     }
   }
   path(1,.097,[[-.48,1.38,-.46],[.03,1.41,-.44],[.79,1.36,-.41],[1.7,1.1,-.38]])
   path(2,.081,[[-.48,.53,.46],[.01,.56,.42],[.58,.62,.36],[1.44,.38,.28]])
   path(3,.057,[[-1.65,.45,0],[-1.45,.28,.04],[-1.26,.03,.02],[-1.07,-.12,0]])
   path(3,.077,[[-2.23,-.09,0],[-1.7,-.11,0],[-1.07,-.12,0],[-.5,-.32,0],[.05,-.72,0]])
   for(const y of [-.6,-1.12,-1.62])path(4,.067,[[-2.23,y,0],[-1.61,y,0],[-.82,y*.76-.17,.05],[.07,-.78,0]])
   path(5,.14,[[-.01,-.76,0],[.4,-.76,.03],[.84,-.84,.06],[1.34,-.91,.04]])
   for(const s of [-1,1])path(s>0?6:7,s>0?.095:.075,[[1.28,-.91,.04],[1.68,-.95+s*.22,s*.11],[2.25,-1+s*.52,s*.22]])
   break
 }
 case 'insula':
   for(let j=0;j<5;j++)ball(j<3?0:1,-1.05+j*.53,j<3?.23:-.06,.2,.31,j<3?.73:.97,.32,.45-j*.28)
   ball(2,-.65,-.59,.1,.48,.27,.26,-.3)
   ball(3,.08,0,-.36,1.36,.74,.12,.1)
   break
 case 'lobulillo':
   wall(0,.146,.078,-.64,.66,0,tau)
   each(6,a=>{
     const x=cos(a),z=sin(a)
     tube(1,1.88*x,1.88*z,.112,1.21)
     tube(2,1.82*x-.19*z,1.82*z+.19*x,.066,1.2)
     tube(3,1.82*x+.19*z,1.82*z-.19*x,.067,1.2)
     for(const h of [-.29,.05,.43]){
       for(let d of [-1,1])path(4,.041,[[1.88*x,h,1.88*z],[1.37*x-d*.24*z,h,1.37*z+d*.24*x],[.85*x-d*.29*z,h,.85*z+d*.29*x],[.22*x-d*.05*z,h,.22*z+d*.05*x]])
       path(4,.037,[[1.82*x-.19*z,h,1.82*z+.19*x],[1.69*x-.15*z,h,1.69*z+.15*x],[1.37*x-.24*z,h,1.37*z+.24*x]])
       path(6,.026,[[.35*x,h+.081,.35*z],[x+.08*z,h+.081,z-.08*x],[1.82*x+.19*z,h+.081,1.82*z-.19*x]])
     }
   })
   for(let b=0;b<5;b++){
     const radius=.39+b*.29,n=b+1
     each(6,(a,j)=>{
       for(let k=0;k<n;k++){
         const t=(k+.5)/n, x=radius*((1-t)*cos(a)+t*cos(a+PI/3)),z=radius*((1-t)*sin(a)+t*sin(a+PI/3))
         for(const h of [-.27,.04,.34]){
           ball(5,x,h,z,.144,.137,.143,0,.82+.25*random())
           if(h>0)ball(5,x,h+.111,z,.061,.039,.056,0,.48)
         }
       }
     })
   }
   break
 case 'celulas':
   for(let j=-4;j<=4;j++){
     cell(0,.43*j,-.68,0,.24)
     ball(1,.43*j,-.21,.03,.211,.045,.32,-.05)
     ball(4,j*.38,.47+.12*sin(j*3),.24*cos(j),.14,.065,.126,j*.2)
   }
   ball(2,-.83,-.02,.12,.25,.17,.17)
   each(11,a=>path(2,.034,[[-.83,-.02,.12],[-.83+.26*cos(a),.13*sin(a),.12],[-.83+.34*cos(a),.17*sin(a),.12+.1*sin(4*a)]]))
   cell(3,.83,-.34,.2,.1)
   each(7,a=>path(3,.021,[[.83,-.34,.2],[.83+.17*cos(a),-.34+.06*sin(a),.16],[.83+.41*cos(a),-.34+.1*sin(a),.23]]))
   break
 case 'islote':
   for(let z=-2;z<=2;z++)for(let y=-3;y<=3;y++)for(let x=-4;x<=4;x++){
     if((x/4.4)**2+(y/3.5)**2+(z/2.5)**2>1)continue
     const t=random()
     const i=(z===2&&x===0&&y===0)?4:(z===2&&y===1&&x===-1)?3:t<.55?0:t<.84?1:t<.95?2:3
     cell(i,x*.364+random()*.07,y*.35+random()*.07,z*.34+random()*.08,.19+random()*.025,.88+.17*random())
   }
   for(let s of [-1,1])path(5,.053,[[-1.89,s*.46,0],[-1.25,s*.66,.4],[-.52,s*.55,.83],[.14,s*.26,.91],[.77,s*.46,.71],[1.3,s*.61,.37],[1.82,s*.2,0]])
   path(5,.035,[[-1.12,-.65,.49],[-.78,-.21,.74],[-.96,.18,.74],[-.53,.55,.82]])
   break
 case 'acinos':
 case 'racimo': {
   const ex=shape==='acinos', index=ex?3:2
   path(index,.108,[[-1.86,-.7,-.12],[-.7,-.51,-.14],[.38,-.46,-.14],[1.38,-.47,-.14]])
   for(let [x,y] of [[-1.17,.31],[0,.76],[1.19,.34]]){
     path(ex?3:1,.068,[[x-.23,-.53,-.16],[x+.03,-.1,-.23],[x,y,0]])
     if(ex)cell(2,x,y,.03,.11)
     else if(v.key==='mama')ball(1,x,y,-.16,.62,.61,.22)
     each(10,a=>{
       cell(0,x+.381*cos(a),y+.381*sin(a),.04,.164)
       if(ex)for(let d of [-.09,.09])ball(1,x+.238*cos(a+d),y+.238*sin(a+d),.143,.049)
     })
   }
   break
 }
 case 'tubo':
 case 'osteona': {
   const bone=shape==='osteona'
   for(let j=0;j<(bone?5:3);j++){
     const r=(bone?.24:.49)+j*(bone?.195:.254)
     wall(bone?1:j,r,bone?.18:.245,-1,1.33-j*.21)
     if(bone)for(let y of [1.32-j*.21,0,-.6])each(14,a=>{
       if(a<.88||a>5.46)return
       ball(2,(r+.09)*sin(a),y,(r+.09)*cos(a),.054,.05,.048)
       path(3,.011,[[r*sin(a),y,r*cos(a)],[(r+.2)*sin(a),y,(r+.2)*cos(a)]])
     })
   }
   if(bone)tube(0,0,0,.175,2.91)
   break
 }
 case 'haz':
   tube(0,0,0,.92,1.6,-.85)
   each(7,(a,j)=>tube(1,.608*cos(a),.608*sin(a),.26,2.34+j*.068,-.32))
   tube(1,0,0,.3,2.72,-.27)
   each(6,a=>tube(2,.182*cos(a),.182*sin(a),.086,1.01,1.35))
   tube(2,0,0,.087,1.3,1.31)
   if(v.key==='nervio')tube(3,0,0,.047,.57,2.08)
   else each(5,a=>tube(3,.047*cos(a),.047*sin(a),.021,.59,2.08))
   break
 case 'sinovial':
   for(let s of [-1,1]){
     tube(0,0,0,.52,1.23,1.31*s);ball(0,0,s*.69,0,1,.52,.73)
     ball(1,0,s*.254,0,.93,.144,.71)
     path(3,.113,[[.63*s,-1.08,0],[1.08*s,0,0],[.63*s,1.08,0]])
   }
   ball(2,0,0,0,1.02,.107,.7)
   break
 case 'capas':
 case 'piel': {
   const n=shape==='piel'?3:v.parts.length
   for(let i=0;i<n;i++){
     if(shape==='piel'&&i===2){for(let k=-5;k<=5;k++)for(let z=-2;z<=2;z++)ball(2,k*.288,-.75,z*.28,.157,.21,.155);continue}
     const y=(n-1)*.265-i*.53
     patch(i,0,y,0,3.14,.495,1.38)
     each(23,(a,k)=>ball(i,k*.13-1.43,y+.124*sin(k*2),.687,.062,.07,.034,0,.65))
   }
   if(shape==='piel'){
     path(3,.067,[[-.43,-.44,.76],[-.6,.51,.76],[-.93,1.54,.67]])
     let p=[];for(let a=0;a<33;a+=.61)p.push([.77+.16*cos(a),-.43+a*.014,.75+.12*sin(a)])
     path(4,.043,[...p,[.8,.26,.76],[.79,.81,.63]])
   }
   break
 }
 case 'cartilago':
   patch(0,0,.53,0,3.2,.16,1.2);patch(1,0,-.13,0,3.2,1.14,1.2)
   for(let j=0;j<18;j++)cell(2,(j%6)*.49-1.24,.25-.33*Math.floor(j/6),.59,.112)
   break
 case 'foliculo':
   ball(0,0,0,0,.88)
   each(20,a=>cell(1,cos(a),sin(a),0,.17))
   for(let j=0;j<3;j++)cell(2,.78+.182*j,-1+j*.17,.06,.132)
   ring(3,0,0,-.15,1.45,.066,5.03,1.56)
   break
 case 'vellosidad':
   for(let j=0;j<=20;j++){
     let a=j*PI/20
     cell(j%5===2?1:0,.846*cos(a),-1.1+2.3*sin(a),0,.173)
   }
   path(2,.073,[[-.5,-1.36,0],[-.5,.07,0],[0,.84,0],[.5,.07,0],[.5,-1.36,0]])
   tube(3,0,0,.11,1.61,-.51)
   break
 case 'alveolo':
   path(0,.201,[[-1.8,1.3,0],[-1,.78,0],[0,0,0]])
   each(8,a=>{
     let x=cos(a),y=sin(a),z=.27*sin(2*a)
     ball(1,x,y,z,.547,.506,.513,0,.85+.18*random());ring(2,x,y,z+.32,.418,.028)
     cell(3,x+.1,y+.26,z+.43,.091)
   })
   ball(1,0,0,0,.635)
   ring(2,0,0,.24,.64,.049)
   break
 case 'nefrona': {
   let p=[]
   for(let a=0;a<25;a+=.3)p.push([-.99+.31*cos(a)+.12*cos(4*a),1.07+.31*sin(a)+.09*sin(5*a),.21*sin(3*a)])
   path(0,.052,p);ball(1,-1,1.07,0,.536,.534,.436)
   path(2,.087,[[-.58,.86,0],[-.24,1.26,0],[.22,1.27,.24],[.02,.95,.29],[-.31,.6,.12],[.24,.49,.15],[.06,.13,0]])
   path(3,.054,[[.06,.13,0],[.08,-1.3,0],[.32,-1.59,0],[.56,-1.3,0],[.52,.24,0],[-.64,.69,-.21]])
   path(4,.081,[[-.64,.69,-.21],[.29,.86,-.33],[.71,1.31,0],[1.09,.91,.25],[.91,.64,0],[1.42,.33,0]])
   tube(5,1.42,0,.117,2.74,-.36)
   break
 }
 case 'neurona':
   each(7,a=>{
     let x=cos(a),y=sin(a);if(x>.7)return
     for(let d of [-1,1])path(0,.041,[[-1,0,0],[-1+.58*x,.58*y,.11],[-1+.83*x-.22*d*y,.83*y+.22*d*x,0],[-1+1.29*x-.34*d*y,1.29*y+.34*d*x,.21*d]])
   })
   cell(1,-1,0,.07,.402)
   path(2,.049,[[-.88,0,0],[.27,.11,0],[1.6,.21,0]])
   for(let k=0;k<5;k++)ball(3,-.31+.387*k,.06+.034*k,0,.168,.11,.105,.09)
   for(let k=-2;k<=2;k++){path(4,.029,[[1.58,.21,0],[1.81,.21+.22*k,.1*k],[2.28,.2+.31*k,.2*k]]);ball(4,2.28,.2+.31*k,.2*k,.087)}
   break
 case 'hipofisis':
   ball(0,-.33,-.5,.14,.88,.64,.67)
   ball(1,.56,-.38,-.13,.6,.62,.62)
   path(2,.185,[[.51,-.19,-.14],[.29,.3,0],[.1,1.1,0]])
   break
 case 'paratiroides':
   for(let s of [-1,1]){
     ball(0,s*.68,0,0,.48,1.08,.44,-s*.13)
     ball(1,s*.63,.42,.42,.132,.19,.115)
     ball(2,s*.68,-.62,.39,.143,.17,.11)
   }
   ball(0,0,-.18,-.11,.64,.23,.14);break
 case 'ovario':
   ball(0,0,0,0,1.69,1.02,.69)
   for(let i=0;i<5;i++)cell(1,-1.32+i*.308,.35*sin(i),.51+i*.043,.093+i*.026)
   ball(2,.58,.27,.49,.55);cell(2,.38,.41,.96,.117)
   each(10,a=>ball(3,.8+.266*cos(a),-.46+.242*sin(a),.55,.159))
   break
 case 'seminifero':
   each(23,a=>cell(0,cos(a),sin(a),0,.14))
   each(9,a=>ball(1,.75*cos(a),.75*sin(a),0,.26,.129,.19,a))
   each(20,a=>cell(2,.51*cos(a),.51*sin(a),0,.079))
   each(6,a=>cell(3,1.23+.19*cos(a),-.8+.17*sin(a),0,.115))
   break
 case 'oido': {
   path(0,.158,[[-2,-.15,0],[-1.5,0,.1],[-.93,0,0]])
   ball(1,-.87,0,0,.07,.418,.32,-.2)
   path(2,.084,[[-.83,.08,0],[-.6,.48,0],[-.34,.47,.1],[-.1,.11,0],[.22,.08,0]])
   let p=[];for(let a=0;a<16;a+=.32)p.push([1+cos(a)*(.71-.039*a),-.43+sin(a)*(.71-.039*a),.032*a])
   path(3,.116,[[.22,.08,0],[.43,-.37,0],...p.reverse()])
   for(let j=0;j<3;j++)add(4,new T.TorusGeometry(.46,.062,10,48).rotateY(j*1.09).rotateX(j===2?1.5:0).translate(.49+j*.14,.64,.1))
   break
 }
 case 'gusto':
   each(9,a=>ball(0,.43*cos(a),0,.32*sin(a),.179,.92,.153,.11*cos(a)))
   add(1,new T.TorusGeometry(.18,.059,12,48).rotateX(-PI/2).translate(0,.9,0))
   for(let j=-2;j<=2;j++)path(2,.031,[[j*.21,-.41,0],[j*.16,-.93,.1],[j*.06,-1.4,.17]])
   break
 case 'glandula':
   for(let s of [-1,1])for(let j=0;j<10;j++)cell(j<3?0:j<7?1:2,s*(j<3?.55:.39),1.32-.295*j,0,.18)
   tube(3,0,0,.134,2.93);break
 case 'faringe':
   for(let i=0;i<3;i++)wall(i,.57-i*.07,.12,.44-i*.9,1.32-i*.9,1.2,3.9)
   break
 }
 return items
}
