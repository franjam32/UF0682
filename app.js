const app=document.querySelector('#app');
const hash=()=>location.hash.slice(1).split('/');
const link=(to,label,cls='btn')=>`<a class="${cls}" href="#${to}">${label}</a>`;
const img=(id,label)=>`<img src="assets/${id}.webp" alt="${label}">`;
const tile=(to,title,sub,pic)=>`<a class="tile" href="#${to}">${pic?img(pic,''):''}<strong>${title}</strong><span>${sub}</span></a>`;
const back=(to,label)=>link(to,'‹ '+label,'back');
const fig=(id,title)=>`<div class="figure">${img(id,title)}<a target="_blank" rel="noopener" href="assets/${id}.webp">Ampliar imaxe</a></div>`;
const ref=(file,label)=>`<a class="btn light" href="#lectura/${file}/1">${label}</a>`;
const atlasCards=()=>temas.map((t,i)=>tile('tema/'+i,t[0],t[1],t[2])).join('');
const stations=[
 ['caso/0','Colocación dos recursos','7 escenas · ambulancia, bombeiros e FOP','11-1-0'],
 ['material/0','Identificación de material','6 fotografías · recoñecemento e función','11-11-2'],
 ['estabilidade/0','Estabilización do vehículo','3 posicións · elección e comprobación','11-20-0'],
 ['actividade/0','Actividades de aula','5 retos das presentacións · resolución guiada','09-8-0']
];
function home(){app.innerHTML=`<section class="hero">${img('aula-rescate','Coordinación de bombeiros e persoal sanitario')}<article><div class="ey">Transporte sanitario · UF0682</div><h1>Seguridade na intervención</h1><p>Da chegada ao sinistro á evacuación da vítima.</p>${link('sim','Abrir as prácticas')}</article></section><h2 class="section">Atlas visual</h2><div class="grid">${atlasCards()}</div><div class="bar">${link('sim','Abrir simulacións','btn light')}${link('test','Ir á autoavaliación','btn light')}</div>`;}
function choose(kind,items,i){return `<div class="bar"><label for="pick">Escoller</label><select id="pick" onchange="location.hash='${kind}/'+this.value">${items.map((x,j)=>`<option value="${j}" ${j===i?'selected':''}>${j+1}. ${x[0]}</option>`).join('')}</select><span class="fine">${i+1} de ${items.length}</span></div>`;}
function pager(kind,items,i){return `<div class="bar">${i?link(kind+'/'+(i-1),'Anterior','btn light'):''}${i<items.length-1?link(kind+'/'+(i+1),'Seguinte'):link('sim','Volver ás simulacións','btn light')}</div>`;}
let attempt={},running=false;
window.API={LMSInitialize(){running=true;return 'true'},LMSFinish(){running=false;return 'true'},LMSGetValue(k){return attempt[k]??({'cmi.core.lesson_status':'not attempted','cmi.core.entry':'ab-initio','cmi.core.lesson_mode':'normal','cmi.core.credit':'credit'}[k]||'')},LMSSetValue(k,v){attempt[k]=String(v);return 'true'},LMSCommit(){return 'true'},LMSGetLastError(){return '0'},LMSGetErrorString(){return ''},LMSGetDiagnostic(){return ''}};
function exam(){app.innerHTML='<div class="ey">Repaso individual</div><h1>Autoavaliación UF0682</h1><p>43 preguntas en castelán. O intento é de práctica e dura esta sesión.</p><button id="start">Comezar a autoavaliación</button><section id="player"></section>';document.querySelector('#start').onclick=e=>{attempt={};e.target.hidden=true;e.target.style.display='none';document.querySelector('#player').innerHTML='<iframe class="scorm" title="Cuestionario orixinal UF0682" src="scorm/res/index.html" allowfullscreen></iframe>'}}
function render(){let [path,n]=hash(),i=Number(n)||0;let lists={conducion:driveCases,adr:riskCases.adr,nrbq:riskCases.nrbq,angulos:angleCases,decision:decisions,tema:temas,caso:cases,material,estabilidade:stable,actividade:acts};if(lists[path]&&(!Number.isInteger(i)||i<0||i>=lists[path].length))i=0;let top=path==='tema'?'atlas':lists[path]?'sim':path||'inicio';document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+top));if(path==='lectura' && Object.prototype.hasOwnProperty.call(paginas,n)){reader(n,Number(hash()[2]));}else if(path==='atlas'){app.innerHTML='<div class="ey">UF0682 · Temario</div><h1>Atlas visual</h1><div class="grid section">'+atlasCards()+'</div>'}else if(path==='tema')topic(i);else if(path==='sim')simulations();else if(path==='adr'||path==='nrbq')riskPage(path,i);else if(path==='conducion')drivePage(i);else if(path==='angulos')anglePage(i);else if(path==='decision')decisionPage(i);else if(path==='caso')casePage(i);else if(lists[path])practice(path,i);else if(path==='test')exam();else home();app.dataset.route=path||'inicio';requestAnimationFrame(fitView);}
window.addEventListener('hashchange',render);document.querySelector('#full').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>{})};
