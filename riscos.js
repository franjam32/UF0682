// Distancias de referencia dos supostos das láminas achegadas polo docente.
const riskCases={
 adr:[
  ['Vertedura na estrada','Unha cisterna perde líquido. A mancha esténdese cara á cuneta sur. Non se aprecia lume.',100,'vertido líquido dunha cisterna'],
  ['Nube xunto á cisterna','A central confirma unha fuga de gas dunha cisterna. O vento leva a nube cara ao leste.',300,'fuga de gas dunha cisterna'],
  ['Cisterna en chamas','O lume afecta ao depósito dunha cisterna con produtos químicos. Neste paso o mando comunica incendio.',600,'incendio dunha cisterna química'],
  ['Cambio durante o incendio','Nun incendio de cisterna, bombeiros comunica agora risco de explosión e ordena ampliar a espera.',1000,'risco de explosión']
 ],
 nrbq:[
  ['Aviso nun edificio','A central clasifica como menor un incidente no interior dun edificio. O acceso oeste está despexado.',50,'incidente menor en edificio'],
  ['Aviso nunha praza','Incidente menor na vía pública. Hai persoas con irritación e a central solicita unha SVB en espera.',75,'incidente menor na vía pública'],
  ['Escape na rede urbana','A distribuidora comunica un escape de gas cidade na rúa. A central aplica o suposto menor da lámina.',150,'escape de gas cidade'],
  ['Agresión con aerosol','Tras unha agresión con spray, a central clasifica o aviso como incidente menor localizado.',25,'agresión con spray'],
  ['Incidente maior nun laboratorio','Bombeiros confirma a liberación dun gas na instalación. O penacho desprázase ao leste.',300,'incidente maior con gas en industria ou laboratorio'],
  ['Fuga durante o transporte','A central activa a resposta a un incidente maior por unha fuga de gas durante o transporte de mercadorías perigosas.',300,'incidente maior con gas no transporte'],
  ['Vertedura industrial','Incidente maior con líquido nunha industria. O produto escorre cara á cuneta sur.',100,'incidente maior con líquido en industria ou laboratorio'],
  ['Perda de carga líquida','Incidente maior durante o transporte de mercadorías perigosas. O líquido chegou á cuneta sur.',100,'incidente maior con líquido no transporte'],
  ['Lume nun depósito','Un depósito de produtos químicos está a arder. O mando comunica incendio e solicita unha espera sanitaria.',600,'incendio dun depósito químico'],
  ['Ampliación do perímetro','Durante o incendio dun depósito, o mando comunica risco de explosión.',1000,'risco de explosión do depósito']
 ]
};
const riskAttempts=new Map();
function riskPage(group,i){
 const list=riskCases[group],[title,brief,metres,type]=list[i],key=group+i;
 const st=riskAttempts.get(key)||{step:0};riskAttempts.set(key,st);
 const values=[10,25,50,75,100,150,300,600,1000];
 const idx=values.indexOf(metres),wrong=values[idx-1];
 const west='Acceso oeste, fóra do percorrido do derramo';
 const farther=values[idx+1]||1500;
 const choices=[west+' · '+metres+' m',west+' · '+wrong+' m',west+' · '+farther+' m','Acceso leste · '+metres+' m','Cuneta sur · '+metres+' m'];
 const stages=[
 ['Onde colocarías a ambulancia e que distancia inicial indica a lámina para este aviso?',choices,'Para '+type+', a lámina indica '+metres+' m. O acceso oeste queda a barlovento e fóra do percorrido do produto. A distancia operativa confírmase co mando segundo a substancia e as condicións.'],
 ['Onde agardaría o reforzo de bombeiros ata recibir a misión do mando?',['No acceso controlado que indique o mando, sen ocupar a saída sanitaria.','Xunto ao foco para descargar.','No corredor reservado á evacuación.'],'O mando asigna a zona técnica e autoriza a entrada dos equipos especializados.'],
 ['Onde situarías as FOP para controlar os accesos?',['Nos accesos exteriores ao perímetro, mantendo libre a evacuación.','Dentro da zona afectada para desviar o tráfico.','Na vía de saída da ambulancia.'],'O control exterior impide novas entradas e conserva o itinerario sanitario.']
 ];
 const [q,opts,reason]=stages[st.step],done=st.pick!==undefined,offset=(i+st.step+1)%opts.length;
 const map='<svg viewBox="0 0 520 260" role="img" aria-label="Vento do oeste ao leste. O foco está no centro da estrada. A cuneta sur recibe a escorrentía."><rect width="520" height="260" fill="#dce9e4"/><path d="M0 132H520" stroke="#4e6269" stroke-width="72"/><path d="M0 132H520" stroke="#fff" stroke-dasharray="14 12"/><path d="M0 193 Q240 172 520 208" fill="none" stroke="#9a8b72" stroke-width="10"/><circle cx="260" cy="131" r="22" fill="#df8d29" stroke="#603e26" stroke-width="3"/><g font-family="sans-serif" font-size="16" font-weight="bold" fill="#14383f"><text x="24" y="34">Vento do oeste → leste</text><text x="20" y="83">Acceso oeste</text><text x="394" y="83">Acceso leste</text><text x="242" y="86">Foco</text><text x="184" y="237">Cuneta sur ↓</text></g></svg>';
 app.innerHTML='<div class="casehead">'+back('sim','Simulacións')+choose(group,list,i)+'</div><h1>'+title+'</h1><div class="casegrid"><div class="visualbox">'+(done&&st.step===2?'<img class="risk-sheet" src="assets/aula-ref-'+group+'.webp" alt="Distancias da lámina docente">':map)+'</div><section class="panel"><div class="ey">'+(group==='adr'?'Mercadorías perigosas':'NRBQ')+' · '+(st.step+1)+'/3</div><p>'+brief+'</p><h2>'+q+'</h2><div class="answers">'+opts.map((_,j)=>{const n=(j+offset)%opts.length;return '<button class="light" data-risk="'+n+'" '+(done?'disabled':'')+'>'+opts[n]+'</button>'}).join('')+'</div>'+(done?'<div class="answer" role="status"><b>'+(st.pick===0?'Correcto.':'Revisa a elección.')+'</b> '+reason+'</div>':'')+'</section></div><div class="controls">'+(done?'<button id="riskNext">'+(st.pick!==0?'Reintentar':st.step===2?'Reiniciar':'Seguinte paso')+'</button>':'')+pager(group,list,i)+'</div>';
 function update(){riskPage(group,i);fitView()}
 app.querySelectorAll('[data-risk]').forEach(b=>b.onclick=()=>{st.pick=Number(b.dataset.risk);update()});
 if(done)document.getElementById('riskNext').onclick=()=>{if(st.pick===0)st.step=(st.step+1)%3;delete st.pick;update()};
}
stations.push(['adr/0','Mercadorías perigosas','4 supostos · cisternas e perímetros','aula-cisterna'],['nrbq/0','Incidentes NRBQ','10 supostos · espera e coordinación','aula-lume']);
