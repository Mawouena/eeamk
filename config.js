// À MODIFIER : numéros au format international sans + (ex: 212600000000)
window.CFG={
 sheetUrl:"https://script.google.com/macros/s/AKfycbzpgv4Ho90g177UbzIU_cY3wwA6jQsXMcRFA3gsykHBE4_USybgGrV92S4Beqmq54gN/exec",            // URL du Web App Google Apps Script (voir README)
 pastor:"212669687644",  // WhatsApp Pasteur Papy
 fallbackWA:"212681768440", // reçoit les formulaires si sheetUrl est vide
 cells:{ // quartier -> lien d'invitation du groupe WhatsApp
  "Mimosa":"https://chat.whatsapp.com/XXXX","Mamora":"https://chat.whatsapp.com/XXXX",
  "La ville haute":"https://chat.whatsapp.com/XXXX","Centre ville":"https://chat.whatsapp.com/XXXX",
  "Ouled Oudji & Doha":"https://chat.whatsapp.com/XXXX",""Birami"":"https://chat.whatsapp.com/XXXX","Cellule Anglophone":"https://chat.whatsapp.com/XXXX"},
 mentors:{ // commission -> WhatsApp du mentor
  "Groupe musical":"212669687644","Multimédia":"2126817684440","Témoignage et suivi":"2126817684440",
  "CEI":"2126817684440","Nettoyage":"2126817684440","Accueil":"2126817684440","Autre":"2126817684440"},
 address:"Église EEAM Kenitra — ajouter l'adresse", maps:"",
 pin:"1234", // code espace modérateurs (protection légère)
 drive:{manuelModerateur:"#",manuelPredicateur:"#",templateCulte:"#"}
};
