// Os ángulos son estimacións do equipo de rescate para estes exercicios.
const angleCases=[
 ['Impacto dianteiro dereito','Acompañante dianteiro. Bombeiros xa preparou o corredor interior ata o portón. A porta dianteira dereita está trabada polo impacto.',[
 [25,'Porta traseira dereita',true],[0,'Portón traseiro',true],[90,'Porta dianteira dereita',false]],'O portón está aberto e o corredor interior está preparado.'],
 ['Alcance traseiro','Acompañante dianteiro. O impacto pregou o portón contra o marco. As dúas portas da dereita están abertas.',[
 [90,'Porta dianteira dereita',true],[0,'Portón traseiro',false],[25,'Porta traseira dereita',true]],'O portón deformado impide a saída lonxitudinal. A porta traseira dereita ofrece a alternativa de 25°.'],
 ['Impacto contra un poste','Pasaxeiro traseiro dereito. O poste e a chapa afundida pechan o portón. Bombeiros confirma que se poden usar as dúas portas traseiras.',[
 [90,'Porta traseira dereita · saída transversal',true],[60,'Porta traseira oposta · saída oblicua preparada',true],[0,'Portón traseiro',false]],'O poste bloquea o portón. Entre as dúas saídas laterais preparadas, a oblicua require 60°.'],
 ['Turismo contra un muro','Pasaxeiro traseiro dereito. O muro bloquea a traseira e a deformación atrapa a porta dereita. Bombeiros habilitou dous percorridos polo lado esquerdo.',[
 [20,'Paso pola esquina traseira dereita',false],[90,'Porta traseira esquerda · saída transversal',true],[0,'Portón traseiro',false],[60,'Porta dianteira esquerda · saída oblicua preparada',true]],'O muro e a intrusión traseira impiden as vías de 0° e 20°. A saída oblicua preparada polo lado esquerdo permite 60°.']
];
const angleAttempts=new Map();
function anglePage(i){
 const [title,brief,options,reason]=angleCases[i],best=Math.min(...options.filter(o=>o[2]).map(o=>o[0]));
 const choice=angleAttempts.get(i),answered=choice!==undefined;
 app.innerHTML='<div class="casehead">'+back('sim','Simulacións')+choose('angulos',angleCases,i)+'</div><h1>'+title+'</h1><div class="casegrid"><figure class="visualbox crashphoto"><img src="assets/extricacion-'+i+'.webp" alt="'+title+'. '+brief+'"><figcaption class="caption">Recreación da escena · vehículo estabilizado</figcaption></figure><section class="panel"><p>'+brief+'</p><h2>Que vía de extricación escollerías para esta vítima?</h2><p class="fine">O equipo estima estes ángulos para a posición actual da vítima. O seu estado permite unha extricación controlada.</p><div class="answers">'+options.map(([deg,name])=>'<button class="light" data-angle="'+deg+'" '+(answered?'disabled':'')+'>'+deg+'° · '+name+'</button>').join('')+'</div>'+(answered?'<div role="status" class="answer"><b>'+(choice===best?'Correcto.':'Revisa a elección.')+'</b> '+reason+' Entre as vías practicables do suposto, '+best+'° é a que precisa menor xiro.</div>':'')+'</section></div><div class="controls">'+(answered?'<button id="angleAgain" class="light">Reintentar</button>'+link('tema/1/6','Ver a infografía','btn light'):'')+pager('angulos',angleCases,i)+'</div>';
 app.querySelectorAll('[data-angle]').forEach(b=>b.onclick=()=>{angleAttempts.set(i,Number(b.dataset.angle));anglePage(i);fitView()});
 if(answered)document.getElementById('angleAgain').onclick=()=>{angleAttempts.delete(i);anglePage(i);fitView()};
}
stations.push(['angulos/0','Ángulos de extricación','4 vehículos · escolle a vía de saída','extricacion-0']);
