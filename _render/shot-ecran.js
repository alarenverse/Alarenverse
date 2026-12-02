const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 540, height: 960 }, deviceScaleFactor: 2 });
  await p.goto('file://' + __dirname + '/ecran-accueil.html');
  await p.waitForTimeout(800);
  const over = await p.evaluate(() => ({ h: document.body.scrollHeight, w: document.body.scrollWidth }));
  console.log(over);
  await p.screenshot({ path: __dirname + '/ecran-accueil-effet-papillon.png' });
  await b.close();
})();
