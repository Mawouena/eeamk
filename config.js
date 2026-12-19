// Numéros au format international sans + (212...). Laisser "" si inconnu.
const T=n=>"212"+n.replace(/\D/g,"").slice(1);
const PER={
 papy:{n:"Pasteur Papy Bokuku",t:T("0669687644")},
 samuel:{n:"Fr. Samuel Aidoo",t:T("0669268911")},
 nelly:{n:"Sr. Lou Nelly Yao",t:T("0702751602")},
 shammah:{n:"Sr. Shammah Faleu",t:T("0642869360")},
 mawouena:{n:"Fr. Mawouéna Fongbedji",t:T("0681768440")},
 heliode:{n:"Sr. Héliode Louzolo",t:T("0649936096")},
 waldimir:{n:"Fr. Waldimyr Lima",t:"0604303776"} // numéro à renseigner
};
window.CFG={
 sheetUrl:"https://script.google.com/macros/s/AKfycbzpgv4Ho90g177UbzIU_cY3wwA6jQsXMcRFA3gsykHBE4_USybgGrV92S4Beqmq54gN/exec",
 per:PER,pastor:PER.papy.t,
 cp:[["Pasteur","papy"],["Président","samuel"],["Vice-président","waldimir"],["Secrétaire général","mawouena"],["Secrétaire générale adjointe","nelly"],["Trésorière générale","shammah"],["Commissaire aux comptes","heliode"]],
 coms:[["Groupe musical","papy"],["Groupe des couples","papy"],["Entretien des bâtiments","papy"],["Cuisine","shammah"],["Décoration","heliode"],["Écodim","heliode"],
  ["Multimédia","mawouena"],["Groupe Royal des Sages (frères)","mawouena"],["Groupe des femmes","nelly"],["Accueil","nelly"],["Nettoyage","nelly"],
  ["CEI (Comité d'entraide internationale)","waldimir"],["Témoignage et suivi","waldimir"],["Intercession","samuel"],["Jeunesse","samuel"]],
 cells:[
  {n:"Biblical Study in English",lieu:"En ligne · 19h30",c:"+212 772-417680",l:"https://chat.whatsapp.com/CV3jYSZ0Vb8LIC1oqDoNXO?mode=gi_c"},
  {n:"Ville Haute",lieu:"En ligne · 19h00",c:"Fr François +212 606-577173",l:"https://chat.whatsapp.com/KIazxooTWKW7nZmNIimiPv"},
  {n:"Centre-ville",lieu:"À la paroisse, en présentiel",c:"Respo Joyce +212 774-474862",l:"https://chat.whatsapp.com/FC566I4nt2WBE5HKoL5S7T"},
  {n:"Mimosa",lieu:"En ligne · 19h00",c:"Respo Grace Gysia +212 702-225219",l:"https://chat.whatsapp.com/Fq4vHRBDS3pBq7bwQ1UxSi"},
  {n:"Birami",lieu:"En ligne · 19h30",c:"Respo Liva +212 622-398513",l:"https://chat.whatsapp.com/IrQqANPjMOzBFliHlPSeW4"},
  {n:"Saknia (nouvelle)",lieu:"Présentiel dans les jours à venir",c:"Respo Josué +212 772-376608",l:"https://chat.whatsapp.com/GXwXf7VYeHmA2nzaUiN5SG"},
  {n:"Ouled Oujid et Doha",lieu:"Près de la 2e boutique au bord de la route, arrêt du bus 11. Pour Ouled Oujid-Doha, Alliance, Mehdia, Kasba, Hadada",c:"Respo George +212 645-540989",l:"https://chat.whatsapp.com/LKa4ykSeKr926rX0yID6kn"}],
 address:"32 rue Mohamed El Amraoui, Kénitra",
 maps:"https://www.google.com/maps/search/?api=1&query=32+rue+Mohamed+El+Amraoui+K%C3%A9nitra",
 fb:"https://www.facebook.com/share/v/1CZnUgyVob/?mibextid=wwXIfr",
 yt:"https://www.youtube.com/live/yR235LiPmJ0?si=347ahj508-AmqSq4",
 pin:"1234",
 drive:{manuelModerateur:"#",manuelPredicateur:"#",templateCulte:"#"}
};
