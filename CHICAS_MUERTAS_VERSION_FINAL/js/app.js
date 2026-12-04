const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const IMG={cover:'img/cover.jpg',autora:'img/autora.jpg',c1:'img/c1.jpg',c2:'img/c2.jpg',c3:'img/c3.jpg',c4:'img/c4.jpg',c5:'img/c5.jpg',c6:'img/c6.jpg',c7:'img/c7.jpg',c8:'img/c8.jpg',c9:'img/c9.jpg',c10:'img/c10.jpg',c11:'img/c11.jpg',arg:'img/arg.jpg',o1:'img/o1.jpg',o2:'img/o2.jpg',o3:'img/o3.jpg',o4:'img/o4.jpg'};
let EN=false,asked=false;const ILU='Imagen ilustrativa del material original; no es una fotografía de las víctimas ni una prueba del caso.';
$('#cover').style.backgroundImage=`url(${IMG.cover})`;
$('#cim').style.backgroundImage=`url(${IMG.arg})`;
/* modal */
const mo=$('#mo'),mc=$('#mc');
function openM(html,cls=''){mc.className='mc '+cls;mc.innerHTML=`<button class="x" aria-label="Cerrar">✕</button>`+html;mo.classList.add('on');$('.x',mc).focus();mc.scrollTop=0}
function closeM(){mo.classList.remove('on')}
mo.onclick=e=>{if(e.target===mo||e.target.closest('.x'))closeM()};
addEventListener('keydown',e=>{if(e.key==='Escape'){closeM();$('#menu').classList.remove('open')}});
/* entrada */
function intro(){const g=$('#gate'),t=$('#tw'),s='Expediente abierto: Chicas muertas';g.className='show';t.textContent='';let i=0;
 const iv=setInterval(()=>{t.textContent=s.slice(0,++i);tick(700+Math.random()*500,.05,.035);if(i>=s.length){clearInterval(iv);setTimeout(()=>{document.body.classList.remove('locked');fit();drawT();setCase(sel);$$('.lk').forEach((g,i)=>{const p=$('.th',g);p.style.animationDelay=i*.14+'s';g.classList.add('draw')});setTimeout(()=>$$('.lk').forEach(g=>{g.classList.remove('draw');$('.th',g).style.animationDelay=''}),4200);$('#tablero').scrollIntoView({behavior:'instant'});g.classList.add('open');setTimeout(()=>g.className='',1200)},600)}},55)}
$('#enter').onclick=intro;$('#rp').onclick=()=>{$('#menu').classList.remove('open');closeM();intro()};
$('#auth').onclick=()=>openM(`<img src="${IMG.autora}" alt="Selva Almada"><div class="mb"><p class="mono">Sobre la autora</p><h3>Selva Almada.</h3><p>Villa Elisa, Entre Ríos · 1973.</p><p>Escritora, cronista y poeta argentina.</p><p>Creció en el Litoral y se radicó en Buenos Aires en 2000.</p><p>Su libro <i>Chicas muertas</i> (2014) la proyectó como una de las voces centrales de la literatura feminista latinoamericana.</p><p>Autora también de <i>El viento que arrasa</i> (2012).</p><p>Finalista del International Booker Prize 2024 por <i>No es un río</i>.</p></div>`,'two');
$('#mb').onclick=()=>$('#menu').classList.toggle('open');
$('#menu').onclick=e=>{if(e.target.tagName==='A'||e.target.closest('[data-cl]'))$('#menu').classList.remove('open')};
/* expedientes */
const E={
a:{n:'Andrea Danne',t:'CASO 01',f:'c1',ch:[1,2,9],
 pres:'Joven de 19 años asesinada en 1986 en San José, Entre Ríos. La autora, que tenía 13 años, escuchó la noticia por la radio en Villa Elisa; ese recuerdo es el punto de partida del libro.',
 d:[['Edad','19 años','doc'],['Fecha','Noviembre de 1986 (16 de noviembre, según un estudio académico)','doc'],['Lugar','San José, Entre Ríos','doc'],['Hecho','Asesinato, en su casa','doc']],
 cr:[['1986','Un domingo tranquilo, la radio da la noticia de su asesinato; la autora la escucha en Villa Elisa (cap. 1).','doc'],['16 nov. 1986','Fecha del asesinato según un estudio académico (Klein).','doc']],
 ctx:'En 1986 la democracia cumplía tres años: Raúl Alfonsín había asumido el 30·10·1983.',
 doc:['Recuerdo de la autora de aquel domingo de 1986 (cap. 1).','El material original no incluye testimonios de la familia de Andrea.'],
 inv:['La autora decide investigar estas historias olvidadas (cap. 1).','Reconstruye sus últimas horas y cuenta cómo era su vida (cap. 2).','Visita el lugar donde fue vista por última vez (cap. 9).'],
 kn:['Tenía 19 años.','Fue asesinada en 1986, en su casa de San José, Entre Ríos.','Nadie respondió judicialmente por el hecho.'],
 op:['Quién la mató y por qué: el caso sigue sin esclarecer.','El material original no detalla el curso de la causa.'],
 ju:'Caso sin resolver y sin justicia (cap. 2). Según la bibliografía consultada, los procesos fueron demorados y sobreseídos (Avances, UNC, 2020).'},
m:{n:'María Luisa Quevedo',t:'CASO 02',f:'c2',ch:[2,9],
 pres:'Chica de 15 años asesinada el 8 de diciembre de 1983 en Presidencia Roque Sáenz Peña, Chaco. La autora conoció el caso por un recorte de un diario local, cuando estaba en Chaco.',
 d:[['Edad','15 años','doc'],['Fecha','8 de diciembre de 1983 (texto del libro)','doc'],['Lugar','Presidencia Roque Sáenz Peña, Chaco','doc'],['Hecho','Asesinato','doc']],
 cr:[['8 dic. 1983','Es asesinada en Presidencia Roque Sáenz Peña, Chaco.','doc'],['1982 (otra fuente)','Una publicación académica consigna 1982; aquí se mantiene la fecha del texto del libro.','nc']],
 ctx:'El crimen ocurrió 39 días después de que Raúl Alfonsín asumiera (30·10·1983): los primeros días de la democracia recuperada.',
 doc:['Recorte de un diario local leído por la autora en Chaco, que recordaba los veinticinco años del crimen (referido en Avances, 2020).'],
 inv:['La autora reconstruye sus últimas horas y cuenta cómo era su vida (cap. 2).','Visita el lugar donde fue vista por última vez (cap. 9).'],
 kn:['Tenía 15 años.','Fue asesinada el 8 de diciembre de 1983 en Presidencia Roque Sáenz Peña, Chaco.','Nadie respondió judicialmente por el hecho.'],
 op:['Quién la mató: el caso sigue sin esclarecer.','El material original no detalla el curso de la causa.'],
 ju:'Caso sin resolver y sin justicia (cap. 2). Según la bibliografía consultada, los procesos fueron demorados y sobreseídos (Avances, UNC, 2020).'},
s:{n:'Sarita Mundín',t:'CASO 03',f:'c5',ch:[4,5,9],
 pres:'Sarita Mundín desapareció en 1988 en Villa María, Córdoba, al salir de su casa. Su cuerpo fue hallado cerca del río. La bibliografía señala que en su caso no puede saberse con certeza si fue un crimen o una desaparición.',
 d:[['Edad','16 años según el material original; 20 según la bibliografía consultada','nc'],['Año','1988','doc'],['Fecha exacta','No confirmada','nc'],['Lugar','Villa María, Córdoba','doc'],['Trabajo','Tienda de ropa (material original)','doc']],
 cr:[['1988','Desaparece al salir de su casa (cap. 5).','apr'],['s/f','Su cuerpo aparece cerca del río: el material original dice «días después»; la bibliografía indica un lapso mayor.','nc']],
 ctx:'En 1988 la democracia cumplía cinco años. Al año siguiente la hiperinflación llegó al 3.079% anual y la pobreza subió del 25% al 47,3%.',
 doc:['Capítulo 4: su relación con Dady Olivero y los consejos que le daba su hermana Mirta, quien los recuerda.'],
 inv:['La autora señala las similitudes entre los tres crímenes (cap. 5).','Visita el lugar donde fue vista por última vez (cap. 9).'],
 kn:['Desapareció en 1988, en Villa María, Córdoba.','Trabajaba en una tienda de ropa.','No hubo justicia ni detenidos.'],
 op:['Si se trató de un crimen o de una desaparición, según la bibliografía.','Su edad y la fecha exacta difieren entre las fuentes.','Cuánto tiempo pasó hasta el hallazgo.'],
 ju:'No hubo justicia ni detenidos (cap. 5). Según la bibliografía consultada, los procesos fueron demorados y sobreseídos (Avances, UNC, 2020).'}};
const li=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
function openExp(c){const e=E[c];openM(`<div class="mb"><p class="mono">Expediente · ${e.t}</p><h3>${e.n}</h3>
<div class="paper"><h4>Datos</h4>${li(e.d.map(x=>`<b>${x[0]}:</b> ${x[1]}`))}</div>
<div class="paper"><h4>Cronología</h4>${li(e.cr)}</div><div class="paper"><h4>Lugares mencionados</h4>${li(e.lu)}</div>
<div class="paper"><h4>Investigación incluida en el material</h4>${li(e.inv)}</div><div class="paper"><h4>Situación judicial</h4><p style="margin:0">${e.ju}</p></div></div>
<div><img src="${IMG[e.f]}" alt="" style="height:100%"><p class="cap" style="padding:0 20px 16px">${ILU}</p></div>`,'two folder')}
$('#fol').innerHTML=Object.keys(E).map(c=>`<button class="fo rv" data-c="${c}" data-t="${E[c].t}"><i>SIN RESOLVER</i><b>${E[c].n}</b><span>Abrir expediente</span></button>`).join('');
$('#fol').onclick=e=>{const b=e.target.closest('.fo');if(b)openExp(b.dataset.c)};
/* pizarron */
const N=[
{id:'a',t:'case',x:110,y:340,w:250,r:-2,c:['a'],h:'Andrea Danne',s:'19 años · 1986 · asesinada en su casa. Caso sin resolver.',e:'a'},
{id:'m',t:'case',x:775,y:370,w:250,r:1.5,c:['m'],h:'María Luisa Quevedo',s:'Diciembre de 1983. El archivo no consigna su edad ni el lugar. Caso sin resolver.',e:'m'},
{id:'s',t:'case',x:1400,y:340,w:250,r:2,c:['s'],h:'Sarita Mundín',s:'16 años · 1988 · desapareció al salir de su casa. Sin justicia ni detenidos.',e:'s'},
{id:'d83',t:'date',x:612,y:235,w:150,r:-3,c:['m'],h:'Dic. 1983',s:'Fecha del caso de María Luisa Quevedo: diciembre de 1983.'},
{id:'y86',t:'date',x:140,y:150,w:150,r:3,c:['a'],h:'1986',s:'Un domingo tranquilo en Villa Elisa, Entre Ríos (cap. 1).'},
{id:'rad',t:'photo',x:380,y:100,w:210,r:-3,c:['a'],h:'La radio',s:'Por la radio llega la noticia del asesinato de Andrea Danne (cap. 1).',img:'cover'},
{id:'vil',t:'photo',x:370,y:520,w:210,r:2,c:['a'],h:'Villa Elisa, Entre Ríos',s:'El domingo de 1986 en que la autora escucha la noticia (cap. 1).',img:'c1'},
{id:'imp',t:'note',x:790,y:100,w:250,r:-1.5,c:['a','m','s'],h:'Sin justicia',s:'«Los casos quedaron sin resolver y sin justicia.» (cap. 2) · Sarita: no hubo justicia ni detenidos (cap. 5).'},
{id:'lug',t:'photo',x:770,y:640,w:220,r:-2,c:['a','m','s'],h:'Los lugares del recuerdo',s:'La autora visita los lugares donde fueron vistas por última vez Andrea, María Luisa y Sarita (cap. 9).',img:'c9'},
{id:'y88',t:'date',x:1440,y:150,w:150,r:-3,c:['s'],h:'1988',s:'Sarita Mundín, de 16 años, desaparece al salir de su casa (cap. 5).'},
{id:'dad',t:'note',x:1160,y:130,w:210,r:2,c:['s'],h:'Dady Olivero',s:'Se habla de la relación de Sarita con Dady Olivero (cap. 4).'},
{id:'mir',t:'note',x:1230,y:850,w:230,r:-2,c:['s'],h:'Mirta, su hermana',s:'Mirta recuerda los consejos que le daba a Sarita (cap. 4).'},
{id:'tie',t:'note',x:1130,y:560,w:200,r:2,c:['s'],h:'Tienda de ropa',s:'Sarita trabajaba en una tienda de ropa (cap. 5).'},
{id:'rio',t:'photo',x:1430,y:600,w:210,r:-2,c:['s'],h:'El río',s:'Su cuerpo apareció días después cerca del río (cap. 5).',img:'c5'},
{id:'bec',t:'photo',x:100,y:760,w:220,r:-2,c:[],h:'El «Juego del Becerro»',s:'Práctica cruel de engaño y abuso hacia chicas de clase baja por parte de jóvenes de clase alta (cap. 3).',img:'c3'},
{id:'dia',t:'doc',x:560,y:745,w:200,r:2,c:[],h:'La prensa',s:'La sociedad y los medios juzgan a las mujeres por su forma de vestir, sus amistades o su comportamiento (cap. 6).',img:'c6'},
{id:'tip',t:'photo',x:1010,y:740,w:200,r:-1.5,c:[],h:'Documento mecanografiado',s:'Los medios y la policía suelen culpar a las víctimas (cap. 8).',img:'c8'}];
const D='documentada',T='interpretativa';
const L=[
['a','y86',D,['a'],'El capítulo 1 sitúa el recuerdo de la autora en 1986, cuando llega la noticia del asesinato de Andrea Danne.'],
['a','rad',D,['a'],'La noticia del asesinato llega por la radio (cap. 1).'],
['a','vil',D,['a'],'El recuerdo transcurre un domingo de 1986 en Villa Elisa, Entre Ríos (cap. 1).'],
['s','y88',D,['s'],'Sarita Mundín desapareció en 1988 al salir de su casa (cap. 5).'],
['s','dad',D,['s'],'El capítulo 4 habla de la relación de Sarita con Dady Olivero.'],
['s','mir',D,['s'],'Mirta, hermana de Sarita, recuerda los consejos que le daba (cap. 4).'],
['s','tie',D,['s'],'Sarita trabajaba en una tienda de ropa (cap. 5).'],
['s','rio',D,['s'],'Su cuerpo apareció días después cerca del río (cap. 5).'],
['a','imp',D,['a'],'Los casos quedaron sin resolver y sin justicia (cap. 2).'],
['m','imp',D,['m'],'Los casos quedaron sin resolver y sin justicia (cap. 2).'],
['s','imp',D,['s'],'No hubo justicia ni detenidos (cap. 5).'],
['a','m',D,['a','m'],'El capítulo 2 reconstruye las últimas horas de las tres víctimas, en un mismo libro.'],
['m','s',D,['m','s'],'La autora señala las similitudes entre los tres crímenes (cap. 5). El archivo no detalla cuáles son.'],
['m','d83',D,['m'],'Diciembre de 1983 es la fecha del caso de María Luisa Quevedo.'],
['lug','a',D,['a'],'La autora visita el lugar donde Andrea fue vista por última vez (cap. 9).'],
['lug','m',D,['m'],'La autora visita el lugar donde María Luisa fue vista por última vez (cap. 9).'],
['lug','s',D,['s'],'La autora visita el lugar donde Sarita fue vista por última vez (cap. 9).'],
['bec','imp',T,[],'Conexión interpretativa: el capítulo 3 trata el silencio de la sociedad. El archivo no vincula el «Juego del Becerro» con una víctima concreta.'],
['dia','tip',T,[],'Conexión interpretativa: los capítulos 6 y 8 reflexionan sobre cómo se culpa a las víctimas. Ambas imágenes son ilustrativas.']
].map(a=>({a:a[0],b:a[1],k:a[2]==D?'doc':'tema',lab:a[2],c:a[3],w:a[4]}));
const bd=$('#board'),th=$('#threads'),wr=$('#bwrap'),byId=id=>N.find(n=>n.id===id);
N.forEach((n,i)=>{const d=document.createElement('button');d.className='nd '+n.t;d.id='n_'+n.id;d.style.cssText=`left:${n.x}px;top:${n.y}px;width:${n.w}px;--rot:${n.r}deg`;
 d.innerHTML=(n.img?`<img src="${IMG[n.img]}" alt="">`:'')+`<b>${n.h}</b><span>${n.s}</span>`;d.style.setProperty('--dl',-i*.7+'s');d.onclick=()=>{if(!moved)pick(n)};bd.append(d)});
function drawT(){th.innerHTML=L.map((l,i)=>{const A=$('#n_'+l.a),B=$('#n_'+l.b),x1=A.offsetLeft+A.offsetWidth/2,y1=A.offsetTop,x2=B.offsetLeft+B.offsetWidth/2,y2=B.offsetTop,d=`M${x1} ${y1}Q${(x1+x2)/2} ${Math.max(y1,y2)+80+Math.abs(x1-x2)*.06} ${x2} ${y2}`;
 return `<g class="lk ${l.k}" data-i="${i}"><path class="hit" d="${d}"/><path class="th" pathLength="1" d="${d}"/>${l.k==='doc'?`<circle class="pl" r="4.5"><animateMotion dur="${4+i%4}s" begin="${(i*.37).toFixed(2)}s" repeatCount="indefinite" path="${d}"/></circle>`:''}</g>`}).join('')}
th.onclick=e=>{const g=e.target.closest('.lk');if(!g||moved)return;const l=L[g.dataset.i],A=byId(l.a),B=byId(l.b);g.classList.add('draw');
 openM(`<div class="mb"><p class="mono">Conexión ${l.lab}</p><h3>${A.h} ↔ ${B.h}</h3><div class="paper"><h4>Por qué están relacionados</h4><p style="margin:0">${l.w}</p></div></div>`)};
let sel='';
function setCase(c){sel=c;$$('.nd').forEach(e=>e.classList.toggle('dim',!!c&&!byId(e.id.slice(2)).c.includes(c)));
 $$('.lk').forEach(g=>{const on=!!c&&L[g.dataset.i].c.includes(c);g.classList.toggle('on',on);g.classList.toggle('dim',!!c&&!on)});
 $$('.nd.case').forEach(e=>e.classList.toggle('sel',!!c&&e.id==='n_'+c));$$('#filt button').forEach(b=>b.classList.toggle('act',b.dataset.c===c))}
function flow(id){$$('.lk').forEach(g=>{const l=L[g.dataset.i];if(l.a===id||l.b===id){g.classList.add('draw');setTimeout(()=>g.classList.remove('draw'),1100)}})}
function pick(n){if(jm){joinPick(n);return}if(n.e){setCase(n.e);flow(n.id);setTimeout(()=>openExp(n.e),650);return}
 flow(n.id);const rel=L.filter(l=>l.a===n.id||l.b===n.id);
 setTimeout(()=>openM((n.img?`<div><img src="${IMG[n.img]}" alt="" style="height:100%"><p class="cap" style="padding:0 20px 14px">${ILU}</p></div>`:'')+`<div class="mb"><p class="mono">${n.t==='date'?'Fecha':n.t==='note'?'Nota':n.t==='photo'?'Fotografía':'Documento'}</p><h3>${n.h}</h3><div class="paper"><p style="margin:0">${n.s}</p></div>${rel.length?`<div class="paper"><h4>Hilos</h4>${li(rel.map(l=>byId(l.a===n.id?l.b:l.a).h+' ('+l.lab+')'))}</div>`:''}</div>`,n.img?'two':''),650)}
let S={x:0,y:0,k:1},moved=false,dr=null;
const ap=()=>{bd.style.transform=`translate(${S.x}px,${S.y}px) scale(${S.k})`};
function fit(){const w=wr.clientWidth,h=wr.clientHeight;S.k=Math.max(.42,Math.min(w/1800,h/1000));S.x=(w-1800*S.k)/2;S.y=(h-1000*S.k)/2;ap()}
function zoom(f,cx,cy){const k=Math.min(2,Math.max(.3,S.k*f));S.x=cx-(cx-S.x)*k/S.k;S.y=cy-(cy-S.y)*k/S.k;S.k=k;ap()}
wr.addEventListener('pointerdown',e=>{if(e.target.closest('#ctl,#gb,.nd'))return;moved=false;dr={x:e.clientX,y:e.clientY,sx:S.x,sy:S.y}});
addEventListener('pointermove',e=>{if(!dr)return;const dx=e.clientX-dr.x,dy=e.clientY-dr.y;if(!moved&&Math.hypot(dx,dy)>5)moved=true;if(moved){S.x=dr.sx+dx;S.y=dr.sy+dy;ap()}});
addEventListener('pointerup',()=>{dr=null;setTimeout(()=>moved=false,0)});
wr.addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey){e.preventDefault();const r=wr.getBoundingClientRect();zoom(e.deltaY<0?1.1:.9,e.clientX-r.left,e.clientY-r.top)}},{passive:false});
$('#ctl').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.z)zoom(+b.dataset.z,wr.clientWidth/2,wr.clientHeight/2);
 else if(b.id==='rs'){resetLayout();fit();setCase('')}else if(b.id==='tg'){wr.classList.toggle('nothr');b.textContent=wr.classList.contains('nothr')?'Mostrar hilos':'Ocultar hilos'}else if('c'in b.dataset)setCase(b.dataset.c)};
addEventListener('resize',fit);
/* timeline */
/* contexto */
const CX=[['30·10·1983','Recuperación de la democracia. Raúl Alfonsín asume tras siete años de dictadura cívico-militar.'],['1989','Hiperinflación anual del 3.079%. La pobreza trepa del 25% al 47,3% durante el año.'],['≈ 30.000','Detenidos-desaparecidos del período 1976–1983 que la sociedad aún elabora.']];
$('#ctabs').innerHTML=CX.map((c,i)=>`<button data-i="${i}">${c[0]}</button>`).join('');
function cx(i){$$('#ctabs button').forEach((b,j)=>b.classList.toggle('act',i===j));const el=$('#cx');el.textContent=CX[i][1];el.style.animation='none';el.offsetWidth;el.style.animation=''}
$('#ctabs').onclick=e=>{const b=e.target.closest('button');if(b)cx(+b.dataset.i)};cx(0);
/* capitulos */
const CH=[
['El recuerdo de <i>1986.</i>',['Un domingo tranquilo de 1986 en Villa Elisa, Entre Ríos. Por la radio llega la noticia del asesinato de Andrea Danne, de 19 años, en su casa.','La autora comprende que ningún lugar era completamente seguro para una mujer y decide investigar estas historias olvidadas.'],'«Ningún lugar era completamente seguro.»','c1'],
['Las tres <i>víctimas.</i>',['La autora reconstruye las últimas horas de Andrea Danne, María Luisa Quevedo y Sarita Mundín.','Cuenta cómo eran sus vidas y cómo ocurrieron sus desapariciones o asesinatos.','Los casos quedaron sin resolver y sin justicia.'],'«Tres historias que nadie quiso contar.»','c2'],
['El silencio del pueblo.',['Las familias buscan respuestas en videntes y curanderos.','Aparece el llamado “Juego del Becerro” una práctica cruel de engaño y abuso hacia chicas de clase baja por parte de jóvenes de clase alta.','La autora reflexiona sobre el silencio de la sociedad.'],'«Hay silencios que también son habitaciones vacías.»','c3'],
['Capítulo cuatro.',['La autora recuerda situaciones de violencia contra mujeres de su pueblo.','Cuenta historias de mujeres que sufrieron maltratos.','Se habla de la relación de Sarita con Dady Olivero.','Mirta, hermana de Sarita, recuerda los consejos que le daba.','Se muestra cómo muchas situaciones de violencia eran naturalizadas.'],'','c4',1],
['Sarita <i>y la impunidad.</i>',['Sarita Mundín, de 16 años, desapareció en 1988 al salir de su casa','Trabajaba en una tienda de ropa y su cuerpo apareció días después cerca del río.','No hubo justicia ni detenidos. La autora señala las similitudes entre los tres crímenes.'],'«Su nombre importa más que cualquier rumor.»','c5'],
['El juicio a las <i>víctimas.</i>',['Selva Almada reflexiona sobre cómo la sociedad y los medios juzgan a las mujeres por su forma de vestir, sus amistades o su comportamiento.','La autora sostiene que escribir estas historias es una forma de demostrar que sus vidas importan.'],'«Escribir para demostrar que sus vidas importan.»','c6'],
['El silencio de los pueblos.',['Selva viaja a los pueblos donde ocurrieron los crímenes y habla con familiares, vecinos y conocidos.','Descubre que muchas personas saben algo, pero prefieren callar y olvidar.'],'«Saben algo. Prefieren olvidar.»','c7'],
['Recuperar sus <i>historias.</i>',['La autora reflexiona sobre cómo los medios y la policía suelen culpar a las víctimas.','Escribir el libro es una forma de devolverles sus nombres y sus historias, más allá de los rumores y el olvido.'],'«Devolverles sus nombres y sus historias.»','c8'],
['Los lugares del <i>recuerdo.</i>',['La autora visita los lugares donde fueron vistas por última vez Andrea, María Luisa y Sarita.','Describe los pueblos, los caminos solitarios y los paisajes que rodearon sus historias.'],'«Caminos que todavía guardan sus nombres.»','c9'],
['La <i>impunidad.</i>',['Selva analiza por qué estos crímenes quedan sin resolver: falta de investigación, prejuicios y poca atención de la sociedad.','También señala que la violencia contra las mujeres continúa ocurriendo.'],'«Lo que no se investiga, también se elige.»','c10'],
['Escribir para no <i>olvidar.</i>',['La autora no encuentra respuestas ni culpables, pero logra darles voz a las tres chicas.','Su objetivo es que no sean olvidadas. Escribir se convierte en una forma de justicia y de mantener viva su memoria.'],'«Escribir es una manera de no dejarlas morir dos veces.»','c11']];
const pad=n=>String(n).padStart(2,'0'),plain=h=>h.replace(/<[^>]+>/g,'');
$('#chn').innerHTML=CH.map((c,i)=>`<button data-i="${i}"><b>${pad(i+1)}</b>${plain(c[0])}</button>`).join('');
let cur=-1;
function show(i,anim=true){if(i<0||i>=CH.length)return;cur=i;const c=(EN?CHE:CH)[i],st=$('#st');$$('#chn button').forEach((b,j)=>b.classList.toggle('act',i===j));
 st.classList.toggle('rev',i%2===1);
 st.innerHTML=`<div class="t"><p class="mono">${EN?'Chapter':'Capítulo'} ${pad(i+1)}</p><h3>${c[0]}</h3><div class="rl"></div>${c[4]?`<ul>${c[1].map(p=>`<li>${p}</li>`).join('')}</ul>`:c[1].map(p=>`<p>${p}</p>`).join('')}${c[2]?`<p class="q">${c[2]}</p>`:''}<div class="chb"><button data-d="-1">‹ ${EN?'Previous':'Anterior'}</button><button data-d="1">${EN?'Next':'Siguiente'} ›</button><button data-sh="1">${EN?'Share quote':'Compartir cita'}</button></div></div><div class="i" style="background-image:url(${IMG[c[3]]})" title="${i===7||i===9?'Imagen ilustrativa del material original':''}"></div>`;
 if(anim){st.classList.remove('in');void st.offsetWidth;st.classList.add('in')}}
$('#chn').onclick=e=>{const b=e.target.closest('button');if(b)show(+b.dataset.i)};
$('#st').onclick=e=>{if(e.target.closest('[data-sh]')){shareQ();return}const b=e.target.closest('[data-d]');if(b)show(cur+ +b.dataset.d)};
show(0,false);
/* objetos */
const OB=[['Vela','o1','f','Representa la memoria de Andrea, María Luisa y Sarita, y la importancia de mantener vivas sus historias.'],['Reloj','o2','s','Simboliza el paso del tiempo y los años transcurridos sin respuestas ni justicia.'],['Hilo rojo','o3','p','Representa la conexión entre los tres casos y la búsqueda de la verdad.'],['Cinta negra','o4','p','Simboliza el duelo, la violencia contra las mujeres y el reclamo de justicia.']];
$('#obs').innerHTML=OB.map((o,i)=>`<button class="ob" data-i="${i}"><img src="${IMG[o[1]]}" alt="${o[0]}"><div><p class="mono">Objeto ${pad(i+1)}</p><b>${o[0]}.</b></div></button>`).join('');
$('#obs').onclick=e=>{const b=e.target.closest('.ob');if(!b)return;const o=(EN?OBE:OB)[b.dataset.i];openM(`<div class="big ${o[2]}"><img src="${IMG[o[1]]}" alt="${o[0]}">${b.dataset.i==2?'<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path pathLength="1" d="M0 80C30 60 50 95 100 40"/></svg>':''}</div><div class="mb"><p class="mono">Objeto ${pad(+b.dataset.i+1)}</p><h3>${o[0]}.</h3><div class="rl"></div><p>${o[3]}</p></div>`,'two')};
/* arranque */
drawT();fit();
new IntersectionObserver((es,ob)=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('vis');ob.unobserve(x.target)}}),{threshold:.15}).observe&&(()=>{const io=new IntersectionObserver((es)=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('vis');io.unobserve(x.target)}}),{threshold:.1});$$('.rv').forEach(e=>io.observe(e))})();

$('#cover h1').innerHTML='Chicas muertas'.split(' ').map((w,k)=>`<span class="w">${[...w].map((c,i)=>`<span style="animation-delay:${(k*7+i)*.07}s">${c}</span>`).join('')}</span>`).join(' ');
$('#pts').innerHTML=Array.from({length:38},()=>`<span class="pt" style="left:${Math.random()*100}%;--dx:${(Math.random()-.5)*140}px;animation-duration:${9+Math.random()*12}s;animation-delay:${-Math.random()*20}s;width:${1+Math.random()*3}px;height:${1+Math.random()*3}px"></span>`).join('');
wr.addEventListener('pointermove',e=>{const r=wr.getBoundingClientRect(),s=$('#spot');s.style.setProperty('--mx',e.clientX-r.left+'px');s.style.setProperty('--my',e.clientY-r.top+'px')});
document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.fo,.ob');if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.setProperty('--ry',x*14+'deg');c.style.setProperty('--rx',-y*14+'deg')});
document.addEventListener('pointerout',e=>{const c=e.target.closest&&e.target.closest('.fo,.ob');if(c){c.style.setProperty('--ry','0deg');c.style.setProperty('--rx','0deg')}});
addEventListener('scroll',()=>{$('#bar').style.width=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)*100+'%'},{passive:true});
const so=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)$$('#menu a').forEach(a=>a.classList.toggle('cur',a.getAttribute('href')==='#'+x.target.id))}),{rootMargin:'-45% 0px -45% 0px'});$$('section,#cover').forEach(s=>so.observe(s));

/* ===== NIVEL 2 ===== */
/* sonido (sintetizado, sin archivos) */
let AC,ST,snd=false;
const ac=()=>{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();return AC};
function ambient(on){const c=ac();if(on){if(ST)return;const b=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const n=c.createBufferSource();n.buffer=b;n.loop=true;const f=c.createBiquadFilter(),g=c.createGain();f.type='bandpass';f.frequency.value=1800;f.Q.value=.6;g.gain.value=0;n.connect(f);f.connect(g);g.connect(c.destination);n.start();g.gain.linearRampToValueAtTime(.12,c.currentTime+2);
 const l=c.createOscillator(),lg=c.createGain();l.frequency.value=.15;lg.gain.value=600;l.connect(lg);lg.connect(f.frequency);l.start();
 const h=c.createOscillator(),hg=c.createGain();h.frequency.value=110;hg.gain.value=.03;h.connect(hg);hg.connect(c.destination);h.start();ST={n,g,l,h,hg}}
 else if(ST){ST.g.gain.value=0;ST.hg.gain.value=0;try{ST.n.stop();ST.l.stop();ST.h.stop()}catch(e){}ST=null}}
function tick(f=1500,v=.05,d=.04){if(!snd)return;const c=ac(),o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(v,c.currentTime);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+d);o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+d)}
function setSnd(on){snd=on;if(on&&AC)AC.resume();ambient2(on);labels()}
function labels(){$$('.snd').forEach(b=>b.textContent=(snd?'🔊 ':'🔇 ')+(EN?'Sound':'Sonido'));$$('.lang').forEach(b=>b.textContent=EN?'Español':'English');$('#rp').textContent=EN?'↻ Replay':'↻ Repetir';$('#pr').textContent=EN?'Print':'Imprimir'}
$$('.snd').forEach(b=>b.onclick=()=>setSnd(!snd));
/* avisos / recorrido */
function note(t,tour){const b=$('#gb');b.classList.toggle('on',!!t);b.classList.toggle('tour',!!tour);$('#gb p').textContent=t}
function focusN(n){const w=wr.clientWidth,h=wr.clientHeight,el=$('#n_'+n.id),k=Math.max(.6,Math.min(1,w/900));S.k=k;S.x=w/2-(n.x+el.offsetWidth/2)*k;S.y=h/2-(n.y+el.offsetHeight/2)*k;bd.style.transition='transform .9s cubic-bezier(.6,0,.2,1)';ap();setTimeout(()=>bd.style.transition='',950)}
const TR=[['y86','Todo empieza en 1986: un domingo tranquilo en Villa Elisa, Entre Ríos, la radio da la noticia del asesinato de Andrea Danne, de 19 años.'],['a','Andrea Danne: 19 años, asesinada en su casa. El caso quedó sin resolver.'],['d83','Diciembre de 1983: la fecha del caso de María Luisa Quevedo.'],['m','María Luisa Quevedo: la autora reconstruye sus últimas horas junto a las de Andrea y Sarita.'],['y88','1988: Sarita Mundín, de 16 años, desaparece al salir de su casa.'],['s','Sarita trabajaba en una tienda de ropa; su cuerpo apareció días después cerca del río. No hubo justicia ni detenidos.'],['imp','Los casos quedaron sin resolver y sin justicia. La autora señala las similitudes entre los tres crímenes.'],['lug','La autora visita los lugares donde fueron vistas por última vez.'],['bec','El silencio del pueblo: familias que buscan respuestas en videntes y el llamado “Juego del Becerro”.']];
let ti=-1;
function tstep(i){if(i<0||i>=TR.length){tend();return}ti=i;const n=byId(TR[i][0]);setCase('');focusN(n);$$('.nd').forEach(d=>d.classList.toggle('dim',d.id!=='n_'+n.id));$$('.lk').forEach(g=>g.classList.remove('dim'));flow(n.id);note(`${i+1}/${TR.length} · `+TR[i][1],true)}
function tend(){ti=-1;setCase('');note('');fit()}
$('#gd').onclick=()=>{jm=false;$('#lk').classList.remove('act');ti<0?tstep(0):tend()};
$('#gb').onpointerdown=e=>e.stopPropagation();
$('#gb').onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;const d=+b.dataset.g;d?tstep(ti+d):tend()};
/* unir fichas */
let jm=false,j1=null;
$('#lk').onclick=()=>{jm=!jm;j1=null;$$('.nd.pk').forEach(e=>e.classList.remove('pk'));$('#lk').classList.toggle('act',jm);wr.classList.toggle('jm',jm);if(jm&&ti>=0)tend();note(jm?'Elegí dos fichas: te diré si el archivo las relaciona.':'')};
function joinPick(n){const el=$('#n_'+n.id);if(!j1){j1=n;el.classList.add('pk');note('Primera ficha: '+n.h+'. Elegí la segunda.');return}
 if(j1===n)return;const l=L.find(l=>(l.a===j1.id&&l.b===n.id)||(l.a===n.id&&l.b===j1.id));$$('.nd.pk').forEach(e=>e.classList.remove('pk'));
 if(l){const g=$(`.lk[data-i="${L.indexOf(l)}"]`);g.classList.add('draw');setTimeout(()=>g.classList.remove('draw'),1100)}
 openM(`<div class="mb"><p class="mono">${l?'Conexión '+l.lab:'Sin conexión en el archivo'}</p><h3>${j1.h} ↔ ${n.h}</h3><div class="paper"><h4>${l?'Por qué están relacionados':'Resultado'}</h4><p style="margin:0">${l?l.w:'El material original no establece una relación directa entre estas dos fichas. No se inventa una conexión.'}</p></div></div>`);j1=null;note('Elegí otras dos fichas, o apagá «Unir flechas».')}
/* buscador */
const nrm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
$('#sq').oninput=e=>{const q=nrm(e.target.value.trim());setCase('');const hit=n=>nrm(n.h+' '+n.s).includes(q);
 $$('.nd').forEach(d=>d.classList.toggle('dim',!!q&&!hit(byId(d.id.slice(2)))));
 $$('.lk').forEach(g=>{const l=L[g.dataset.i],m=!!q&&(hit(byId(l.a))||hit(byId(l.b)));g.classList.toggle('on',m);g.classList.toggle('dim',!!q&&!m)})};
/* pellizco y teclado */
const ptr=new Map();let pd=0;
wr.addEventListener('pointerdown',e=>ptr.set(e.pointerId,[e.clientX,e.clientY]));
addEventListener('pointermove',e=>{if(!ptr.has(e.pointerId))return;ptr.set(e.pointerId,[e.clientX,e.clientY]);if(ptr.size===2){const[a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd){const r=wr.getBoundingClientRect();dr=null;moved=true;zoom(d/pd,(a[0]+b[0])/2-r.left,(a[1]+b[1])/2-r.top)}pd=d}});
const pu=e=>{ptr.delete(e.pointerId);pd=0};addEventListener('pointerup',pu);addEventListener('pointercancel',pu);
wr.tabIndex=0;wr.setAttribute('role','region');wr.setAttribute('aria-label','Pizarrón de investigación. Flechas para mover, más y menos para acercar, cero para restablecer. Tab para recorrer las fichas.');
wr.addEventListener('keydown',e=>{if(e.target!==wr)return;const k=e.key;if(k==='ArrowLeft')S.x+=60;else if(k==='ArrowRight')S.x-=60;else if(k==='ArrowUp')S.y+=60;else if(k==='ArrowDown')S.y-=60;else if(k==='+'||k==='=')zoom(1.15,wr.clientWidth/2,wr.clientHeight/2);else if(k==='-')zoom(.87,wr.clientWidth/2,wr.clientHeight/2);else if(k==='0')fit();else return;e.preventDefault();ap()});
$$('.nd').forEach(d=>{const n=byId(d.id.slice(2));d.setAttribute('aria-label',n.h+'. '+n.s);d.addEventListener('focus',()=>{const w=wr.clientWidth,h=wr.clientHeight,el=d;if(S.x+(n.x+el.offsetWidth)*S.k<0||S.x+n.x*S.k>w||S.y+(n.y+el.offsetHeight)*S.k<0||S.y+n.y*S.k>h)focusN(n)})});
/* modo presentación */
let pres=false,pt=0,pti;
$('#pres').onclick=()=>{pres=!pres;const s=$('#capitulos');s.classList.toggle('pfs',pres);try{pres?(s.requestFullscreen&&s.requestFullscreen().catch(()=>{})):(document.fullscreenElement&&document.exitFullscreen())}catch(e){}
 $('#pres').textContent=pres?(EN?'Exit presentation':'Salir de presentación'):(EN?'Presentation mode':'Modo presentación');clearInterval(pti);$('#tmr').textContent='';if(pres){pt=0;pti=setInterval(()=>{pt++;$('#tmr').textContent=pad(Math.floor(pt/60))+':'+pad(pt%60)},1000)}};
addEventListener('keydown',e=>{if(!pres||mo.classList.contains('on'))return;if(e.key==='ArrowRight'||e.key===' '){e.preventDefault();show(cur+1)}else if(e.key==='ArrowLeft')show(cur-1)});
/* quiz */
const QZ=[['¿En qué año llega por la radio la noticia del asesinato de Andrea Danne?',['1983','1986','1988'],1],['¿Qué edad tenía Sarita Mundín?',['16 años','19 años','25 años'],0],['¿Dónde trabajaba Sarita Mundín?',['En una escuela','En una tienda de ropa','En una radio'],1],['¿Cómo se llama la hermana de Sarita?',['Andrea','Dady','Mirta'],2],['¿Qué práctica cruel aparece en el capítulo 3?',['El Juego del Becerro','El Juego de la Oca','La Rifa'],0],['¿A quiénes recurren las familias en busca de respuestas?',['A periodistas','A videntes y curanderos','A abogados'],1],['¿Cuál es la situación judicial de los tres casos?',['Condenas ejemplares','Sin resolver y sin justicia','Absoluciones tras un juicio'],1],['¿Quién asume el 30 de octubre de 1983?',['Raúl Alfonsín','Carlos Menem','Fernando de la Rúa'],0],['¿Qué simboliza el reloj?',['La búsqueda de la verdad','El paso del tiempo sin justicia','El duelo'],1]];
function quiz(i=0,s=0){if(i>=QZ.length){openM(`<div class="mb"><p class="mono">Resultado</p><h3>${s} de ${QZ.length}</h3><p>Todas las preguntas salen del material original.</p><p><button class="btn" id="qr">Repetir quiz</button></p></div>`);$('#qr').onclick=()=>quiz();return}
 const q=QZ[i];openM(`<div class="mb"><p class="mono">Pregunta ${i+1} de ${QZ.length}</p><h3 style="font-size:1.5rem">${q[0]}</h3><div id="qo">${q[1].map((o,k)=>`<button class="qo" data-k="${k}">${o}</button>`).join('')}</div><p id="qf" class="cap"></p></div>`);
 $('#qo').onclick=e=>{const b=e.target.closest('.qo');if(!b||b.dataset.d)return;const k=+b.dataset.k;$$('.qo').forEach(x=>{x.dataset.d=1;if(+x.dataset.k===q[2])x.classList.add('ok')});if(k!==q[2])b.classList.add('no');
  $('#qf').innerHTML=(k===q[2]?'Correcto. ':'No exactamente. ')+`<button class="btn" id="qn" style="margin-left:8px;padding:8px 16px">${i+1<QZ.length?'Siguiente':'Ver resultado'}</button>`;$('#qn').onclick=()=>quiz(i+1,s+(k===q[2]?1:0))}}

/* cita para compartir */
function wrapT(x,t,mx,lh,y){let l='';t.split(' ').forEach(w=>{const z=l+w+' ';if(x.measureText(z).width>mx&&l){x.fillText(l.trim(),90,y);y+=lh;l=w+' '}else l=z});x.fillText(l.trim(),90,y);return y}
function shareQ(){const c=(EN?CHE:CH)[cur],q=c[2]||plain(c[0]),cv=document.createElement('canvas');cv.width=1080;cv.height=1350;const x=cv.getContext('2d');x.fillStyle='#080808';x.fillRect(0,0,1080,1350);
 const im=new Image();im.onload=()=>{const k=Math.max(1080/im.width,760/im.height),w=im.width*k,h=im.height*k;x.filter='grayscale(1) brightness(.75)';x.drawImage(im,(1080-w)/2,(760-h)/2,w,h);x.filter='none';
  const g=x.createLinearGradient(0,420,0,760);g.addColorStop(0,'rgba(8,8,8,0)');g.addColorStop(1,'#080808');x.fillStyle=g;x.fillRect(0,420,1080,340);
  x.fillStyle='#9F1D32';x.fillRect(90,800,120,6);x.fillStyle='#d4354f';x.font='italic 500 62px "Playfair Display",Georgia,serif';wrapT(x,q,900,80,900);
  x.fillStyle='#8d877c';x.font='500 24px "IBM Plex Mono",monospace';x.fillText('CHICAS MUERTAS · SELVA ALMADA',90,1250);x.font='400 20px "IBM Plex Mono",monospace';x.fillText('© Lautaro Vallejos',90,1292);
  let u;try{u=cv.toDataURL('image/jpeg',.9)}catch(er){openM('<div class="mb"><p>No se pudo generar la imagen desde un archivo local. Abrí el sitio con un servidor (ver README).</p></div>');return}openM(`<div class="mb"><p class="mono">${EN?'Quote to share':'Cita para compartir'}</p><img src="${u}" alt="${q}" style="width:100%;max-width:380px;display:block;margin:12px 0;filter:none"><p><a class="btn" href="${u}" download="chicas-muertas-cita.jpg" style="text-decoration:none;display:inline-block">${EN?'Download':'Descargar'}</a></p><p class="cap">${EN?'If the download does not start, press and hold the image to save it.':'Si la descarga no arranca, mantené apretada la imagen para guardarla.'}</p></div>`)};im.src=IMG[c[3]]}
/* impresión */
$('#pr').onclick=()=>{$('#pv').innerHTML=`<h1>Chicas muertas · Expedientes</h1><p>Selva Almada · 2014. Contenido limitado a lo que consta en el material original.</p>`+Object.keys(E).map(c=>{const e=E[c];return `<h2>${e.n}</h2><h4>Datos</h4>${li(e.d.map(x=>x[0]+': '+x[1]))}<h4>Cronología</h4>${li(e.cr)}<h4>Lugares</h4>${li(e.lu)}<h4>Investigación</h4>${li(e.inv)}<h4>Situación judicial</h4><p>${e.ju}</p>`}).join('')+`<h2>Línea de tiempo</h2>${li(TL.map(v=>v[0]+' — '+v[1]+': '+v[3]))}<p style="margin-top:2em;font-size:9pt">© Lautaro Vallejos</p>`;try{window.print()}catch(e){}};
/* inglés */
const MAP={'Portada':'Cover','Pizarrón':'Board','Expedientes':'Case files','Línea de tiempo':'Timeline','Argentina, años 80':'Argentina, the 1980s','Capítulos':'Chapters','Fuentes':'Sources','Objetos simbólicos':'Symbolic objects','Archivo documental / Argentina / Década de 1980':'Documentary archive / Argentina / The 1980s','«Tres femicidios impunes en la Argentina de los años ochenta que la memoria se niega a soltar.»':'“Three unpunished femicides in 1980s Argentina that memory refuses to let go.”','Comenzar investigación':'Enter the investigation','Sobre la autora':'About the author','El pizarrón':'The board','Arrastrá · Ctrl + rueda para zoom · Hilo continuo: documentado en el archivo · Hilo punteado: conexión interpretativa':'Drag · Ctrl + wheel to zoom · Solid thread: documented in the archive · Dotted thread: interpretive link','Restablecer':'Reset','Todos':'All','Unir flechas':'Link cards','Recorrido':'Guided tour','Tres expedientes':'Three case files','Cada carpeta reúne únicamente lo que consta en el material original. Donde el archivo no dice nada, la carpeta lo dice.':'Each folder gathers only what appears in the original material. Where the archive says nothing, the folder says so.','La línea roja.':'The red line.','Contexto histórico':'Historical context','Argentina. Los años 80.':'Argentina. The 1980s.','La década en la que Selva Almada creció y en la que ocurrieron los tres femicidios que impulsaron el libro. Un país que volvía a la democracia tras siete años de dictadura, agotado por una crisis económica que terminó en hiperinflación, y que todavía intentaba elaborar la memoria de los desaparecidos.':'The decade in which Selva Almada grew up and in which the three femicides that drove the book took place. A country returning to democracy after seven years of dictatorship, worn out by an economic crisis that ended in hyperinflation, and still trying to work through the memory of the disappeared.','Fuentes citadas en el material original: argentina.gob.ar · Wikipedia · INDEC.':'Sources cited in the original material: argentina.gob.ar · Wikipedia · INDEC.','Los capítulos del libro':'The chapters of the book','Once capítulos.':'Eleven chapters.','De dónde sale cada dato.':'Where each fact comes from.','Cierre':'Closing','Cuatro objetos, una historia que no debe olvidarse.':'Four objects, a story that must not be forgotten.','Cuatro símbolos. Una historia que la memoria se niega a soltar.':'Four symbols. A story that memory refuses to let go.'};
const CHE=[
['The memory of <i>1986.</i>',['A quiet Sunday in 1986 in Villa Elisa, Entre Ríos. The radio brings the news of the murder of Andrea Danne, 19 years old, in her home.','The author understands that no place was completely safe for a woman and decides to investigate these forgotten stories.'],'“No place was completely safe.”','c1'],
['The three <i>victims.</i>',['The author reconstructs the last hours of Andrea Danne, María Luisa Quevedo and Sarita Mundín.','She tells how their lives were and how their disappearances or murders happened.','The cases remained unsolved and without justice.'],'“Three stories nobody wanted to tell.”','c2'],
['The silence of the town.',['Families look for answers from seers and healers.','The so-called “Juego del Becerro” (the Calf Game) appears: a cruel practice of deceit and abuse against lower-class girls by upper-class young men.','The author reflects on the silence of society.'],'“There are silences that are also empty rooms.”','c3'],
['Chapter four.',['The author recalls situations of violence against women in her town.','She tells the stories of women who suffered abuse.','Sarita’s relationship with Dady Olivero is discussed.','Mirta, Sarita’s sister, remembers the advice she gave her.','It shows how many situations of violence were taken for granted.'],'','c4',1],
['Sarita <i>and impunity.</i>',['Sarita Mundín, 16 years old, disappeared in 1988 on leaving her home.','She worked in a clothing store and her body was found days later near the river.','There was no justice and no arrests. The author points out the similarities among the three crimes.'],'“Her name matters more than any rumor.”','c5'],
['The trial of the <i>victims.</i>',['Selva Almada reflects on how society and the media judge women by the way they dress, their friendships or their behavior.','The author argues that writing these stories is a way of showing that their lives matter.'],'“Writing to show that their lives matter.”','c6'],
['The silence of the towns.',['Selva travels to the towns where the crimes took place and talks with relatives, neighbors and acquaintances.','She discovers that many people know something but prefer to keep quiet and forget.'],'“They know something. They prefer to forget.”','c7'],
['Recovering their <i>stories.</i>',['The author reflects on how the media and the police tend to blame the victims.','Writing the book is a way of giving back their names and their stories, beyond rumors and oblivion.'],'“Giving back their names and their stories.”','c8'],
['The places of <i>memory.</i>',['The author visits the places where Andrea, María Luisa and Sarita were last seen.','She describes the towns, the lonely roads and the landscapes that surrounded their stories.'],'“Roads that still keep their names.”','c9'],
['Impunity.',['Selva analyzes why these crimes remain unsolved: lack of investigation, prejudice and little attention from society.','She also points out that violence against women continues to happen.'],'“What is not investigated is also a choice.”','c10'],
['Writing so as <i>not to forget.</i>',['The author finds no answers or culprits, but manages to give a voice to the three girls.','Her goal is that they are not forgotten. Writing becomes a form of justice and a way of keeping their memory alive.'],'“Writing is a way of not letting them die twice.”','c11']];
const OBE=[['Candle','o1','f','Represents the memory of Andrea, María Luisa and Sarita, and the importance of keeping their stories alive.'],['Clock','o2','s','Symbolizes the passage of time and the years gone by without answers or justice.'],['Red thread','o3','p','Represents the connection between the three cases and the search for truth.'],['Black ribbon','o4','p','Symbolizes mourning, violence against women and the demand for justice.']];
function navR(){$('#chn').innerHTML=(EN?CHE:CH).map((c,i)=>`<button data-i="${i}" class="${i===cur?'act':''}"><b>${pad(i+1)}</b>${plain(c[0])}</button>`).join('')}
function rob(){$('#obs').innerHTML=(EN?OBE:OB).map((o,i)=>`<button class="ob" data-i="${i}"><img src="${IMG[o[1]]}" alt="${o[0]}"><div><p class="mono">${EN?'Object':'Objeto'} ${pad(i+1)}</p><b>${o[0]}.</b></div></button>`).join('')}
function toggleLang(){EN=!EN;document.documentElement.lang=EN?'en':'es';
 $$('body *').forEach(el=>{if(el.children.length||['SCRIPT','STYLE'].includes(el.tagName))return;const t=el.textContent.trim();if(!EN){if(el._es!=null){el.textContent=el._es;el._es=null}return}if(MAP[t]){el._es=el.textContent;el.textContent=MAP[t]}});
 show(cur,false);navR();rob();$('#pres').textContent=pres?(EN?'Exit presentation':'Salir de presentación'):(EN?'Presentation mode':'Modo presentación');labels()}
$$('.lang').forEach(b=>b.onclick=toggleLang);

/* ===== SONIDO POR APARTADO (suave, generativo) ===== */
let MG,SC=null,curS='';
const master=()=>{const c=ac();if(!MG){MG=c.createGain();MG.gain.value=.6;MG.connect(c.destination);const cv=c.createConvolver(),n=c.sampleRate*3,b=c.createBuffer(2,n,c.sampleRate);for(let ch=0;ch<2;ch++){const d=b.getChannelData(ch);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.5)}cv.buffer=b;const w=c.createGain();w.gain.value=.5;MG.connect(cv);cv.connect(w);w.connect(c.destination)}return MG};
const SP={
 cover:{n:[380,'lowpass',.035],t:[110,116.54,155.56],tg:.02},
 tablero:{n:[650,'lowpass',.035],t:[73.42,77.78,103.83],tg:.02,ev:['tick',1700,.035],ev2:['thud',11000,.07]},
 expedientes:{n:[300,'lowpass',.02],t:[130.81,138.59,185],tg:.02,ev:['paper',4200,.04],ev2:['thud',13000,.06]},
 cronologia:{t:[82.41,87.31],tg:.02,ev:['tick',1000,.045]},
 contexto:{n:[900,'bandpass',.045,.4],t:[98,103.83],tg:.015},
 capitulos:{t:[110,130.81,155.56,185],tg:.018,ev:['bell',9000,.03]},
 fuentes:{n:[500,'lowpass',.02],t:[98,138.59],tg:.014},
 objetos:{t:[110,116.54],tg:.014,ev:['crackle',650,.035],ev2:['bell',5200,.035]}};
function blip(c,g,f,v,d){const o=c.createOscillator(),e=c.createGain(),t=c.currentTime;o.type='sine';o.frequency.value=f;e.gain.setValueAtTime(v,t);e.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(e);e.connect(g);o.start(t);o.stop(t+d+.02)}
function puff(c,g,hp,v,d){const b=c.createBuffer(1,Math.ceil(c.sampleRate*d),c.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length);const s=c.createBufferSource();s.buffer=b;const f=c.createBiquadFilter();f.type='highpass';f.frequency.value=hp;const e=c.createGain();e.gain.value=v;s.connect(f);f.connect(e);e.connect(g);s.start()}
function bell(c,g,f,v){const o=c.createOscillator(),e=c.createGain(),t=c.currentTime;o.type='sine';o.frequency.value=f;e.gain.setValueAtTime(.0001,t);e.gain.linearRampToValueAtTime(v,t+.04);e.gain.exponentialRampToValueAtTime(.0001,t+3.2);o.connect(e);e.connect(g);o.start(t);o.stop(t+3.3)}
function mkScene(k){const c=ac(),p=SP[k],g=c.createGain(),keep=[],tm=[];g.gain.value=0;g.connect(master());let alt=0;
 if(p.n){const b=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=c.createBufferSource();s.buffer=b;s.loop=true;const f=c.createBiquadFilter();f.type=p.n[1];f.frequency.value=p.n[0];f.Q.value=p.n[3]||.5;const ng=c.createGain();ng.gain.value=p.n[2];s.connect(f);f.connect(ng);ng.connect(g);s.start();
  const l=c.createOscillator(),lg=c.createGain();l.frequency.value=.06+Math.random()*.06;lg.gain.value=p.n[0]*.22;l.connect(lg);lg.connect(f.frequency);l.start();keep.push(s,l)}
 (p.t||[]).forEach((fq,i)=>{const o=c.createOscillator(),og=c.createGain(),l=c.createOscillator(),lg=c.createGain();o.frequency.value=fq;og.gain.value=p.tg;l.frequency.value=.07+i*.03;lg.gain.value=p.tg*.6;l.connect(lg);lg.connect(og.gain);o.connect(og);og.connect(g);o.start();l.start();keep.push(o,l)});
 [p.ev,p.ev2].forEach(ev=>{if(!ev)return;const[kind,ms,v]=ev;const fire=()=>{if(kind==='tick'){alt^=1;blip(c,g,alt?900:680,v,.05)}else if(kind==='paper')puff(c,g,3000,v,.2);else if(kind==='crackle')puff(c,g,2500,v,.03);else if(kind==='bell')bell(c,g,Math.random()<.5?466.16:622.25,v);else if(kind==='thud')blip(c,g,55,v,.7)};
  const loop=()=>{fire();tm.push(setTimeout(loop,kind==='tick'?ms:ms*(.6+Math.random()*.8)))};tm.push(setTimeout(loop,800))});
 g.gain.linearRampToValueAtTime(1,c.currentTime+3);
 return{stop(){tm.forEach(clearTimeout);const t=c.currentTime;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(0,t+2);setTimeout(()=>{keep.forEach(n=>{try{n.stop()}catch(e){}});g.disconnect()},2300)}}}
function ambient2(on){if(SC){SC.stop();SC=null}if(on&&SP[curS||'cover'])SC=mkScene(curS||'cover')}
function scene(k){if(!SP[k]||k===curS)return;curS=k;if(snd){if(SC)SC.stop();SC=mkScene(k)}}
const so2=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)scene(x.target.id)}),{rootMargin:'-45% 0px -45% 0px'});$$('section,#cover').forEach(s=>so2.observe(s));

/* clic al tocar cualquier cosa interactiva */
function clk(){if(!snd)return;const c=ac(),t=c.currentTime,o=c.createOscillator(),e=c.createGain();o.type='triangle';o.frequency.setValueAtTime(1800,t);o.frequency.exponentialRampToValueAtTime(700,t+.04);e.gain.setValueAtTime(.09,t);e.gain.exponentialRampToValueAtTime(.0001,t+.07);o.connect(e);e.connect(c.destination);o.start(t);o.stop(t+.08);puff(c,c.destination,2000,.05,.02)}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('button,a,.nd,.lk,#mm,.qo'))clk()},true);

/* ================= V2: rediseño profesional ================= */
/* --- utilidades de certeza --- */
const CF={doc:'documentada',apr:'aproximada',nc:'no confirmada'};
const tagc=k=>k?`<span class="cf ${k}">${CF[k]}</span>`:'';
/* --- sonido: nunca arranca solo; preferencia durante la visita --- */
const pref=(()=>{try{return sessionStorage.getItem('cm_snd')==='1'}catch(e){return false}})();
function setSnd(on){snd=on;if(on&&AC)AC.resume();ambient2(on);try{sessionStorage.setItem('cm_snd',on?'1':'0')}catch(e){}labels()}
function labels(){$$('.snd').forEach(b=>{b.setAttribute('aria-pressed',String(snd));b.innerHTML=`<i class="dot ${snd?'on':''}"></i>${EN?(snd?'Sound on':'Sound off'):(snd?'Sonido activado':'Sonido desactivado')}`;b.title=snd?'Silenciar':'Activar sonido'});$$('.lang').forEach(b=>b.textContent=EN?'Español':'English');$('#rp').textContent=EN?'↻ Replay':'↻ Repetir';$('#pr').textContent=EN?'Print':'Imprimir'}
if(pref)addEventListener('pointerdown',e=>{if(!snd&&!e.target.closest('.snd'))setSnd(true)},{once:true});
Object.assign(SP,{mapa:{n:[500,'lowpass',.03],t:[98,103.83],tg:.015},investigador:SP.expedientes,cierre:{t:[55,58.27,82.41],tg:.03}});
labels();
/* --- pizarrón: mover fichas, redistribuir, unir flechas --- */
N.forEach(n=>{n.x0=n.x;n.y0=n.y});
function resetLayout(){N.forEach(n=>{n.x=n.x0;n.y=n.y0;const d=$('#n_'+n.id);d.style.left=n.x+'px';d.style.top=n.y+'px'});drawT();setCase(sel)}
let ndg=null;
wr.addEventListener('pointerdown',e=>{const d=e.target.closest('.nd');if(!d||jm||ti>=0||e.button>0)return;const n=byId(d.id.slice(2));moved=false;ndg={d,n,x:e.clientX,y:e.clientY,ox:n.x,oy:n.y}});
addEventListener('pointermove',e=>{if(!ndg)return;const dx=e.clientX-ndg.x,dy=e.clientY-ndg.y;if(!moved&&Math.hypot(dx,dy)>5)moved=true;if(moved){const n=ndg.n,d=ndg.d;n.x=Math.max(0,Math.min(1800-d.offsetWidth,ndg.ox+dx/S.k));n.y=Math.max(0,Math.min(1000-d.offsetHeight,ndg.oy+dy/S.k));d.style.left=n.x+'px';d.style.top=n.y+'px';d.classList.add('drag');drawT();setCase(sel)}});
addEventListener('pointerup',()=>{if(ndg){ndg.d.classList.remove('drag');ndg=null}});
function pathOf(a,b){const A=$('#n_'+a),B=$('#n_'+b),x1=A.offsetLeft+A.offsetWidth/2,y1=A.offsetTop,x2=B.offsetLeft+B.offsetWidth/2,y2=B.offsetTop;return`M${x1} ${y1}Q${(x1+x2)/2} ${Math.max(y1,y2)+80+Math.abs(x1-x2)*.06} ${x2} ${y2}`}
function joinPick(n){const el=$('#n_'+n.id);if(!j1){j1=n;el.classList.add('pk');note('Primera ficha: '+n.h+'. Elegí la segunda.');return}
 if(j1===n)return;const l=L.find(l=>(l.a===j1.id&&l.b===n.id)||(l.a===n.id&&l.b===j1.id)),T2=$('#thT');$$('.nd.pk').forEach(e=>e.classList.remove('pk'));
 if(l){T2.style.opacity=1;T2.innerHTML=`<path class="th" pathLength="1" d="${pathOf(l.a,l.b)}" style="stroke-dasharray:1;animation:dr 1s ease both"/>`;setTimeout(()=>{T2.style.opacity=0;setTimeout(()=>{T2.innerHTML=''},700)},4500)}
 openM(`<div class="mb"><p class="mono">${l?'Conexión '+l.lab:'Sin conexión en el material'}</p><h3>${j1.h} ↔ ${n.h}</h3><div class="paper"><h4>${l?'Por qué están relacionados':'Resultado'}</h4><p style="margin:0">${l?l.w:'El material original no establece una relación directa entre estas dos fichas. No se inventa una conexión.'}</p></div></div>`);j1=null;note('Elegí otras dos fichas, o volvé a pulsar «Unir flechas» para ver todos los hilos.')}
/* --- expedientes --- */

function goCh(i){closeM();show(i-1);$('#capitulos').scrollIntoView()}
function openExp(c){const e=E[c],ks=Object.keys(E),i=ks.indexOf(c),p=ks[(i+2)%3],q=ks[(i+1)%3];
 openM(`<div class="mb"><p class="mono">Expediente · ${e.t}</p><h3>${e.n}</h3><p>${e.pres}</p>
<div class="paper"><h4>Datos principales</h4>${li(e.d.map(x=>`<b>${x[0]}:</b> ${x[1]} ${tagc(x[2])}`))}</div>
<div class="paper"><h4>Cronología</h4>${li(e.cr.map(x=>`<b>${x[0]}</b> — ${x[1]} ${tagc(x[2])}`))}</div>
<div class="paper"><h4>Contexto histórico</h4><p style="margin:0">${e.ctx}</p></div>
<div class="paper"><h4>Documentos y testimonios</h4>${li(e.doc)}</div>
<div class="paper"><h4>Investigación</h4>${li(e.inv)}</div>
<div class="paper"><h4>Lo que se sabe</h4>${li(e.kn)}</div>
<div class="paper"><h4>Lo que permanece sin esclarecer</h4>${li(e.op)}</div>
<div class="paper"><h4>Situación judicial</h4><p style="margin:0">${e.ju}</p></div>
<div class="paper"><h4>Capítulos del libro</h4><p style="margin:0">${e.ch.map(n=>`<button class="chip" data-ch="${n}">Cap. ${n}</button>`).join(' ')}</p></div>
<div class="xn"><button data-x="${p}">‹ ${E[p].n}</button><button data-b="1">Volver al pizarrón</button><button data-x="${q}">${E[q].n} ›</button></div></div>
<div><img src="${IMG[e.f]}" alt="" style="height:100%"><p class="cap" style="padding:0 20px 16px">${ILU}</p></div>`,'two folder');
 $$('[data-x]',mc).forEach(b=>b.onclick=()=>openExp(b.dataset.x));$$('[data-ch]',mc).forEach(b=>b.onclick=()=>goCh(+b.dataset.ch));
 $('[data-b]',mc).onclick=()=>{closeM();$('#tablero').scrollIntoView();setCase(c)}}
$('#pr').onclick=()=>{$('#pv').innerHTML=`<h1>Chicas muertas · Expedientes</h1><p>Selva Almada · 2014. Proyecto documental y educativo.</p>`+Object.keys(E).map(c=>{const e=E[c];return `<h2>${e.n}</h2><p>${e.pres}</p><h4>Datos</h4>${li(e.d.map(x=>x[0]+': '+x[1]+' ('+CF[x[2]]+')'))}<h4>Cronología</h4>${li(e.cr.map(x=>x[0]+' — '+x[1]))}<h4>Contexto</h4><p>${e.ctx}</p><h4>Se sabe</h4>${li(e.kn)}<h4>Sin esclarecer</h4>${li(e.op)}<h4>Situación judicial</h4><p>${e.ju}</p>`}).join('')+`<h2>Línea de tiempo</h2>${li(TL.map(v=>v[0]+' — '+v[1]+' ('+CF[v[5]]+'): '+v[3]))}<p style="margin-top:2em;font-size:9pt">Desarrollador: Lautaro Vallejos</p>`;try{window.print()}catch(e){}};
/* --- línea de tiempo --- */
const nm={a:'Caso Andrea',m:'Caso María Luisa',s:'Caso Sarita'};
const TL=[
['1973','Nace Selva Almada','autora','Selva Almada nace en Villa Elisa, Entre Ríos, en 1973.','autora','doc',1973],
['1976–1983','Dictadura cívico-militar','contexto','Detenidos-desaparecidos del período 1976–1983: ≈ 30.000, que la sociedad aún elabora. La cifra es aproximada.','arg','apr',1976],
['30·10·1983','Alfonsín asume','contexto','Recuperación de la democracia. Raúl Alfonsín asume tras siete años de dictadura cívico-militar.','arg','doc',1983.83],
['8 dic. 1983','María Luisa Quevedo','m','María Luisa Quevedo, de 15 años, es asesinada en Presidencia Roque Sáenz Peña, Chaco, según el texto del libro. Una publicación académica consigna 1982; aquí se sigue la fecha del libro.','c2','doc',1983.93],
['1986 (16 nov.)','Andrea Danne','a','Un domingo tranquilo, la radio da la noticia del asesinato de Andrea Danne, de 19 años, en San José, Entre Ríos. El año figura en todas las fuentes; el día, 16 de noviembre, en un estudio académico.','c1','doc',1986.87],
['1988','Sarita Mundín','s','Sarita Mundín desaparece en Villa María, Córdoba, al salir de su casa. El año está documentado; la fecha exacta no está confirmada.','c5','apr',1988.5],
['s/f','Hallazgo de Sarita','s','Su cuerpo aparece cerca del río. El material original dice «días después»; la bibliografía indica un lapso mayor. La fecha no está confirmada.','c5','nc',1988.8],
['1989','Hiperinflación','contexto','Hiperinflación anual del 3.079%. La pobreza trepa del 25% al 47,3% durante el año.','arg','doc',1989.5],
['2000','Se radica en Buenos Aires','autora','Selva Almada, que creció en el Litoral, se radica en Buenos Aires en 2000.','autora','doc',2000],
['2012','El viento que arrasa','autora','Selva Almada publica El viento que arrasa.','autora','doc',2012],
['2014','Chicas muertas','autora','Se publica Chicas muertas, que proyectó a la autora como una de las voces centrales de la literatura feminista latinoamericana.','cover','doc',2014],
['2024','Finalista del Booker','autora','Selva Almada es finalista del International Booker Prize 2024 por No es un río.','autora','doc',2024]];

let tlf='',tlc=false;
function tlRender(){const tl=$('#tl');tl.classList.toggle('cmp',tlc);$('.tlb').style.display=tlc?'none':'';
 $('#tlc').innerHTML=[['','Todos'],['a','Andrea'],['m','María Luisa'],['s','Sarita'],['contexto','Contexto'],['autora','Autora']].map(c=>`<button data-f="${c[0]}" class="${!tlc&&tlf===c[0]?'act':''}">${c[1]}</button>`).join('')+`<button data-cmp="1" class="${tlc?'act':''}">Comparar casos</button><span class="lg">${Object.keys(CF).map(k=>tagc(k)).join(' ')}</span>`;
 if(!tlc)tl.innerHTML=TL.map((e,i)=>({e,i})).filter(o=>!tlf||o.e[2]===tlf).map(({e,i})=>`<button class="ev" data-i="${i}"><b>${e[0]}</b><span class="tg ${e[2]}">${nm[e[2]]||e[2]}</span>${tagc(e[5])}<p>${e[1]}</p></button>`).join('');
 else{const X=y=>((y-1983)/6.3*100).toFixed(1);tl.innerHTML=`<div class="lanes">`+['a','m','s'].map(k=>`<div class="lane"><b>${E[k].n}</b><div class="lt">${TL.map((e,i)=>e[2]===k?`<button class="ld ${e[5]}" style="left:${X(e[6])}%" data-i="${i}" aria-label="${e[0]}: ${e[1]}"><span>${e[0]}</span></button>`:'').join('')}</div></div>`).join('')+`<div class="yrs"><div></div><div>${[1983,1984,1985,1986,1987,1988,1989].map(y=>`<span style="left:${X(y)}%">${y}</span>`).join('')}</div></div><p class="cap" style="margin-top:14px">Entre el asesinato de María Luisa (8 dic. 1983) y el de Andrea (1986) pasaron casi tres años; entre Andrea y la desaparición de Sarita (1988), entre poco más de uno y dos años, porque la fecha exacta de Sarita no está confirmada. Línea continua: fecha documentada; discontinua: aproximada; punteada: no confirmada.</p></div>`}}
$('#tlc').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.cmp)tlc=!tlc;else{tlc=false;tlf=b.dataset.f}tlRender()};
$('#tl').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;const v=TL[b.dataset.i];openM((v[4]?`<img src="${IMG[v[4]]}" alt="">`:'')+`<div class="mb"><p class="mono">${v[0]} · ${nm[v[2]]||v[2]}</p><h3>${v[1]}</h3><p>${tagc(v[5])}</p><div class="paper"><p style="margin:0">${v[3]}</p></div>${E[v[2]]?`<p style="margin-top:18px"><button class="btn" data-x="${v[2]}">Ver expediente</button></p>`:''}${v[4]?`<p class="cap">${ILU}</p>`:''}</div>`,v[4]?'two':'');const x=$('[data-x]',mc);if(x)x.onclick=()=>openExp(x.dataset.x)};
$('.tlb').onclick=e=>{const b=e.target.closest('button');if(b)$('#tl').scrollBy({left:b.dataset.s*480,behavior:'smooth'})};
tlRender();
/* --- mapa --- */
const GEO={a:{n:'Andrea Danne',loc:'San José',prov:'Entre Ríos',lat:-32.19,lon:-58.13,col:'#d4354f',txt:'Asesinada en 1986, a los 19 años. Su caso despierta en la autora la decisión de investigar.'},
 m:{n:'María Luisa Quevedo',loc:'Presidencia Roque Sáenz Peña',prov:'Chaco',lat:-26.785,lon:-60.439,col:'#d8a657',txt:'Asesinada el 8 de diciembre de 1983, a los 15 años.'},
 s:{n:'Sarita Mundín',loc:'Villa María',prov:'Córdoba',lat:-32.407,lon:-63.24,col:'#9db4c0',txt:'Desapareció en 1988; su cuerpo fue hallado cerca del río.'}};
const hav=(a,b)=>{const r=x=>x*Math.PI/180,dl=r(b.lat-a.lat),dn=r(b.lon-a.lon),h=Math.sin(dl/2)**2+Math.cos(r(a.lat))*Math.cos(r(b.lat))*Math.sin(dn/2)**2;return 2*6371*Math.asin(Math.sqrt(h))};
const kmd=(a,b)=>Math.round(hav(GEO[a],GEO[b])),msel=new Set(['a','m','s']);
let map=null,lg=null,mcur=null,mready=false;
const prs=()=>[['a','m'],['a','s'],['m','s']].filter(p=>msel.has(p[0])&&msel.has(p[1]));
function mpanel(){const g=mcur&&GEO[mcur];$('#mp').innerHTML=`<p class="mono">Casos a comparar</p><div class="mchk">${Object.keys(GEO).map(k=>`<label><input type="checkbox" data-k="${k}" ${msel.has(k)?'checked':''}><i style="background:${GEO[k].col}"></i>${GEO[k].n}</label>`).join('')}</div>
${g?`<div class="fch"><p class="mono">Ficha del caso</p><h3>${g.n}</h3><p style="margin:.4em 0">${g.loc}, ${g.prov}</p><p style="margin:.4em 0">${g.txt}</p><p class="cap">Marcador aproximado: coordenadas representativas del centro de la localidad, no del lugar del hecho ni de ningún domicilio.</p><p><button class="btn" data-o="${mcur}">Abrir expediente</button></p></div>`:'<p class="cap" style="margin:16px 0">Seleccioná un marcador para ver la ficha del caso.</p>'}
<p class="mono">Distancias entre casos</p>${prs().length?`<table class="dt"><thead><tr><th>Par</th><th>Línea recta</th><th>Carretera</th></tr></thead><tbody>${prs().map(([a,b])=>`<tr><td>${GEO[a].loc} ↔ ${GEO[b].loc}</td><td>${kmd(a,b)} km</td><td>no disponible</td></tr>`).join('')}</tbody></table>`:'<p class="cap">Elegí al menos dos casos.</p>'}
<p class="cap">Línea recta: distancia sobre la esfera (fórmula de Haversine) entre puntos representativos. La distancia por carretera no se calcula porque no hay un servicio confiable integrado.</p>`}
function mselect(c){mcur=c;mpanel();if(map)map.panTo([GEO[c].lat,GEO[c].lon])}
function mdraw(){mpanel();if(map&&lg){lg.clearLayers();prs().forEach(([a,b])=>{const A=GEO[a],B=GEO[b];L.polyline([[A.lat,A.lon],[B.lat,B.lon]],{color:'#e9e3d8',weight:2,dashArray:'6 8',opacity:.85}).addTo(lg);L.marker([(A.lat+B.lat)/2,(A.lon+B.lon)/2],{icon:L.divIcon({className:'dl',html:`<span>${kmd(a,b)} km</span>`,iconSize:[78,22]}),interactive:false,keyboard:false}).addTo(lg)})}else if(!map)schem()}
function schem(){const W=640,H=560,X=l=>((l+66)/10*W).toFixed(0),Y=l=>((-25-l)/9*H).toFixed(0),ks=Object.keys(GEO);
 $('#map').innerHTML=`<svg class="sch" viewBox="0 0 ${W} ${H}" role="group" aria-label="Esquema de ubicación de los tres casos">${[-64,-62,-60,-58].map(l=>`<line x1="${X(l)}" y1="0" x2="${X(l)}" y2="${H}" stroke="#222"/><text x="${X(l)}" y="${H-6}" fill="#666" font-size="11" font-family="monospace">${-l}°O</text>`).join('')}${[-26,-28,-30,-32].map(l=>`<line x1="0" y1="${Y(l)}" x2="${W}" y2="${Y(l)}" stroke="#222"/><text x="4" y="${+Y(l)-4}" fill="#666" font-size="11" font-family="monospace">${-l}°S</text>`).join('')}${prs().map(([a,b])=>{const A=GEO[a],B=GEO[b];return `<line x1="${X(A.lon)}" y1="${Y(A.lat)}" x2="${X(B.lon)}" y2="${Y(B.lat)}" stroke="#e9e3d8" stroke-dasharray="6 8"/><text x="${(+X(A.lon)+ +X(B.lon))/2}" y="${(+Y(A.lat)+ +Y(B.lat))/2-6}" fill="#e9e3d8" font-size="13" text-anchor="middle" font-family="monospace">${kmd(a,b)} km</text>`}).join('')}${ks.map(k=>`<g tabindex="0" role="button" data-k="${k}" aria-label="${GEO[k].n}, ${GEO[k].loc}, ${GEO[k].prov}" style="cursor:pointer"><circle cx="${X(GEO[k].lon)}" cy="${Y(GEO[k].lat)}" r="9" fill="${GEO[k].col}" stroke="#fff" stroke-width="2"/><text x="${+X(GEO[k].lon)+16}" y="${+Y(GEO[k].lat)+4}" fill="#fff" font-size="13" font-family="monospace">${GEO[k].n}</text></g>`).join('')}</svg>`;
 note2('Esquema sin mapa base: la biblioteca de mapas (Leaflet) no pudo cargarse. Las posiciones son proporcionales a la latitud y la longitud.')}
function note2(t){const n=$('#mapnote');n.textContent=t;n.style.display=t?'block':'none'}
function initMap(){if(mready)return;mready=true;mdraw();
 try{if(!window.L)throw 0;map=L.map('map',{zoomControl:false,attributionControl:false,minZoom:3,maxZoom:14,scrollWheelZoom:false}).setView([-35,-64],4);lg=L.layerGroup().addTo(map);let bad=false;
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19}).on('tileerror',()=>{if(!bad){bad=true;note2('No se pudieron cargar los mosaicos de OpenStreetMap (conexión o restricciones del entorno). Los marcadores, las líneas y las distancias siguen funcionando.')}}).addTo(map);
  Object.keys(GEO).forEach(k=>{const g=GEO[k];L.marker([g.lat,g.lon],{title:`${g.n} · ${g.loc}, ${g.prov}`,icon:L.divIcon({className:'mk',html:`<i style="--c:${g.col}"></i><b>${g.n}</b>`,iconSize:[28,28],iconAnchor:[14,14]})}).on('click',()=>mselect(k)).addTo(map)});
  const fit=()=>map.fitBounds(Object.values(GEO).map(g=>[g.lat,g.lon]),{padding:[70,70]});fit();mdraw();
  $('#map').addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey){e.preventDefault();e.deltaY<0?map.zoomIn():map.zoomOut()}},{passive:false});
  $('#mz').onclick=e=>{const z=e.target.closest('button')?.dataset.z;if(z==='in')map.zoomIn();else if(z==='out')map.zoomOut();else if(z==='arg')map.setView([-38,-65],4);else if(z==='fit')fit()};
  setTimeout(()=>map.invalidateSize(),300)}catch(err){map=null;lg=null;schem();$('#mz').style.display='none'}}
$('#mp').onchange=e=>{const k=e.target.dataset.k;if(!k)return;e.target.checked?msel.add(k):msel.delete(k);mdraw()};
$('#mp').onclick=e=>{const o=e.target.closest('[data-o]');if(o)openExp(o.dataset.o)};
$('#map').addEventListener('click',e=>{const g=e.target.closest('[data-k]');if(g&&!map)mselect(g.dataset.k)});
$('#map').addEventListener('keydown',e=>{const g=e.target.closest&&e.target.closest('[data-k]');if(g&&!map&&(e.key==='Enter'||e.key===' ')){e.preventDefault();mselect(g.dataset.k)}});
new IntersectionObserver((es,ob)=>{if(es.some(x=>x.isIntersecting)){initMap();ob.disconnect()}},{rootMargin:'200px'}).observe($('#mapa'));
/* --- investigación guiada (sin puntajes) --- */
const IVD=[
{t:'Pistas y expedientes',q:'Relacioná cada pista con el expediente al que pertenece.',o:['Andrea Danne','María Luisa Quevedo','Sarita Mundín'],i:[['La noticia llega por la radio un domingo de 1986',0,'Cap. 1'],['Presidencia Roque Sáenz Peña, Chaco',1,'Bibliografía (ver Fuentes)'],['Trabajaba en una tienda de ropa',2,'Cap. 5'],['Su hermana Mirta recuerda los consejos que le daba',2,'Cap. 4'],['8 de diciembre de 1983',1,'Texto del libro (ver Fuentes)']]},
{t:'Objetos',q:'¿Qué objeto simboliza cada idea?',o:['Vela','Reloj','Hilo rojo','Cinta negra'],i:[['La memoria de las tres y la importancia de mantener vivas sus historias',0,'Objetos simbólicos'],['El paso del tiempo y los años sin respuestas ni justicia',1,'Objetos simbólicos'],['La conexión entre los tres casos y la búsqueda de la verdad',2,'Objetos simbólicos'],['El duelo, la violencia contra las mujeres y el reclamo de justicia',3,'Objetos simbólicos']]},
{t:'Orden',ord:1,q:'Ordená los acontecimientos del más antiguo al más reciente.',i:['Alfonsín asume la presidencia (30·10·1983)','Asesinato de María Luisa Quevedo (8 dic. 1983)','Asesinato de Andrea Danne (1986)','Desaparición de Sarita Mundín (1988)','Hiperinflación del 3.079% anual (1989)'],src:'Línea de tiempo y Argentina, años 80'},
{t:'Documentado o interpretativo',q:'¿Es un hecho documentado en el material o una interpretación?',o:['Documentado','Interpretación / no documentado'],i:[['La autora viaja a los pueblos y habla con familiares, vecinos y conocidos.',0,'Cap. 7'],['El «Juego del Becerro» causó los tres crímenes.',1,'El cap. 3 lo menciona sin vincularlo con un caso'],['La autora señala similitudes entre los tres crímenes.',0,'Cap. 5'],['Los hilos punteados del pizarrón son pruebas judiciales.',1,'Son conexiones interpretativas']]},
{t:'Preguntas sobre el material',q:'Respondé según el material.',own:1,i:[['¿Qué práctica cruel aparece en el capítulo 3?',0,'Cap. 3',['El Juego del Becerro','El Juego de la Oca','La Rifa']],['¿A quiénes recurren las familias en busca de respuestas?',1,'Cap. 3',['A periodistas','A videntes y curanderos','A abogados']],['¿Cuál es la situación judicial de los tres casos?',1,'Cap. 2 y Fuentes',['Condenas ejemplares','Sin resolver y sin justicia','Absoluciones tras un juicio']],['¿Cómo se llama la hermana de Sarita?',2,'Cap. 4',['Andrea','Dady','Mirta']]]}];
const ivS={s:0,a:IVD.map(c=>c.ord?[3,0,4,2,1]:c.i.map(()=>-1))};
function ivR(){const s=ivS.s;if(s>=IVD.length){return ivRev()}const c=IVD[s],a=ivS.a[s];
 $('#inv').innerHTML=`<p class="mono">Desafío ${s+1} de ${IVD.length} · ${c.t}</p><h3 style="margin:10px 0">${c.q}</h3>`+(c.ord?`<ol class="ord">${a.map((k,j)=>`<li><span>${c.i[k]}</span><button data-u="${j}" aria-label="Subir">↑</button><button data-d="${j}" aria-label="Bajar">↓</button></li>`).join('')}</ol>`:c.i.map((it,j)=>{const o=c.own?it[3]:c.o;return `<div class="ir"><label for="q${j}">${it[0]}</label><select id="q${j}" data-j="${j}"><option value="-1">Elegí una opción</option>${o.map((x,k)=>`<option value="${k}" ${a[j]===k?'selected':''}>${x}</option>`).join('')}</select></div>`}).join(''))+`<div class="ivn">${s?'<button class="btn ghost" data-n="-1" style="margin:0">Anterior</button>':''}<button class="btn" data-n="1">${s+1<IVD.length?'Siguiente':'Ver devolución'}</button></div>`}
function ivRev(){const ok=[];$('#inv').innerHTML=`<p class="mono">Devolución educativa</p><h3 style="margin:10px 0">Lo que dice el material</h3><p>No hay puntajes: esta devolución sirve para volver sobre las fuentes.</p>`+IVD.map((c,s)=>{const a=ivS.a[s];return `<h4 class="mono" style="margin-top:26px">${c.t}</h4><ul class="rev">`+(c.ord?c.i.map((x,k)=>`<li class="${a[k]===k?'ok':'no'}"><b>${k+1}.</b> ${x}${a[k]===k?'':` <span class="cap">(tu orden: ${c.i[a[k]]})</span>`}</li>`).join('')+`</ul><p class="cap">Fuente: ${c.src}.</p>`:c.i.map((it,j)=>{const o=c.own?it[3]:c.o;return `<li class="${a[j]===it[1]?'ok':'no'}">${it[0]} → <b>${o[it[1]]}</b>${a[j]===it[1]?' · coincide':` · tu respuesta: ${a[j]<0?'sin responder':o[a[j]]}`} <span class="cap">(${it[2]})</span></li>`}).join('')+'</ul>')}).join('')+`<div class="ivn"><button class="btn ghost" data-n="-1" style="margin:0">Volver</button><button class="btn" data-r="1">Empezar de nuevo</button></div>`}
$('#inv').onclick=e=>{const s=ivS.s,b=e.target.closest('button');if(!b)return;if(b.dataset.n){ivS.s=Math.max(0,Math.min(IVD.length,s+ +b.dataset.n));ivR()}else if(b.dataset.r){ivS.s=0;ivS.a=IVD.map(c=>c.ord?[3,0,4,2,1]:c.i.map(()=>-1));ivR()}else if(b.dataset.u||b.dataset.d){const a=ivS.a[s],j=+(b.dataset.u??b.dataset.d),t=j+(b.dataset.u!==undefined?-1:1);if(t>=0&&t<a.length){[a[j],a[t]]=[a[t],a[j]];ivR()}}};
$('#inv').onchange=e=>{if(e.target.dataset.j!==undefined)ivS.a[ivS.s][+e.target.dataset.j]=+e.target.value};
ivR();
/* --- navegación: volver a la sección anterior --- */
const SEC=['tablero','expedientes','cronologia','mapa','contexto','capitulos','objetos','investigador','fuentes'],SN={tablero:'Pizarrón',expedientes:'Expedientes',cronologia:'Línea de tiempo',mapa:'Mapa',contexto:'Argentina, años 80',capitulos:'Capítulos',objetos:'Objetos simbólicos',investigador:'Investigador'};
SEC.forEach((id,i)=>{if(i)$('#'+id).insertAdjacentHTML('beforeend',`<a class="back" href="#${SEC[i-1]}">↑ Volver: ${SN[SEC[i-1]]}</a>`)});
