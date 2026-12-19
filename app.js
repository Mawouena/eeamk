const C=window.CFG,$=s=>document.querySelector(s),wa=(n,t)=>`https://wa.me/${n}${t?'?text='+encodeURIComponent(t):''}`;
const WEEK=[["Lundi","19h–21h","Intercession au temple"],["Mercredi","19h–20h30","Étude biblique dans les cellules"],["Vendredi","19h–21h","Enseignement et prière au temple"],
["Samedi","11h+","Entretiens pastoraux avec Pasteur Papy"],["Samedi","9h30 (bimensuelle)","Permanence CEI"],["Samedi","13h","Témoignage et suivi : prière et visites"],["Samedi","15h","Groupe musical et Multimédia : répétitions"],["Samedi","19h","Nettoyage du temple"],
["Dimanche","10h–11h45","1er culte"],["Dimanche","12h15–14h","2e culte, prédication traduite en anglais"]];
const MONTH=["3 derniers jours du mois : jeûne et prière","3 premiers jours du mois : jeûne et prière","1er dimanche : culte avec Sainte Cène","3e dimanche : temps d'intercession","Environ tous les 2 mois : veillée de prière, un vendredi"];
const IMG=["vision","lundi","mercredi","vendredi","entretien","cei","temoignage","gm","nettoyage","dimanche","cene","transition","cp1","cp2","cp3","cp4","cp5","cp6","cp7","reseaux"];
const per=k=>C.per[k];
const P=[["nom","Nom"],["prenom","Prénom"],["tel","Téléphone / WhatsApp","tel"]];
const ID=[...P,["nationalite","Nationalité"],["arrivee","Date d'arrivée au Maroc / Kenitra","date"],["anciennete","Ancienneté à l'église"],["motif","Motif de séjour (études, travail : domaine)"]];
const COM=C.coms.map(c=>c[0]);
const F={
priere:{t:"Sujet de prière",f:[...P,["sujet","Votre sujet de prière","area"],["anon","Rester anonyme","chk"]]},
nouvelle:{t:"Écrire à l'église",f:[...P,["type","Objet","sel",["Épreuve / deuil","Maladie","Bonne nouvelle (diplôme, naissance…)","Soutenance","Départ / voyage","Compétence à offrir","Question / renseignement","Remarque ou proposition"]],["msg","Message","area"]]},
signal:{t:"Signaler une personne en difficulté",f:[["qui","Personne concernée"],["situation","Situation (maladie, deuil, épreuve…)","area"],["anon","Rester anonyme","chk"],["tel","Votre contact (facultatif)","tel"]]},
don:{t:"Faire un don",f:[...P,["nature","Don","sel",["En espèces","En nature"]],["detail","Montant ou description"]]},
membre:{t:"Registre des paroissiens",f:ID},
ouvrier:{t:"Registre des ouvriers",f:[...ID,["dept","Département où vous servez","sel",COM]]},
rejoindre:{t:"Rejoindre une commission",f:[...P,["anciennete","Ancienneté à l'église"],["commission","Commission","sel",COM]],
 go:v=>{const m=per((C.coms.find(c=>c[0]===v.commission)||[])[1]);return m&&m.t?wa(m.t,`Bonjour, je suis ${v.prenom} ${v.nom}, je souhaite rejoindre : ${v.commission}.`):null}},
bapteme:{t:"Inscription au baptême",f:ID},
livre:{t:"Commander une Bible ou un livre",f:[...P,["article","Article","sel",["Bible","Livre"]],["precision","Titre / version / quantité"]]},
salle:{t:"Demander les locaux (mariage…)",f:[...P,["usage","Événement"],["date","Date souhaitée","date"],["msg","Détails","area"]]},
temoignage:{t:"Faire un témoignage",f:[...P,["msg","Résumé de votre témoignage","area"]]},
volontaire:{t:"Se porter volontaire pour un événement",f:[...P,["evenement","Événement"],["aide","Comment pouvez-vous aider ?","area"]]},
culte:{t:"Déposer la préparation du culte",f:[["modo","Modérateur(trice)"],["date","Date du culte","date"],["vision","Vision du culte","area"],["textes","Textes de base"],["predicateur","Prédicateur du jour"],["chants","Chants et paroles","area"],["lien","Lien Drive de vos fichiers"]]},
promesse:{t:"Contribuer au projet",f:[["projet","Projet"],...P,["montant","Montant (DH)","number"]]}};
[["g1",["nouvelle","signal","temoignage","volontaire"]],["g2",["membre","ouvrier","rejoindre","bapteme"]],["g3",["livre","salle"]]].forEach(([id,k])=>$('#'+id).innerHTML=k.map(x=>`<button data-f="${x}">${F[x].t}</button>`).join(''));
$('#week').innerHTML=WEEK.map(d=>`<div class="card d"><b>${d[0]} · ${d[1]}</b>${d[2]}</div>`).join('');
$('#month').innerHTML=MONTH.map(m=>`<li>${m}</li>`).join('');
$('#cells').innerHTML=C.cells.map(c=>`<div class="card"><b>${c.n}</b><small>${c.lieu}</small><small>${c.c}</small><a class="btn" href="${c.l}" target="_blank" rel="noopener">Rejoindre le groupe</a></div>`).join('');
$('#coms').innerHTML=C.coms.map(([n,k])=>`<div class="card"><b>${n}</b><small>Mentor : ${per(k).n}</small><button data-f="rejoindre" data-c="${n}">Rejoindre</button></div>`).join('');
$('#cpl').innerHTML=C.cp.map(([r,k])=>`<div class="card"><small>${r}</small><b>${per(k).n}</b>${per(k).t?`<a class="btn" href="tel:+${per(k).t}">+${per(k).t}</a>`:'<small>Numéro à venir</small>'}</div>`).join('');
$('#addr').textContent=C.address;$('#maps').href=C.maps;$('#fb').href=C.fb;$('#yt').href=C.yt;$('#pastor').href=wa(C.pastor,"Bonjour Pasteur, je souhaite un entretien.");
// Carrousel : défile de gauche à droite
const tr=$('#track'),n=IMG.length;tr.innerHTML=[...IMG].reverse().map(x=>`<img src="assets/img/${x}.jpg" alt="Annonce ${x}" loading="lazy">`).join('');
$('#dots').innerHTML=IMG.map(()=>'<i></i>').join('');let i=n-1,tm;
function show(k,anim=true){i=(k+n)%n;tr.style.transition=anim?'':'none';tr.style.transform=`translateX(-${i*100}%)`;
document.querySelectorAll('#dots i').forEach((d,j)=>d.className=(n-1-j)===i?'on':'')}
const step=d=>show(i+d);const run=()=>{clearInterval(tm);tm=setInterval(()=>step(-1),4000)};
show(n-1,false);run();$('#pv').onclick=()=>{step(1);run()};$('#nx').onclick=()=>{step(-1);run()};
// Formulaires
const dlg=$('#dlg'),frm=$('#frm');
function open(k,pre={}){const d=F[k];
frm.innerHTML=`<h2>${d.t}</h2>`+d.f.map(([nm,l,t,o])=>{const v=pre[nm]||'';
if(t==='sel')return`<label>${l}<select name="${nm}" required>${o.map(x=>`<option${x===v?' selected':''}>${x}</option>`)}</select></label>`;
if(t==='area')return`<label>${l}<textarea name="${nm}" rows="4" required></textarea></label>`;
if(t==='chk')return`<label><input type="checkbox" name="${nm}" style="width:auto"> ${l}</label>`;
return`<label>${l}<input name="${nm}" type="${t||'text'}" value="${v}" ${/facultatif|Détails|Montant ou/.test(l)?'':'required'}></label>`}).join('')+
`<div class="row"><button type="submit" class="big">Envoyer</button><button type="button" id="x">Fermer</button></div><p id="msg"></p>`;
$('#x').onclick=()=>dlg.close();
frm.onsubmit=async e=>{e.preventDefault();const v=Object.fromEntries(new FormData(frm));d.f.forEach(([nm,,t])=>{if(t==='chk')v[nm]=!!v[nm]});
v._type=k;v._date=new Date().toISOString();const m=$('#msg');
try{await fetch(C.sheetUrl,{method:'POST',mode:'no-cors',body:JSON.stringify(v)});
m.className='ok';m.textContent='Envoyé. Merci !';const u=d.go&&d.go(v);
if(u)setTimeout(()=>window.open(u,'_blank'),600);else if(d.go)m.textContent+=" Le numéro du mentor sera communiqué bientôt.";frm.reset()}
catch(x){m.className='';m.textContent="Échec de l'envoi. Vérifiez votre connexion."}};
dlg.showModal()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(b)open(b.dataset.f,b.dataset.c?{commission:b.dataset.c}:{});
const p=e.target.closest('[data-pj]');if(p)open('promesse',{projet:p.dataset.pj})});
// Données du Google Sheet
async function load(){try{const r=await(await fetch(C.sheetUrl)).json();news(r.annonces||[]);sav(r.saviez||[]);proj(r.projets||[])}catch(e){sav([]);proj([])}}
function sav(a){$('#sv').innerHTML=a.length?a.slice().reverse().map(x=>`<div class="card"><b>${x.titre||''}</b>${x.texte||''}</div>`).join(''):'<div class="card">Les « Le saviez-vous ? » de l\'EEAM apparaîtront ici.</div>'}
function news(a){if(!a.length)return;const l=a[a.length-1];
if('Notification'in window&&Notification.permission==='granted'&&localStorage.seen!==String(l.id))new Notification('EEAM Kenitra',{body:l.titre,icon:'assets/icon-192.png'});
localStorage.seen=l.id;if(sessionStorage.pop===String(l.id))return;sessionStorage.pop=l.id;
$('#popc').innerHTML=`<h3>${l.titre}</h3><p>${l.texte||''}</p>${l.image?`<img src="${l.image}" alt="" style="width:100%;border-radius:8px">`:''}`;$('#pop').showModal()}
$('#popx').onclick=()=>$('#pop').close();
function proj(p){$('#projects').hidden=!p.length;$('#proj').innerHTML=p.map(x=>{const r=Math.max(0,x.objectif-x.collecte),pc=Math.min(100,x.collecte/x.objectif*100);
return`<div class="card"><h3>${x.titre}</h3><p>${x.description}</p><div class="bar"><i style="width:${pc}%"></i></div>
<p>Objectif : ${x.objectif} DH · Promesses : ${x.collecte} DH · <b>Reste : ${r} DH</b></p><button data-pj="${x.titre}">Je contribue</button></div>`}).join('')}
load();setInterval(load,120000);
// Espace modérateurs
$('#space').onclick=()=>{if(prompt("Code d'accès")!==C.pin)return;const b=$('#spaceBox'),d=C.drive;b.hidden=false;
b.innerHTML=`<div class="box"><a class="btn" href="${d.manuelModerateur}">Manuel modérateur</a> <a class="btn" href="${d.manuelPredicateur}">Manuel prédicateur</a> <a class="btn" href="${d.templateCulte}">Template du culte</a>
<p><button data-f="culte">Déposer la préparation du culte</button></p>
<h3>Déroulement du dimanche (1h45)</h3><ol><li>Adoration 30 min : accueil, salutations, vision du culte, action de grâce, repentance, louange, intercession, préparation à la prédication</li><li>Prédication 45 min</li><li>Annonces 10–15 min max : accueil des nouveaux, puis anniversaires de la semaine</li><li>Louange, dîme et offrande</li></ol>
<p>Modérateur : veiller à l'heure et aux phases, ne pas déborder, coordonner avec le groupe musical.</p></div>`};
if('Notification'in window&&Notification.permission==='default')document.addEventListener('click',()=>Notification.requestPermission(),{once:true});
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
let dp;addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e;$('#install').hidden=false});$('#install').onclick=()=>dp&&dp.prompt();
