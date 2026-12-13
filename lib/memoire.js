/* Alarenverse · Ma mémoire, depuis n'importe quelle page.
   Fabriqué par tests/build_memoire.py à partir de ma-memoire.html : ne pas modifier à la main. */
(function(){
  if(window.ALVMemoire)return;
  var PREF='alarenverse_', DERN=PREF+'derniere_sauvegarde', APP='effet-papillon';
  var M2=[['ira','Étape 1 · IRA'],['perspective','Étape 2 · Changer de perspective'],['valeur','Étape 3 · Ta valeur'],['petite','Étape 4 · La petite fille en toi'],['triangle','Étape 5 · Arrêter de jouer un rôle'],['parfaite','Étape 6 · Arrêter d\'être la femme parfaite'],['standards','Étape 7 · Tes standards de vie'],['frein','Étape 8 · Ce qui te freine'],['courage','Étape 9 · Le courage de vivre ta vie'],['ikigai','Étape 10 · Ton ikigai'],['vision','Étape 11 · Ton vision board'],['imbrique','Étape 12 · Comment tout s\'imbrique']];
  var REAL=['Je réalise que','Je ressens','J\'ai envie de lâcher, ou de faire autrement'];

  function stock(){try{var t='__t';localStorage.setItem(t,'1');localStorage.removeItem(t);return true;}catch(e){return false;}}
  function cles(){var l=[];try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&k.indexOf(PREF)===0&&k!==DERN)l.push(k);}}catch(e){}return l.sort();}
  function lireTout(){var d={};cles().forEach(function(k){d[k]=localStorage.getItem(k);});return d;}
  function parse(s){if(typeof s!=='string')return null;try{return JSON.parse(s);}catch(e){return null;}}
  function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
  function escBr(t){return esc(t).replace(/\n/g,'<br>');}
  function plein(v){if(v==null)return false;if(Array.isArray(v))return v.some(plein);if(typeof v==='object')return Object.keys(v).some(function(k){return plein(v[k]);});return String(v).trim()!=='';}
  function num(k){var m=/(\d+)/.exec(k);return (k.indexOf('bonus')===0?100:0)+(m?+m[1]:0);}
  function estJour(k){return /^(j\d+|bonus\d+)$/.test(k);}
  function dateFr(iso){try{return new Date(iso).toLocaleDateString('fr-CH',{day:'numeric',month:'long',year:'numeric'});}catch(e){return '';}}
  function pl(n,s,p){return n+' '+(n>1?p:s);}

  /* ---------- Le fichier de sauvegarde ---------- */
  function ligne(q,r){return plein(r)?'<div class="l">'+(q?'<div class="q">'+esc(q)+'</div>':'')+'<div class="r">'+escBr(String(r).trim())+'</div></div>':'';}
  function lisible(d){
    var c=parse(d[PREF+'carnet'])||{},m=parse(d[PREF+'module2'])||{},re=c.realise||{},h='';
    var jours={};Object.keys(c).forEach(function(k){if(estJour(k))jours[k]=1;});Object.keys(re).forEach(function(k){if(estJour(k))jours[k]=1;});
    var lj=Object.keys(jours).sort(function(a,b){return num(a)-num(b);}),corps='';
    lj.forEach(function(k){
      var e=c[k]||{},r=re[k]||{},titre=e.titre||r.titre||'',x='';
      (e.items||[]).forEach(function(i){x+=ligne(i.q,i.r);});
      [r.r1,r.r2,r.r3].forEach(function(v,i){x+=ligne(REAL[i],v);});
      if(!x)return;
      var lab=k.indexOf('bonus')===0?'Bonus '+num(k)%100:'Thématique '+num(k);
      corps+='<div class="sec"><div class="h"><b>'+lab+'</b>'+esc(titre)+'</div>'+x+'</div>';
    });
    if(corps)h+='<h2>Les thématiques</h2>'+corps;
    var cr=c.croyance||{},pr=cr.preuves||{},xp='';
    if(plein(cr.texte))xp+=ligne('Ma nouvelle croyance',cr.texte);
    Object.keys(pr).sort(function(a,b){return a-b;}).forEach(function(n){xp+=ligne('Ma preuve du jour '+n,pr[n]);});
    if(xp)h+='<h2>Mon carnet de preuves</h2><div class="sec">'+xp+'</div>';
    var xm='';
    M2.forEach(function(s){
      var r=re['m2-'+s[0]]||{},st=m[s[0]]||{},x='';
      [r.r1,r.r2,r.r3].forEach(function(v){x+=ligne('',v);});
      if(!x&&plein(st.rep))x='<div class="l"><div class="r">Commencée. Tes réponses complètes sont dans la carte que tu télécharges à la fin de l\'étape.</div></div>';
      if(x)xm+='<div class="sec"><div class="h"><b>Module 2</b>'+esc(s[1].replace(/^Étape \d+ · /,''))+'</div>'+x+'</div>';
    });
    if(xm)h+='<h2>Le module 2</h2>'+xm;
    var bd=parse(d[PREF+'board']),nb=bd&&Array.isArray(bd.photos)?bd.photos.length:0;
    if(nb)h+='<h2>Mon vision board</h2><div class="sec"><div class="l"><div class="r">'+pl(nb,'image est gardée','images sont gardées')+' dans ce fichier. Elles reviennent quand tu reprends ta mémoire.</div></div></div>';
    return h||'<p class="vide">Ta mémoire est encore vide.</p>';
  }
  function fichier(d,iso){
    var paquet={app:APP,v:1,date:iso,data:d};
    var json=JSON.stringify(paquet).replace(/</g,'\\u003c');
    var css='*{box-sizing:border-box;margin:0;padding:0}body{font-family:Georgia,"Times New Roman",serif;background:#fdf8f0;color:#3d2d50;padding:28px 18px 50px;line-height:1.6}.w{max-width:620px;margin:0 auto}.top{text-align:center;margin-bottom:18px}.sur{font-family:Helvetica,Arial,sans-serif;font-size:11px;letter-spacing:.22em;text-transform:uppercase;color:#b090a8}h1{font-size:28px;font-weight:500;margin:6px 0 4px}.date{font-family:Helvetica,Arial,sans-serif;font-size:13px;color:#9a84a8}.mode{background:#f6f0fb;border:1px solid rgba(160,128,200,.3);border-radius:14px;padding:12px 14px;font-family:Helvetica,Arial,sans-serif;font-size:14px;color:#5d4570;margin:16px 0 8px}h2{font-size:20px;font-weight:600;margin:26px 0 10px;color:#7a5a98}.sec{background:#fff;border:1px solid rgba(180,150,220,.25);border-radius:16px;padding:14px 16px;margin-bottom:12px;page-break-inside:avoid}.h{font-size:17px;font-weight:600;margin-bottom:8px}.h b{display:block;font-family:Helvetica,Arial,sans-serif;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#c8a060;font-weight:500}.l{margin:8px 0}.q{font-family:Helvetica,Arial,sans-serif;font-size:12.5px;color:#9a84a8;line-height:1.45;margin-bottom:2px}.r{font-size:16px;color:#3d2d50}.vide{text-align:center;color:#9a84a8}.sign{text-align:center;font-style:italic;color:#9a84a8;margin-top:28px}';
    return '<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Ma mémoire · L\'Effet Papillon</title><style>'+css+'</style></head><body><div class="w">'
      +'<div class="top"><div class="sur">L\'Effet Papillon</div><h1>Ma mémoire</h1><div class="date">Sauvegardée le '+dateFr(iso)+'</div></div>'
      +'<div class="mode">Pour retrouver tes réponses sur un autre appareil : ouvre la page « Ma mémoire » dans ton cours, appuie sur « Reprendre ma mémoire » et choisis ce fichier.</div>'
      +lisible(d)
      +'<div class="sign">Debora, coach pour femmes</div></div>'
      +'<script type="application/json" id="memoire-effet-papillon">'+json+'<\/script></body></html>';
  }

  /* ---------- Sauvegarder depuis n'importe quelle page ---------- */
  function dernier(){try{return localStorage.getItem(DERN);}catch(e){return null;}}
  function jours(){var d=dernier();if(!d)return null;var t=Date.parse(d);if(isNaN(t))return null;return Math.max(0,Math.floor((Date.now()-t)/86400000));}
  function marquer(iso){try{localStorage.setItem(DERN,iso);}catch(e){}}
  function paquet(){var d=lireTout();if(!Object.keys(d).length)return null;var iso=new Date().toISOString();return {iso:iso,nom:'ma-memoire-effet-papillon-'+iso.slice(0,10)+'.html',html:fichier(d,iso)};}
  function telecharger(p){
    var b=new Blob([p.html],{type:'text/html;charset=utf-8'}),u=URL.createObjectURL(b),l=document.createElement('a');
    l.href=u;l.download=p.nom;document.body.appendChild(l);l.click();
    setTimeout(function(){URL.revokeObjectURL(u);l.remove();},4000);
  }
  function tactile(){try{return !!(window.matchMedia&&window.matchMedia('(pointer:coarse)').matches);}catch(e){return false;}}
  /* mode : 'telecharger' (fichier), 'partager' (partage de l'appareil si possible), 'auto' (partage sur téléphone, fichier sinon) */
  function sauver(mode){
    return new Promise(function(res){
      var p;try{p=paquet();}catch(e){res({ok:false,raison:'erreur'});return;}
      if(!p){res({ok:false,raison:'vide'});return;}
      function dl(){try{telecharger(p);marquer(p.iso);res({ok:true,mode:'fichier',nom:p.nom});}catch(e){res({ok:false,raison:'erreur'});}}
      if(mode==='telecharger'||(mode==='auto'&&!tactile())){dl();return;}
      var f=null,peut=false;
      try{f=new File([p.html],p.nom,{type:'text/html'});peut=!!(navigator.canShare&&navigator.share&&navigator.canShare({files:[f]}));}catch(e){peut=false;}
      if(!peut){dl();return;}
      navigator.share({files:[f],title:'Ma mémoire · L\'Effet Papillon'})
        .then(function(){marquer(p.iso);res({ok:true,mode:'partage',nom:p.nom});})
        .catch(function(e){if(e&&e.name==='AbortError')res({ok:false,raison:'annule'});else dl();});
    });
  }
  /* Le petit bloc de fin de thématique : il s'adapte à la date de la dernière sauvegarde */
  function blocFin(){
    if(!stock()||!cles().length)return '';
    var n=jours(),h='<div class="alv-mem a" style="--d:3;margin:6px 0 16px;text-align:center" data-alvmem-zone>';
    if(n!==null&&n<=7){
      h+='<p class="hint">💾 Ta mémoire est sauvegardée depuis '+(n===0?'aujourd\'hui':n+' jour'+(n>1?'s':''))+'.</p>'
        +'<button class="lien" type="button" data-alvmem="sauver">Sauvegarder à nouveau</button>';
    }else{
      h+='<button class="btn second" type="button" data-alvmem="sauver">💾 Sauvegarder ma mémoire</button>'
        +'<p class="hint">'+(n===null?'Tu reçois un fichier avec toutes tes réponses. Garde-le, ou envoie-le-toi pour continuer sur un autre appareil.':'Ta dernière sauvegarde date de '+n+' jours. Mets tes réponses à l\'abri.')+'</p>';
    }
    return h+'</div>';
  }
  document.addEventListener('click',function(e){
    var b=e.target&&e.target.closest&&e.target.closest('[data-alvmem]');if(!b)return;
    var z=b.closest('[data-alvmem-zone]');b.disabled=true;
    sauver('auto').then(function(r){
      if(!z)return;
      if(r.ok)z.innerHTML='<p class="hint">C\'est fait. '+(r.mode==='fichier'?'Ta mémoire est dans tes téléchargements.':'Ta mémoire est à l\'abri.')+'</p>';
      else if(r.raison==='annule')b.disabled=false;
      else if(r.raison==='vide')z.innerHTML='<p class="hint">Rien à sauvegarder pour l\'instant.</p>';
      else z.innerHTML='<p class="hint">La sauvegarde n\'a pas marché. Réessaie dans un instant, ou passe par la page « Ma mémoire ».</p>';
    });
  });
  window.ALVMemoire={sauver:sauver,blocFin:blocFin,jours:jours,dernier:dernier};
})();
