const sceneRoads=['M-30 130H530','M-30 130H530','M-20 182Q120 160 200 105T350 122T520 180','M-30 130H530','M-30 130H530','M-30 130H530','M-30 130H530'];
const damagedAt=[[310,157],[272,141],[240,98],[259,140],[400,132],[288,133],[269,140]];
const foamColors={SVB:'#1d7762',BOM:'#bf4530',FOP:'#245d94'};
const changes=['Incendio · espera a barlovento','Retención máis longa · ampliar o preaviso','Nova aproximación · controlar os dous sentidos','Novo movemento · deter o acceso','Fume na espera · cambiar de punto','Segunda SVB · espera coordinada','Visibilidade reducida · revisar o preaviso'];
function rig(x,y,role,angle=0){const cab=foamColors[role];
 return `<g transform="translate(${x} ${y}) rotate(${angle})"><rect x="-22" y="-10" width="44" height="20" rx="5" fill="${role==='SVB'?'#fff':cab}" stroke="#233e47" stroke-width="1.8"/><rect x="11" y="-7" width="7" height="14" rx="2" fill="#ade5fa"/><path d="M5 -9v18" stroke="#3e6570"/><rect x="4" y="-5" width="4" height="10" fill="#418cec"/>${role==='SVB'?'<path d="M-13 0h10m-5-5v10" stroke="#168160" stroke-width="3"/>':role==='BOM'?'<path d="M-18 -4h18m-18 8h18m-14-8v8m5-8v8m5-8v8" stroke="white" stroke-width="1.4"/>':'<path d="M-18 -4h7v4h-7zm7 4h7v4h-7z" fill="#fff"/>'}</g>`;}
function vehicle(x,y,angle=0){return `<g transform="translate(${x} ${y}) rotate(${angle})"><rect x="-15" y="-8" width="30" height="16" rx="4" fill="#f4ae48" stroke="#593d1c" stroke-width="2"/><path d="M-7 -5h12v10H-7z" fill="#4b6570"/></g>`;}
function haze(x,y){return `<g fill="#78888d" opacity=".8" transform="translate(${x} ${y})"><circle r="10"/><circle cx="11" cy="-10" r="12"/><circle cx="24" cy="-18" r="14"/></g>`;}
function hazard(i,reveal){const [x,y]=damagedAt[i];let extra=['<rect x="335" y="77" width="9" height="23" rx="3" fill="#233540"/><circle cx="339" cy="82" r="3" fill="#ed7164"/>',vehicle(x+32,y-7,10),'','<path d="M249 125l22 5m-22 0l22 5" stroke="#ffd782" stroke-width="3"/>',haze(x-10,y-18),vehicle(x+29,y+8,-17)+vehicle(x+49,y-10,12)+'<ellipse cx="309" cy="154" rx="27" ry="6" fill="#463f49" opacity=".7"/>',''][i];
 if(reveal)extra+=[haze(x-9,y-16),vehicle(16,135)+vehicle(42,136),vehicle(469,172,180),'<path d="M236 114q10-12 20-9m17 49q11 1 17-9" fill="none" stroke="#e47632" stroke-width="4"/>',haze(68,163),rig(478,197,'SVB'),'<rect x="108" y="123" width="64" height="20" rx="5" fill="#eed87c" stroke="#60542c"/><path d="M116 128h42" stroke="#7397aa" stroke-width="4"/>'][i];
 return vehicle(x,y,i===3?24:-8)+extra;}
function scene(i,k,s){
 const c=cases[i],model=c[4],cs=coords[i]||[[71,130],[322,113],[420,182],[160,145],[250,181]], [x,y]=damagedAt[i];
 const moving=k===3&&geometry[i].distance&&!s.relocated;const checked=s.show[moving?'move':k],final=k===5,changed=final&&checked,rolesByZone=new Map();
 function setUnit(role,n){if(Number.isInteger(n))rolesByZone.set(n,[...(rolesByZone.get(n)||[]),role]);}
 setUnit('SVB',geometry[i].distance?(k>=3?s.choice.move:null):s.choice[1]);if(k>=3)setUnit('BOM',s.choice[3]);if(k>=4)setUnit('FOP',s.choice[4]);
 const spurs=['M281 18V235','M304 132Q355 61 449 57','M80 183L104 180L125 166','M355 131L423 183H500','','M126 130a30 30 0 1 0 -60 0a30 30 0 1 0 60 0 M96 24V100 M96 160V219','M344 132L423 183H505'][i];
 const rr=sceneRoads[i];const locs=cs.map(([xx,yy],j)=>{const entities=rolesByZone.get(j)||[],selected=j===s.choice[moving?'move':k],right=(moving?model[0]:task(i,k)?.key)===j,interactive=(k===1&&!geometry[i].distance)||k===3||k===4;
 const tone=interactive&&checked&&(selected||right)?(right?'#147657':'#bb3b32'):'#385852';
 return `<g data-zone="${j}" ${interactive?'tabindex="0" role="button" aria-label="'+c[3][j]+'"':''}>${entities.length?entities.map((r,n)=>rig(xx,yy+n*14,r,r==='SVB'&&[0,1,3,6].includes(i)?-30:0)).join(''):`<circle cx="${xx}" cy="${yy}" r="13" fill="#fff" stroke="${tone}" stroke-width="2"/>${svgText(xx,yy+5,String.fromCharCode(65+j),14,'middle')}`}${entities.length?`<rect x="${xx-24}" y="${yy-28}" width="48" height="16" rx="4" fill="white"/>${svgText(xx,yy-16,entities.join('/')+' '+String.fromCharCode(65+j),11,'middle')}`:''}${interactive&&checked&&(selected||right)?`<circle cx="${xx}" cy="${yy}" r="23" stroke="${tone}" fill="none" stroke-width="3"/>${svgText(xx+23,yy-16,right?'✓':'×',18)}`:''}</g>`}).join('');
 let banner=changed?changes[i]:final?'Distribución acordada antes do cambio':k===0?'Chegada á escena':'Distribución dos recursos';
 let belt=(final||k>=3)?`<ellipse cx="${x}" cy="${y}" rx="48" ry="29" fill="#f7b847" fill-opacity=".23" stroke="#bf6d28" stroke-dasharray="5 4"/>`:'';
 return `<svg viewBox="0 0 500 235" role="img" aria-label="${c[0]} · ${banner}"><rect width="500" height="235" fill="${i===3?'#bac8cc':'#e1ece4'}"/><g stroke="#adb9b5" stroke-width="60" fill="none"><path d="${rr}"/><path d="${spurs}"/></g><g stroke="#51646a" stroke-width="55" fill="none"><path d="${rr}"/><path d="${spurs}"/></g><path d="${rr}" fill="none" stroke="white" stroke-width="1.5" stroke-dasharray="12 10"/>${i===4?'<path d="M315 94h185v74H315z" fill="#293b47" opacity=".55"/>':''}${belt}${hazard(i,changed)}${locs}<rect x="6" y="2" width="488" height="25" rx="5" fill="#f7fbf8"/>${svgText(13,20,banner,14)}${svgText(12,226,'Tráfico  →',14)}</svg>`;}
function displayedScene(i,k,s){
 if(i===0&&k===5&&s.show[5])return fireResolution();
 if(k===0||k>=3||!geometry[i].distance)return scene(i,k,s);
 return geometryMap(i,k,s);
}
function sceneCaption(i,k,s){
 if(k===1&&geometry[i].distance)return 'Distancia ao impacto medida ao longo da vía.';
 if(k===2&&geometry[i].distance)return 'Parabrisas azul · portón laranxa · porta lateral verde · arco entre os dous eixes.';
 return '<div class="resultlegend"><span style="--ink:#1d7762">SVB · ambulancia</span><span style="--ink:#bf4530">BOM · bombeiros</span><span style="--ink:#245d94">FOP · tráfico</span></div>';
}
function visualDebrief(i){const c=cases[i],g=geometry[i];
 return `<div class="debrief">${g.distance?`<div><b>Primeira chegada</b><strong>${i===6?'≥ 25':g.distance} m antes · 30°</strong></div>`:'<div><b>Primeira chegada</b><strong>Espera designada</strong></div>'}${['SVB','BOM','FOP'].map((r,j)=>`<div style="border-color:${foamColors[r]}"><b>${r} · ${String.fromCharCode(65+c[4][j])}</b><span>${c[3][c[4][j]]}</span></div>`).join('')}</div>`;}

function fireResolution(){
 return '<svg viewBox="0 0 500 158" role="img" aria-label="Ambulancia a barlovento. Vento e fume afástanse do equipo."><rect width="500" height="158" fill="#e4eee7"/><path d="M0 94H500" stroke="#53646b" stroke-width="45"/>'+rig(64,93,'SVB',180)+vehicle(355,94)+haze(373,78)+svgText(12,24,'Nova espera · incendio na vía pública')+svgText(250,57,'Vento →',17)+svgText(150,138,'≥ 75 m · fóra dos derramos',17)+'</svg>';
}
