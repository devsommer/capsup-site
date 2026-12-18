function lireLien(){var h=new URLSearchParams(location.hash.slice(1));if(location.hash)history.replaceState(null,'',location.pathname);return h}
function montrer(id){document.querySelectorAll('[data-etat]').forEach(function(e){e.hidden=e.getAttribute('data-etat')!==id})}
function appeler(f,corps){return fetch('https://sttfcbuxbxbesgjgpvbb.supabase.co/functions/v1/'+f,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(corps)}).then(function(r){return r.json().catch(function(){return {}}).then(function(j){if(!r.ok)throw new Error(j.message||'Une erreur est survenue. Réessaie plus tard.');return j})})}
function texte(id,t){document.getElementById(id).textContent=t}
(function(){var p=lireLien();var lien={u:p.get('u')||'',e:p.get('e')||'',t:p.get('t')||''};
if(!lien.u||!lien.t){montrer('invalide');return}
appeler('parental-consent',Object.assign({action:'infos'},lien)).then(function(r){
  var qui=r.prenom?r.prenom:'Votre enfant';document.querySelectorAll('.prenom').forEach(function(e){e.textContent=qui});
  montrer(r.deja?'fait':'demande')}).catch(function(e){texte('msg-erreur',e.message);montrer('erreur')});
document.getElementById('accord').addEventListener('click',function(){var b=this;b.disabled=true;
  appeler('parental-consent',Object.assign({action:'accord'},lien)).then(function(){montrer('fait')})
  .catch(function(e){b.disabled=false;texte('msg-erreur',e.message);montrer('erreur')})})})();