/* Page logic: languages, barcodes, signature, scroll position. The 3D lives in world.js */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- languages ---------- */
const FR={skip:'Aller au contact',
hero:'J’étudie la logistique, alors je me suis expédié moi-même. Ce colis est parti d’Uckange. Il est adressé à i2L, une école d’ingénieurs à Metz. Fais défiler pour le faire avancer, attrape-le pour voir ses côtés.',
n0:'Deux codes postaux, d’Uckange à Metz. Au fait : la flèche « haut » sur le côté pointe vers le bas. Je l’ai vu après l’impression.',
foot:'Sept scans, cinq clubs, et le colis est revenu au départ',footp:'Ma carrière de footballeur, vue par le système de suivi.',
a1:'De 5 à 13 ans',f1:'Là où j’ai appris à jouer. Huit ans dans le même dépôt.',c1:'Le brassard est orange pour que personne ne perde le capitaine.',
a2:'Mêmes années, deuxième étiquette',f2:'Nancy me suivait pendant que je jouais à Uckange. Oui, j’avais déjà un suivi.',c2:'Les yeux fermés. Le trophée était bien, donc la photo reste.',
a3:'De 14 à 15 ans',f3:'Premier transfert. En vert et blanc, au stade André-Valentin.',a4:'16 ans',f4:'Un an, pour jouer en championnat national U17. Envoi express, puis réexpédié.',a5:'17 ans',f5:'Deuxième passage par le même hub. Ça arrive aussi aux colis.',
a6:'18 ans',f6:'APM veut dire Amicale du Personnel Municipal : le club des agents de la ville, fondé en 1949.',c3:'Deux maillots, même colis. Les autres sont floutés : je ne leur ai pas demandé.',
a7:'Maintenant',f7:'Retour à l’expéditeur. Je joue en R1 et en R3. Toujours en circulation.',n1:'Amnéville, Thionville, Amnéville. Un planificateur de tournées aurait des questions.',
w2:'Janvier 2022, Metz',vinci:'Chez VINCI Construction, mon travail était de regarder',vincip:'C’était un stage d’observation. J’ai découvert différents métiers sur le terrain, observé des professionnels au travail et compris à quoi ressemble une journée de chantier. Je n’ai rien construit. Le bâtiment s’en porte mieux.',n2:'La grue déplace le cousin de ton colis. Elle suit ton défilement.',
school:'À manipuler avec soin',schoolp:'Le programme français contre le harcèlement scolaire s’appelle pHARe. J’en ai été élève ambassadeur. J’ai pris le nom au mot : voici un phare dans une salle de classe.',
s1:'Ambassadeur contre le harcèlement',s2:'Conseil de la vie lycéenne',s3:'Délégué de classe',s3b:'Élu par la classe',s4:'Membre',s5:'Bac scientifique, mention assez bien, 2025',s6:'Brevet, mention très bien, 2022',n3:'Le contenu peut prendre la parole.',
w4:'Bénévolat, 2024 à 2026',give:'Certaines livraisons n’ont pas de numéro de suivi',givep:'J’aide à organiser des collectes de nourriture, de vêtements et de produits de première nécessité pour des personnes sans abri ou en situation de précarité.',givep2:'J’aide aussi des personnes qui ont eu peu accès à l’éducation à préparer leur entrée dans une école ou une formation. Pas de code-barres ici.',
w5:'Juin à août 2025',amz:'Tu as reçu le mail « votre colis est expédié ». J’étais l’étape d’avant',amzp:'Préparateur de commandes chez Amazon, le temps d’un été. Ma liste :',k1:'Trouver le bon article parmi beaucoup de mauvais',k2:'Tenir la cadence et le bon compte',k3:'Voir de l’intérieur ce que mes cours appellent un flux',k4:'Découvrir qui commande une seule chaussette',n5:'La dernière ligne reste ouverte. Les recherches continuent.',
casto:'Chez Castorama, j’ai mis les choses en rayon',castop:'Agent polyvalent et mise en rayon dans un magasin de bricolage. Préparer une commande vide l’étagère, la mise en rayon la remplit. J’ai fait les deux sens.',n6:'Il y a un trou dans le rayon derrière. Je sais. Je m’en occupe.',
w7:'Juillet 2026, Luxembourg',ep:'J’ai fait le ménage au Parlement européen',epp:'Au sens propre. J’y ai travaillé comme agent d’entretien pendant tout le mois de juillet.',epp2:'Le Parlement fonctionne en 24 langues officielles. Un sol propre se comprend dans toutes.',n7:'Premier envoi à l’étranger. Pas de formulaire de douane : c’est l’Union européenne.',
arr:'Arrivé à i2L',arrp:'<strong>Institut en Innovation Logistique, Metz. Cycle ingénieur en logistique intelligente et supply chain, 2025 à 2030.</strong>',arrp2:'Je suis en deuxième année. Le colis est donc à la bonne adresse, mais pas encore entièrement déballé. Je suis aussi au BDE, une autre forme de logistique.',c5:'Preuve de livraison. Photo prise par le livreur, qui n’a pas de niveau à bulle.',
pack:'Liste de colisage',d1:'Logiciels',e1:'Python, AutoCAD, 3DEXPERIENCE, JASP pour les statistiques, MindView pour la planification, et le Pack Office',d2:'Langues',e2:'Français de naissance, anglais B1, allemand scolaire. Les fautes de la version anglaise sont garanties B1.',d3:'Transport',e3:'Permis B et un véhicule',d4:'Tampons de douane',e4:'Italie, Espagne, Allemagne, Luxembourg, Turquie, Arabie saoudite, Belgique, Suisse',d5:'En vrac',e5:'Football, musculation, street workout, lecture, poésie, cinéma, cuisine, et un faible pour les sciences',
sign:'Signe ici pour ouvrir le colis',signp:'Je cherche un job d’été en logistique. Écris-moi ici :',copy:'Copier l’adresse',sigl:'Signature du destinataire. Elle reste sur cette page, rien n’est envoyé.',ok:'Confirmer la livraison',auto:'Signer pour moi',clr:'Effacer',
ret:'En cas d’absence, retourner à Uckange. Essayer d’abord le stade.',again:'Refaire un tour',legal:'Les blasons et les noms des clubs appartiennent à leurs propriétaires. Ceci est une page personnelle, pas le site officiel d’un club, d’une entreprise ou d’une école. Aucun colis n’a été maltraité, un seul a été étiqueté un peu de travers.',
t1:'Football',t3:'École',t4:'Dons',t8:'Signer',
p1:'Imrân enfant en maillot noir d’Uckange, une coupe argentée dans les mains',p2:'Imrân enfant en maillot rouge de Nancy, portant un grand trophée à deux étages',p3:'Imrân en pleine course avec un maillot jaune d’APM',p4:'Imrân en maillot vert d’APM, le regard vers le jeu',p5:'Le bâtiment d’i2L à Metz : façade blanche et entrée vert citron'};
for(const k in FR)FR[k]=FR[k].replace(/« /g,'«\u00a0').replace(/ ([»:?!;])/g,'\u00a0$1'); // French spacing
const EN={};$$('[data-t]').forEach(e=>EN[e.dataset.t]=e.innerHTML);$$('[data-l]').forEach(e=>EN[e.dataset.l]=e.alt);
const UI={en:{scan:'Scan this',done:'Scanned',st:['Label printed in Uckange','In transit: Uckange','In transit: Nancy','In transit: Amnéville','In transit: Thionville','In transit: Amnéville, again','In transit: Metz','Returned to sender','Held on site: VINCI','Fragile: school years','Untracked delivery','Being picked: Amazon','Being shelved: Castorama','Being cleaned: Luxembourg','Arrived at i2L, Metz','Contents checked','Waiting for a signature'],open:'Delivered and opened',need:'The courier needs a signature. A scribble is fine.',got:d=>`Delivered on ${d}. The box is open. Thank you for not shaking it.`,cp:'Address copied',no:'Copy failed. Select the address above.'},
fr:{scan:'Scanner',done:'Scanné',st:['Étiquette imprimée à Uckange','En transit : Uckange','En transit : Nancy','En transit : Amnéville','En transit : Thionville','En transit : Amnéville, encore','En transit : Metz','Retour à l’expéditeur','Retenu sur chantier : VINCI','Fragile : années lycée','Livraison sans suivi','En préparation : Amazon','En rayon : Castorama','En nettoyage : Luxembourg','Arrivé à i2L, Metz','Contenu vérifié','En attente de signature'],open:'Livré et ouvert',need:'Le livreur a besoin d’une signature. Un gribouillis suffit.',got:d=>`Livré le ${d}. Le colis est ouvert. Merci de ne pas l’avoir secoué.`,cp:'Adresse copiée',no:'Échec de la copie. Sélectionne l’adresse ci-dessus.'}};
let lang='en',cur=0,opened=false,mob=false,keys=[];
const els=$$('[data-s]');
const status=()=>$('#status').textContent=opened&&cur==16?UI[lang].open:UI[lang].st[cur];
const gotText=()=>{if(opened)$('#got').textContent=UI[lang].got(new Date().toLocaleDateString(lang=='fr'?'fr-FR':'en-GB',{day:'numeric',month:'long',year:'numeric'}))};
function setLang(l){
 const el=els[cur],y=el.getBoundingClientRect().top; // keep the reader on the same document
 lang=l;document.documentElement.lang=l;const D=l=='fr'?FR:EN;
 $$('[data-t]').forEach(e=>e.innerHTML=D[e.dataset.t]??EN[e.dataset.t]);$$('[data-l]').forEach(e=>e.alt=D[e.dataset.l]);
 $$('.scan').forEach(b=>$('span',b).textContent=UI[l][b.classList.contains('ok')?'done':'scan']);
 for(const x of ['en','fr'])$('#'+x).setAttribute('aria-pressed',x==l);
 try{localStorage.setItem('lang',l)}catch{}
 $('#got').textContent='';gotText();status();
 if(scrollY>50)scrollBy({top:el.getBoundingClientRect().top-y,behavior:'instant'});measure();
}

/* ---------- barcodes: real Code 39 ---------- */
const C39={0:'nnnwwnwnn',1:'wnnwnnnnw',2:'nnwwnnnnw',3:'wnwwnnnnn',4:'nnnwwnnnw',5:'wnnwwnnnn',6:'nnwwwnnnn',7:'nnnwnnwnw',8:'wnnwnnwnn',9:'nnwwnnwnn',A:'wnnnnwnnw',B:'nnwnnwnnw',C:'wnwnnwnnn',D:'nnnnwwnnw',E:'wnnnwwnnn',F:'nnwnwwnnn',G:'nnnnnwwnw',H:'wnnnnwwnn',I:'nnwnnwwnn',J:'nnnnwwwnn',K:'wnnnnnnww',L:'nnwnnnnww',M:'wnwnnnnwn',N:'nnnnwnnww',O:'wnnnwnnwn',P:'nnwnwnnwn',Q:'nnnnnnwww',R:'wnnnnnwwn',S:'nnwnnnwwn',T:'nnnnwnwwn',U:'wwnnnnnnw',V:'nwwnnnnnw',W:'wwwnnnnnn',X:'nwnnwnnnw',Y:'wwnnwnnnn',Z:'nwwnwnnnn','-':'nwnnnnwnw','*':'nwnnwnwnn'};
const bars=t=>{let x=0,r=[];for(const c of '*'+t+'*'){[...C39[c]].forEach((n,i)=>{const w=n=='w'?2.5:1;if(i%2==0)r.push([x,w]);x+=w});x+=1}return{r,w:x-1}};
$$('.scan').forEach(b=>{const{r,w}=bars(b.dataset.code);
 b.innerHTML=`<svg viewBox="0 0 ${w} 20" preserveAspectRatio="none" aria-hidden="true">${r.map(([x,k])=>`<rect x="${x}" width="${k}" height="20" fill="#1c1914"/>`).join('')}</svg><span>Scan this</span>`;
 const n=b.nextElementSibling;b.setAttribute('aria-expanded','false');
 b.onclick=()=>{b.classList.remove('go');void b.offsetWidth;b.classList.add('go');hop();
  setTimeout(()=>{b.classList.add('ok');n.classList.add('on');b.setAttribute('aria-expanded','true');$('span',b).textContent=UI[lang].done},calm?0:380)}});

/* ---------- signature ---------- */
const sig=$('#sig'),sx=sig.getContext('2d');let inked=false,pen=null;
const sizeSig=()=>{const d=Math.min(devicePixelRatio||1,2),w=sig.clientWidth*d|0;if(!w||w==sig.width)return;sig.width=w;sig.height=170*d;sx.scale(d,d);sx.lineWidth=2.6;sx.lineCap=sx.lineJoin='round';sx.strokeStyle='#1c1914';inked=false};
sig.onpointerdown=e=>{sig.setPointerCapture(e.pointerId);pen=[e.offsetX,e.offsetY]};
sig.onpointermove=e=>{if(!pen)return;sx.beginPath();sx.moveTo(...pen);pen=[e.offsetX,e.offsetY];sx.lineTo(...pen);sx.stroke();inked=true};
sig.onpointerup=sig.onpointercancel=()=>pen=null;
const wipe=()=>{sx.clearRect(0,0,9999,9999);inked=false};
$('#clr').onclick=wipe;
$('#auto').onclick=()=>{wipe();const w=sig.clientWidth;sx.beginPath();for(let i=0;i<=120;i++){const t=i/120,x=w*(.14+.66*t)+Math.sin(t*38)*16,y=86+Math.sin(t*38+1.3)*34*(1-t*.75)+Math.sin(t*9)*9;i?sx.lineTo(x,y):sx.moveTo(x,y)}sx.lineTo(w*.22,136);sx.stroke();inked=true};
$('#ok').onclick=()=>{if(!inked){$('#got').textContent=UI[lang].need;return}opened=true;gotText();status();wake();if(mob)scrollTo({top:keys[16]+innerHeight*.04,behavior:calm?'auto':'smooth'})};
$('#copy').onclick=async()=>{let m='cp';try{await navigator.clipboard.writeText('imranlaissoub2007@gmail.com')}catch{m='no'}$('#copy').textContent=UI[lang][m];setTimeout(()=>$('#copy').innerHTML=(lang=='fr'?FR:EN).copy,2200)};
$('#again').onclick=e=>{e.preventDefault();opened=false;$('#got').textContent='';wipe();scrollTo({top:0,behavior:calm?'auto':'smooth'})};
$('#en').onclick=()=>setLang('en');$('#fr').onclick=()=>setLang('fr');

/* ---------- scroll to journey: position is a fractional stop number, 0 to 16 ---------- */
function measure(){mob=innerWidth<=860;sizeSig();const H=innerHeight;
 keys=els.map((e,i)=>{const r=e.getBoundingClientRect(),t=r.top+scrollY;return i?mob?t-H*.66:t+Math.min(r.height,H*.9)/2-H*.5:0});
 for(let i=1;i<keys.length;i++)keys[i]=Math.max(keys[i],keys[i-1]+1);wake()}
const links=$$('.track a'),group=i=>i==0?0:i<8?1:i<15?i-6:i==15?8:9;
const target=()=>{const y=scrollY;let i=0;while(i<16&&y>=keys[i+1])i++;return i==16?16:i+Math.min(1,Math.max(0,(y-keys[i])/(keys[i+1]-keys[i])))};
function showAt(p){const n=Math.round(p);if(n!=cur||!$('#status').textContent){cur=n;status()}
 const g=group(n);links.forEach((a,i)=>i==g?a.setAttribute('aria-current','step'):a.removeAttribute('aria-current'));
 const i=Math.min(15,Math.floor(p)),a=group(i),b=group(i+1),q=i>0&&i<8?1+(p-1)/7:a+(b-a)*(p-i);$('.track ol').style.setProperty('--p',(Math.min(q,9)/9).toFixed(4))}
let wake=()=>showAt(target()),hop=()=>{};

try{if(localStorage.getItem('lang')=='fr')setLang('fr')}catch{}
measure();addEventListener('scroll',()=>wake(),{passive:true});addEventListener('resize',measure);
new ResizeObserver(measure).observe($('main'));
