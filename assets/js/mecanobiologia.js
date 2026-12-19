/* Mecanobiologia multiescala: conhecimento publicado e modelos didáticos. */
'use strict';
(function(){
const page=document.getElementById('mb-page');if(!page)return;
const $=s=>page.querySelector(s), $$=s=>Array.from(page.querySelectorAll(s));
const make=(tag,text,cls)=>{const el=document.createElement(tag);if(text!=null)el.textContent=text;if(cls)el.className=cls;return el;};
const link=(doi,text)=>{const a=make('a',text||'Abrir fonte original ↗','mb-source');a.href='https://doi.org/'+doi;a.target='_blank';a.rel='noopener noreferrer';return a;};
const fmt=x=>x.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
const levels=[
 {name:'Clínica · reserva diastólica',type:'Coorte humana · hemodinâmica invasiva',title:'Pressão de enchimento sob esforço',model:'Verbrugge et al. (2022) compararam pacientes com ICFEp e NT-proBNP normal ou elevado e controles com hemodinâmica normal.',finding:'Mesmo com peptídeo natriurético normal, o esforço pode elevar a pressão de enchimento. A reserva de débito pode ser mantida à custa de pressões mais altas.',limit:'Não identifica a contribuição relativa do glicocálix, da titina ou de outras estruturas.',doi:'10.1093/eurheartj/ehab911'},
 {name:'Endotélio · sensores',type:'Experimentos em modelos endoteliais',title:'A percepção do fluxo não tem um sensor único',model:'Pahakis et al. (2007), McDonald et al. (2016) e Albarrán-Juárez et al. (2018) examinaram componentes do glicocálix e respostas ao fluxo em modelos distintos.',finding:'A digestão enzimática de componentes superficiais pode alterar a resposta de NO e de NF-κB. O padrão do fluxo influencia a sinalização envolvendo PIEZO1, purinérgicos e integrinas.',limit:'Não se deve somar resultados de modelos diferentes como se constituíssem um único experimento causal.',doi:'10.1084/jem.20180483',more:['10.1016/j.bbrc.2007.01.137','10.1371/journal.pone.0167576']},
 {name:'Sarcômero · rigidez passiva',type:'Biópsia humana · intervenção ex vivo',title:'Titina, PKG e tensão passiva',model:'Van Heerebeek et al. (2012) investigaram biópsias miocárdicas e cardiomiócitos isolados em pacientes com diferentes condições cardíacas.',finding:'Atividade de PKG reduzida e maior tensão passiva foram observadas na ICFEp; a incubação ex vivo com PKG reduziu a tensão.',limit:'A medida não identifica por si só a origem endotelial do sinal nem distingue todos os mecanismos de rigidez diastólica.',doi:'10.1161/circulationaha.111.076075'}
];
const studies=[
 {name:'Perfusão radial 3T',author:'Lopez Martinez, Ibanez et al.',mod:'RM',doi:'10.1093/ehjdh/ztag188.054',title:'Reconstrução radial acelerada de perfusão',model:'Prova de conceito de RM 3T com 15 pacientes (14 treino/validação e apenas 1 paciente de teste), subamostragem simulada de 44 para 22 spokes.',metrics:[['PSNR','30,66 dB'],['SSIM','0,8119'],['HFEN','−25,4%'],['Correlação temporal','r = 0,9456']],finding:'A reconstrução com 15 iterações e máscara anelar de altas frequências melhorou as métricas no paciente de teste, comparada com zero-filled.',limit:'A generalização diagnóstica exige validação externa. Perfusão por RM não mede diretamente o glicocálix.'},
 {name:'Aorta · 4D Flow',author:'Da Silva-Faria, Kachenoura et al.',mod:'RM',doi:'10.1093/ehjdh/ztag188.055',title:'Strain local e hemodinâmica da aorta',model:'187 exames; 100 treino, 18 validação e 69 avaliação (25 jovens, 19 idosos saudáveis e 25 com aneurisma ascendente).',metrics:[['Exames de avaliação','69'],['Centros','4']],finding:'Na aorta ascendente, strain circunferencial e longitudinal distinguiram idosos saudáveis de pacientes com aneurisma; na descendente, apenas TAWSS distinguiu os grupos.',limit:'O cisalhamento macrovascular aórtico não representa automaticamente o ambiente de um capilar coronariano.'},
 {name:'Movimento ventricular 4D',author:'Kalaie, O’Regan et al.',mod:'RM',doi:'10.1093/ehjdh/ztag188.051',title:'Fenotipagem do movimento ventricular',model:'Cardio4D-VAE aplicado a 78.113 participantes do UK Biobank: 36.856 descoberta e 41.257 validação.',metrics:[['Dimensões latentes','32'],['Ganho de AUC em 5 anos','0,032–0,040'],['Variância de volume','até 78%'],['Traços dinâmicos','até 51%']],finding:'Cinco ramos principais, dois subdivididos, identificaram perfis distintos. Portadores de variantes truncadas de TTN apresentaram alterações espaço-temporais de contração e relaxamento.',limit:'Variantes TTN não equivalem à fosforilação da titina; a cinemática não isola rigidez de matriz, titina e Ca²⁺.'},
 {name:'Idade vascular e proteômica',author:'ten Cate, Wild et al.',mod:'US',doi:'10.1093/ehjdh/ztag188.066',title:'Idade vascular estimada por vídeo carotídeo',model:'69.872 vídeos de 14.746 participantes do Gutenberg Health Study; perfil proteômico em 1.524 pessoas.',metrics:[['β obesidade','2,20 anos'],['β hipertensão','1,86 anos'],['Proteínas associadas','52'],['Clusters','7']],finding:'A obesidade apresentou a maior estimativa pontual dentre os fatores relatados. Redes proteômicas incluíram sinalização imune, adipocinas, lipoproteínas e matriz extracelular.',limit:'Associações observacionais; as estimativas pontuais não demonstram diferença estatística entre os coeficientes nem causalidade.'},
 {name:'Radiofrequência da placa',author:'Gamon, Goncalves et al.',mod:'US',doi:'10.1093/ehjdh/ztag188.071',title:'Assinatura acústica e vulnerabilidade carotídea',model:'UPSA em 6 placas ex vivo e 34 pacientes pré-operatórios; 83 regiões pareadas com 332 amostras proteômicas.',metrics:[['Acurácia vs. histologia','87%'],['AUC in vivo','até 0,96']],finding:'O resumo relata associações com lipídios e macrófagos e relações inversas com músculo liso, elastina e colágeno.',limit:'Os coeficientes individuais de correlação não estão confirmados no texto do resumo. Matriz intersticial da placa e glicocálix luminal são compartimentos distintos.'},
 {name:'ECG, SCG e descarga',author:'Ren, Caiani et al.',mod:'HDT',doi:'10.1093/ehjdh/ztag188.093',title:'Marcadores eletromecânicos em head-down tilt',model:'20 voluntários saudáveis em 21 dias de acamamento inclinado; ECG e sismocardiografia vestíveis.',metrics:[['Δ VO₂pico','−11,96 ± 7,84%'],['R² em LOSO','0,64'],['Preditores candidatos','117'],['Preditores retidos','20']],finding:'O estudo exploratório relaciona dinâmica RR, marcadores circadianos, tempos cardíacos e sinais mecânicos à perda de capacidade aeróbica.',limit:'Amostra pequena e validação interna. HDT é análogo terrestre, não voo espacial; associação não é proteção causal.'}
];
const sources=[
 ['structure','Yang et al. (2022)','Deformação e sensibilidade à curvatura de PIEZO1','10.1038/s41586-022-04574-8'],
 ['structure','Saotome et al. (2018)','Estrutura de PIEZO1 murino (cryo-EM)','10.1038/nature25453'],
 ['structure','Saotome et al. (2022)','Correção de resultado do mutante','10.1038/s41586-022-04976-8'],
 ['structure','Mulhall et al. (2026)','Seletividade mecânica de PIEZO2','10.1038/s41586-026-10182-7'],
 ['structure','Mulhall et al. (2026)','Correção editorial da figura 4d','10.1038/s41586-026-11079-1'],
 ['structure','Mulhall et al. (2023)','Estados conformacionais de PIEZO1 em células','10.1038/s41586-023-06427-4'],
 ['structure','Lin et al. (2019)','Deformação induzida por força em PIEZO1','10.1038/s41586-019-1499-2'],
 ['endo','Pahakis et al. (2007)','Componentes do glicocálix e resposta ao cisalhamento','10.1016/j.bbrc.2007.01.137'],
 ['endo','McDonald et al. (2016)','Degradação do glicocálix e fenótipo endotelial inflamatório','10.1371/journal.pone.0167576'],
 ['endo','Albarrán-Juárez et al. (2018)','Padrão de fluxo, PIEZO1, Gq/G11 e integrinas','10.1084/jem.20180483'],
 ['endo','Wang et al. (2016)','PIEZO1 e liberação de ATP induzida pelo fluxo','10.1172/jci87343'],
 ['endo','Harding et al. (2026)','Vias de ativação endotelial reguladas por fluxo e HS','10.1007/s12195-026-00884-3'],
 ['endo','Lan et al. (1994)','Ativação de NF-κB e AP-1 por cisalhamento','10.1006/bbrc.1994.1794'],
 ['endo','Power et al. (2024)','Revisão de mecanotransdução endotelial','10.1152/ajpheart.00431.2024'],
 ['endo','Davis et al. (2023)','Revisão de mecanotransdução vascular','10.1152/physrev.00053.2021'],
 ['endo','Brandt et al. (2021)','Revisão de mecanobiologia microvascular coronariana','10.3389/fphys.2021.771960'],
 ['clinical','Verbrugge et al. (2022)','ICFEp com peptídeos natriuréticos normais','10.1093/eurheartj/ehab911'],
 ['clinical','Van Heerebeek et al. (2012)','Atividade miocárdica de PKG na ICFEp','10.1161/circulationaha.111.076075'],
 ['clinical','Hughson et al. (2016)','Rigidez carotídea e resistência insulínica após voo espacial','10.1152/ajpheart.00802.2015'],
 ['clinical','Levick & Michel (2010)','Princípio de Starling revisado','10.1093/cvr/cvq062'],
 ['clinical','Woodcock & Woodcock (2012)','Trocas microvasculares e glicocálix','10.1093/bja/aer515']
];
function sections(container, item){
 container.replaceChildren(make('span',item.type||'Resumo de congresso · 16/12/2026','mb-type'),make('h3',item.title));
 for(const [label,txt] of [['Modelo',item.model],['Resultado',item.finding]])container.append(make('h4',label),make('p',txt));
 if(item.metrics){const g=make('div',null,'mb-metrics');for(const [label,value] of item.metrics){const div=make('div');div.append(make('small',label),make('strong',value));g.append(div);}container.append(g);}
 const lim=make('div',null,'mb-limit');lim.append(make('h4','Limite da evidência'),make('p',item.limit));container.append(lim,link(item.doi));
 for(const doi of item.more||[])container.append(link(doi,'Fonte complementar ↗'));
}
function choices(box, data, selected, callback, subtitle){
 box.replaceChildren();
 data.forEach((item,i)=>{const b=make('button');b.type='button';b.setAttribute('aria-pressed',String(item===selected));b.append(make('strong',item.name),make('small',subtitle(item,i)));b.addEventListener('click',()=>callback(item));box.append(b);});
}
function level(cur){choices($('#mb-levels'),levels,cur,level,x=>x.type);sections($('#mb-level-detail'),cur);}
let selectedStudy=studies[0], speaking=false, generation=0;
const supported='speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
function stopAudio(msg='Narração parada.'){generation++;speaking=false;if(supported)window.speechSynthesis.cancel();$('#mb-speak').disabled=!supported;$('#mb-stop').disabled=true;$('#mb-audio-status').textContent=msg;}
function studiesRender(item){
 stopAudio('');selectedStudy=item;const mode=$('#mb-study-filter').value;const list=studies.filter(s=>mode==='all'||mode===s.mod);
 if(!list.includes(selectedStudy))selectedStudy=list[0];
 choices($('#mb-study-list'),list,selectedStudy,studiesRender,x=>x.author);
 sections($('#mb-study-detail'),selectedStudy);
 $('#mb-narration').textContent=[selectedStudy.title,selectedStudy.model,selectedStudy.finding,selectedStudy.limit].join('. ');
 if(!supported)$('#mb-audio-status').textContent='Narração não disponível neste navegador; o roteiro permanece legível.';
}
$('#mb-study-filter').addEventListener('change',()=>studiesRender(selectedStudy));
$('#mb-stop').addEventListener('click',()=>stopAudio());
$('#mb-speak').addEventListener('click',()=>{
 if(!supported||speaking)return;stopAudio('');const token=++generation;
 const u=new SpeechSynthesisUtterance($('#mb-narration').textContent);u.lang='pt-BR';u.rate=Number($('#mb-rate').value);const voice=window.speechSynthesis.getVoices().find(v=>v.lang.toLowerCase()==='pt-br')||window.speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith('pt'));
 if(voice)u.voice=voice;
 speaking=true;$('#mb-speak').disabled=true;$('#mb-stop').disabled=false;$('#mb-audio-status').textContent='Preparando narração…';
 u.onstart=()=>{if(token===generation)$('#mb-audio-status').textContent='Narrando…';};u.onend=()=>{if(token===generation)stopAudio('Narração concluída.');};u.onerror=()=>{if(token===generation)stopAudio('Não foi possível narrar. Use o roteiro acima.');};
 try{window.speechSynthesis.speak(u);}catch{stopAudio('Narração indisponível.');}
});
function renderSources(){const box=$('#mb-source-list'),filter=$('#mb-source-filter').value;box.replaceChildren(...sources.filter(r=>filter==='all'||r[0]===filter).map(r=>{const c=make('article',null,'mb-source-item');c.append(make('strong',r[1]),make('p',r[2]),link(r[3],r[3]+' ↗'));return c;}));}
$('#mb-source-filter').addEventListener('change',renderSources);
const NS='http://www.w3.org/2000/svg';
function svgEl(tag,attrs,text){const el=document.createElementNS(NS,tag);Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,v));if(text!=null)el.textContent=text;return el;}
function shape(flat){const s=$('#mb-piezo-figure');s.replaceChildren();const base=flat?'M22 98 Q180 108 338 98':'M22 72 Q180 235 338 72';const bottom=flat?'M22 112 Q180 122 338 112':'M22 86 Q180 249 338 86';
 s.append(svgEl('path',{d:base,fill:'none',stroke:'#c7a0ac','stroke-width':8,'stroke-linecap':'round'}),svgEl('path',{d:bottom,fill:'none',stroke:'#e7c9d0','stroke-width':7,'stroke-linecap':'round'}));
 const y=flat?103:150;s.append(svgEl('rect',{x:163,y:y-34,width:34,height:57,rx:10,fill:'#8f2340'}),svgEl('rect',{x:177,y:y-27,width:6,height:45,rx:3,fill:'#fffcfa'}),svgEl('path',{d:flat?'M163 93 Q115 68 73 90 M197 93 Q245 68 287 90':'M163 137 Q109 108 68 107 M197 137 Q251 108 292 107',fill:'none',stroke:'#8f2340','stroke-width':8,'stroke-linecap':'round'}),svgEl('text',{x:180,y:25,'text-anchor':'middle',fill:'#4a1223','font-size':13},flat?'Estado achatado':'Estado curvo'));
 if(flat){s.append(svgEl('path',{d:'M65 63 H22 M22 63l9 -6 M22 63l9 6 M295 63h43 M338 63l-9 -6 M338 63l-9 6',stroke:'#8f2340','stroke-width':2,fill:'none'}));}
 $('#mb-piezo-caption').textContent=flat?'Em lipossomos, o estado achatado apresenta maior área projetada. A tensão lateral da membrana pode favorecer essa conformação.':'A estrutura curva de PIEZO1 deforma localmente a bicamada e possui menor área projetada no modelo estrutural.';
 $$('[data-mb-shape]').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.mbShape==='flat')===flat)));
}
$$('[data-mb-shape]').forEach(b=>b.addEventListener('click',()=>shape(b.dataset.mbShape==='flat')));
let traj=[];
function model(){
 const p={S:+$('#mb-shear').value,G:+$('#mb-surface').value,R:+$('#mb-redox').value};$('#mb-shear-val').textContent=fmt(p.S);$('#mb-surface-val').textContent=fmt(p.G);$('#mb-redox-val').textContent=fmt(p.R);
 traj=window.ESCMecanobiologiaModel.simulate(p);const end=traj.at(-1);$('#mb-no').textContent=fmt(end.N);$('#mb-nf').textContent=fmt(end.F);
 const s=$('#mb-rk-chart');s.replaceChildren();const X=t=>43+t/60*416,Y=v=>220-v*198;
 for(const a of [0,.25,.5,.75,1]){s.append(svgEl('line',{x1:43,x2:459,y1:Y(a),y2:Y(a),stroke:'#e8d9dc'}),svgEl('text',{x:34,y:Y(a)+4,'text-anchor':'end','font-size':12,fill:'#6e5b61'},fmt(a)));}
 for(const t of [0,15,30,45,60]){s.append(svgEl('line',{x1:X(t),x2:X(t),y1:22,y2:220,stroke:'#e8d9dc'}),svgEl('text',{x:X(t),y:239,'text-anchor':'middle','font-size':12,fill:'#6e5b61'},String(t)));}
 for(const [k,color,dash] of [['N','#8f2340',''],['F','#776151','7 5']])s.append(svgEl('polyline',{points:traj.map(r=>X(r.t)+','+Y(r[k])).join(' '),fill:'none',stroke:color,'stroke-width':2.8,'stroke-dasharray':dash,'stroke-linejoin':'round'}));
 s.append(svgEl('text',{x:251,y:257,'text-anchor':'middle','font-size':11,fill:'#6e5b61'},'Tempo (unidade arbitrária)'));
}
['#mb-shear','#mb-surface','#mb-redox'].forEach(id=>$(id).addEventListener('input',model));
$('#mb-reset').addEventListener('click',()=>{$('#mb-shear').value=.75;$('#mb-surface').value=.9;$('#mb-redox').value=.1;model();});
$('#mb-export').addEventListener('click',()=>{
 const p=['#mb-shear','#mb-surface','#mb-redox'].map(id=>$(id).value).join(',');
 const csv='tempo_arbitrario,indice_NO,indice_NFkB,estimulo_relativo,sup_relativa,oxidacao_relativa\n'+traj.map(r=>[r.t.toFixed(2),r.N.toFixed(6),r.F.toFixed(6),p].join(',')).join('\n');
 const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'})), a=make('a');a.href=url;a.download='mecanobiologia-modelo-ilustrativo.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
function view(id){$$('[data-mb-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mbView===id)));$$('.mb-view').forEach(s=>s.hidden=s.id!=='mb-'+id);if(id!=='safra')stopAudio('');if(id==='bancada')model();}
$$('[data-mb-view]').forEach(b=>b.addEventListener('click',()=>view(b.dataset.mbView)));
level(levels[0]);studiesRender(selectedStudy);shape(false);renderSources();model();
})();
