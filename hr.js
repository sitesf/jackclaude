
const NOW=new Date();
function ds(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function ad(d,n){const r=new Date(d);r.setDate(r.getDate()+n);return r}
const ML=['Ianuarie','Februarie','Martie','Aprilie','Mai','Iunie','Iulie','August','Septembrie','Octombrie','Noiembrie','Decembrie'];
const MS=['Ian','Feb','Mar','Apr','Mai','Iun','Iul','Aug','Sep','Oct','Nov','Dec'];
const DA=['Lun','Mar','Mie','Joi','Vin','Sam','Dum'];
const isMob=()=>window.innerWidth<=768;
const CANDS=[
  {n:'Elena Stan',e:'elena.stan@gmail.com',ph:'0722 111 222',j:'Vanzator',sc:78,st:'INTERVIU',co:'Fashion Store, Home Deco Retail',sum:'Experienta demonstrata in vanzari retail, abilitati solide de consiliere si gestionare relatii clienti.'},
  {n:'Andrei Popescu',e:'andrei.popescu@gmail.com',ph:'0744 333 444',j:'Vanzator',sc:75,st:'INTERVIU',co:'Retail Market SRL, Magazin Urban',sum:'Experienta relevanta in vanzari, activitati in aprovizionare si gestionarea relatiilor cu clientii.'},
  {n:'Maria Ionescu',e:'maria.ionescu@yahoo.com',ph:'0733 555 666',j:'Vanzator',sc:71,st:'NOU',co:'Mega Image, Carrefour',sum:'Experienta in retail de masa. Cunoasterea tehnicilor de vanzare.'},
  {n:'Bogdan Rusu',e:'bogdan.r@gmail.com',ph:'0722 777 888',j:'Vanzator',sc:62,st:'NOU',co:'Penny Market',sum:'In curs de acumulare experienta. Motivat si dispus sa invete.'},
  {n:'Radu Constantin',e:'radu.c@gmail.com',ph:'0722 100 200',j:'Manager Vanzari',sc:85,st:'INTERVIU',co:'Procter & Gamble, Heinz Romania',sum:'Background solid in managementul echipelor de vanzari si FMCG.'},
  {n:'Larisa Popa',e:'larisa.p@gmail.com',ph:'0744 300 400',j:'Manager Vanzari',sc:80,st:'SELECTAT',co:'Billa Romania, Cora',sum:'Manageriala, orientata spre rezultate, experienta in retail modern.'},
  {n:'Tudor Marin',e:'tudor.m@gmail.com',ph:'0733 500 600',j:'Manager Vanzari',sc:68,st:'NOU',co:'Altex Romania',sum:'Experienta in coordonarea departamentelor de vanzari.'},
  {n:'Ioana Dumitru',e:'ioana.d@gmail.com',ph:'0722 700 800',j:'Contabil',sc:88,st:'ANGAJAT',co:'Deloitte Romania, BDO',sum:'Contabil senior cu experienta extinsa in audit si contabilitate corporativa.'},
  {n:'Mihai Georgescu',e:'mihai.g@outlook.com',ph:'0744 900 100',j:'HR Specialist',sc:82,st:'INTERVIU',co:'Accenture, Capgemini',sum:'Specialist HR cu background in recrutare si employer branding.'},
  {n:'Ana Popa',e:'ana.popa@gmail.com',ph:'0733 200 300',j:'Manager Vanzari',sc:79,st:'INTERVIU',co:"L'Oreal Romania, Avon",sum:'Background in vanzari B2C si managementul echipelor.'},
  {n:'Cristian Stoica',e:'cristian.s@gmail.com',ph:'0722 400 500',j:'Developer Frontend',sc:91,st:'ANGAJAT',co:'Adobe Systems, Tremend',sum:'Senior developer React, Vue, TypeScript. Contributii la proiecte enterprise.'},
  {n:'Laura Neagu',e:'laura.n@yahoo.com',ph:'0744 600 700',j:'Contabil',sc:74,st:'DE ANALIZAT',co:'Ernst & Young, KPMG',sum:'Experienta in contabilitate si audit. ACCA in curs.'},
  {n:'Dan Marin',e:'dan.m@gmail.com',ph:'0733 800 900',j:'HR Specialist',sc:65,st:'NOU',co:'Randstad Romania',sum:'Recrutor cu experienta in headhunting si volume hiring pentru retail.'},
  {n:'Vlad Ionescu',e:'vlad.i@gmail.com',ph:'0722 000 111',j:'Developer Frontend',sc:87,st:'INTERVIU',co:'Endava, ING Bank',sum:'Frontend developer Angular si React. Pasionat de UX si performanta.'},
  {n:'Oana Constantin',e:'oana.c@gmail.com',ph:'0744 111 222',j:'Developer Frontend',sc:76,st:'NOU',co:'Cognizant Softvision',sum:'3 ani experienta React si TypeScript. Proiecte fintech.'},
  {n:'Robert Popa',e:'robert.p@gmail.com',ph:'0733 333 444',j:'Contabil',sc:55,st:'NOU',co:'Alfa Contab SRL',sum:'Contabil junior cu experienta in contabilitate de firma mica.'},
  {n:'Madalina Dumitrescu',e:'madalina.d@gmail.com',ph:'0722 555 666',j:'HR Specialist',sc:70,st:'DE ANALIZAT',co:'Adecco Romania, Lugera',sum:'Specialist HR cu background in recrutare si administrare de personal.'},
  {n:'George Florescu',e:'george.f@gmail.com',ph:'0744 777 888',j:'Developer Frontend',sc:60,st:'NOU',co:'Freelancer',sum:'Frontend developer junior cu proiecte personale.'},
  {n:'Simona Vlad',e:'simona.v@gmail.com',ph:'0744 999 000',j:'Vanzator',sc:45,st:'DE ANALIZAT',co:'Lidl Romania',sum:'Profil entry-level. Necesita verificare manuala a experientei.'},
];
let JOBS=[
  {id:1,t:'Vanzator',d:'Retail',l:'Bucuresti',c:'Full-time',desc:'Cautam un vanzator dinamic. Experienta in retail constituie un avantaj.',activ:true,ap:10},
  {id:2,t:'Manager Vanzari',d:'Retail Management',l:'Cluj-Napoca',c:'Full-time',desc:'Rol de conducere pentru o echipa de 8 vanzatori.',activ:true,ap:5},
  {id:3,t:'Contabil',d:'Financiar',l:'Bucuresti',c:'Full-time',desc:'Contabil cu experienta de minim 2 ani. Cunoasterea Saga este un avantaj.',activ:true,ap:4},
  {id:4,t:'HR Specialist',d:'Resurse Umane',l:'Remote',c:'Full-time',desc:'Specialist HR cu experienta in recrutare si administrare personal.',activ:false,ap:3},
  {id:5,t:'Developer Frontend',d:'IT',l:'Remote',c:'Full-time',desc:'Frontend developer cu experienta in React sau Vue.js.',activ:true,ap:6},
];
let nextJid=6,nextIid=20;
let IVS=[
  {id:1,c:'Elena Stan',j:'Vanzator',data:ds(NOW),o:'09:00',dur:60,l:'Str. Mihai Eminescu 10, et.2',e:'elena.stan@gmail.com',st:'programat',cl:'ct'},
  {id:2,c:'Andrei Popescu',j:'Vanzator',data:ds(NOW),o:'09:00',dur:60,l:'Str. Mihai Eminescu 10, et.2',e:'andrei.popescu@gmail.com',st:'programat',cl:'cb'},
  {id:3,c:'Maria Ionescu',j:'Vanzator',data:ds(NOW),o:'09:00',dur:60,l:'Str. Mihai Eminescu 10, et.2',e:'maria.ionescu@yahoo.com',st:'programat',cl:'cp'},
  {id:4,c:'Radu Constantin',j:'Manager Vanzari',data:ds(NOW),o:'11:00',dur:90,l:'meet.google.com/abc-defg',e:'radu.c@gmail.com',st:'programat',cl:'ct'},
  {id:5,c:'Ioana Dumitru',j:'Contabil',data:ds(ad(NOW,1)),o:'10:00',dur:60,l:'Bd. Unirii 45, birou 301',e:'ioana.d@gmail.com',st:'programat',cl:'cb'},
  {id:6,c:'Mihai Georgescu',j:'HR Specialist',data:ds(ad(NOW,1)),o:'14:00',dur:45,l:'meet.google.com/xyz-1234',e:'mihai.g@outlook.com',st:'programat',cl:'ct'},
  {id:7,c:'Ana Popa',j:'Manager Vanzari',data:ds(ad(NOW,2)),o:'09:30',dur:60,l:'Calea Victoriei 22',e:'ana.popa@gmail.com',st:'programat',cl:'cp'},
  {id:8,c:'Cristian Stoica',j:'Developer Frontend',data:ds(ad(NOW,-1)),o:'10:00',dur:60,l:'Remote',e:'cristian.s@gmail.com',st:'finalizat',cl:'cd'},
  {id:9,c:'Vlad Ionescu',j:'Developer Frontend',data:ds(ad(NOW,3)),o:'11:00',dur:90,l:'meet.google.com/dev-123',e:'vlad.i@gmail.com',st:'programat',cl:'cb'},
];
let selIv=null,selDay=ds(NOW);
function ini(n){return n.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase()}
function scCls(s){return s>=75?'sc-t':s>=50?'sc-y':'sc-r'}
function snCls(s){return s>=75?'sn-g':s>=50?'sn-y':'sn-r'}
function stCls(s){return['ANGAJAT','TOP CANDIDAT'].includes(s)?'tg':['INTERVIU','SELECTAT','DE ANALIZAT'].includes(s)?'ty':['REFUZAT','RESPINS'].includes(s)?'tr':'tb'}
function stLbl(s){return{NOU:'Nou',INTERVIU:'Interviu',ANGAJAT:'Angajat',REFUZAT:'Refuzat',SELECTAT:'Selectat','DE ANALIZAT':'De analizat'}[s]||s}
function fmtD(s){const[y,m,d]=s.split('-').map(Number);return d+' '+ML[m-1]+' '+y}
function tMin(o){const[h,m]=o.split(':').map(Number);return h*60+m}
function isTod(d){return d.getDate()===NOW.getDate()&&d.getMonth()===NOW.getMonth()&&d.getFullYear()===NOW.getFullYear()}
function go(pg){
  document.querySelectorAll('.pg').forEach(p=>p.classList.remove('on'));
  document.querySelectorAll('[data-p]').forEach(a=>a.classList.remove('on'));
  document.getElementById('pg-'+pg).classList.add('on');
  document.querySelectorAll('[data-p="'+pg+'"]').forEach(a=>a.classList.add('on'));
  if(pg==='cal')renderCal();
}
function t(msg,err){const el=document.getElementById('toast');el.textContent=msg;el.className='toast-el on'+(err?' err':'');setTimeout(()=>el.className='toast-el',3000)}
function initWave(){
  const cv=document.getElementById('wave');if(!cv)return;
  const ctx=cv.getContext('2d');cv.width=cv.offsetWidth||260;cv.height=50;
  let ti=0;const sts=['Analizez CV-uri noi...','Potrivesc profiluri cu posturile...','Generez scoruri AI...','Identific candidati top...'];
  let si=0;setInterval(()=>{const el=document.getElementById('aiSt');if(el)el.textContent=sts[si=(si+1)%sts.length]},2200);
  (function draw(){ctx.clearRect(0,0,cv.width,cv.height);ctx.beginPath();for(let x=0;x<cv.width;x++){const y=25+Math.sin(x*.032+ti)*9+Math.sin(x*.072+ti*1.3)*4;x?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.strokeStyle='rgba(34,199,184,.72)';ctx.lineWidth=2;ctx.stroke();ctx.beginPath();for(let x=0;x<cv.width;x++){const y=25+Math.sin(x*.044+ti*1.1+1)*6;x?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.strokeStyle='rgba(93,169,255,.40)';ctx.lineWidth=1.5;ctx.stroke();ti+=.024;requestAnimationFrame(draw)})()
}
function buildAccs(){
  const jobs=['Vanzator','Manager Vanzari','Contabil','HR Specialist','Developer Frontend'];
  const wrap=document.getElementById('accs');wrap.innerHTML='';
  jobs.forEach(job=>{
    const cs=CANDS.filter(c=>c.j===job&&c.sc>=50);
    const el=document.createElement('div');el.style.marginBottom='8px';
    const tr=cs.map(c=>'<tr><td><div style="display:flex;align-items:center;gap:8px"><div class="av" style="width:28px;height:28px;font-size:10px">'+ini(c.n)+'</div><div><div class="rn">'+c.n+'</div><div class="rs">'+c.e+'</div></div></div></td><td><div class="rn" style="font-size:12px;font-weight:700;color:var(--soft)">'+c.j+'</div><div class="rs">'+c.co.split(',')[0].trim()+'</div></td><td><div class="score-col"><div class="sn '+snCls(c.sc)+'">'+c.sc+'</div><div class="score-bar"><div class="score-bar-fill '+(c.sc>=75?'bf-t':c.sc>=50?'bf-y':'bf-r')+'" style="width:'+c.sc+'%"></div></div></div></td><td><span class="tag '+stCls(c.st)+'">'+stLbl(c.st)+'</span></td><td><div class="sum-td">'+c.sum.slice(0,100)+'...</div></td><td><div class="act-td"><button class="btn btn-blue btn-sm" onclick="t(\'Demo.\')">Detalii</button><button class="btn btn-ghost btn-sm" onclick="t(\'Demo.\')">CV</button></div></td></tr>').join('');
    const mc=cs.map(c=>'<div class="mob-card"><div class="mob-card-top"><div class="av" style="width:36px;height:36px;font-size:12px">'+ini(c.n)+'</div><div class="mob-card-info"><div class="mob-card-name">'+c.n+'</div><div class="mob-card-email">'+c.e+'</div></div><span class="tag '+stCls(c.st)+'">'+stLbl(c.st)+'</span><div class="sn '+snCls(c.sc)+'" style="margin-left:6px">'+c.sc+'</div></div><div class="mob-card-body">'+c.sum.slice(0,100)+'...</div><div class="mob-card-acts"><button class="btn btn-blue btn-sm" onclick="t(\'Demo.\')">Detalii</button><button class="btn btn-ghost btn-sm" onclick="t(\'Demo.\')">CV</button></div></div>').join('');
    el.innerHTML='<div class="acc-hdr" onclick="toggleAcc(this)"><div class="acc-left"><div class="acc-ico">AI</div><div><div class="acc-kick">Recomandari AI</div><div class="acc-name">'+job+'</div><div class="acc-sub">Candidati recomandati</div></div></div><div class="acc-right"><div class="acc-cnt">'+cs.length+' recomandati</div><svg class="acc-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg></div></div><div class="acc-body"><table class="ct"><thead><tr><th>Candidat</th><th>Post</th><th>Scor</th><th>Status</th><th>Rezumat</th><th>Actiuni</th></tr></thead><tbody>'+tr+'</tbody></table>'+mc+'</div>';
    wrap.appendChild(el);
  });
}
function toggleAcc(el){el.classList.toggle('open');el.nextElementSibling.classList.toggle('open')}
function buildCList(){
  document.getElementById('clist').innerHTML=CANDS.map(c=>'<div class="ccard"><div class="ccard-desk"><div class="cmain"><div class="av" style="width:38px;height:38px;font-size:13px">'+ini(c.n)+'</div><div><div style="font-size:13px;font-weight:800">'+c.n+'</div><div style="font-size:11px;color:var(--muted)">'+c.e+'</div><span class="tag '+stCls(c.st)+'" style="margin-top:5px">'+stLbl(c.st)+'</span></div></div><div class="cmatches"><div class="cmatch"><span class="cmatch-job">'+c.j+'</span><span class="cmatch-sc '+scCls(c.sc)+'">'+c.sc+'</span></div><div style="font-size:11px;color:var(--muted)">'+c.co+'</div></div><div class="cacts"><button class="btn btn-ghost btn-sm" onclick="t(\'Demo.\')">Detalii</button><button class="btn btn-ghost btn-sm" onclick="go(\'cal\')">Invita la interviu</button></div></div><div class="ccard-mob"><div class="ccard-mob-top"><div class="av" style="width:44px;height:44px;font-size:15px">'+ini(c.n)+'</div><div class="ccard-mob-info"><div class="nm">'+c.n+'</div><div class="em">'+c.e+'</div><div class="ph">'+c.ph+'</div><div class="jsc">'+c.j+' &bull; <span class="'+scCls(c.sc)+'">'+c.sc+' pct</span></div></div><div class="ccard-mob-right"><span class="tag '+stCls(c.st)+'">'+stLbl(c.st)+'</span></div></div><div class="ccard-mob-acts"><button class="btn btn-ghost btn-sm" onclick="t(\'Demo.\')">Detalii</button><button class="btn btn-ghost btn-sm" onclick="go(\'cal\')">Invita la interviu</button></div></div></div>').join('')
}
function buildTop(){
  const top=CANDS.filter(c=>c.sc>=70).sort((a,b)=>b.sc-a.sc).slice(0,8);
  document.getElementById('toptbl').innerHTML=top.map(c=>'<tr><td><div style="font-size:13px;font-weight:800">'+c.n+'</div><div style="font-size:11px;color:var(--muted)">'+c.e+'</div></td><td style="font-size:12px;color:var(--soft)">'+c.j+'</td><td><span class="sc-cell '+(c.sc>=75?'g':c.sc>=50?'y':'r')+'">'+c.sc+'</span></td><td><span class="tag '+stCls(c.st)+'">'+stLbl(c.st)+'</span></td><td><button class="btn btn-blue btn-sm" onclick="t(\'Demo.\')">Detalii</button></td></tr>').join('');
  document.getElementById('topmob').innerHTML=top.map(c=>'<div class="top-mob-card"><div class="av" style="width:36px;height:36px;font-size:12px">'+ini(c.n)+'</div><div class="top-mob-card-info"><div class="tn">'+c.n+'</div><div class="te">'+c.e+'</div><div class="tj">'+c.j+'</div></div><span class="sc-cell '+(c.sc>=75?'g':c.sc>=50?'y':'r')+'">'+c.sc+'</span></div>').join('')
}
function buildJList(){
  document.getElementById('jlist').innerHTML=JOBS.map(j=>'<div class="jcard'+(j.activ?'':' off')+'"><div class="jcard-hdr"><div><div class="jcard-kick">Rol de recrutare</div><div class="jcard-title">'+j.t+'</div></div><div class="jcard-right"><span class="mc b">'+j.ap+' aplicatii</span><span class="mc '+(j.activ?'t':'y')+'">'+(j.activ?'Activ':'Inactiv')+'</span></div></div><div class="jcard-meta"><span class="mc">'+j.d+'</span><span class="mc">'+j.l+'</span><span class="mc">'+j.c+'</span></div><div class="jcard-desc">'+j.desc+'</div><div class="jcard-acts"><button class="btn btn-ghost btn-sm" onclick="toggleJob('+j.id+')">'+(j.activ?'Dezactiveaza':'Activeaza')+'</button><button class="btn btn-ghost btn-sm" onclick="t(\'Demo.\')">Previzualizeaza</button><button class="btn btn-red btn-sm" onclick="delJob('+j.id+')">Sterge</button></div></div>').join('')
}
function addJob(){const titlu=document.getElementById('np-t').value.trim();if(!titlu){t('Titlul este obligatoriu.',1);return}JOBS.push({id:nextJid++,t:titlu,d:document.getElementById('np-d').value||'-',l:document.getElementById('np-l').value||'-',c:document.getElementById('np-c').value,desc:document.getElementById('np-desc').value||'-',activ:true,ap:0});['np-t','np-d','np-l','np-desc'].forEach(id=>document.getElementById(id).value='');buildJList();t('Postul "'+titlu+'" adaugat.')}
function toggleJob(id){const j=JOBS.find(x=>x.id===id);if(j){j.activ=!j.activ;buildJList();t('"'+j.t+'" '+(j.activ?'activat':'dezactivat')+'.')}}
function delJob(id){const j=JOBS.find(x=>x.id===id);if(j&&confirm('Stergi "'+j.t+'"?')){JOBS=JOBS.filter(x=>x.id!==id);buildJList();t('"'+j.t+'" sters.')}}
const HS=8,HE=20,HPX=60;let wkStart=getMon(NOW);
function getMon(d){const r=new Date(d);const day=r.getDay();r.setDate(r.getDate()+(day===0?-6:1-day));r.setHours(0,0,0,0);return r}
function olLayout(ivs){const sorted=[...ivs].sort((a,b)=>a.o.localeCompare(b.o));const cols=[];const asn=new Map();for(const iv of sorted){const s=tMin(iv.o),e=s+(iv.dur||60);let p=false;for(let c=0;c<cols.length;c++){if(cols[c]<=s){cols[c]=e;asn.set(iv.id,c);p=true;break}}if(!p){asn.set(iv.id,cols.length);cols.push(e)}}const lay=new Map();for(const iv of sorted){const s=tMin(iv.o),e=s+(iv.dur||60);const con=sorted.filter(o=>{const os=tMin(o.o),oe=os+(o.dur||60);return os<e&&oe>s});lay.set(iv.id,{col:asn.get(iv.id),tot:Math.max(...con.map(o=>asn.get(o.id)))+1})}return lay}
function renderCal(){
  if(isMob()){renderMobCal();return}
  const g=document.getElementById('calgrid');g.innerHTML='';
  const hdr=document.createElement('div');hdr.className='cal-hdr';hdr.appendChild(Object.assign(document.createElement('div'),{className:'cal-hl cal-hdr-empty'}));
  for(let i=0;i<7;i++){const day=ad(wkStart,i);const dh=document.createElement('div');dh.className='cal-dh'+(isTod(day)?' tod':'');dh.innerHTML='<div class="cal-dh-n">'+DA[i]+'</div><div class="cal-dh-d">'+day.getDate()+'</div>';hdr.appendChild(dh)}
  g.appendChild(hdr);const body=document.createElement('div');body.className='cal-body';const hcol=document.createElement('div');hcol.className='cal-hrs';
  for(let h=HS;h<HE;h++){const l=document.createElement('div');l.className='cal-hl';l.textContent=('0'+h).slice(-2)+':00';hcol.appendChild(l)}
  body.appendChild(hcol);
  for(let i=0;i<7;i++){const day=ad(wkStart,i);const dayStr=ds(day);const col=document.createElement('div');col.className='cal-dc'+(isTod(day)?' tod':'');for(let h=HS;h<HE;h++){const sl=document.createElement('div');sl.className='cal-slot';sl.addEventListener('click',ev=>{if(ev.target.closest('.ivc'))return;closeDP();openCM(dayStr,('0'+h).slice(-2)+':00')});col.appendChild(sl)}const divs=IVS.filter(iv=>iv.data===dayStr);const lay=olLayout(divs);for(const iv of divs){col.appendChild(mkCard(iv,lay.get(iv.id)))}if(isTod(day)){const m=NOW.getHours()*60+NOW.getMinutes();if(m>=HS*60&&m<=HE*60){const ln=document.createElement('div');ln.className='tln';ln.style.top=((m-HS*60)/60*HPX)+'px';col.appendChild(ln)}}body.appendChild(col)}
  g.appendChild(body);updWLbl()
}
function renderMobCal(){
  const strip=document.getElementById('wstrip');strip.innerHTML='';
  for(let i=0;i<7;i++){const day=ad(wkStart,i);const dayStr=ds(day);const hasIv=IVS.some(iv=>iv.data===dayStr);const div=document.createElement('div');div.className='ws-day'+(isTod(day)?' tod':'')+(dayStr===selDay?' on':'')+(hasIv?' has-iv':'');div.innerHTML='<div class="wsd-n">'+DA[i]+'</div><div class="wsd-d">'+day.getDate()+'</div><div class="ws-dot"></div>';div.onclick=()=>{selDay=dayStr;renderMobCal()};strip.appendChild(div)}
  const dv=document.getElementById('dayview');const dayIvs=IVS.filter(iv=>iv.data===selDay).sort((a,b)=>a.o.localeCompare(b.o));
  if(!dayIvs.length){dv.innerHTML='<div class="dv-empty"><svg class="dv-empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg><p>Niciun interviu programat</p><small>Apasa + pentru a programa un interviu</small></div>';updWLbl();return}
  const inner=document.createElement('div');inner.className='dv-inner';
  dayIvs.forEach(iv=>{const card=document.createElement('div');card.className='dv-card';card.innerHTML='<div class="dv-time-col"><div class="dv-time">'+iv.o+'</div><div class="dv-dur">'+iv.dur+'min</div><div class="dv-vline"></div></div><div class="dv-dot dot-'+(iv.st==='finalizat'?'cd':iv.cl)+'"></div><div class="dv-info"><div class="dv-name">'+iv.c+'</div><div class="dv-job">'+iv.j+'</div>'+(iv.l?'<div class="dv-loc"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>'+iv.l+'</div>':'')+'</div>';card.onclick=()=>showDP(iv,null);inner.appendChild(card)});
  dv.innerHTML='';dv.appendChild(inner);updWLbl()
}
function mkCard(iv,pos){const col=pos?pos.col:0,tot=pos?pos.tot:1,G=3;const top=((tMin(iv.o)-HS*60)/60*HPX);const h=Math.max(22,((iv.dur||60)/60*HPX)-3);const c=document.createElement('div');c.className='ivc '+(iv.st==='finalizat'?'cd':iv.cl);c.style.top=top+'px';c.style.height=h+'px';c.style.left='calc('+col*(100/tot)+'% + '+(G/2)+'px)';c.style.width='calc('+(100/tot)+'% - '+G+'px)';c.style.right='auto';c.innerHTML='<div class="ivt">'+iv.o+'</div><div class="ivn">'+iv.c+'</div>'+(h>40?'<div class="ivj">'+iv.j+'</div>':'');c.addEventListener('click',ev=>{ev.stopPropagation();showDP(iv,ev)});return c}
function updWLbl(){const end=ad(wkStart,6);const s=wkStart,e=end;const lbl=s.getMonth()===e.getMonth()?s.getDate()+' - '+e.getDate()+' '+MS[s.getMonth()]+' '+s.getFullYear():s.getDate()+' '+MS[s.getMonth()]+' - '+e.getDate()+' '+MS[e.getMonth()]+' '+s.getFullYear();document.getElementById('wlbl').textContent=lbl;document.getElementById('calSub').textContent='Saptamana '+s.getDate()+' - '+e.getDate()+' '+MS[s.getMonth()]+' '+s.getFullYear()}
function cw(d){wkStart=ad(wkStart,d*7);if(isMob())selDay=ds(wkStart);renderCal()}
function gotoday(){wkStart=getMon(NOW);selDay=ds(NOW);renderCal()}
function openCM(date,time){document.getElementById('cm-c').value='';document.getElementById('cm-j').value='';document.getElementById('cm-d').value=date||ds(NOW);document.getElementById('cm-o').value=time||'09:00';document.getElementById('cm-l').value='Str. Mihai Eminescu 10, et. 2';document.getElementById('cm-e').value='';document.getElementById('cm-dur').value='60';document.getElementById('cmo').classList.add('on')}
function closeCM(){document.getElementById('cmo').classList.remove('on')}
function saveCM(){const c=document.getElementById('cm-c').value.trim(),j=document.getElementById('cm-j').value.trim(),d=document.getElementById('cm-d').value,o=document.getElementById('cm-o').value;if(!c||!j||!d||!o){t('Completeaza candidatul, postul, data si ora.',1);return}const niv={id:nextIid++,c,j,data:d,o,dur:parseInt(document.getElementById('cm-dur').value),l:document.getElementById('cm-l').value,e:document.getElementById('cm-e').value,st:'programat',cl:['ct','cb','cp'][Math.floor(Math.random()*3)]};IVS.push(niv);selDay=d;renderCal();closeCM();t('Interviu programat cu '+c+'!')}
function showDP(iv,ev){selIv=iv;document.getElementById('dp-av').textContent=ini(iv.c);document.getElementById('dp-n').textContent=iv.c;document.getElementById('dp-j').textContent=iv.j;document.getElementById('dp-d').textContent=fmtD(iv.data);document.getElementById('dp-o').textContent=iv.o+' - '+(iv.dur||60)+' min';if(iv.l){document.getElementById('dp-l').textContent=iv.l;document.getElementById('dp-lr').style.display='flex'}else document.getElementById('dp-lr').style.display='none';document.getElementById('dp-e').textContent=iv.e||'-';const dp=document.getElementById('dpop');dp.className='dpop on';if(!isMob()&&ev){const r=ev.currentTarget.getBoundingClientRect();dp.style.display='block';const pw=dp.offsetWidth,ph=dp.offsetHeight,vw=window.innerWidth,vh=window.innerHeight;let left=r.right+10;if(left+pw>vw-8)left=r.left-pw-10;let top=r.top;if(top+ph>vh-8)top=vh-ph-8;dp.style.left=Math.max(6,left)+'px';dp.style.top=Math.max(6,top)+'px'}}
function closeDP(){document.getElementById('dpop').className='dpop';selIv=null}
function delIv(){if(!selIv)return;if(!confirm('Stergi interviul cu '+selIv.c+'?'))return;IVS=IVS.filter(iv=>iv.id!==selIv.id);renderCal();closeDP();t('Interviul a fost sters.')}
document.addEventListener('click',ev=>{if(!ev.target.closest('.dpop')&&!ev.target.closest('.ivc')&&!ev.target.closest('.dv-card'))closeDP()});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'){closeCM();closeDP()}});
window.addEventListener('resize',()=>{if(document.getElementById('pg-cal').classList.contains('on'))renderCal()});
document.addEventListener('DOMContentLoaded',()=>{initWave();buildAccs();buildCList();buildTop();buildJList();setInterval(()=>{if(document.getElementById('pg-cal').classList.contains('on'))renderCal()},60000)});
