// Cada paso indica la vista, el número de la pieza en la guía y una consigna de observación.
const journeys={}
function walk(ids,title,stops){
 for(const id of [].concat(ids))(journeys[id]??=[]).push({title,stops})
}

walk(45,'Del exterior al lobulillo',[
 ['superficie',5,'Gira el hígado con la cápsula resaltada. ¿Qué tejido lo envuelve?'],
 ['superficie',6,'Busca la cara visceral. ¿Qué estructuras llegan al hilio y cuál sale de él?'],
 ['segmentos',1,'Localiza el segmento I en relación con la vena cava inferior.'],
 ['lobulillo',2,'Pasamos al microscopio. Localiza una rama portal en la periferia del lobulillo.'],
 ['lobulillo',3,'Compara el calibre de la arteriola con el de la rama portal.'],
 ['lobulillo',5,'Sigue la mezcla de ambas corrientes entre las placas de hepatocitos.'],
 ['celulas',3,'Observa el interior del sinusoide. ¿Qué célula retira partículas de la sangre?'],
 ['lobulillo',1,'Vuelve al centro. ¿Hacia dónde se dirige la sangre después de los sinusoides?']
])
walk(45,'La bilis y la sangre en sentidos opuestos',[
 ['celulas',1,'Localiza la célula que secreta la bilis y que intercambia sustancias con la sangre.'],
 ['lobulillo',7,'Observa los canales entre hepatocitos y sigue la bilis hacia la periferia.'],
 ['lobulillo',4,'Ubica el conducto biliar en el espacio porta. ¿Qué epitelio lo reviste?'],
 ['lobulillo',1,'Compara con la sangre de los sinusoides. ¿Qué flujo converge aquí?'],
 ['relaciones',5,'Regresa a la escala del órgano. Identifica dónde se almacena parte de la bilis entre comidas.'],
 ['relaciones',6,'Localiza el tramo intestinal al que llega la bilis a través del colédoco.']
])
walk(49,'Después de comer y durante el ayuno',[
 ['regiones',5,'Localiza la cola junto al bazo. Los islotes están dispersos por la glándula.'],
 ['islote',1,'Después de comer aumenta la glucosa en sangre. ¿Qué célula libera insulina?'],
 ['islote',6,'Observa cómo las células endocrinas se relacionan con la red capilar.'],
 ['islote',2,'Durante el ayuno disminuye la glucemia. ¿Qué señal ayuda al hígado a liberar glucosa?'],
 ['islote',3,'¿Qué hormona local modula tanto la secreción de insulina como la de glucagón?'],
 ['islote',4,'Compara el polipéptido pancreático con las hormonas que regulan la glucemia.'],
 ['islote',5,'Distingue esta población poco frecuente. ¿Dónde se produce la mayor parte de la grelina?']
])
walk(49,'Del acino al duodeno',[
 ['acinos',1,'Busca las células que elaboran las enzimas digestivas.'],
 ['acinos',2,'¿En qué polo celular se concentran los gránulos de secreción?'],
 ['acinos',3,'Busca el inicio del conducto intercalado dentro del acino.'],
 ['acinos',4,'¿Qué sustancia ayuda a neutralizar el contenido ácido que llega al duodeno?'],
 ['wirsung',1,'Sigue el conducto principal que reúne las secreciones exocrinas.'],
 ['wirsung',3,'Identifica el destino intestinal y compáralo con la vía sanguínea de las hormonas.']
])
walk(32,'De la corteza a la ínsula',[
 ['lobulos',1,'Empieza en el polo anterior. ¿Qué giro contiene la corteza motora primaria?'],
 ['giros',8,'Encuentra el giro precentral derecho. Memoriza su borde posterior.'],
 ['giros',10,'Compara el giro poscentral del mismo lado. El surco central separa ambos giros.'],
 ['lobulos',2,'Vuelve al conjunto. ¿Cómo ayuda el parietal a localizar un estímulo?'],
 ['lobulos',4,'Gira hacia el polo posterior y relaciona este lóbulo con la visión.'],
 ['lobulos',3,'Desciende por debajo del surco lateral. ¿Qué relación tiene esta zona con la audición?'],
 ['lobulos',5,'Busca la corteza que normalmente queda escondida dentro del surco lateral.'],
 ['insula',1,'Ahora se han retirado los opérculos. Ubica los giros anteriores.'],
 ['insula',2,'Compara la longitud y la disposición de los giros posteriores.']
])
walk(32,'Memoria y circuito de Papez',[
 ['limbico',1,'Localiza la formación hipocampal en la región temporal medial.'],
 ['limbico',2,'Sigue el arco de fibras que conecta el hipocampo con los cuerpos mamilares.'],
 ['limbico',3,'Identifica los relieves del hipotálamo que reciben esas proyecciones.'],
 ['limbico',4,'La vía mamilotalámica llega a los núcleos anteriores. Aquí ves el tálamo completo.'],
 ['limbico',5,'Busca la corteza medial que recibe proyecciones del tálamo anterior.'],
 ['limbico',6,'El cíngulo conecta con la región parahipocampal. ¿Cómo se cierra el circuito hacia el hipocampo?'],
 ['limbico',7,'Por último compara la amígdala, relacionada con la emoción y ajena al circuito clásico.']
])
walk(32,'Circulación del líquido cefalorraquídeo',[
 ['ventriculos',1,'Identifica un plexo coroideo. ¿Qué líquido secreta?'],
 ['ventriculos',4,'Localiza el ventrículo lateral que contiene el plexo.'],
 ['ventriculos',3,'Sigue el paso a través del agujero de Monro.'],
 ['ventriculos',6,'Encuentra el tercer ventrículo en la línea media.'],
 ['ventriculos',7,'Recorre el acueducto a través del mesencéfalo.'],
 ['ventriculos',8,'Localiza el cuarto ventrículo, desde el que el líquido llega al espacio subaracnoideo.']
])
walk(41,'Una gota de sangre por el corazón',[
 ['anatomia',1,'Encuentra la cavidad que recibe el retorno de las venas cavas.'],
 ['valvulas',1,'¿Qué válvula atraviesa la sangre para entrar en el ventrículo derecho?'],
 ['anatomia',2,'Observa la cavidad que impulsa sangre hacia el circuito pulmonar.'],
 ['valvulas',2,'Identifica la salida hacia el tronco pulmonar.'],
 ['anatomia',3,'Tras el intercambio gaseoso, las venas pulmonares traen la sangre a esta cámara.'],
 ['valvulas',3,'Compara la válvula auriculoventricular izquierda con la derecha.'],
 ['anatomia',4,'¿Por qué esta cavidad debe generar mayor presión que el ventrículo derecho?'],
 ['valvulas',4,'Sigue la salida hacia la circulación sistémica.']
])
walk(42,'Del filtrado a la orina',[
 ['anatomia',1,'Ubica la corteza renal, donde se encuentran los corpúsculos renales.'],
 ['nefrona',1,'Observa el ovillo de capilares. ¿Cómo se genera el filtrado?'],
 ['nefrona',2,'Distingue el espacio que recibe el ultrafiltrado.'],
 ['nefrona',3,'Sigue el filtrado a la región donde se recupera la mayor parte del agua filtrada.'],
 ['nefrona',4,'Compara la permeabilidad al agua de las ramas descendente y ascendente.'],
 ['nefrona',5,'Observa dónde continúa el ajuste de los iones.'],
 ['nefrona',6,'¿Cómo afecta la hormona antidiurética a la reabsorción de agua?'],
 ['orina',1,'Regresa a la anatomía macroscópica. Los conductos papilares vierten en el cáliz menor.'],
 ['orina',3,'Sigue el trayecto desde los cálices mayores hasta la pelvis renal.'],
 ['orina',4,'Localiza el conducto que lleva orina a la vejiga.']
])
walk([46,35],'Del aire a la sangre',[
 ['lobulos-y-vias',6,'Localiza la tráquea antes de su bifurcación.'],
 ['lobulos-y-vias',7,'Compara los dos bronquios y sigue las ramificaciones hacia el pulmón.'],
 ['alveolo',1,'Pasamos de los bronquiolos respiratorios a la entrada de los sacos alveolares.'],
 ['alveolo',2,'Identifica las superficies donde difunden los gases.'],
 ['alveolo',4,'¿Qué células producen el surfactante que reduce la tensión superficial?'],
 ['alveolo',3,'Sigue la red capilar y explica en qué sentido se mueven el oxígeno y el dióxido de carbono.']
])

walk(54,'Cómo se absorben los nutrientes',[
 ['anatomia',1,'Localiza la región que recibe la bilis y las secreciones pancreáticas.'],
 ['anatomia',2,'¿Dónde se absorbe gran parte de los nutrientes?'],
 ['vellosidad',1,'Observa la capa de células que aumenta la superficie de absorción.'],
 ['vellosidad',3,'Ubica la vía por la que pasan azúcares simples y aminoácidos.'],
 ['vellosidad',4,'Distingue la vía linfática de transporte de los quilomicrones.']
])
walk(56,'Protección y digestión gástrica',[
 ['transito',2,'Localiza el estómago entre el esófago y el duodeno.'],
 ['pared',1,'Encuentra la capa donde se abren las glándulas.'],
 ['glandula',1,'¿Qué secreciones protegen el epitelio?'],
 ['glandula',2,'Relaciona el ácido gástrico y el factor intrínseco con la célula que los secreta.'],
 ['glandula',3,'Distingue el precursor enzimático de su forma activa.'],
 ['glandula',4,'Observa el espacio al que llegan las secreciones.']
])
walk(103,'Del folículo a la sangre',[
 ['paratiroides',1,'Mira la tiroides desde atrás y distingue las glándulas vecinas.'],
 ['foliculo',1,'Localiza el depósito extracelular de tiroglobulina.'],
 ['foliculo',2,'Identifica las células responsables de las hormonas tiroideas.'],
 ['foliculo',4,'¿Por dónde salen las hormonas de la glándula?'],
 ['foliculo',3,'Distingue las células parafoliculares que secretan calcitonina.']
])
walk([28,38],'De la retina a la corteza visual',[
 ['via-visual',1,'Sitúa los dos globos oculares y observa el origen de los nervios ópticos.'],
 ['via-visual',2,'Sigue el nervio óptico derecho hasta la línea media.'],
 ['via-visual',4,'En el quiasma cruzan los axones procedentes de la retina nasal de cada ojo.'],
 ['via-visual',5,'El tracto óptico derecho transporta información del hemicampo visual izquierdo.'],
 ['via-visual',9,'Localiza el relevo talámico de esta vía.'],
 ['via-visual',7,'Desde el tálamo, la radiación óptica llega a la corteza visual occipital.']
])
walk(106,'De la onda sonora a la señal nerviosa',[
 ['oido',1,'Sigue el recorrido de la onda sonora hasta el fondo del conducto auditivo.'],
 ['oido',2,'Identifica la membrana que empieza a vibrar.'],
 ['oido',3,'¿Cómo llega la vibración a la ventana oval?'],
 ['oido',4,'Localiza la estructura que transforma el movimiento en señales eléctricas.']
])
walk(105,'Organización del ganglio linfático',[
 ['ganglio',1,'Distingue la envoltura que rodea el ganglio.'],
 ['ganglio',2,'Localiza la región donde se agrupan los folículos de linfocitos B.'],
 ['ganglio',3,'¿Dónde predominan los linfocitos T?'],
 ['ganglio',4,'Recorre la región profunda antes de la salida por el hilio.']
])
walk(82,'De la superficie al tejido subcutáneo',[
 ['piel',1,'Busca la primera barrera de protección de la piel.'],
 ['piel',2,'Identifica la capa de tejido conectivo vascularizada.'],
 ['piel',3,'Localiza el tejido subcutáneo por debajo de la piel propiamente dicha.'],
 ['piel',4,'Vuelve a la superficie y sigue el pelo hacia su raíz.'],
 ['piel',5,'Observa la forma del conducto que transporta el sudor.']
])
walk(48,'Del folículo al cuerpo lúteo',[
 ['ovario',1,'Localiza la región superficial donde se encuentran los folículos.'],
 ['ovario',2,'Observa los folículos en distintas etapas de crecimiento.'],
 ['ovario',3,'Localiza la cavidad llena de líquido.'],
 ['ovario',4,'¿Qué estructura se forma después de la ovulación?']
])
walk(62,'Del útero a su pared',[
 ['anatomia',1,'Observa el extremo del útero por encima de las trompas.'],
 ['anatomia',2,'Localiza el cuerpo y distingue sus límites.'],
 ['pared',1,'¿Qué capa reviste la cavidad uterina?'],
 ['pared',2,'Identifica la capa muscular responsable de las contracciones.'],
 ['pared',3,'¿Qué cubierta forma la superficie serosa?']
])
walk(3,'Contacto y movimiento en la rodilla',[
 ['anatomia',1,'Reconoce el extremo distal del fémur.'],
 ['anatomia',2,'Localiza la superficie que recibe el peso a través de la tibia.'],
 ['anatomia',5,'Identifica los dos meniscos entre las superficies articulares.'],
 ['sinovial',2,'Compara el cartílago articular con los meniscos del modelo macroscópico.'],
 ['sinovial',3,'Busca la cavidad que contiene líquido sinovial.'],
 ['sinovial',4,'Observa el tejido que delimita la articulación.']
])

walk(100,'Entrada sensitiva y salida motora',[
 ['raices',2,'Identifica la vía de entrada de información sensitiva.'],
 ['raices',3,'¿Dónde se encuentran los cuerpos de las neuronas sensitivas?'],
 ['raices',4,'Compara la vía de salida de las órdenes motoras.'],
 ['raices',5,'Localiza el tramo corto donde se mezclan ambos tipos de fibras.'],
 ['raices',6,'¿Qué territorios alcanza el ramo posterior?'],
 ['raices',7,'Compara el ramo anterior con la raíz anterior. ¿Cuál lleva fibras de ambos tipos?']
])
walk(101,'De C5–T1 a los nervios terminales',[
 ['braquial',1,'Cuenta los cinco aportes de arriba abajo.'],
 ['braquial',2,'¿Qué dos niveles se unen en el tronco superior?'],
 ['braquial',5,'Sigue las divisiones anteriores de los troncos superior y medio.'],
 ['braquial',7,'Identifica el fascículo que recibe ambas divisiones.'],
 ['braquial',9,'Localiza el fascículo que continúa la división anterior del tronco inferior.'],
 ['braquial',11,'Observa cómo se reúnen las dos raíces del mediano.'],
 ['braquial',6,'Gira el modelo para ver las tres divisiones posteriores.'],
 ['braquial',8,'Localiza su punto de convergencia y busca los dos nervios que salen hacia la derecha.'],
 ['braquial',14,'¿Qué nervio se relaciona con la extensión del codo?']
])
walk(102,'Conexión entre plexos y origen del ciático',[
 ['lumbosacro',1,'Identifica las aportaciones lumbares representadas en el modelo.'],
 ['lumbosacro',2,'Relaciona el nervio femoral con la extensión de la rodilla.'],
 ['lumbosacro',3,'Compara la distribución medial del obturador.'],
 ['lumbosacro',4,'Sigue la conexión de L4 con L5 hacia el plexo sacro.'],
 ['lumbosacro',6,'¿Qué aportes sacros recibe el ciático?'],
 ['lumbosacro',7,'Identifica el componente que participa en la flexión plantar.'],
 ['lumbosacro',8,'¿Qué nervio se divide cerca del cuello del peroné?']
])
const sequences={
 osteona:['Organización del hueso compacto',[1,2,3,4]],
 cartilago:['Matriz y células del cartílago',[1,2,3]],
 sinovial:['Capas de una articulación sinovial',[1,2,3,4]],
 musculo:['Del músculo a las miofibrillas',[1,2,3,4]],
 nervio:['Del nervio al axón',[1,2,3,4]],
 neurona:['De las dendritas a las terminales',[1,2,3,4,5]],
 vaso:['De la luz del vaso al exterior',[1,2,3]],
 pared:['Capas de la pared',[1,2,3]],
 alveolo:['Barrera entre el aire y la sangre',[1,2,4,3]]
}
// Cuando un órgano comparte organización histológica, la misma secuencia se puede
// recorrer desde cualquiera de sus clases. Los demás temas usan sus propias piezas.
export function toursFor(id,views){
 const out=[...(journeys[id]||[])]
 for(const v of views){
   const seq=sequences[v.key]
   if(!seq||out.some(t=>t.stops.some(([k])=>k===v.key)))continue
   out.push({title:seq[0],stops:seq[1].map(n=>[v.key,n,v.guide])})
 }
 if(!out.length){
   const v=views.find(v=>v.parts.length>1)||views[0]
   out.push({title:'Identifica las partes · '+v.title,stops:v.parts.map((p,i)=>[v.key,i+1,v.guide])})
 }
 return out.map(t=>({...t,stops:t.stops.map(([key,n,prompt])=>({j:views.findIndex(v=>v.key===key),i:n-1,prompt}))}))
}
