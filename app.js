const C=window.CFG,$=s=>document.querySelector(s),wa=(n,t)=>`https://wa.me/${n}${t?'?text='+encodeURIComponent(t):''}`;
const WEEK=[["Lundi","19h · Prière à l'église"],["Mercredi","Étude biblique en cellules (7 cellules, en ligne et en présentiel dans les quartiers)"],
["Vendredi","19h–21h · Culte du soir : enseignement et prière"],
["Samedi","9h CEI (permanences) · 13h Témoignage et suivi (prière et visites) · 15h Groupe musical et Multimédia (répétitions) · 19h Nettoyage du temple · Entretiens avec Pasteur Papy"],
["Dimanche","1er culte 10h–11h45 · 2e culte 12h15–14h (traduction français → anglais pendant la prédication)"]];
const MONTH=["3 derniers jours du mois : jeûne et prière","3 premiers jours du mois : jeûne et prière (6 jours de transition au total)","Sainte Cène : 1er dimanche du mois","Intercession : 3e dimanche du mois","Veillée de prière : environ tous les 2 mois, un vendredi"];
const CP=[["Samuel Aidoo","Président"],["Waldimir Lima","Vice-président"],["Shama Faleu","Trésorière"],["Éliode","Commissaire aux comptes"],["Mawouéna","Secrétaire général"],["Nelly","Secrétaire adjointe"],["Pasteur Papy Bokoukou","Pasteur"]];
const P=[["nom","Nom"],["prenom","Prénom"],["tel","Téléphone / WhatsApp","tel"]];
const ID=[...P,["nationalite","Nationalité"],["arrivee","Date d'arrivée au Maroc / Kenitra","date"],["anciennete","Ancienneté à l'église"],["motif","Motif de séjour (études, travail : domaine)"]];
const COM=["Groupe musical","Multimédia","Témoignage et suivi","CEI","Nettoyage","Accueil","Autre"];
const F={
priere:{t:"Sujet de prière",f:[...P,["sujet","Votre sujet de prière","area"],["anon","Rester anonyme","chk"]]},
nouvelle:{t:"Écrire à l'église",f:[...P,["type","Objet","sel",["Épreuve / deuil","Maladie","Bonne nouvelle (diplôme, naissance…)","Soutenance","Départ / voyage","Compétence à offrir","Question / renseignement","Remarque ou proposition"]],["msg","Message","area"]]},
signal:{t:"Signaler une personne en difficulté",f:[["qui","Personne concernée"],["situation","Situation (maladie, deuil, épreuve…)","area"],["anon","Rester anonyme","chk"],["tel","Votre contact (facultatif)","tel"]]},
don:{t:"Faire un don",f:[...P,["nature","Don","sel",["En espèces","En nature"]],["detail","Montant ou description","text"]]},
membre:{t:"Registre des paroissiens",f:ID},
ouvrier:{t:"Registre des ouvriers",f:[...ID,["dept","Département où vous servez","sel",COM]]},
rejoindre:{t:"Rejoindre une commission",f:[...P,["anciennete","Ancienneté à l'église"],["commission","Commission","sel",COM]],go:v=>C.mentors[v.commission]&&wa(C.mentors[v.commission],`Bonjour, je suis ${v.prenom} ${v.nom}, je souhaite rejoindre la commission ${v.commission}.`)},
cellule:{t:"Rejoindre une cellule",f:[...P,["quartier","Votre quartier","sel",Object.keys(C.cells)]],go:v=>C.cells[v.quartier]},
bapteme:{t:"Inscription au baptême",f:[...ID]},
livre:{t:"Commander une Bible ou un livre",f:[...P,["article","Article","sel",["Bible","Livre"]],["precision","Titre / version / quantité"]]},
salle:{t:"Demander les locaux (mariage…)",f:[...P,["usage","Événement"],["date","Date souhaitée","date"],["msg","Détails","area"]]},
temoignage:{t:"Faire un témoignage",f:[...P,["msg","Résumé de votre témoignage","area"]]},
volontaire:{t:"Se porter volontaire pour un événement",f:[...P,["evenement","Événement"],["aide","Comment pouvez-vous aider ?","area"]]},
culte:{t:"Déposer la préparation du culte",f:[["modo","Modérateur(trice)"],["date","Date du culte","date"],["vision","Vision du culte","area"],["textes","Textes de base"],["predicateur","Prédicateur du jour"],["chants","Chants et paroles","area"],["lien","Lien Drive de vos fichiers"]]},
promesse:{t:"Contribuer au projet",f:[["projet","Projet"],...P,["montant","Montant (DH)","number"]]}};
const G=[["g1",["nouvelle","signal","temoignage","volontaire"]],["g2",["membre","ouvrier","rejoindre","cellule"]],["g3",["bapteme","livre","salle"]]];
G.forEach(([id,k])=>$('#'+id).innerHTML=k.map(x=>`<button data-f="${x}">${F[x].t}</button>`).join(''));
$('#week').innerHTML=WEEK.map(d=>`<div class="day"><b>${d[0]}</b><span>${d[1]}</span></div>`).join('');
$('#month').innerHTML=MONTH.map(m=>`<li>${m}</li>`).join('');
$('#cp').innerHTML=CP.map(c=>`<div><b>${c[0]}</b><small>${c[1]}</small></div>`).join('');
$('#addr').textContent=C.address;$('#pastor').href=wa(C.pastor,"Bonjour Pasteur, je souhaite un entretien.");
// Bannière
const S=[...WEEK.map(d=>`<h3>${d[0]}</h3><p>${d[1]}</p>`),
`<h3>Comité Pastoral</h3>${CP.map(c=>`<p><span class="t">${c[1]}</span> · ${c[0]}</p>`).join('')}`];
$('#slides').innerHTML=S.map(h=>`<div class="sl">${h}</div>`).join('');
$('#dots').innerHTML=S.map(()=>'<i></i>').join('');
let i=0;const go=n=>{i=n%S.length;document.querySelectorAll('.sl').forEach(e=>e.style.transform=`translateX(-${i*100}%)`);
document.querySelectorAll('#dots i').forEach((d,j)=>d.className=j===i?'on':'')};go(0);setInterval(()=>go(i+1),4500);
// Formulaires
const dlg=$('#dlg'),frm=$('#frm');
function open(k,pre={}){const d=F[k];
frm.innerHTML=`<h2>${d.t}</h2>`+d.f.map(([n,l,t,o])=>{const v=pre[n]||'';
if(t==='sel')return`<label>${l}<select name="${n}" required>${o.map(x=>`<option>${x}</option>`)}</select></label>`;
if(t==='area')return`<label>${l}<textarea name="${n}" rows="4" required></textarea></label>`;
if(t==='chk')return`<label><input type="checkbox" name="${n}" style="width:auto"> ${l}</label>`;
return`<label>${l}<input name="${n}" type="${t||'text'}" value="${v}" ${/facultatif/.test(l)?'':'required'}></label>`}).join('')+
`<div class="row"><button type="submit" class="big">Envoyer</button><button type="button" id="x">Fermer</button></div><p id="msg"></p>`;
$('#x').onclick=()=>dlg.close();
frm.onsubmit=async e=>{e.preventDefault();const v=Object.fromEntries(new FormData(frm));d.f.forEach(([n,,t])=>{if(t==='chk')v[n]=!!v[n]});
v._type=k;v._date=new Date().toISOString();const m=$('#msg');
try{if(C.sheetUrl){await fetch(C.sheetUrl,{method:'POST',mode:'no-cors',body:JSON.stringify(v)})}
else window.open(wa(C.fallbackWA,k+' : '+JSON.stringify(v)),'_blank');
m.className='ok';m.textContent='Envoyé. Merci !';const u=d.go&&d.go(v);if(u)setTimeout(()=>window.open(u,'_blank'),600);
frm.reset()}catch(x){m.textContent="Échec de l'envoi. Vérifiez votre connexion."}};
dlg.showModal()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(b)open(b.dataset.f)});
// Données Google Sheet : annonces + projets
async function load(){if(!C.sheetUrl)return demo();try{const r=await (await fetch(C.sheetUrl)).json();news(r.annonces||[]);proj(r.projets||[])}catch(e){demo()}}
function demo(){proj([{id:"demo",titre:"Exemple de projet",description:"Décrivez ici le projet, l'avant/après, les objectifs et la date de lancement.",objectif:10000,collecte:0}])}
function news(a){if(!a.length)return;const last=a[a.length-1],n=$('#news');n.hidden=false;n.textContent='📢 '+last.titre+(last.texte?' : '+last.texte:'');
if(localStorage.seen!==String(last.id)){localStorage.seen=last.id;if('Notification'in window&&Notification.permission==='granted')new Notification('EEAM Kenitra',{body:last.titre,icon:'assets/icon-192.png'})}}
function proj(p){$('#proj').innerHTML=p.map(x=>{const r=Math.max(0,x.objectif-x.collecte),pc=Math.min(100,x.collecte/x.objectif*100);
return`<div class="card"><h3 class="hd">${x.titre}</h3><p>${x.description}</p><div class="bar"><i style="width:${pc}%"></i></div>
<p>Objectif : ${x.objectif} DH · Promesses : ${x.collecte} DH · <b>Reste : ${r} DH</b></p><button data-pj="${x.titre}">Je contribue</button></div>`}).join('')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-pj]');if(b)open('promesse',{projet:b.dataset.pj})});
load();setInterval(load,120000);
// Espace modérateurs
$('#space').onclick=()=>{if(prompt('Code d\'accès')!==C.pin)return;const b=$('#spaceBox'),d=C.drive;b.hidden=false;
b.innerHTML=`<div class="card"><a class="btn" href="${d.manuelModerateur}">Manuel modérateur</a> <a class="btn" href="${d.manuelPredicateur}">Manuel prédicateur</a> <a class="btn" href="${d.templateCulte}">Template du culte</a>
<p><button data-f="culte">Déposer la préparation du culte</button></p>
<h3 class="hd">Déroulement du dimanche (1h45)</h3><ol><li>Adoration 30 min : accueil, salutations mutuelles, vision du culte, action de grâce, repentance, louange, intercession, préparation à la prédication</li><li>Prédication 45 min</li><li>Annonces 10–15 min max : accueil des nouveaux, puis anniversaires de la semaine</li><li>Louange, dîme et offrande</li></ol>
<p>Modérateur : veiller à l'heure, aux phases, ne pas déborder, coordonner avec le groupe musical.</p></div>`};
if('Notification'in window&&Notification.permission==='default')document.addEventListener('click',()=>Notification.requestPermission(),{once:true});
// PWA
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
let dp;addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e;$('#install').hidden=false});
$('#install').onclick=()=>dp&&dp.prompt();
