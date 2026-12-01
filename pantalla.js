const viewport=document.getElementById('viewport');
function fitView(){
 const width=viewport.clientWidth,height=viewport.clientHeight;
 if(!width||!height)return;
 app.style.transform='none';app.style.width=width+'px';
 const scale=Math.min(1,height/Math.max(1,app.offsetHeight),width/Math.max(1,app.scrollWidth));
 app.style.transform='scale('+scale+')';
}
new ResizeObserver(()=>requestAnimationFrame(fitView)).observe(viewport);
new MutationObserver(()=>requestAnimationFrame(fitView)).observe(app,{childList:true,subtree:true});
app.addEventListener('load',fitView,true);
function simulations(){app.innerHTML=`<div class="ey">Práctica TES</div><h1>Simulacións</h1><div class="grid section">${stations.map(x=>tile(...x)).join('')}</div><div class="bar">${ref('aula-actividades','Láminas de actividades')}${ref('aula-supostos','Supostos orixinais')}</div>`;}
const practiceState={};
function practice(kind,i){
 const m=kind==='material',e=kind==='estabilidade',list=m?material:e?stable:acts,it=list[i],key=kind+i,st=practiceState[key]??(practiceState[key]={}),revealed=!!st.reveal,correct=m?it[0]:it[3],photo=m?it[1]:e?(revealed?it[5]:it[2]):it[2];
 const title=m?'Identificación de material':e?'Estabilización do vehículo':'Actividades de aula';
 app.innerHTML=`<div class="casehead"><span class="ey">${title}</span>${choose(kind,m?list.map((_,j)=>['Fotografía '+(j+1)]):list,i)}</div><h1>${m?'Recoñece a ferramenta':it[0]}</h1><div class="casegrid">${m||e||revealed?fig(photo,m?'Fotografía do material':it[0]):'<div class="panel"><div class="ey">Traballo en parella</div><p>'+it[1]+'</p><p>Acordade unha resposta antes de consultar a lámina.</p></div>'}<article class="panel"><h2>${m?'Que material ves?':e?'Que método valorarías?':it[3]}</h2>${e?'<p>'+it[1]+'</p>':''}${m||e?`<div class="answers">${(m?material.map(x=>x[0]):stable.map(x=>x[3])).map((x,j)=>`<button data-opt="${j}" class="light">${x}</button>`).join('')}</div>`:'<label for="draft">A túa proposta</label><textarea id="draft" rows="2"></textarea><button id="show">Ver resolución</button>'}${revealed?'<div class="answer">'+(m?it[2]:it[4])+'</div>':st.error?'<div class="answer">Revisa a elección e téntao outra vez.</div>':''}</article></div><div class="controls">${back('sim','Simulacións')}${pager(kind,list,i)}</div>`;
 const redraw=()=>{practice(kind,i);fitView()};app.querySelectorAll('[data-opt]').forEach(b=>b.onclick=()=>{st.reveal=(m?list[b.dataset.opt][0]:list[b.dataset.opt][3])===correct;st.error=!st.reveal;redraw()});
 let d=document.getElementById('draft');if(d){d.value=st.note||'';d.oninput=()=>st.note=d.value;document.getElementById('show').onclick=()=>{st.reveal=true;redraw()}}
}
const docsTitles={ 'aula-supostos':'Supostos orixinais','aula-actividades':'Actividades de aula'};
let docZoom=0,readerOrigin='#atlas';
document.addEventListener('click',ev=>{let a=ev.target.closest('a[href^="#lectura/"]');if(a&&!location.hash.startsWith('#lectura/')){readerOrigin=location.hash||'#inicio';docZoom=0}});
function reader(file,requested){
 const total=paginas[file],page=Math.max(1,Math.min(total,Math.floor(requested)||1));
 const title=docsTitles[file]||(file.startsWith('aula')?'Presentación de aula':'Temario')+' · Tema '+Number(file.match(/\d+$/)[0]);
 const labels=['Páxina enteira','Arriba esquerda','Arriba dereita','Abaixo esquerda','Abaixo dereita'];
 app.innerHTML=`<div class="reader"><div class="casehead"><a class="back" href="${readerOrigin}">‹ Volver á aula</a><strong>${title}</strong></div><div class="paper"><div class="paperCrop"><img alt="${title}, páxina ${page}" src="laminas/${file}/${page}.webp"></div></div><div class="controls"><button id="previous" class="light" ${page<=1?'disabled':''}>Anterior</button><label>Páxina <input id="pageNo" type="number" min="1" max="${total}" value="${page}"> / ${total}</label><button id="following" ${page>=total?'disabled':''}>Seguinte</button><select aria-label="Ampliación" id="zoom">${labels.map((x,j)=>`<option value="${j}" ${j===docZoom?'selected':''}>${x}</option>`).join('')}</select></div></div>`;
 const change=n=>{docZoom=0;location.hash='lectura/'+file+'/'+Math.min(total,Math.max(1,Number(n)||page))};
 document.getElementById('previous').onclick=()=>change(page-1);document.getElementById('following').onclick=()=>change(page+1);
 document.getElementById('pageNo').onchange=e=>change(e.target.value);
 const paper=app.querySelector('.paperCrop img');function zoom(){paper.style.transformOrigin=['center','top left','top right','bottom left','bottom right'][docZoom];paper.style.transform=docZoom?'scale(2)':'none'}document.getElementById('zoom').onchange=e=>{docZoom=Number(e.target.value);zoom()};zoom();
}

