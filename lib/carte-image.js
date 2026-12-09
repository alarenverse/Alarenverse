/* Carte « Mon IRA » en une seule image.
   Un bouton [data-act="img"] dessine la carte (.ticket) de la page dans une image,
   puis la montre juste sous le bouton, avec « Enregistrer dans mes photos » (téléphone)
   et « Télécharger l'image » (ordinateur). Rien ne quitte l'appareil. */
(function () {
  'use strict';
  var W = 1000, X0 = 40, CW = W - 80, PAD = 40;
  var C = { fond: '#fdf6f0', texte: '#3d2e45', label: '#a0644d', phrase: '#b85a32', sign: '#8a7090', bandeau: '#fdf3ec', trait: 'rgba(194,131,106,0.45)' };

  function css() {
    if (document.getElementById('css-carte-img')) return;
    var s = document.createElement('style'); s.id = 'css-carte-img';
    s.textContent = '.ci-zone{margin:16px auto 6px;max-width:560px;text-align:center}'
      + '.ci-boite{max-height:460px;overflow:auto;border-radius:18px;box-shadow:0 10px 34px rgba(120,80,60,.16);background:#fdf6f0;-webkit-overflow-scrolling:touch}'
      + '.ci-boite img{display:block;width:100%;height:auto}'
      + '.ci-actions{display:flex;flex-direction:column;gap:8px;margin-top:12px}'
      + '.ci-astuce{font-family:Jost,sans-serif;font-size:13.5px;color:#9a8494;line-height:1.5;margin-top:8px}'
      + '.ci-msg{font-family:Jost,sans-serif;font-size:14.5px;color:#a0644d;margin-top:8px}';
    document.head.appendChild(s);
  }
  function txt(el) { return el ? (el.innerText || el.textContent || '').replace(/ /g, ' ').trim() : ''; }
  function espace(c, px) { if ('letterSpacing' in c) c.letterSpacing = px + 'px'; }
  function lignes(c, t, maxW) {
    var out = [];
    String(t).split('\n').forEach(function (para) {
      var mots = para.split(/\s+/).filter(Boolean), cur = '';
      if (!mots.length) { out.push(''); return; }
      mots.forEach(function (m) {
        var e = cur ? cur + ' ' + m : m;
        if (c.measureText(e).width > maxW && cur) { out.push(cur); cur = m; } else cur = e;
      });
      if (cur) out.push(cur);
    });
    return out;
  }
  function rond(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }

  /* Une passe pour mesurer, une passe pour dessiner */
  function dessiner(c, tk, draw) {
    var y = 40, top = tk.querySelector('.tk-top');
    var hTop = 44 + 30 + 74 + 36 + 36;
    if (draw) {
      c.save(); rond(c, X0, y, CW, 400, 40); c.clip();
      var g = c.createLinearGradient(X0, y, X0 + CW, y + hTop); g.addColorStop(0, '#9e5a40'); g.addColorStop(1, '#8f6a3c');
      c.fillStyle = g; c.fillRect(X0, y, CW, hTop); c.restore();
      c.textAlign = 'center'; c.fillStyle = '#fff';
      c.font = '500 21px Jost, sans-serif'; espace(c, 4); c.fillText(txt(top && top.querySelector('.tk-sur')).toUpperCase(), W / 2, y + 44 + 15); espace(c, 0);
      c.font = '600 60px Lora, Georgia, serif'; c.fillText(txt(top && top.querySelector('.tk-titre')), W / 2, y + 44 + 30 + 40);
      c.font = '400 24px Jost, sans-serif'; c.fillText(txt(top && top.querySelector('.tk-date')), W / 2, y + 44 + 30 + 74 + 22);
    }
    y += hTop;
    var secs = tk.querySelectorAll('.tk-sec');
    [].forEach.call(secs, function (sec, n) {
      y += 34;
      if (n > 0 && draw) { c.save(); c.strokeStyle = C.trait; c.setLineDash([8, 7]); c.lineWidth = 2; c.beginPath(); c.moveTo(X0 + 24, y - 34); c.lineTo(X0 + CW - 24, y - 34); c.stroke(); c.restore(); }
      var h = sec.querySelector('.tk-h'), b = h && h.querySelector('b'), icone = txt(b), titre = txt(h).replace(icone, '').trim();
      if (draw) {
        if (icone) {
          var gi = c.createLinearGradient(X0 + PAD, y, X0 + PAD + 60, y + 60); gi.addColorStop(0, '#b0654a'); gi.addColorStop(1, '#a8804a');
          c.beginPath(); c.arc(X0 + PAD + 30, y + 30, 30, 0, Math.PI * 2); c.fillStyle = gi; c.fill();
          c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '600 28px Lora, Georgia, serif'; c.fillText(icone, X0 + PAD + 30, y + 40);
        }
        c.textAlign = 'left'; c.fillStyle = C.texte; c.font = '600 36px Lora, Georgia, serif'; c.fillText(titre, X0 + PAD + (icone ? 80 : 0), y + 42);
      }
      y += 60 + 22;
      [].forEach.call(sec.children, function (el) {
        if (el.classList.contains('tk-board')) {
          var im = el.querySelector('img');
          if (im && im.complete && im.naturalWidth) {
            var iw = im.naturalWidth > im.naturalHeight ? 680 : 400, ih = Math.round(im.naturalHeight * iw / im.naturalWidth);
            if (draw) { c.save(); rond(c, (W - iw) / 2, y, iw, ih, 26); c.clip(); c.drawImage(im, (W - iw) / 2, y, iw, ih); c.restore(); }
            y += ih + 28;
          }
        } else if (el.classList.contains('tk-l')) {
          var k = txt(el.querySelector('.tk-k')).toUpperCase(), v = txt(el.querySelector('.tk-v'));
          c.font = '500 21px Jost, sans-serif';
          if (draw) { c.textAlign = 'left'; c.fillStyle = C.label; espace(c, 2.5); }
          var lk = lignes(c, k, CW - PAD * 2);
          lk.forEach(function (l, i) { if (draw) c.fillText(l, X0 + PAD, y + 20 + i * 30); });
          if (draw) espace(c, 0);
          y += lk.length * 30 + 8;
          c.font = '400 31px Lora, Georgia, serif';
          var lv = lignes(c, v, CW - PAD * 2);
          if (draw) { c.fillStyle = C.texte; lv.forEach(function (l, i) { c.fillText(l, X0 + PAD, y + 30 + i * 46); }); }
          y += lv.length * 46 + 26;
        }
      });
    });
    var ph = txt(tk.querySelector('.tk-phrase')), sg = txt(tk.querySelector('.tk-sign'));
    c.font = 'italic 600 38px Lora, Georgia, serif';
    var lp = ph ? lignes(c, ph, CW - PAD * 2) : [];
    var hBas = 40 + lp.length * 52 + 22 + 30 + 40;
    if (draw) {
      c.save(); rond(c, X0, y - 300, CW, 300 + hBas, 40); c.clip(); c.fillStyle = C.bandeau; c.fillRect(X0, y, CW, hBas); c.restore();
      c.save(); c.strokeStyle = C.trait; c.setLineDash([8, 7]); c.lineWidth = 2; c.beginPath(); c.moveTo(X0, y); c.lineTo(X0 + CW, y); c.stroke(); c.restore();
      c.textAlign = 'center'; c.fillStyle = C.phrase; c.font = 'italic 600 38px Lora, Georgia, serif';
      lp.forEach(function (l, i) { c.fillText(l, W / 2, y + 40 + 38 + i * 52); });
      c.fillStyle = C.sign; c.font = '400 24px Jost, sans-serif'; c.fillText(sg, W / 2, y + 40 + lp.length * 52 + 22 + 24);
    }
    y += hBas;
    return y + 40;
  }

  function polices() {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    return Promise.all(['600 60px Lora', 'italic 600 38px Lora', '400 31px Lora', '500 21px Jost', '400 24px Jost'].map(function (f) { return document.fonts.load(f); })).catch(function () {});
  }
  function carteEnImage(tk) {
    return polices().then(function () {
      var m = document.createElement('canvas').getContext('2d'), h = dessiner(m, tk, false);
      var cv = document.createElement('canvas'); cv.width = W; cv.height = Math.min(h, 16000);
      var c = cv.getContext('2d'); c.fillStyle = C.fond; c.fillRect(0, 0, W, cv.height);
      c.save(); rond(c, X0, 40, CW, cv.height - 80, 40); c.fillStyle = '#fff'; c.shadowColor = 'rgba(194,131,106,0.18)'; c.shadowBlur = 30; c.fill(); c.restore();
      c.textBaseline = 'alphabetic'; dessiner(c, tk, true);
      return cv;
    });
  }
  function nomFichier() {
    var tk = document.querySelector('.ticket'); if (tk && tk.dataset.nom) return tk.dataset.nom + '.jpg';
    var m = /etape(\d+)/.exec(location.pathname);
    return 'ma-carte-mon-ira' + (m ? '-etape' + m[1] : '') + '.jpg';
  }
  function versBlob(cv) { return new Promise(function (ok) { if (cv.toBlob) cv.toBlob(ok, 'image/jpeg', 0.9); else ok(null); }); }

  function montrer(btn) {
    var tk = document.querySelector('.ticket'); if (!tk) return;
    css();
    var zone = btn.nextElementSibling && btn.nextElementSibling.classList.contains('ci-zone') ? btn.nextElementSibling : null;
    if (!zone) { zone = document.createElement('div'); zone.className = 'ci-zone'; btn.parentNode.insertBefore(zone, btn.nextSibling); }
    var lib = btn.textContent; btn.disabled = true; btn.textContent = 'Ta carte se prépare…';
    carteEnImage(tk).then(function (cv) {
      var url = cv.toDataURL('image/jpeg', 0.9), nom = nomFichier();
      zone.innerHTML = '<div class="ci-boite"><img alt="Ma carte Mon IRA" src="' + url + '"></div>'
        + '<div class="ci-actions"><button class="btn ci-photos" type="button">Enregistrer dans mes photos</button>'
        + '<button class="lien ci-dl" type="button">Télécharger l\'image</button></div>'
        + '<p class="ci-astuce">Sur ton téléphone, tu peux aussi appuyer longuement sur ta carte, puis « Ajouter à Photos ».</p><p class="ci-msg" hidden></p>';
      var msg = zone.querySelector('.ci-msg');
      function dire(t) { msg.textContent = t; msg.hidden = !t; }
      function telecharger() {
        versBlob(cv).then(function (b) {
          var a = document.createElement('a'); a.download = nom; a.href = b ? URL.createObjectURL(b) : url;
          document.body.appendChild(a); a.click(); setTimeout(function () { if (b) URL.revokeObjectURL(a.href); a.remove(); }, 1500);
        });
      }
      zone.querySelector('.ci-dl').addEventListener('click', telecharger);
      zone.querySelector('.ci-photos').addEventListener('click', function () {
        versBlob(cv).then(function (b) {
          var f = b && window.File ? new File([b], nom, { type: 'image/jpeg' }) : null;
          if (f && navigator.canShare && navigator.canShare({ files: [f] }) && navigator.share) {
            navigator.share({ files: [f], title: 'Ma carte Mon IRA' }).then(function () { dire(''); }, function (e) {
              if (e && e.name === 'AbortError') return;
              dire('Appuie longuement sur ta carte, puis « Ajouter à Photos ».');
            });
          } else {
            telecharger();
            dire('Ta carte se télécharge. Sur téléphone, tu peux aussi appuyer longuement dessus, puis « Ajouter à Photos ».');
          }
        });
      });
      btn.textContent = lib; btn.disabled = false;
    }, function () { btn.textContent = lib; btn.disabled = false; });
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-act="img"]');
    if (b) { e.preventDefault(); montrer(b); }
  });
  window.carteEnImage = carteEnImage;
})();
