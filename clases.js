import {db,organs,names,systems,slug} from './catalogo.js'
import {fichas} from './estudio.js'
import {anatomia} from './piezas/catalogo.js'

const colors=['#cc5960','#239992','#db9430','#8272ce','#397dc9','#c95287','#8ca742','#c77240','#5768af','#3ba4c8','#a76a57']
const views={}
export const library={}
export const alias={32:'cerebro encéfalo cerebrum telencéfalo cerebro lóbulo de reil isla de reil sistema límbico',45:'hepar cápsula de gibson glisson lobulillo hepático hígado',49:'páncreas pancreático islotes de langerhans hormonas azúcar glucosa',46:'pulmón pulmones',42:'riñones renal nefrón',103:'glandula tiroides'}
export const labs={32:['limbico','neurona'],28:['neurona'],29:['neurona'],36:['neurona'],33:['neurona'],41:['corazon'],42:['nefrona'],46:['alveolos'],35:['alveolos'],93:['alveolos'],55:['inmune'],57:['inmune'],105:['linfa','inmune']}
export const extras={
  100:[['Médula y raíces espinales','https://www.ncbi.nlm.nih.gov/books/NBK559056/']],
  101:[['Plexos periféricos','https://www.ncbi.nlm.nih.gov/books/NBK554335/'],['Nervios del miembro superior','https://www.ncbi.nlm.nih.gov/books/NBK526056/']],
  102:[['Plexo lumbar','https://www.ncbi.nlm.nih.gov/books/NBK557616/'],['Tronco lumbosacro','https://www.ncbi.nlm.nih.gov/books/NBK539878/'],['Nervio ciático','https://www.ncbi.nlm.nih.gov/books/NBK482431/']],
  32:[['Corteza e ínsula','https://www.ncbi.nlm.nih.gov/books/NBK575742/'],['Sistema límbico','https://www.ncbi.nlm.nih.gov/books/NBK11060/'],['Interocepción','https://pmc.ncbi.nlm.nih.gov/articles/PMC5538352/']],
  45:[['Células del hígado','https://pmc.ncbi.nlm.nih.gov/articles/PMC3901148/'],['Anatomía biliar','https://pmc.ncbi.nlm.nih.gov/articles/PMC8354732/'],['Cápsula y ligamentos','https://pmc.ncbi.nlm.nih.gov/articles/PMC8005346/']],
  49:[['Fisiología pancreática','https://www.ncbi.nlm.nih.gov/books/NBK459261/'],['Células endocrinas','https://www.ncbi.nlm.nih.gov/books/NBK279025/']]
}
// Correspondencias propias contrastadas con TA2. Se conservan los epónimos como claves de búsqueda.
export const ta={81:[1180,'Humerus'],79:[1360,'Os femoris'],56:[2901,'Gaster'],54:[2933,'Intestinum tenue'],43:[2981,'Colon'],45:[3023,'Hepar'],40:[3081,'Vesica biliaris'],49:[3114,'Pancreas'],59:[3213,'Trachea'],46:[3265,'Pulmones'],42:[3358,'Ren'],62:[3500,'Uterus'],51:[3853,'Hypophysis'],103:[3863,'Glandula thyreoidea'],41:[3932,'Cor'],83:[4175,'Aorta'],57:[5152,'Thymus'],55:[5159,'Lien'],32:[5416,'Cerebrum'],36:[5788,'Cerebellum'],29:[6049,'Medulla spinalis'],38:[6735,'Bulbus oculi'],82:[7041,'Cutis']}
Object.assign(ta,{
  '0':[1912,'Articulatio talocruralis'],
  '1':[1772,'Articulatio cubiti'],
  '2':[1873,'Articulatio coxae'],
  '3':[1883,'Articulatio genus'],
  '4':[1764,'Articulatio glenohumeralis'],
  '5':[1786,'Articulatio radiocarpea'],
  '8':[164,'Sura'],
  '10':[2452,'Musculus deltoideus'],
  '11':[2327,'Diaphragma'],
  '12':[2669,'Musculi pedis'],
  '14':[313,'Regio glutea'],
  '16':[2519,'Musculi manus'],
  '17':[2593,'Iliopsoas'],
  '20':[2146,'Musculi colli'],
  '22':[2613,'Musculus quadriceps femoris'],
  '24':[2643,'Compartimentum anterius cruris'],
  '26':[2226,'Musculus trapezius'],
  '28':[6178,'Nervi craniales'],
  '30':[3874,'Glandula suprarenalis'],
  '31':[2976,'Appendix vermiformis'],
  '34':[7097,'Mamma'],
  '35':[3226,'Bronchi'],
  '37':[2887,'Oesophagus'],
  '39':[3486,'Tuba uterina'],
  '44':[3184,'Larynx'],
  '48':[3470,'Ovarium'],
  '50':[2855,'Pharynx'],
  '52':[3637,'Prostata'],
  '53':[2798,'Glandulae salivariae'],
  '58':[2820,'Lingua'],
  '60':[3394,'Ureter'],
  '61':[3401,'Vesica urinaria'],
  '63':[3523,'Vagina'],
  '64':[1031,'Vertebrae cervicales'],
  '65':[1168,'Clavicula'],
  '66':[1446,'Ossa pedis'],
  '68':[1248,'Ossa manus'],
  '69':[835,'Mandibula'],
  '70':[1390,'Patella'],
  '71':[1067,'Vertebrae lumbales'],
  '72':[1282,'Pelvis ossea'],
  '73':[1105,'Costae'],
  '75':[1143,'Scapula'],
  '76':[406,'Cranium'],
  '77':[1129,'Sternum'],
  '78':[901,'Dentes'],
  '80':[1058,'Vertebrae thoracicae'],
  '92':[4991,'Vena cava inferior'],
  '94':[4745,'Vena cava superior'],
  '100':[6362,'Nervi spinales'],
  '101':[6395,'Plexus brachialis'],
  '102':[6516,'Plexus lumbosacralis'],
  '104':[3870,'Glandulae parathyreoideae'],
  '105':[5191,'Nodi lymphoidei'],
  '106':[6861,'Auris'],
  'costal_cartilages':[1139,'Cartilagines costales']
})
export const vocab={
  'Hilio hepático':[3033,'Porta hepatis'],
  'Lóbulo cuadrado':[3052,'Lobus quadratus'],
  'Lóbulo caudado':[3053,'Lobus caudatus'],
  'Ligamento falciforme':[3771,'Ligamentum falciforme'],
  'Giros cortos':[5504,'Gyri breves insulae'],
  'Giro del cíngulo':[5513,'Gyrus cinguli'],
  'Giro parahipocampal':[5515,'Gyrus parahippocampalis'],
  'Giro precentral':[5458,'Gyrus precentralis'],
  'Giro poscentral':[5469,'Gyrus postcentralis'],
  'Núcleo caudado':[5561,'Nucleus caudatus'],
  'Fórnix':[5633,'Fornix'],
  'Tálamo':[5678,'Thalamus'],
  'Nervio musculocutáneo':[6421,'Nervus musculocutaneus'],
  'Nervio radial':[6431,'Nervus radialis'],
  'Nervio axilar':[6440,'Nervus axillaris'],
  'Nervio ulnar o cubital':[6449,'Nervus ulnaris'],
  'Nervio mediano':[6459,'Nervus medianus'],
  'Nervio femoral':[6522,'Nervus femoralis'],
  'Nervio obturador':[6532,'Nervus obturatorius'],
  'Nervio ciático':[6569,'Nervus ischiadicus'],
  'Nervio fibular común':[6571,'Nervus fibularis communis'],
  'Nervio tibial':[6582,'Nervus tibialis'],
  'Duodeno':[2944,'Duodenum'],
 'Lóbulo frontal':[5445,'Lobus frontalis'],'Lóbulo parietal':[5467,'Lobus parietalis'],'Lóbulo occipital':[5480,'Lobus occipitalis'],'Lóbulo temporal':[5488,'Lobus temporalis'],
 'Ínsula · lóbulo de Reil':[5502,'Insula'],'Hipocampo':[5518,'Hippocampus'],'Cápsula de Glisson':[3058,'Tunica fibrosa hepatis'],'Conducto pancreático (de Wirsung)':[3129,'Ductus pancreaticus'],'Islote de Langerhans':[3128,'Insulae pancreaticae']
}
const pancreaticTerms={
  'Cabeza':[3115,'Caput pancreatis'],
  'Proceso unciforme':[3116,'Processus uncinatus pancreatis'],
  'Cuello':[3118,'Collum pancreatis'],
  'Cuerpo':[3119,'Corpus pancreatis'],
  'Cola':[3127,'Cauda pancreatis']
}
export function termFor(id,view,name){
 if(id===49&&view.key==='regiones')return pancreaticTerms[name]
 return vocab[name.replace(/ · (Izq|Der)\.$/,'')]
}
function add(id,key,title,guide,rows,source='',opts={}){
 const parts=rows.map(([name,test,location,role='',color,short],i)=>({name,test,location,role,color:color||colors[i%colors.length],short}))
 const v={key,title,guide,parts,source,...opts}
 if(source.startsWith('bp/')){
   v.ids=new Map()
   for(const p of anatomia.parts){
     if(anatomia.concepts[p.c].s!==source.slice(3))continue
     const i=parts.findIndex(x=>x.test.test(p.en))
     if(i>=0)v.ids.set(p.id,i)
   }
 }
 for(const n of [].concat(id))(views[n]??=[]).push(v)
 return v
}
function collection(system,group,rows,key){
 const parts=rows.map((p,i)=>{
   const c=anatomia.concepts[p.c],side=p.sd==='I'?' · Izq.':p.sd==='D'?' · Der.':''
   const name=c.n.replace(/^(Circunvolución|Giro) /,'Giro ').replace(/^(Giro (?:frontal|temporal)) media/,'$1 medio').replace('Giro corta accesoria','Giro corto accesorio')
   return {name:name+side,short:name.split(' (')[0]+side,location:c.d,role:c.f.map(pair=>pair.join(' · ')).join(' · '),color:colors[i%colors.length],en:p.en,bp:p.id}
 })
 return {key,title:group,guide:system.d,source:'bp/'+system.k,parts,ids:new Map(rows.map((p,i)=>[p.id,i])),group,system:system.n}
}
for(const s of anatomia.systems){
 const entries=anatomia.parts.filter(p=>anatomia.concepts[p.c].s===s.k)
 const groups=[...new Set(entries.map(p=>anatomia.concepts[p.c].g))]
 library[s.k]=groups.map(group=>collection(s,group,entries.filter(p=>anatomia.concepts[p.c].g===group),slug(group)))
}
// Una selección más pequeña conserva el contexto espacial sin mezclar modelos de cuerpos diferentes.
function relation(ids,sys,re,title='Relaciones',guide=''){
 const s=anatomia.systems.find(a=>a.k===sys)
 const rows=anatomia.parts.filter(p=>anatomia.concepts[p.c].s===sys&&re.test(p.en))
 if(!rows.length)return
 const v=collection(s,title,rows,slug(title))
 if(guide)v.guide=guide
 for(const id of [].concat(ids))(views[id]??=[]).push(v)
}
function macro(ids,file,rows,opts={}){
 for(const id of [].concat(ids))add(id,opts.key||'anatomia',opts.title||'Anatomía',opts.guide||fichas[id][1],rows,file,opts)
}
function tissue(ids,key,title,guide,rows,opts={}){
 add(ids,key,title,guide,rows.map(([n,d,e,c,short])=>[n,null,d,e,c,short]),'',{shape:key,...opts})
}

const left={angle:[-1,.14,-.25]}
add(32,'lobulos','Lóbulos','El surco central separa los lóbulos frontal y parietal. La ínsula se ve parcialmente expuesta porque esta reconstrucción omite parte de los opérculos. Elígela en la lista para estudiarla.',[
 ['Lóbulo frontal',/frontal gyrus|precentral gyrus|orbital gyri/,'Delante del surco central y encima del surco lateral. El giro precentral marca el límite posterior.','La corteza motora primaria dirige movimientos voluntarios. Las regiones prefrontales intervienen en planificación e inhibición de respuestas. En el hemisferio dominante, parte del giro frontal inferior participa en el lenguaje.',null,'Frontal'],
 ['Lóbulo parietal',/parietal lobule|postcentral gyrus|supramarginal|angular gyrus/,'Detrás del surco central. El giro poscentral recibe señales somáticas del lado opuesto.','Integra tacto, propiocepción y visión para orientar la atención y guiar acciones. El parietal posterior ayuda a situar objetos en el espacio.',null,'Parietal'],
 ['Lóbulo temporal',/temporal gyrus|fusiform gyrus/,'Inferior a la cisura de Silvio. Los giros transversos de Heschl se encuentran en su cara superior.','Participa en audición y reconocimiento de objetos. Redes del hemisferio dominante contribuyen a comprender el lenguaje y las regiones mediales a formar recuerdos. El giro fusiforme se extiende hacia el occipital.',null,'Temporal'],
 ['Lóbulo occipital',/occipital lobe/,'Polo posterior del cerebro. La corteza visual primaria bordea el surco calcarino en la cara medial.','Recibe señales del núcleo geniculado lateral y procesa el campo visual contralateral. Otras áreas participan en el análisis de contornos, color y movimiento.',null,'Occipital'],
 ['Ínsula · lóbulo de Reil',/insula|accessory short gyrus/,'Profunda a los opérculos frontal, parietal y temporal. Forma el fondo del surco lateral o cisura de Silvio.','Integra información del estado interno del cuerpo, el gusto y la relevancia de estímulos. Abre «Ínsula» para recorrer sus giros.','#c7518b','Ínsula']
],'bp/ner',{...left,hidden:[4]})
relation(32,'ner',/frontal gyrus|orbital gyri|precentral|postcentral|supramarginal|parietal lobule|angular gyrus|temporal gyrus|fusiform|occipital lobe|insula|accessory short/,'Giros','Elige el giro precentral y luego el poscentral. Ambos forman los bordes del surco central. El modelo reúne los dos hemisferios.')
Object.assign(views[32].at(-1),left)
add(32,'insula','Ínsula','Se han retirado las cubiertas del surco lateral. Separa los giros cortos anteriores de los largos posteriores tomando como referencia el surco central de la ínsula.',[
 ['Giros cortos',/short_insular/,'En la porción anterior de la ínsula, dispuestos en abanico.','Se conectan con áreas frontales y participan en la integración emocional y en la detección de estímulos relevantes.'],
 ['Giros largos',/long_insular/,'Posteriores al surco central de la ínsula.','Estas regiones intervienen en el procesamiento de señales sobre temperatura, dolor y estado fisiológico del cuerpo.'],
 ['Limen de la ínsula',/limen_insula/,'Umbral anteroinferior de la ínsula, cerca del polo temporal.','Referencia de la transición entre la base cerebral y la profundidad del surco lateral.'],
 ['Claustro',/claustrum/,'Lámina de sustancia gris medial a la corteza insular. La cápsula extrema las separa.','Mantiene conexiones extensas con la corteza. Su función exacta sigue en estudio.']
],'v2.0/models/3d-vh-m-allen-brain.glb',{...left,hidden:[3],fallbackAngle:[.02,.08,1],fallback:'insula'})
add(32,'limbico','Sistema límbico','Desde el hipocampo sigue el fórnix hacia los cuerpos mamilares. El circuito de Papez continúa por el tálamo anterior y el cíngulo. La amígdala se conecta con esta red más amplia.',[
 ['Hipocampo',/hippocampus/,'En el temporal medial, junto al asta inferior del ventrículo lateral.','Interviene en la formación de recuerdos episódicos y la orientación espacial. Proyecta a través del fórnix.'],
 ['Fórnix',/fornix/,'Haz de sustancia blanca arqueado bajo el cuerpo calloso.','Conduce proyecciones hipocampales hacia los cuerpos mamilares y las regiones septales.'],
 ['Cuerpos mamilares',/mammillary body/,'En la superficie inferior del hipotálamo.','Reciben fibras del fórnix y proyectan por el tracto mamilotalámico al tálamo anterior.'],
 ['Tálamo',/ thalamus$/,'A cada lado del tercer ventrículo. Se muestra el tálamo completo.','Sus núcleos anteriores participan en las redes de memoria y orientación junto con la corteza cingulada.'],
 ['Giro del cíngulo',/cingulate gyrus/,'Arco de corteza medial superior al cuerpo calloso.','Sus áreas anteriores intervienen en motivación y control de la conducta. Las posteriores participan en memoria y orientación.'],
 ['Giro parahipocampal',/parahippocampal gyrus/,'Corteza temporal medial vecina al hipocampo.','Contribuye al procesamiento de escenas y contexto. La corteza entorrinal sirve de enlace con la formación hipocampal.'],
 ['Amígdala',/amygdala/,'Conjunto de núcleos anterior a la cabeza del hipocampo.','Asocia estímulos con su valor emocional y modula el aprendizaje y las respuestas autonómicas. No forma parte del circuito clásico de Papez.']
],'bp/ner',{angle:[-.86,.48,.5]})
relation(32,'ner',/caudate nucleus|putamen|globus pallidus| thalamus$|hypothalamus|corpus callosum|internal capsule/,'Núcleos y vías','Compara los núcleos de sustancia gris con los haces de sustancia blanca. La cápsula interna pasa entre el núcleo lenticular y el caudado o el tálamo.')
relation(32,'ner',/ventricle|interventricular foramen|cerebral aqueduct|choroid plexus/,'Ventrículos','Sigue el líquido cefalorraquídeo desde los ventrículos laterales, por los forámenes de Monro, al tercer ventrículo y de ahí por el acueducto hacia el cuarto.')
relation([33,36],'ner',/midbrain|medulla oblongata|pons|cerebellum|colliculus|cerebral aqueduct|fourth ventricle/,'Tronco y cerebelo','Ubica el mesencéfalo, el puente y el bulbo de arriba abajo. Gira el modelo para ver el cerebelo y el cuarto ventrículo.')
relation([38,28],'ner',/eyeball|optic nerve|optic chiasm|optic tract|lateral geniculate|occipital lobe/,'Vía visual','Sigue la vía desde la retina hasta el occipital. En el quiasma cruzan las fibras de las hemirretinas nasales.')

add(45,'superficie','Superficie','Compara los territorios funcionales derecho e izquierdo. Selecciona la cápsula para ver cómo envuelve el órgano. Gira hacia la cara visceral para localizar el hilio.',[
 ['Territorio derecho',/right_.*segment/,'A la derecha del plano que une la fosa de la vesícula con la vena cava inferior. Abarca los segmentos V a VIII.','Recibe ramas derechas de la porta y la arteria hepática. El límite funcional difiere del que marca el ligamento falciforme en la superficie.','#bb4e58','Derecho'],
 ['Territorio izquierdo',/left_.*segment/,'Comprende los segmentos II, III y IV. Se prolonga hacia la izquierda, por encima del estómago.','Lo irriga la rama izquierda de la porta. Su porción medial incluye el territorio del lóbulo cuadrado.','#de8663','Izquierdo'],
 ['Lóbulo caudado',/caudate_lobe/,'Posterior, entre el surco de la cava inferior y la fisura del ligamento venoso. Corresponde al segmento I.','Puede recibir ramas portales de ambos lados y drenar por venas cortas directamente a la cava inferior.'],
 ['Lóbulo cuadrado',/quadrate_lobe/,'Cara visceral, entre la fosa de la vesícula y la fisura del ligamento redondo, por delante del hilio.','Referencia morfológica de la parte inferior del segmento IV. Su irrigación suele depender del territorio izquierdo.'],
 ['Cápsula de Glisson',/liver_capsule/,'Capa fibrosa fina adherida al parénquima, profunda a la serosa donde esta existe. Sus prolongaciones acompañan a las ramas portales.','El tejido conjuntivo sostiene vasos y conductos. La distensión de la cápsula puede provocar dolor. Aíslala para observar su extensión.','#3c9db1','Cápsula de Glisson'],
 ['Hilio hepático',/porta_hepatis/,'Hendidura transversal de la cara visceral entre los lóbulos cuadrado y caudado.','Entran las ramas de la porta y de la arteria hepática y salen los conductos hepáticos. Las venas hepáticas drenan por otra vía hacia la cava.','#348766'],
 ['Ligamento falciforme',/falciform/,'Pliegue peritoneal entre hígado, diafragma y pared abdominal anterior.','Marca la división superficial de los lóbulos derecho e izquierdo. Su borde libre contiene el ligamento redondo, vestigio de la vena umbilical.','#cf9b37','Falciforme']
],'Liver',{angle:[.26,-.11,1],hidden:[4],shell:[4]})
add(45,'segmentos','Segmentos','La clasificación de Couinaud sigue la distribución portal y biliar. El IV agrupa dos subsegmentos. Rota el modelo para comparar las caras anterior y posterior.',[
 ['I · Caudado',/caudate_lobe/,'Detrás del hilio, adyacente a la cava.','Tiene drenaje venoso directo a la cava inferior.'],
 ['II · Lateral superior',/left_posterolateral/,'Porción lateral izquierda, posterior y superior.','Comparte el sector lateral izquierdo con el III.'],
 ['III · Lateral inferior',/left_anterolateral/,'Porción lateral izquierda, anterior e inferior.','Recibe ramas portales izquierdas, lateral al ligamento falciforme.'],
 ['IV · Medial izquierdo',/left_.*medial_segment/,'Entre el falciforme y el plano de la vena hepática media.','Se divide en IVa superior y IVb inferior. Este último se relaciona con la vesícula.'],
 ['V · Anterior inferior',/right_anteroinferior/,'Sector anterior derecho debajo del plano portal.','Se relaciona con la fosa de la vesícula biliar.'],
 ['VI · Posterior inferior',/right_posteroinferior/,'Porción posteroinferior derecha.','Comparte el pedículo sectorial posterior con el VII y se relaciona con el riñón derecho.'],
 ['VII · Posterior superior',/right_posterosuperior/,'Bajo la cúpula diafragmática, detrás del VIII.','Pertenece al sector posterior derecho. Gira el modelo para verlo junto a la región de la cava.'],
 ['VIII · Anterior superior',/right_anterosuperior/,'Sector anterior derecho, encima del V.','Las venas hepáticas media y derecha delimitan sus planos intersectoriales.']
],'Liver',{angle:[.28,.37,1]})
for(const p of views[45][1].parts)p.short='Seg. '+p.name.split(' ')[0]
tissue(45,'lobulillo','Lobulillo','En el lobulillo hepático clásico la sangre va de la periferia al centro. La bilis circula en dirección opuesta. Los tres tubos de cada vértice representan la tríada portal.',[
 ['Vena central','Centro del lobulillo clásico.','Recibe la sangre de los sinusoides y la conduce a venas colectoras, venas hepáticas y cava inferior.','#5367b0'],
 ['Rama de la vena porta','Vaso de mayor calibre del espacio porta.','Aporta sangre rica en nutrientes procedente del aparato digestivo. Se mezcla con sangre arterial en los sinusoides.','#427dc9','Rama portal'],
 ['Arteriola hepática','Vaso de menor luz y pared muscular junto a la rama portal.','Aporta oxígeno al tejido y al árbol biliar.','#d64355','Arteriola'],
 ['Conducto biliar','Revestido por colangiocitos en la periferia del lobulillo.','Recibe la bilis procedente de los canalículos a través de los conductillos de Hering.','#309963'],
 ['Sinusoides','Capilares discontinuos entre placas de hepatocitos.','Conducen sangre hacia la vena central y facilitan el intercambio a través del espacio de Disse.','#31a6b4'],
 ['Hepatocitos','Células poligonales en placas. Los puntos oscuros representan núcleos.','Producen bilis, albúmina y factores de coagulación. Regulan el metabolismo de glucosa y lípidos y transforman amoníaco en urea.','#d68b73'],
 ['Canalículos biliares','Canales formados por membranas apicales de hepatocitos vecinos.','Transportan bilis hacia los espacios porta, en dirección opuesta al flujo sanguíneo sinusoidal.','#91a92c','Canalículos']
])
tissue(45,'celulas','Células','Observa la interfaz entre la sangre y las placas de hepatocitos. El espacio de Disse separa el endotelio de los hepatocitos.',[
 ['Hepatocito','El polo sinusoidal presenta microvellosidades hacia Disse. El polo biliar forma canalículos con las células vecinas.','Intercambia metabolitos con el plasma y secreta bilis por un dominio de membrana distinto.'],
 ['Endotelio fenestrado','Lámina discontinua con poros frente a la luz del sinusoide.','Permite el paso de solutos y proteínas entre plasma y espacio perisinusoidal.'],
 ['Célula de Kupffer','Macrófago residente en la cara luminal del sinusoide.','Fagocita partículas y restos celulares y participa en la respuesta frente a material procedente del intestino.'],
 ['Célula estrellada de Ito','En el espacio de Disse, entre endotelio y hepatocitos.','Almacena vitamina A. Si se activa por una lesión persistente puede depositar colágeno y contribuir a la fibrosis.'],
 ['Eritrocitos','En la luz vascular, al otro lado del endotelio.','Transportan oxígeno. La sangre junto a la tríada tiene más oxígeno que la próxima a la vena central.','#b63249']
])
relation([45,40],'dig',/^(liver|gallbladder|duodenum|pancreas|pancreatic duct|stomach)$/,'Relaciones','Localiza la vesícula bajo el hígado y sigue la relación del estómago con el páncreas y el duodeno.')
add(49,'regiones','Regiones','Desde la curva del duodeno sigue la glándula hacia el bazo. Compara la salida de hormonas a la sangre y la de enzimas al intestino.',[
 ['Cabeza',/head_of_pancreas/,'Encajada en la curva en C del duodeno. El colédoco pasa por detrás o a través de ella.','Los conductos transportan jugo pancreático al duodeno. Una obstrucción del colédoco en esta región puede causar ictericia.'],
 ['Proceso unciforme',/uncinate/,'Proyección inferior de la cabeza que se dirige por detrás de los vasos mesentéricos superiores.','Los vasos mesentéricos sirven de referencia para distinguir esta prolongación del cuello.'],
 ['Cuello',/neck_of_pancreas/,'Puente corto entre cabeza y cuerpo. Detrás se forma habitualmente la porta por la unión de las venas esplénica y mesentérica superior.','El conducto principal atraviesa esta región y reúne el jugo pancreático de los segmentos más distales.'],
 ['Cuerpo',/body_of_pancreas/,'Detrás del estómago, a la izquierda del cuello, cerca del trayecto de la arteria esplénica.','Los lobulillos contienen acinos exocrinos e islotes endocrinos dispersos. El conducto de Wirsung recorre la glándula.'],
 ['Cola',/tail_of_pancreas/,'Extremo izquierdo próximo al hilio del bazo, en el ligamento esplenorrenal.','Contiene numerosos islotes endocrinos. También posee acinos y conductos exocrinos.']
],'Pancreas',{angle:[.48,.13,1]})
tissue(49,'islote','Islote de Langerhans','Las células endocrinas se mezclan alrededor de capilares fenestrados. Elige una para relacionar cada hormona con su órgano diana. Las proporciones son ilustrativas.',[
 ['β · Insulina y amilina','Las células beta son las más abundantes del islote. Un aumento de glucosa favorece su secreción.','La insulina facilita la captación de glucosa en músculo y tejido adiposo y reduce la producción hepática de glucosa. La amilina ayuda a retrasar el vaciado gástrico.','#279e9e','β · Insulina'],
 ['α · Glucagón','Las células alfa están intercaladas con otras células endocrinas. Predomina su efecto en el ayuno.','El glucagón estimula en el hígado la glucogenólisis y la gluconeogénesis, lo que aumenta la disponibilidad de glucosa en sangre.','#df7756'],
 ['δ · Somatostatina','Células delta próximas a las alfa y beta.','La somatostatina actúa localmente e inhibe la liberación de insulina y glucagón. Modula las oscilaciones de la secreción del islote.','#976bcb'],
 ['PP · Polipéptido pancreático','Células PP, F o gamma, especialmente abundantes en la porción de la cabeza de origen ventral.','El polipéptido pancreático modula la secreción exocrina y la función digestiva. Su liberación aumenta después de comer.','#e8a328','Células PP'],
 ['ε · Grelina','Las células épsilon son muy escasas en el páncreas adulto. El estómago es la principal fuente de grelina circulante.','La grelina interviene en las señales de hambre y en la liberación de hormona del crecimiento. Su papel local en el islote sigue en estudio.','#5285d2'],
 ['Red capilar','Capilares fenestrados entre los cordones endocrinos.','Las hormonas pasan al torrente sanguíneo y llegan al hígado por la circulación portal. No usan el conducto pancreático.','#bd405b']
])
tissue(49,'acinos','Acinos y conductos','Compara la secreción exocrina con la del islote. Desde los acinos sigue el conducto intercalado hasta ramas de mayor calibre.',[
 ['Células acinares','Células piramidales alrededor de una luz pequeña, con retículo endoplasmático rugoso basal.','Secretan amilasa, lipasa y precursores de proteasas. La colecistoquinina favorece la secreción de enzimas.'],
 ['Gránulos de secreción','Acumulados en el polo apical de la célula acinar.','Liberan su contenido por exocitosis. El tripsinógeno se activa en el duodeno por acción de la enteropeptidasa.'],
 ['Células centroacinares','Inicio del sistema de conductos dentro del acino.','Junto con otras células ductales contribuyen a la secreción de agua y bicarbonato.'],
 ['Conductos','Ramas de calibre creciente que convergen hacia el conducto principal de Wirsung.','La secretina estimula el aporte de bicarbonato, que neutraliza el quimo ácido en el duodeno y facilita la actividad enzimática.']
])
relation(49,'dig',/^(pancreas|pancreatic duct|duodenum)$/,'Wirsung','Selecciona el conducto pancreático para observar su trayecto interno. Sigue su llegada al duodeno.')

macro(41,'Heart',[
 ['Aurícula derecha',/right_cardiac_atrium/,'Recibe sangre de las cavas y del seno coronario. La conduce a la tricúspide.'],
 ['Ventrículo derecho',/right_ventricle/,'Bombea hacia el tronco pulmonar durante la sístole. Su pared es más fina que la del izquierdo.'],
 ['Aurícula izquierda',/left_cardiac_atrium/,'Cavidad posterior que recibe sangre oxigenada desde las venas pulmonares.'],
 ['Ventrículo izquierdo',/left_ventricle/,'Forma el ápice e impulsa sangre hacia la aorta. La presión sistémica exige una pared muscular gruesa.'],
 ['Tabique interventricular',/interventricular_septum/,'Separa los ventrículos y contiene parte del sistema de conducción.']
],{title:'Cavidades',hidden:[4]})
add(41,'valvulas','Válvulas','Distingue las válvulas auriculoventriculares de las semilunares. Se abren y cierran por gradientes de presión.',[
 ['Tricúspide',/tricuspid/,'Entre aurícula y ventrículo derechos.','Permite el llenado en diástole e impide el reflujo en sístole.'],
 ['Pulmonar',/pulmonary_valve/,'Salida del ventrículo derecho.','Se abre cuando la presión ventricular supera a la del tronco pulmonar.'],
 ['Mitral',/mitral/,'Entre aurícula y ventrículo izquierdos.','Sus dos valvas se cierran en sístole. Las cuerdas tendinosas limitan su desplazamiento.'],
 ['Aórtica',/aortic_valve/,'Entre ventrículo izquierdo y aorta.','Sus valvas semilunares evitan el retorno de sangre a la cavidad ventricular en diástole.'],
 ['Músculos papilares',/papillary_muscle/,'Proyecciones musculares de la pared ventricular.','Tensan las cuerdas tendinosas de las válvulas auriculoventriculares durante la sístole.']
],'Heart',{angle:[.25,1,.4]})
relation([41,91],'car',/coronary|cardiac vein|wall of heart|posterior veins of left ventricle/,'Coronarias','Sigue las coronarias derecha e izquierda. Identifica el surco interventricular anterior y gira el corazón para localizar el seno coronario.')
// Primero se presenta la región del tema. El árbol completo permite situarla después.
const regions=[
 [83,/aorta|brachiocephalic artery|common carotid|subclavian artery|celiac|common iliac/,'Aorta y ramas','Sigue la aorta ascendente, el arco y la aorta descendente. Busca las dos ilíacas comunes en su bifurcación.'],
 [84,/descending aorta|gastric|hepatic|splenic|mesenteric|celiac|renal artery/,'Abdomen','Distingue las ramas impares que llegan al tubo digestivo de las dos arterias renales.'],
 [85,/aorta|trunk of right coronary|stem of left coronary|pulmonary artery|brachiocephalic artery|common carotid|subclavian artery/,'Tórax','Compara la salida de las coronarias con el origen de las ramas del arco aórtico. La aorta descendente se prolonga hasta el abdomen.'],
 [86,/common carotid|brachiocephalic artery|arch of aorta/,'Origen carotídeo','Compara los orígenes de las carótidas comunes. Elige «Vasos de la región» para ver el conjunto vascular de la cabeza.'],
 [87,/subclavian artery|brachiocephalic artery|arch of aorta/,'Origen subclavio','Busca la subclavia en cada lado. Al cruzar el borde lateral de la primera costilla pasa a llamarse axilar. Aquí se ve solo el trayecto proximal.'],
 [88,/descending aorta|common iliac artery|external iliac artery/,'Origen ilíaco','Sigue la ilíaca externa hacia el ligamento inguinal. Más allá de ese límite se denomina femoral. Aquí se ve el trayecto proximal.'],
 [89,/descending aorta|iliac artery/,'Pelvis','La ilíaca común se divide en una rama interna y otra externa. Compara los destinos de ambas.'],
 [90,/common carotid|brachiocephalic artery|arch of aorta/,'Carótidas comunes','La derecha nace habitualmente del tronco braquiocefálico. La izquierda suele partir del arco aórtico.'],
 [92,/inferior vena cava|renal vein|iliac vein/,'Cava inferior','Sigue el retorno desde las dos ilíacas comunes y localiza las desembocaduras renales.'],
 [94,/superior vena cava|brachiocephalic vein|jugular|subclavian vein/,'Cava superior','Identifica la unión de las venas braquiocefálicas y remonta cada una hacia la subclavia y la yugular interna.'],
 [95,/renal vein|splenic vein|mesenteric vein|inferior vena cava|common iliac vein/,'Abdomen','Compara el drenaje hacia la cava con el retorno portal. La esplénica y la mesentérica superior se unen para formar la porta, ausente en este conjunto.'],
 [96,/superior vena cava|coronary sinus|brachiocephalic vein|pulmonary vein|cardiac vein/,'Tórax','Compara los afluentes de la cava superior con el drenaje venoso del miocardio y el retorno de los pulmones.'],
 [97,/subclavian vein|brachiocephalic vein|superior vena cava/,'Retorno subclavio','Identifica las subclavias y las venas braquiocefálicas. Esta selección muestra solo el retorno proximal.'],
 [98,/external iliac vein|common iliac vein|inferior vena cava/,'Retorno ilíaco','El retorno profundo del miembro continúa hacia la vena ilíaca externa. Aquí se representa el tramo proximal.'],
 [99,/iliac vein|inferior vena cava/,'Pelvis','Sigue el retorno por la ilíaca interna hasta su unión con la externa. La ilíaca común recibe sangre de ambas.']
]
for(const [id,re,title,guide] of regions)relation(id,'car',re,title,guide)
relation([83,84,85,86,87,88,89,90],'car',/aorta|artery|arteries/i,'Árbol arterial','Sigue las principales ramas del arco y de la aorta abdominal. Esta selección de arterias proximales se complementa con las ramas de los miembros en el atlas corporal.')
relation([92,94,95,96,97,98,99],'car',/vena cava|vein|coronary sinus/,'Retorno venoso','Compara las tributarias de ambas venas cavas con las venas que drenan al corazón y las que contribuyen al sistema porta.')
relation(93,'car',/pulmonary|wall of heart/,'Circuito pulmonar','El ventrículo derecho impulsa sangre hacia los pulmones por el tronco pulmonar. Las venas pulmonares devuelven la sangre a la aurícula izquierda.')
macro(42,'Kidney_L',[
 ['Corteza',/outer_cortex/,'Bajo la cápsula. Alberga corpúsculos renales y túbulos contorneados.'],
 ['Columnas renales',/renal_column/,'Extensiones corticales entre las pirámides por donde pasan vasos interlobares.'],
 ['Pirámides medulares',/renal_pyramid/,'Contienen asas de Henle y conductos colectores que contribuyen al gradiente osmótico medular.'],
 ['Papilas',/renal_papilla/,'Vértices de las pirámides. Los conductos papilares vierten orina en los cálices menores.'],
 ['Hilio renal',/hilum/,'Depresión medial que comunica con el seno renal. Por ella pasan vasos y pelvis renal.'],
 ['Cápsula fibrosa',/kidney_capsule/,'Envoltura de tejido conjuntivo que cubre la superficie del riñón.']
],{hidden:[1,2,3,5],shell:[5],angle:[-.6,.15,1],guide:'Riñón izquierdo. Usa el corte para exponer la médula o selecciona las pirámides para verlas a través de la corteza.'})
for(const id of [42,60])add(id,'orina','Vía urinaria','Desde las papilas renales sigue la orina por los cálices menores y mayores hasta la pelvis renal y el uréter izquierdo.',[
 ['Cálices menores',/minor_calyx/,'Rodean las papilas.','Recogen la orina de los conductos papilares.'],
 ['Cálices mayores',/major_calyx/,'Ramas formadas por la convergencia de cálices menores.','Conducen orina hacia la pelvis.'],
 ['Pelvis renal',/renal_pelvis/,'Embudo en el seno renal.','Se estrecha en la unión pieloureteral.'],
 ['Uréter',/_ureter_l/,'Conducto retroperitoneal revestido por urotelio.','Ondas de músculo liso impulsan la orina hacia la vejiga.']
],'Ureter_L')
macro(61,'Urinary_Bladder',[
 ['Cúpula',/dome/,'Porción superior distensible que asciende con el llenado.'],
 ['Base',/base/,'Superficie posterior de la vejiga, asociada a la entrada de los uréteres.'],
 ['Trígono',/trigone/,'Área lisa entre los dos orificios ureterales y el orificio uretral interno.'],
 ['Orificios ureterales',/ureteral_orifice/,'La entrada oblicua a través de la pared ayuda a limitar el reflujo.'],
 ['Cuello',/neck/,'Región inferior que continúa con la uretra.']
],{angle:[.4,-.3,-1]})
relation([42,60,61],'uri',/kidney|ureter|bladder|urethra/,'Trayecto','Localiza ambos riñones y sigue el curso de los uréteres hasta la vejiga. La uretra es masculina en este modelo.')
relation([46,35,59],'res',/lung|bronchus|trachea/,'Lóbulos y vías','Compara los tres lóbulos derechos con los dos izquierdos. El bronquio principal derecho es más vertical. La língula forma parte del lóbulo superior izquierdo.')
macro(35,'v1.4/models/3d-vh-m-main-bronchus.glb',[
 ['Bronquio derecho',/right_main/,'Más corto, ancho y vertical. Se divide en tres bronquios lobares.'],
 ['Bronquio izquierdo',/left_main/,'Más largo y oblicuo. Pasa bajo el arco aórtico hacia el hilio izquierdo.'],
 ['Cartílago bronquial',/cartilage/,'Sostiene la pared y limita el colapso de la vía aérea.']
])
macro(44,'v1.4/models/3d-vh-m-larynx.glb',[
 ['Cartílago tiroides',/thyroid/,'Cartílago en escudo que protege la glotis. La glándula tiroides es una estructura distinta.'],
 ['Cricoides',/cricoid/,'Anillo completo bajo el cartílago tiroides, encima de la tráquea.'],
 ['Epiglotis',/epiglo/,'Lámina elástica que participa en la protección de la vía aérea al tragar.'],
 ['Aritenoides',/arytenoid/,'Cartílagos móviles que modifican la posición de los pliegues vocales.'],
 ['Corniculados',/corniculate/,'Pequeños cartílagos sobre el vértice de los aritenoides.']
])
macro(59,'v1.4/models/3d-vh-m-trachea.glb',[
 ['Pared traqueal',/trachea$/,'La mucosa ciliada moviliza moco y partículas en dirección a la faringe.'],
 ['Anillos',/cartilage/,'Piezas de cartílago hialino abiertas hacia la pared posterior, junto al esófago.'],
 ['Carina',/carina/,'Cresta de la bifurcación bronquial. Su estimulación puede desencadenar tos.']
])
macro([31,43],'SBU_M_Intestine_Large.glb',[
 ['Ciego y válvula ileocecal',/caecum|ileocecal/,'Reciben el contenido del íleon en el cuadrante inferior derecho.'],
 ['Apéndice',/appendix/,'Tubo de fondo ciego con abundante tejido linfoide unido al ciego.'],
 ['Colon ascendente',/ascending_colon|hepatic_flexure/,'Sube por la derecha hasta la flexura hepática. Participa en la absorción de agua y electrolitos.'],
 ['Colon transverso',/transverse_colon/,'Cruza entre las flexuras derecha e izquierda y está suspendido del mesocolon transverso.'],
 ['Colon descendente',/descending_colon|splenic_flexure/,'Desciende desde la flexura esplénica por la izquierda.'],
 ['Sigmoide',/sigmoid/,'Segmento móvil con forma de S que continúa con el recto.'],
 ['Recto',/rectum/,'Tramo del intestino grueso posterior al colon que almacena las heces antes de la defecación.']
])
macro(54,'Small_Intestine',[
 ['Duodeno',/duoden|papilla|sphincter/,'Rodea la cabeza del páncreas. Recibe bilis y jugo pancreático en la porción descendente.'],
 ['Yeyuno',/jejunum/,'Los pliegues circulares y las vellosidades aumentan la superficie de absorción de nutrientes.'],
 ['Íleon',/ileum/,'El íleon terminal absorbe sales biliares y vitamina B12 unida al factor intrínseco. Contiene placas de Peyer.']
])
relation([37,56],'dig',/^(esophagus|stomach|duodenum|pancreas|liver)$/,'Tránsito','Sigue el bolo desde el esófago hasta el estómago. El píloro comunica el estómago con el duodeno. Ubica el páncreas detrás del estómago.')
relation(78,'dig',/tooth|gingiva/,'Dentición','Distingue los incisivos, caninos, premolares y molares. Este modelo no representa las terceras molares.')
macro(55,'Spleen',[
 ['Cara diafragmática',/diaphragmatic/,'Convexa, próxima al diafragma y al tórax inferior izquierdo.'],
 ['Cara gástrica',/gastric/,'Impresión del fondo del estómago en la superficie visceral.'],
 ['Cara renal',/renal/,'Se relaciona con el polo superior del riñón izquierdo.'],
 ['Cara cólica',/colic/,'Vecina a la flexura izquierda del colon.'],
 ['Hilio esplénico',/hilum/,'Entrada y salida de vasos esplénicos, cercana a la cola pancreática.']
],{angle:[-.9,-.35,.7]})
macro(57,'Thymus',[
 ['Lóbulo derecho',/lobe_r/,'En el mediastino anterior. Los tabiques conjuntivos delimitan lobulillos con corteza y médula.'],
 ['Lóbulo izquierdo',/lobe_l/,'Comparte con el derecho la función de madurar linfocitos T. El tamaño del timo cambia con la edad.']
])
macro(38,'Eye_L',[
 ['Córnea',/_cornea_l/,'Superficie anterior transparente que aporta gran parte de la refracción ocular.'],
 ['Iris',/iris/,'Diafragma pigmentado que regula el diámetro pupilar.'],
 ['Cristalino',/_lens_l$/,'Lente biconvexa que ajusta su curvatura durante la acomodación.'],
 ['Cuerpo ciliar',/ciliary/,'Modifica la tensión de las fibras zonulares y produce humor acuoso.'],
 ['Humor vítreo',/vitreous/,'Gel transparente entre el cristalino y la retina.'],
 ['Retina',/retina/,'Los bastones y conos transforman la luz en señales que procesan los circuitos retinianos.'],
 ['Coroides',/choroid/,'Capa vascular que nutre la retina externa.'],
 ['Esclerótica',/_sclera_l/,'Cubierta fibrosa resistente donde se insertan los músculos extraoculares.']
],{hidden:[2,3,4,5,6],shell:[0,4,7],showShell:true,angle:[-.75,.26,1]})
macro(62,'VH_F_Uterus.glb',[
 ['Fondo',/fundus/,'Porción superior, por encima de la entrada de las trompas.'],
 ['Cuerpo',/wall_of_uterus|body_of_uterus/,'Su pared incluye endometrio y miometrio. En la cavidad uterina puede implantarse el blastocisto.'],
 ['Cuernos',/cornua/,'Extremos superolaterales en continuidad con las trompas uterinas.'],
 ['Segmento inferior',/lower_uterine/,'Región de transición hacia el cuello que se expande durante la gestación.'],
 ['Cuello uterino',/cervix|cervical_os/,'El canal cervical comunica la cavidad uterina y la vagina mediante los orificios interno y externo.']
])
macro(39,'VH_F_Fallopian_Tube_L.glb',[
 ['Fimbrias',/fibria|fimbria/,'Proyecciones que ayudan a captar el ovocito liberado por el ovario.'],
 ['Infundíbulo',/infundibulum/,'Extremo en embudo abierto a la cavidad peritoneal.'],
 ['Ampolla',/ampulla/,'Porción amplia, sitio más frecuente de la fecundación.'],
 ['Istmo',/isthmus/,'Tramo medial estrecho y muscular próximo al útero.']
])
macro(52,'Prostate',[
 ['Zona periférica',/peripheral_zone/,'Porción posterior y lateral de la glándula.'],
 ['Zona central',/central_zone/,'En la base, alrededor de los conductos eyaculadores.'],
 ['Zona de transición',/transition_zone/,'Rodea la uretra proximal. Es el sitio habitual de la hiperplasia prostática benigna.'],
 ['Estroma anterior',/anterior_fibromuscular/,'Tejido muscular y fibroso anterior con escaso componente glandular.'],
 ['Conducto eyaculador',/ejaculatory_duct/,'Atraviesa la próstata y desemboca en la uretra prostática.']
])
relation([47,52],'rep',/testis|epididymis|deferent duct|seminal vesicle|prostate/,'Vías espermáticas','Los espermatozoides maduran en el epidídimo. Siguen por el deferente hasta la unión con el conducto de la vesícula seminal.')
macro(3,'Knee_L',[
 ['Fémur',/_femur_l$/,'Los cóndilos distales articulan con la tibia.'],
 ['Tibia',/_tibia_l$/,'Sus platillos reciben la carga transmitida desde el fémur.'],
 ['Peroné',/fibula_l/,'Lateral a la tibia. Su cabeza recibe la inserción del ligamento colateral fibular.'],
 ['Rótula',/patella_l/,'Hueso sesamoideo que aumenta el brazo de palanca del cuádriceps.'],
 ['Meniscos',/meniscus/,'Fibrocartílago entre tibia y fémur que distribuye las cargas.'],
 ['Cartílago articular',/articular_cartilage/,'Superficie de baja fricción sobre los extremos óseos.']
])
macro(29,'Spinal_Cord',[
 ['Cervical',/cervical/,'Ocho segmentos para siete vértebras cervicales. C3 a C5 contribuyen al nervio frénico.'],
 ['Torácica',/thoracic/,'Doce segmentos. Las astas laterales contienen neuronas simpáticas preganglionares.'],
 ['Lumbar',/lumbar/,'Cinco segmentos. Participan en el control de los miembros inferiores.'],
 ['Sacra',/sacral/,'Cinco segmentos. S2 a S4 contribuyen al control parasimpático de las vísceras pélvicas.']
],{guide:'Distingue los segmentos de los niveles vertebrales. Esta malla abarca los segmentos cervicales a sacros y omite el coccígeo.'})

// Piezas relacionadas por región. Las parejas conservan el lado anatómico del sujeto.
const skeletal={
 0:/left (talus|calcaneus|fibula|tibia)$/,1:/left (radius|ulna|humerus)$/,2:/left (hip bone|femur)$|sacrum/,
 3:/left (patella|tibia|fibula|femur)$/,4:/left (humerus|scapula|clavicle)$/,5:/left (radius|ulna|scaphoid|lunate|triquetrum|pisiform|trapezi|capitate|hamate)/,
 64:/^atlas$|^axis$|cervical vertebra|disk of axis/,65:/clavicle|manubrium|scapula/,66:/left.*(tarsal|talus|calcaneus|foot|cuneiform|cuboid|navicular)|navicular bone of left/,
 67:/left (humerus|radius|ulna|scaphoid|lunate)$/,68:/left (.*carpal|scaphoid|lunate|triquetrum|pisiform|trapezi|capitate|hamate|.*hand)/,
 69:/mandible|maxilla|temporal bone|zygomatic bone/,70:/left (patella|tibia|femur)$/,71:/lumbar vertebra|sacrum/,
 72:/hip bone|sacrum|coccyx/,73:/ rib$|sternum|manubrium|costal cartilage/,74:/left (tibia|fibula|talus|patella|femur)$/,
 75:/left (humerus|clavicle|scapula)$/,76:/frontal bone|occipital bone|sphenoid|temporal bone|ethmoid|mandible|parietal bone|zygomatic|lacrimal bone|nasal bone|maxilla|palatine bone|nasal concha|vomer/,
 77:/manubrium|body of sternum|xiphoid|costal cartilage/,79:/left (femur|patella|tibia|hip bone)$/,80:/thoracic vertebra/,81:/left (humerus|radius|ulna|scapula|clavicle)$/,
 costal_cartilages:/costal cartilage|manubrium|body of sternum|xiphoid/
}
for(const [k,re] of Object.entries(skeletal)){
 const id=k==='costal_cartilages'?k:+k
 relation(id,'esq',re,'Huesos y relaciones',fichas[id][1])
}
const muscle={
 6:/oblique$|abdominis|linea alba|pyramidalis/,7:/latissimus|rhomboid|multifidus|iliocostalis/,8:/soleus|gastrocnemius|plantaris|calcaneal tendon/,
 9:/pectoralis|subclavius|serratus anterior/,10:/deltoid/,11:/diaphragm|intercostal muscle/,12:/of left foot|left .*hallucis|left flexor digitorum brevis/,
 13:/left .*carpi|left .*pronator|left brachioradialis|left supinator|left .*digitorum profundus/,14:/gluteus|piriformis|gemellus/,15:/femoris.*head|biceps femoris|semitendinosus|semimembranosus/,
 16:/of left hand|left .*pollicis brevis|left opponens pollicis/,17:/iliacus|psoas major|quadratus lumborum/,18:/adductor (brevis|longus|magnus|minimus)|pectineus|gracilis/,
 19:/intercostal muscle|diaphragm/,20:/sternocleidomastoid|scalenus|sternohyoid|omohyoid/,21:/coccygeus|levator ani|puborectalis|anal sphincter/,
 22:/vastus|rectus femoris/,23:/supraspinatus|infraspinatus|teres minor|subscapularis/,24:/tibialis anterior|extensor hallucis longus|extensor digitorum longus|fibularis tertius/,
 25:/deltoid|teres major|teres minor|supraspinatus|infraspinatus|subscapularis/,26:/part of .*trapezius|levator scapulae/,27:/biceps brachii|triceps brachii|coracobrachialis| brachialis$/
}
for(const [k,re] of Object.entries(muscle))relation(+k,'mus',re,'Músculos',fichas[k][1])
tissue(100,'raices','Raíces y ramos','Una mitad del segmento medular en vista oblicua. Compara las dos raíces antes de la unión con los ramos que salen del nervio mixto.',[
 ['Médula espinal','Porción del sistema nervioso central. Las raicillas se distribuyen a ambos lados de la médula. En el esquema se muestra un solo lado.',null,'#cb9061','Médula'],
 ['Raíz posterior','Conduce información sensitiva hacia la médula. Las neuronas aferentes tienen su soma en el ganglio espinal.',null,'#417bcd','Raíz dorsal'],
 ['Ganglio espinal','Engrosamiento de la raíz posterior. Contiene cuerpos de neuronas sensitivas seudounipolares.',null,'#1e9690','Ganglio'],
 ['Raíz anterior','Conduce fibras eferentes desde la médula. Incluye fibras motoras somáticas y, en ciertos niveles, autónomas preganglionares.',null,'#df5d61','Raíz ventral'],
 ['Nervio espinal mixto','Tramo corto donde se reúnen las fibras sensitivas y motoras. Después se divide en ramos.',null,'#855ac4','Nervio mixto'],
 ['Ramo posterior','Contiene fibras de ambos tipos y se distribuye por músculos profundos y piel de la espalda.',null,'#b79a29','Ramo dorsal'],
 ['Ramo anterior','Ramo mixto que alcanza la pared anterolateral del tronco y los miembros. Muchos ramos anteriores se combinan en plexos.',null,'#bb5283','Ramo ventral']
],{angle:[.06,.17,1]})
tissue(101,'braquial','Plexo braquial','Esquema de las conexiones principales. Desde la izquierda, sigue los ramos anteriores C5 a T1, los tres troncos y sus divisiones. Gira para separar los planos anterior y posterior.',[
 ['Ramos anteriores C5–T1','De arriba abajo aparecen C5, C6, C7, C8 y T1. Son los cinco aportes habituales al plexo.',null,'#367fc7','C5–T1'],
 ['Tronco superior','Se forma al unirse los ramos anteriores de C5 y C6.',null,'#bb5b77','Superior'],
 ['Tronco medio','Continuación del ramo anterior de C7.',null,'#de9230','Medio'],
 ['Tronco inferior','Se forma habitualmente con C8 y T1.',null,'#23988b','Inferior'],
 ['Divisiones anteriores','Cada tronco aporta una. Las dos superiores se reúnen en el fascículo lateral. La inferior continúa como fascículo medial.',null,'#d37555','Div. anteriores'],
 ['Divisiones posteriores','Las tres divisiones posteriores convergen para formar el fascículo posterior.',null,'#7c6ec8','Div. posteriores'],
 ['Fascículo lateral','Se sitúa lateral a la segunda porción de la arteria axilar. Origina el musculocutáneo y la raíz lateral del mediano.',null,'#a94b50','F. lateral'],
 ['Fascículo posterior','Detrás de la segunda porción de la arteria axilar. Origina los nervios axilar y radial, entre otros.',null,'#395896','F. posterior'],
 ['Fascículo medial','Continúa la división anterior del tronco inferior. Aporta el nervio ulnar y la raíz medial del mediano.',null,'#289662','F. medial'],
 ['Nervio musculocutáneo','Inerva el compartimento anterior del brazo y participa en la flexión del codo. Su continuación sensitiva llega a la cara lateral del antebrazo.',null,'#be5260','Musculocutáneo'],
 ['Nervio mediano','Recibe una raíz del fascículo lateral y otra del medial. Inerva gran parte de los flexores del antebrazo y participa en la oposición del pulgar.',null,'#ca8420','Mediano'],
 ['Nervio ulnar o cubital','Procede del fascículo medial. Inerva la mayoría de los músculos intrínsecos de la mano, incluidos los interóseos.',null,'#098378','Ulnar'],
 ['Nervio axilar','Se dirige hacia el cuello quirúrgico del húmero. Inerva el deltoides y el redondo menor.',null,'#a155a3','Axilar'],
 ['Nervio radial','Sale del fascículo posterior. Inerva la musculatura extensora del brazo y del antebrazo.',null,'#4a96b7','Radial']
],{angle:[.04,.19,1]})
tissue(102,'lumbosacro','Plexo lumbosacro','Diagrama de conexiones seleccionadas. Se representan de arriba abajo los ramos L2 a S3 que contribuyen al femoral, al obturador y al ciático. La distancia entre piezas no está a escala.',[
 ['Ramos anteriores L2–L4','Los tres ramos superiores de este esquema contribuyen al origen de los nervios femoral y obturador.',null,'#4080bc','L2–L4'],
 ['Nervio femoral','Recibe divisiones posteriores de L2 a L4. Inerva el cuádriceps, principal extensor de la rodilla.',null,'#c25461','Femoral'],
 ['Nervio obturador','Se forma de las divisiones anteriores de L2 a L4. Atraviesa el conducto obturador y llega al compartimento medial del muslo.',null,'#229887','Obturador'],
 ['Tronco lumbosacro','Parte de L4 se une a L5 y desciende hacia el plexo sacro. Conecta así los dos territorios.',null,'#9372bc','Tronco L4–L5'],
 ['Ramos anteriores S1–S3','Estos ramos contribuyen con el tronco lumbosacro a formar el ciático. El plexo sacro también contiene otras ramas omitidas en el esquema.',null,'#ae7551','S1–S3'],
 ['Nervio ciático','Reúne fibras L4–S3 y desciende por la cara posterior del muslo. Sus componentes tibial y fibular común pueden separarse a distintas alturas.',null,'#d2942a','Ciático'],
 ['Nervio tibial','Componente del ciático que participa en la flexión plantar e inerva la musculatura de la planta del pie.',null,'#387ba2','Tibial'],
 ['Nervio fibular común','También llamado peroneo común. Rodea el cuello del peroné y se divide en fibular superficial y profundo. Este último inerva los dorsiflexores del pie.',null,'#b55291','Fibular común']
],{angle:[.05,.15,1]})
tissue([28,100,101,102],'nervio','Nervio periférico','Desde el conjunto del nervio hasta una fibra mielinizada.',[
 ['Epineuro','Envoltura externa de tejido conjuntivo que aloja vasos.'],
 ['Fascículos','Haces de fibras rodeados por perineuro, que participa en la barrera hematonerviosa.'],
 ['Fibra mielinizada','Una célula de Schwann envuelve un segmento del axón. Entre segmentos quedan nodos de Ranvier.'],
 ['Axón','Prolongación que conduce potenciales de acción. El endoneuro rodea las fibras individuales.']
],{shape:'haz'})
tissue(systems.Muscular,'musculo','Fibras musculares','Ampliación de músculo esquelético. Compara el órgano, los fascículos y el interior de una fibra.',[
 ['Epimisio','Capa externa de tejido conjuntivo que envuelve el músculo. Se continúa con el tejido de los tendones.'],
 ['Fascículos','Grupos de fibras rodeados de perimisio que transporta vasos y ramas nerviosas.'],
 ['Fibra muscular','Célula multinucleada rodeada por endomisio. La excitación del sarcolema desencadena la liberación de calcio.'],
 ['Miofibrillas','Contienen sarcómeros consecutivos. La interacción de actina y miosina permite generar fuerza.']
],{shape:'haz'})
tissue(systems['Óseo'].filter(i=>i!==78&&typeof i==='number'),'osteona','Hueso compacto','Observa una osteona ampliada de la capa compacta del hueso. Compara el canal central y las láminas que lo rodean.',[
 ['Conducto de Havers','Contiene vasos y nervios. Los conductos perforantes conectan osteonas vecinas.'],
 ['Laminillas','Capas concéntricas de matriz mineralizada con fibras de colágeno de orientación variable.'],
 ['Osteocitos','Células dentro de lagunas que mantienen la matriz y detectan carga mecánica.'],
 ['Canalículos','Comunican lagunas y permiten el intercambio a través de prolongaciones de los osteocitos.']
])
tissue(systems.Articulaciones,'sinovial','Articulación sinovial','Corte de referencia de una articulación móvil. La forma de las superficies cambia según la articulación.',[
 ['Hueso subcondral','Soporta y distribuye la carga debajo del cartílago.'],
 ['Cartílago articular','Superficie lisa y avascular sobre los extremos articulares.'],
 ['Cavidad sinovial','Contiene una fina película de líquido sinovial que lubrica y nutre el cartílago.'],
 ['Cápsula','Su capa fibrosa limita movimientos excesivos. La membrana sinovial reviste las superficies internas no articulares.']
])
for(const id of systems.Cardiovascular.filter(i=>i!==41)){
 const vein=[92,94,95,96,97,98,99].includes(id)
 tissue(id,'vaso',vein?'Pared venosa':'Pared arterial','Observa las túnicas del vaso de referencia desde la luz hacia afuera.',[
 ['Íntima','El endotelio separa la sangre de la pared y participa en la regulación del tono y la coagulación.'],
 ['Media',vein?'Contiene músculo liso, en general menos desarrollado que en la arteria correspondiente.':'Contiene músculo liso y fibras elásticas. Las grandes arterias amortiguan la presión pulsátil y las musculares distribuyen el flujo.'],
 ['Adventicia','Tejido conjuntivo externo que ancla el vaso. En los grandes vasos incluye pequeños vasos nutricios y nervios.']
 ],{shape:'tubo'})
}
for(const id of [35,37,43,56,60,62,63])tissue(id,'pared','Capas','Corte parcial de la pared. Sigue las capas desde la luz hacia el exterior.',organs[id].slice(0,3),{shape:'tubo'})
tissue(31,'pared','Capas','Pared del apéndice. Observa el tejido linfoide próximo a la luz.',[...organs[31].slice(1),['Serosa','Peritoneo visceral que cubre la superficie externa.']],{shape:'tubo'})
tissue(61,'pared','Capas','Explora la pared de la cúpula vesical.',[organs[61][0],organs[61][2],['Serosa','El peritoneo reviste la cara superior. Otras regiones presentan adventicia.']],{shape:'tubo'})
tissue(39,'pared','Capas','La trompa combina transporte por cilios y actividad muscular.',[
 ['Mucosa','Los pliegues poseen células ciliadas y secretoras que ayudan al transporte y nutrición del ovocito.'],
 ['Muscular','Las contracciones de músculo liso favorecen el desplazamiento hacia el útero.'],
 ['Serosa','El peritoneo visceral cubre el exterior del conducto.']
],{shape:'tubo'})
tissue(82,'piel','Piel y anexos','Reconoce la piel y el tejido subcutáneo por debajo de ella.',[...organs[82],['Pelo y folículo','El tallo sale a la superficie y la raíz se aloja en el folículo.'],['Glándula sudorípara','Su porción secretora enrollada produce sudor que llega a la superficie por un conducto.']])
tissue(30,'zonas','Corteza y médula','De la superficie al centro de la suprarrenal. Compara los esteroides corticales con las catecolaminas medulares.',organs[30],{shape:'capas'})
tissue(57,'lobulillo-timico','Lobulillo','Desde la periferia al centro de un lobulillo tímico.',organs[57],{shape:'capas'})
tissue(55,'pulpa','Pulpa esplénica','Detalle de una región de pulpa blanca rodeada de pulpa roja.',organs[55],{shape:'capas'})
tissue(105,'ganglio','Ganglio linfático','Del exterior hacia la médula. La linfa llega por vasos aferentes y sale por el eferente en el hilio.',[
 ['Cápsula','Forma trabéculas de sostén. Por debajo discurre el seno subcapsular.'],
 ['Corteza','Los folículos ricos en linfocitos B pueden formar centros germinales.'],
 ['Paracorteza','Abundan linfocitos T, células dendríticas y vénulas de endotelio alto.'],
 ['Médula','Los cordones contienen células plasmáticas y los senos conducen la linfa hacia el hilio.']
],{shape:'capas'})
tissue(103,'foliculo','Folículo tiroideo','En la tiroides el folículo rodea una reserva extracelular de precursores hormonales.',[
 ['Coloide','Contiene tiroglobulina yodada, que permite almacenar precursores de T3 y T4.'],
 ['Células foliculares','Captan yoduro. Bajo regulación de la TSH producen y liberan hormonas tiroideas que intervienen en metabolismo y crecimiento.'],
 ['Células C','Las células parafoliculares producen calcitonina y no contactan directamente con el coloide.'],
 ['Capilar','El intercambio con la sangre permite recibir TSH y liberar T3 y T4.']
])
tissue(54,'vellosidad','Vellosidad','Cada vellosidad proyecta la mucosa hacia la luz intestinal. Compara la vía venosa y la linfática.',[
 ['Enterocitos','Células absortivas cuyo borde en cepillo aumenta la superficie para digestión y transporte.'],
 ['Células caliciformes','Secretan mucinas que protegen y lubrican la mucosa.'],
 ['Capilares','Recogen monosacáridos y aminoácidos que alcanzarán el hígado por la vena porta.'],
 ['Vaso quilífero','Capilar linfático central que transporta quilomicrones con lípidos de cadena larga.']
])
tissue([46,35,93],'alveolo','Alvéolos','Sigue el aire desde el conducto al saco alveolar y observa la red vascular adyacente.',[
 ['Conducto alveolar','Distribuye aire entre los alvéolos del acino respiratorio.'],
 ['Alvéolos','Sus paredes delgadas contienen neumocitos tipo I que facilitan el intercambio gaseoso.'],
 ['Capilares','La sangre recibe oxígeno y libera dióxido de carbono por difusión a través de la barrera alveolocapilar.'],
 ['Neumocitos tipo II','Secretan surfactante que disminuye la tensión superficial y contribuyen a regenerar el epitelio.']
])
tissue(42,'nefrona','Nefrona','Sigue el filtrado desde el corpúsculo renal hasta el sistema colector. El colector recibe líquido de varias nefronas.',[
 ['Glomérulo','Ovillo capilar entre arteriolas aferente y eferente. La presión hidrostática capilar favorece la filtración.'],
 ['Cápsula de Bowman','Recoge el ultrafiltrado. Los podocitos de su hoja visceral participan en la barrera con el endotelio y la membrana basal.'],
 ['Túbulo proximal','Recupera gran parte del agua y sodio filtrados y, normalmente, casi toda la glucosa.'],
 ['Asa de Henle','La rama descendente fina permite el paso de agua. La ascendente gruesa reabsorbe sales y es poco permeable al agua.'],
 ['Túbulo distal','Ajusta el transporte de electrolitos. La mácula densa detecta la entrega tubular de NaCl.'],
 ['Conducto colector','La vasopresina favorece la inserción de acuaporinas en las células principales y aumenta la recuperación de agua.']
],{shell:[1],showShell:true})
tissue([32,33,36,29,28,100,101,102],'neurona','Neurona','Neurona multipolar mielinizada. Sigue el trayecto desde las dendritas hasta los botones terminales.',[
 ['Dendritas','Reciben gran parte de los contactos sinápticos.'],
 ['Soma y núcleo','El cuerpo celular aloja el núcleo y fabrica proteínas. Integra cambios de potencial que llegan al segmento inicial.'],
 ['Axón','Conduce potenciales de acción hacia otras células.'],
 ['Mielina','Aísla tramos del axón. Los espacios entre segmentos son los nodos de Ranvier, donde se regenera la señal.'],
 ['Terminales','La entrada de calcio favorece la liberación de neurotransmisores en las sinapsis químicas.']
])

tissue(51,'hipofisis','Hipófisis','Compara la parte glandular y la prolongación del hipotálamo.',[
 ['Adenohipófisis','La porción anterior produce GH, prolactina, TSH, ACTH, FSH y LH. El sistema porta lleva señales hipotalámicas hasta ella.'],
 ['Neurohipófisis','La porción posterior libera oxitocina y vasopresina sintetizadas en neuronas del hipotálamo.'],
 ['Infundíbulo','Une hipotálamo e hipófisis. Aloja axones y vasos del sistema porta.']
])
tissue([103,104],'paratiroides','Vista posterior','Vista posterior de referencia. El número y la posición de las paratiroides varían.',[
 ['Tiroides','Dos lóbulos unidos por un istmo por delante de la tráquea. Sirve de referencia de posición.'],
 ['Paratiroides superiores','Suelen localizarse cerca de la zona media de la cara posterior tiroidea. Sus células principales producen PTH.'],
 ['Paratiroides inferiores','Más variables, próximas a los polos inferiores. La PTH aumenta el calcio sanguíneo mediante acciones renales y óseas.']
])
tissue(48,'ovario','Folículos','Corte didáctico del ovario con distintas etapas del ciclo folicular.',[
 ['Corteza','Contiene folículos en diferentes etapas de desarrollo.'],
 ['Folículos en crecimiento','La FSH estimula la granulosa, que transforma andrógenos de la teca en estrógenos.'],
 ['Folículo antral','La cavidad contiene líquido. El pico de LH desencadena la ovulación del folículo dominante.'],
 ['Cuerpo lúteo','Tras la ovulación, las células luteinizadas producen progesterona que prepara el endometrio para la implantación.']
])
tissue(47,'seminifero','Túbulo seminífero','Identifica las células del túbulo y el tejido intersticial.',[
 ['Espermatogonias','Células germinales próximas a la base que se dividen por mitosis.'],
 ['Células de Sertoli','Sostienen las células germinales y forman la barrera hematotesticular. La FSH estimula su actividad.'],
 ['Espermátidas','Tras la meiosis se diferencian hacia espermatozoides en el borde de la luz.'],
 ['Células de Leydig','En el intersticio, fuera del túbulo. Producen testosterona en respuesta a LH.']
])
tissue(78,'diente','Capas del diente','Capas de la corona de un diente desde la superficie hasta la pulpa.',[
 ['Esmalte','Cubierta mineralizada de la corona resistente al desgaste.'],
 ['Dentina','Tejido mineralizado con túbulos que rodea la pulpa y forma la mayor parte del diente.'],
 ['Pulpa','Tejido conjuntivo vascularizado e inervado que se prolonga hacia la raíz.']
],{shape:'capas'})
tissue('costal_cartilages','cartilago','Cartílago hialino','Detalle del tejido que une las costillas anteriores con el esternón o con cartílagos vecinos.',[
 ['Pericondrio','Capa de tejido conjuntivo que rodea al cartílago costal y aporta nutrientes por difusión.'],
 ['Matriz','El colágeno tipo II y los proteoglucanos ayudan a resistir la compresión.'],
 ['Condrocitos','Células situadas en lagunas que mantienen la matriz extracelular.']
],{shape:'cartilago'})
tissue(106,'oido','Oído','Reconoce la conducción del sonido desde el exterior hasta el oído interno.',[
 ['Conducto auditivo','Conduce las ondas sonoras hacia la membrana timpánica.'],
 ['Tímpano','Vibra con las variaciones de presión y transmite el movimiento al martillo.'],
 ['Huesecillos','Martillo, yunque y estribo acoplan el movimiento del tímpano con la ventana oval.'],
 ['Cóclea','En el órgano de Corti las células ciliadas convierten el movimiento en señales eléctricas.'],
 ['Conductos semicirculares','Tres planos de orientación permiten detectar aceleraciones angulares de la cabeza.']
])
tissue(34,'mama','Glándula mamaria','Sigue el recorrido de la leche desde las unidades secretoras hasta el pezón.',[
 ['Alvéolos secretores','Las células epiteliales producen leche en respuesta a prolactina. Las mioepiteliales se contraen por acción de oxitocina.'],
 ['Lobulillos','Agrupan unidades secretoras rodeadas de estroma.'],
 ['Conductos','Convergen hacia el pezón y transportan la secreción de los lobulillos.']
],{shape:'racimo'})
tissue(53,'saliva','Unidad salival','Sigue la saliva desde los acinos hasta la cavidad oral.',organs[53],{shape:'racimo'})
tissue(40,'vesicula','Pared','Pared de la superficie libre de la vesícula biliar.',[
 ['Mucosa','El epitelio cilíndrico absorbe agua y electrolitos para concentrar la bilis.'],
 ['Músculo liso','La colecistoquinina estimula la contracción después de una comida rica en grasas.'],
 ['Serosa','Cubre la superficie libre. La cara adherida al hígado posee adventicia.']
],{shape:'tubo'})
tissue(50,'faringe','Regiones','Trayecto simplificado desde la base del cráneo hasta la entrada del esófago.',organs[50],{shape:'faringe'})
tissue(58,'gusto','Botón gustativo','Localiza un botón gustativo en el epitelio de una papila.',[
 ['Células gustativas','Detectan estímulos químicos disueltos en saliva.'],
 ['Poro gustativo','Abertura apical por donde las moléculas alcanzan las microvellosidades.'],
 ['Fibras aferentes','Conducen la señal desde la base del botón hacia el tronco encefálico.']
])
tissue(56,'glandula','Glándula gástrica','Detalle de una glándula del fondo y cuerpo del estómago.',[
 ['Células mucosas','El moco y el bicarbonato protegen la superficie gástrica del ácido.'],
 ['Células parietales','Secretan ácido clorhídrico y factor intrínseco, necesario para absorber vitamina B12 en el íleon terminal.'],
 ['Células principales','Se concentran en la base y secretan pepsinógeno, que el medio ácido convierte en pepsina.'],
 ['Luz glandular','Recoge secreciones que llegan a la superficie a través de una fovéola.']
])
// La vista del órgano entero reutiliza las piezas del cuerpo sin extrapolar una anatomía a otra.
for(const id of [30,34,48,50,51,53,58,63]){
 const row=db.find(x=>x.i===id)
 views[id].unshift({key:'organo',title:'Vista general',source:'body',body:row,guide:row.d,
   parts:[{name:names[id],color:row.color,location:fichas[id][1],role:fichas[id][2]}]})
}
for(const id of [86,87,88,97,98]){
 const rows=db.filter(r=>r.i===id)
 views[id].unshift({key:'region',title:'Vasos de la región',source:'body',body:rows[0],
   guide:'El modelo agrupa los vasos de cada lado en una malla. Cambia a la próxima vista para identificar los vasos proximales por separado.',
   parts:rows.map((r,i)=>({name:r.n,node:r.key,color:colors[i],location:r.d,role:fichas[id][2]}))})
}
export function catalogViews(id){return views[id]||[]}
